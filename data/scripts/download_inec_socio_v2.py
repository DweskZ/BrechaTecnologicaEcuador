"""
Descarga de datos socioeconómicos del INEC con URLs verificadas.
"""

import requests
import hashlib
import json
from datetime import datetime
from pathlib import Path

OUTPUT_DIR = Path("data/raw/inec_socioeconomico")
LOG_DIR = Path("data/logs")

FILES_TO_DOWNLOAD = {
    "pobreza": {
        "tabulados_pobreza_dic2025": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/POBREZA/2025/Diciembre/tabulados_pobreza_diciembre_2025.zip",
        "bases_enemdu_pobreza_dic2025": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/POBREZA/2025/Diciembre/Bases_de_Datos_ENEMDU_diciembre_2025.zip",
    },
    "empleo_dic2025": {
        "tabulados_empleo_excel": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Tabulados_Mercado_Laboral_EXCEL.xlsx",
        "tabulados_empleo_csv": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Tabulados_Mercado_Laboral_CSV.zip",
        "bases_enemdu_csv": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre_2025/2_BDD_DATOS_ABIERTOS_ENEMDU_2025_12_CSV.zip",
        "diccionario_variables": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre_2025/202512_Diccionario_de_variables_ENEMDU.zip",
    },
    "empleo_feb2026": {
        "tabulados_empleo_excel": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2026/Febrero_2026/202602_Tabulados_Mercado_Laboral_EXCEL.xlsx",
        "tabulados_empleo_csv": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2026/Febrero_2026/202602_Tabulados_Mercado_Laboral_CSV.zip",
        "bases_enemdu_csv": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2026/Febrero_2026/2_BDD_DATOS_ABIERTOS_ENEMDU_2026_02_CSV.zip",
        "diccionario_variables": "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2026/Febrero_2026/202602_Diccionario_de_variables_ENEMDU.zip",
    },
}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def download(url: str, dest_dir: Path) -> dict | None:
    try:
        resp = requests.get(url, timeout=120, stream=True)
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
        print(f"    Error: {e}")
        return None


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("DESCARGA DE DATOS SOCIOECONÓMICOS - INEC ECUADOR")
    print(f"Fecha: {timestamp}")
    print("=" * 70)

    all_results = []
    total_ok = 0
    total_fail = 0

    for category, files in FILES_TO_DOWNLOAD.items():
        cat_dir = OUTPUT_DIR / category
        cat_dir.mkdir(parents=True, exist_ok=True)
        print(f"\n--- {category} ---")

        for name, url in files.items():
            filename = url.split("/")[-1]
            print(f"  [{name}] {filename}")
            result = download(url, cat_dir)
            if result:
                result["nombre"] = name
                result["categoria"] = category
                all_results.append(result)
                total_ok += 1
                print(f"    OK ({result['tamano_bytes']:,} bytes)")
            else:
                all_results.append({"nombre": name, "categoria": category, "url": url, "estado": "FALLIDO"})
                total_fail += 1
                print(f"    FALLIDO")

    log_path = LOG_DIR / "descarga_inec_socioeconomico.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "fuente": "INEC - Indicadores socioeconómicos (pobreza, empleo) - ENEMDU",
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "archivos": all_results,
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Descargados: {total_ok}/{total_ok + total_fail}")
    print(f"  Fallidos: {total_fail}")
    print(f"  Log: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
