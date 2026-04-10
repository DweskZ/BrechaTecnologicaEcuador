"""
Descarga de archivos TIC del INEC usando las URLs reales encontradas.
"""

import requests
import re
import hashlib
import json
from datetime import datetime
from pathlib import Path

OUTPUT_TIC = Path("data/raw/inec_tic")
LOG_DIR = Path("data/logs")

TIC_PAGE_URLS = {
    2025: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic",
    2024: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2024/",
    2023: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2023/",
    2022: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2022/",
    2021: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2021/",
    2020: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2020/",
    2019: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2019/",
    2018: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2018/",
    2017: "https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic-2017/",
}

EXTENSIONS_PRIORITY = [".csv.zip", "_csv.zip", ".xlsx", ".zip"]


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def find_download_links(page_url: str) -> list[str]:
    try:
        resp = requests.get(page_url, timeout=30)
        if resp.status_code != 200:
            return []
        patterns = [
            r'href="([^"]*\.(?:xlsx|csv|zip|sav|rar)[^"]*)"',
            r"href='([^']*\.(?:xlsx|csv|zip|sav|rar)[^']*)'",
        ]
        found = set()
        for pat in patterns:
            found.update(re.findall(pat, resp.text, re.IGNORECASE))
        return sorted(found)
    except Exception as e:
        print(f"  Error al rastrear {page_url}: {e}")
        return []


def download_file(url: str, dest_dir: Path) -> dict | None:
    try:
        resp = requests.get(url, timeout=60, stream=True)
        if resp.status_code != 200:
            return None
        content_type = resp.headers.get("Content-Type", "")
        if "text/html" in content_type:
            return None

        filename = url.split("/")[-1]
        filepath = dest_dir / filename
        with open(filepath, "wb") as f:
            for chunk in resp.iter_content(chunk_size=8192):
                f.write(chunk)

        size = filepath.stat().st_size
        if size < 500:
            filepath.unlink()
            return None

        return {
            "archivo": str(filepath),
            "url": url,
            "tamano_bytes": size,
            "md5": md5_of_file(filepath),
        }
    except Exception as e:
        print(f"  Error descargando {url}: {e}")
        return None


def main():
    OUTPUT_TIC.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("DESCARGA DE DATOS TIC DEL INEC - RASTREO AUTOMÁTICO")
    print(f"Fecha: {timestamp}")
    print(f"Años a rastrear: {list(TIC_PAGE_URLS.keys())}")
    print("=" * 70)

    all_results = []

    for year, page_url in TIC_PAGE_URLS.items():
        print(f"\n--- Año {year} ---")
        print(f"  Página: {page_url}")
        links = find_download_links(page_url)

        if not links:
            print(f"  No se encontraron enlaces de descarga")
            all_results.append({"anio": year, "estado": "SIN_ENLACES", "pagina": page_url})
            continue

        print(f"  Encontrados {len(links)} archivos")

        csv_links = [l for l in links if "csv" in l.lower()]
        xlsx_links = [l for l in links if l.lower().endswith(".xlsx")]
        target_links = csv_links + xlsx_links if csv_links else links

        year_dir = OUTPUT_TIC / str(year)
        year_dir.mkdir(parents=True, exist_ok=True)

        year_result = {"anio": year, "pagina": page_url, "archivos": [], "enlaces_encontrados": links}

        for link in target_links:
            filename = link.split("/")[-1]
            print(f"  Descargando: {filename}")
            result = download_file(link, year_dir)
            if result:
                year_result["archivos"].append(result)
                print(f"    OK ({result['tamano_bytes']:,} bytes)")
            else:
                print(f"    FALLIDO")

        year_result["estado"] = "EXITOSO" if year_result["archivos"] else "FALLIDO"
        all_results.append(year_result)

    log_path = LOG_DIR / "descarga_inec_tic.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "fuente": "INEC - Tecnologías de la Información y Comunicación (TIC)",
            "url_base": "https://www.ecuadorencifras.gob.ec",
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "resultados_por_anio": all_results,
        }, f, ensure_ascii=False, indent=2)

    exitosos = sum(1 for r in all_results if r.get("estado") == "EXITOSO")
    total_archivos = sum(len(r.get("archivos", [])) for r in all_results)
    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Años con datos: {exitosos}/{len(TIC_PAGE_URLS)}")
    print(f"  Archivos descargados: {total_archivos}")
    print(f"  Log: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
