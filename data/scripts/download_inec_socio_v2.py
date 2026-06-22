"""
Descarga datos socioeconomicos del INEC con dos estrategias:

1. Archivos historicos clave con URLs estables.
2. Rastreo de la pagina vigente de Estadisticas Laborales para capturar
   la publicacion mas reciente disponible (tabulados, BDD y diccionarios).
"""

from __future__ import annotations

import hashlib
import json
import re
from datetime import datetime
from pathlib import Path
from urllib.parse import unquote, urlparse

import requests

OUTPUT_DIR = Path("data/raw/inec_socioeconomico")
LOG_DIR = Path("data/logs")
INEC_BASE = "https://www.ecuadorencifras.gob.ec"
EMPLEO_PAGE = f"{INEC_BASE}/estadisticas-laborales-enemdu/"

STATIC_FILES = {
    "pobreza": {
        "tabulados_pobreza_dic2025": f"{INEC_BASE}/documentos/web-inec/POBREZA/2025/Diciembre/tabulados_pobreza_diciembre_2025.zip",
        "bases_enemdu_pobreza_dic2025": f"{INEC_BASE}/documentos/web-inec/POBREZA/2025/Diciembre/Bases_de_Datos_ENEMDU_diciembre_2025.zip",
    },
    "empleo_dic2025": {
        "tabulados_empleo_excel": f"{INEC_BASE}/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Tabulados_Mercado_Laboral_EXCEL.xlsx",
        "tabulados_empleo_csv": f"{INEC_BASE}/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Tabulados_Mercado_Laboral_CSV.zip",
        "bases_enemdu_csv": f"{INEC_BASE}/documentos/web-inec/EMPLEO/2025/Diciembre_2025/2_BDD_DATOS_ABIERTOS_ENEMDU_2025_12_CSV.zip",
        "diccionario_variables": f"{INEC_BASE}/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Diccionario_de_variables_ENEMDU.zip",
    },
}

RELEVANT_CURRENT_PATTERNS = [
    "tabulados_mercado_laboral",
    "bdd_datos_abiertos_enemdu",
    "diccionario_de_variables_enemdu",
    "guia_de_usuario_bdd_enemdu",
    "mercadolaboral",
]

MONTH_FOLDER = {
    "enero": "01",
    "febrero": "02",
    "marzo": "03",
    "abril": "04",
    "mayo": "05",
    "junio": "06",
    "julio": "07",
    "agosto": "08",
    "septiembre": "09",
    "setiembre": "09",
    "octubre": "10",
    "noviembre": "11",
    "diciembre": "12",
}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def download(url: str, dest_dir: Path) -> dict | None:
    dest_dir.mkdir(parents=True, exist_ok=True)
    try:
        resp = requests.get(url, timeout=120, stream=True)
        if resp.status_code != 200:
            return {"url": url, "estado": "FALLIDO", "status_code": resp.status_code}
        content_type = resp.headers.get("Content-Type", "")
        if "text/html" in content_type.lower():
            return {"url": url, "estado": "FALLIDO", "motivo": "respuesta_html"}

        filename = unquote(Path(urlparse(url).path).name)
        filepath = dest_dir / filename
        with open(filepath, "wb") as f:
            for chunk in resp.iter_content(chunk_size=8192):
                if chunk:
                    f.write(chunk)

        size = filepath.stat().st_size
        if size < 500:
            filepath.unlink(missing_ok=True)
            return {"url": url, "estado": "FALLIDO", "motivo": "archivo_muy_pequeno"}

        return {
            "archivo": str(filepath),
            "url": url,
            "tamano_bytes": size,
            "md5": md5_of_file(filepath),
            "estado": "OK",
        }
    except Exception as e:
        return {"url": url, "estado": "FALLIDO", "motivo": str(e)}


