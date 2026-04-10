"""
Descarga de datos socioeconómicos del INEC (pobreza y empleo).
Rastreo automático de las páginas del INEC para encontrar enlaces de descarga.
"""

import requests
import re
import hashlib
import json
from datetime import datetime
from pathlib import Path

OUTPUT_DIR = Path("data/raw/inec_socioeconomico")
LOG_DIR = Path("data/logs")

PAGES = {
    "pobreza_dic2025": {
        "url": "https://www.ecuadorencifras.gob.ec/pobreza-diciembre-2025/",
        "alt_urls": [
            "https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos-diciembre-2025/",
        ],
        "descripcion": "Indicadores de pobreza diciembre 2025",
    },
    "pobreza_dic2024": {
        "url": "https://www.ecuadorencifras.gob.ec/pobreza-diciembre-2024/",
        "alt_urls": [
            "https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos-diciembre-2024/",
        ],
        "descripcion": "Indicadores de pobreza diciembre 2024",
    },
    "pobreza_dic2023": {
        "url": "https://www.ecuadorencifras.gob.ec/pobreza-diciembre-2023/",
        "alt_urls": [
            "https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos-diciembre-2023/",
        ],
        "descripcion": "Indicadores de pobreza diciembre 2023",
    },
    "empleo_dic2025": {
        "url": "https://www.ecuadorencifras.gob.ec/empleo-diciembre-2025/",
        "alt_urls": [],
        "descripcion": "Indicadores de empleo diciembre 2025",
    },
    "empleo_dic2024": {
        "url": "https://www.ecuadorencifras.gob.ec/empleo-diciembre-2024/",
        "alt_urls": [],
        "descripcion": "Indicadores de empleo diciembre 2024",
    },
    "empleo_dic2023": {
        "url": "https://www.ecuadorencifras.gob.ec/empleo-diciembre-2023/",
        "alt_urls": [],
        "descripcion": "Indicadores de empleo diciembre 2023",
    },
    "enemdu_trim1_2025": {
        "url": "https://www.ecuadorencifras.gob.ec/enemdu-i-trimestre-de-2025/",
        "alt_urls": [],
        "descripcion": "ENEMDU I Trimestre 2025 (datos trimestrales completos)",
    },
}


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
            r'href="([^"]*\.(?:xlsx|csv|zip|sav|rar|pdf)[^"]*)"',
        ]
        found = set()
        for pat in patterns:
            found.update(re.findall(pat, resp.text, re.IGNORECASE))
        return [l for l in sorted(found) if "ecuadorencifras" in l and ("xlsx" in l.lower() or "csv" in l.lower() or "zip" in l.lower())]
    except Exception as e:
        print(f"  Error: {e}")
        return []


def download_file(url: str, dest_dir: Path) -> dict | None:
    try:
        resp = requests.get(url, timeout=60, stream=True)
        if resp.status_code != 200:
            return None
        if "text/html" in resp.headers.get("Content-Type", ""):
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
        return {"archivo": str(filepath), "url": url, "tamano_bytes": size, "md5": md5_of_file(filepath)}
    except Exception as e:
        print(f"  Error: {e}")
        return None


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("DESCARGA DE DATOS SOCIOECONÓMICOS DEL INEC")
    print(f"Fecha: {timestamp}")
    print("=" * 70)

    all_results = []
    total_files = 0

    for name, config in PAGES.items():
        print(f"\n[{name}] {config['descripcion']}")

        links = []
        tried_url = config["url"]
        links = find_download_links(config["url"])
        if not links:
            for alt in config.get("alt_urls", []):
                links = find_download_links(alt)
                if links:
                    tried_url = alt
                    break

        if not links:
            print(f"  Sin enlaces de descarga")
            all_results.append({"nombre": name, "estado": "SIN_ENLACES", "pagina": tried_url})
            continue

        print(f"  {len(links)} archivos encontrados")
        result_entry = {"nombre": name, "pagina": tried_url, "archivos": []}

        subdir = OUTPUT_DIR / name
        subdir.mkdir(parents=True, exist_ok=True)

        for link in links:
            filename = link.split("/")[-1]
            print(f"  Descargando: {filename}")
            dl = download_file(link, subdir)
            if dl:
                result_entry["archivos"].append(dl)
                total_files += 1
                print(f"    OK ({dl['tamano_bytes']:,} bytes)")
            else:
                print(f"    FALLIDO")

        result_entry["estado"] = "EXITOSO" if result_entry["archivos"] else "FALLIDO"
        all_results.append(result_entry)

    log_path = LOG_DIR / "descarga_inec_socioeconomico.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "fuente": "INEC - Indicadores socioeconómicos (pobreza, empleo)",
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "resultados": all_results,
        }, f, ensure_ascii=False, indent=2)

    exitosos = sum(1 for r in all_results if r.get("estado") == "EXITOSO")
    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Datasets con datos: {exitosos}/{len(PAGES)}")
    print(f"  Archivos descargados: {total_files}")
    print(f"  Log: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
