"""
Descarga de datos TIC y socioeconómicos del INEC Ecuador.
Intenta descargar los archivos desde URLs conocidas del INEC.
Si alguna URL falla, se documenta para descarga manual.

Fuente: INEC - ecuadorencifras.gob.ec
Licencia: Creative Commons Atribución 4.0 Internacional
"""

import requests
import hashlib
import json
import os
from datetime import datetime
from pathlib import Path

OUTPUT_TIC = Path("data/raw/inec_tic")
OUTPUT_SOCIO = Path("data/raw/inec_socioeconomico")
LOG_DIR = Path("data/logs")

URLS_TIC = {
    "tabulados_tic_2025": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/202507_Tabulados_TIC.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/Tabulados_TIC_2025.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/202507_Tabulados_TIC_CSV.zip",
        ],
        "descripcion": "Tabulados TIC julio 2025",
        "destino": OUTPUT_TIC,
    },
    "bases_tic_2025_csv": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/202507_Bases_de_Datos_CSV.zip",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/202507_Base_de_Datos_CSV.zip",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2025/Bases_TIC_CSV.zip",
        ],
        "descripcion": "Bases de datos TIC 2025 en CSV",
        "destino": OUTPUT_TIC,
    },
    "tabulados_tic_2024": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2024/202407_Tabulados_TIC.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2024/Tabulados_TIC_2024.xlsx",
        ],
        "descripcion": "Tabulados TIC julio 2024",
        "destino": OUTPUT_TIC,
    },
    "tabulados_tic_2023": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2023/202307_Tabulados_TIC.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2023/Tabulados_TIC_2023.xlsx",
        ],
        "descripcion": "Tabulados TIC julio 2023",
        "destino": OUTPUT_TIC,
    },
    "tabulados_tic_2022": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2022/202207_Tabulados_TIC.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/Estadisticas_Sociales/TIC/2022/Tabulados_TIC_2022.xlsx",
        ],
        "descripcion": "Tabulados TIC julio 2022",
        "destino": OUTPUT_TIC,
    },
}

URLS_SOCIO = {
    "enemdu_pobreza_dic2025": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/POBREZA/2025/Diciembre/202512_Tabulados_pobreza.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/POBREZA/2025/Diciembre-2025/202512_Tabulados_pobreza.xlsx",
        ],
        "descripcion": "Tabulados pobreza diciembre 2025",
        "destino": OUTPUT_SOCIO,
    },
    "enemdu_empleo_dic2025": {
        "urls": [
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre/202512_Tabulados_empleo.xlsx",
            "https://www.ecuadorencifras.gob.ec/documentos/web-inec/EMPLEO/2025/Diciembre/202512_Marco_Oficial.xlsx",
        ],
        "descripcion": "Tabulados empleo diciembre 2025",
        "destino": OUTPUT_SOCIO,
    },
}

ALL_URLS = {**URLS_TIC, **URLS_SOCIO}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def try_download(name: str, config: dict) -> dict:
    config["destino"].mkdir(parents=True, exist_ok=True)
    result = {
        "nombre": name,
        "descripcion": config["descripcion"],
        "estado": "FALLIDO",
        "urls_intentadas": [],
    }

    for url in config["urls"]:
        print(f"  Probando: {url}")
        result["urls_intentadas"].append(url)
        try:
            resp = requests.get(url, timeout=30, stream=True, allow_redirects=True)
            if resp.status_code == 200:
                content_type = resp.headers.get("Content-Type", "")
                if "text/html" in content_type:
                    print(f"    Devolvió HTML (probablemente página de error)")
                    continue

                filename = url.split("/")[-1]
                filepath = config["destino"] / filename
                with open(filepath, "wb") as f:
                    for chunk in resp.iter_content(chunk_size=8192):
                        f.write(chunk)

                file_size = filepath.stat().st_size
                if file_size < 1000:
                    print(f"    Archivo muy pequeño ({file_size} bytes), probablemente error")
                    filepath.unlink()
                    continue

                result["estado"] = "EXITOSO"
                result["url_exitosa"] = url
                result["archivo"] = str(filepath)
                result["tamano_bytes"] = file_size
                result["md5"] = md5_of_file(filepath)
                print(f"    DESCARGADO: {filepath} ({file_size:,} bytes)")
                return result
            else:
                print(f"    HTTP {resp.status_code}")
        except requests.RequestException as e:
            print(f"    Error: {e}")

    print(f"    FALLIDO: Ninguna URL funcionó para {name}")
    return result


def main():
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("DESCARGA DE DATOS INEC - ENEMDU TIC Y SOCIOECONÓMICOS")
    print(f"Fecha: {timestamp}")
    print(f"Datasets a intentar: {len(ALL_URLS)}")
    print("=" * 70)

    results = []
    exitosos = 0
    fallidos = 0

    for name, config in ALL_URLS.items():
        print(f"\n[{name}] {config['descripcion']}")
        result = try_download(name, config)
        result["fecha_intento"] = timestamp
        results.append(result)
        if result["estado"] == "EXITOSO":
            exitosos += 1
        else:
            fallidos += 1

    log_path = LOG_DIR / "descarga_inec.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "fuente": "INEC - ecuadorencifras.gob.ec",
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "resultados": results,
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Exitosos: {exitosos}/{len(ALL_URLS)}")
    print(f"  Fallidos: {fallidos}/{len(ALL_URLS)}")
    print(f"  Log: {log_path}")

    if fallidos > 0:
        print(f"\n  DESCARGA MANUAL NECESARIA para {fallidos} dataset(s):")
        for r in results:
            if r["estado"] == "FALLIDO":
                print(f"    - {r['descripcion']}")
        print(f"\n  Visita: https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic")
        print(f"  Y descarga los archivos CSV/Excel en: data/raw/inec_tic/")

    print("=" * 70)


if __name__ == "__main__":
    main()