def find_links(page_url: str) -> list[str]:
    resp = requests.get(page_url, timeout=60)
    resp.raise_for_status()
    links = set(re.findall(r"href=[\"']([^\"']+)[\"']", resp.text, flags=re.IGNORECASE))
    normalized = []
    for link in links:
        if link.startswith("/"):
            link = INEC_BASE + link
        if not link.startswith("http"):
            continue
        normalized.append(link)
    return sorted(normalized)


def current_employment_links() -> dict:
    links = find_links(EMPLEO_PAGE)
    relevant = []
    for link in links:
        lower = unquote(link).lower()
        if "/empleo/" not in lower:
            continue
        if any(pattern in lower for pattern in RELEVANT_CURRENT_PATTERNS):
            relevant.append(link)

    dated = []
    for link in relevant:
        match = re.search(r"/EMPLEO/(\d{4})/([^/]+)/", link, flags=re.IGNORECASE)
        if not match:
            continue
        year = int(match.group(1))
        folder = match.group(2)
        yyyymm = re.search(r"(20\d{4})", link)
        if yyyymm:
            period_key = yyyymm.group(1)
        else:
            folder_month = folder.split("_", 1)[0].lower()
            period_key = f"{year}{MONTH_FOLDER.get(folder_month, '00')}"
        dated.append((period_key, year, folder, link))

    if not dated:
        return {"categoria": "empleo_actual", "links": [], "pagina": EMPLEO_PAGE}

    latest_key = max(item[0] for item in dated)
    latest = [item for item in dated if item[0] == latest_key]
    year = latest[0][1]
    folder = latest[0][2]
    categoria = f"empleo_{latest_key}"
    return {
        "categoria": categoria,
        "periodo_detectado": latest_key,
        "anio": year,
        "carpeta_inec": folder,
        "pagina": EMPLEO_PAGE,
        "links": sorted({item[3] for item in latest}),
    }


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("DESCARGA DE DATOS SOCIOECONOMICOS - INEC ECUADOR")
    print(f"Fecha: {timestamp}")
    print("=" * 70)

    all_results = []
    total_ok = 0
    total_fail = 0

    for category, files in STATIC_FILES.items():
        cat_dir = OUTPUT_DIR / category
        print(f"\n--- {category} ---")
        for name, url in files.items():
            print(f"  [{name}] {Path(urlparse(url).path).name}")
            result = download(url, cat_dir)
            result["nombre"] = name
            result["categoria"] = category
            all_results.append(result)
            if result.get("estado") == "OK":
                total_ok += 1
                print(f"    OK ({result['tamano_bytes']:,} bytes)")
            else:
                total_fail += 1
                print(f"    FALLIDO: {result.get('motivo', result.get('status_code', 'sin detalle'))}")

    current = current_employment_links()
    current_dir = OUTPUT_DIR / current["categoria"]
    print(f"\n--- {current['categoria']} ---")
    print(f"  Pagina rastreada: {current['pagina']}")
    print(f"  Enlaces relevantes: {len(current['links'])}")

    for link in current["links"]:
        name = Path(urlparse(link).path).name
        print(f"  [actual] {unquote(name)}")
        result = download(link, current_dir)
        result["nombre"] = "empleo_actual"
        result["categoria"] = current["categoria"]
        all_results.append(result)
        if result.get("estado") == "OK":
            total_ok += 1
            print(f"    OK ({result['tamano_bytes']:,} bytes)")
        else:
            total_fail += 1
            print(f"    FALLIDO: {result.get('motivo', result.get('status_code', 'sin detalle'))}")

    log_path = LOG_DIR / "descarga_inec_socioeconomico.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "fecha_ejecucion": timestamp,
                "fuente": "INEC - Indicadores socioeconomicos (pobreza, empleo) - ENEMDU",
                "pagina_empleo_vigente": EMPLEO_PAGE,
                "empleo_vigente_detectado": current,
                "licencia": "Creative Commons Atribucion 4.0 Internacional",
                "archivos": all_results,
                "resumen": {"descargados": total_ok, "fallidos": total_fail},
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Descargados: {total_ok}/{total_ok + total_fail}")
    print(f"  Fallidos: {total_fail}")
    print(f"  Log: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
