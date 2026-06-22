"""
Descarga automatizada de indicadores del Banco Mundial para Ecuador.
Fuente: World Bank Open Data - World Development Indicators
API: https://api.worldbank.org/v2/
Licencia: Creative Commons Atribución 4.0 Internacional

Uso:
    python data/scripts/download_banco_mundial.py
"""

import requests
import json
import csv
import hashlib
import time
from datetime import datetime
from pathlib import Path

BASE_URL = "https://api.worldbank.org/v2/country/ecu/indicator"
OUTPUT_DIR = Path("data/raw/banco_mundial")
LOG_DIR = Path("data/logs")
DATE_RANGE = "2000:2025"

INDICATORS = {
    "IT.NET.USER.ZS": {
        "nombre": "Individuos usando Internet (% de la población)",
        "categoria": "TIC",
        "fuente_original": "International Telecommunication Union (ITU)",
    },
    "IT.CEL.SETS.P2": {
        "nombre": "Suscripciones a telefonía móvil (por cada 100 personas)",
        "categoria": "TIC",
        "fuente_original": "International Telecommunication Union (ITU)",
    },
    "IT.NET.BBND.P2": {
        "nombre": "Suscripciones a banda ancha fija (por cada 100 personas)",
        "categoria": "TIC",
        "fuente_original": "International Telecommunication Union (ITU)",
    },
    "NY.GDP.PCAP.CD": {
        "nombre": "PIB per cápita (USD corrientes)",
        "categoria": "Económico",
        "fuente_original": "World Bank national accounts data",
    },
    "SI.POV.DDAY": {
        "nombre": "Tasa de pobreza (< $2.15/día, % de la población)",
        "categoria": "Socioeconómico",
        "fuente_original": "World Bank, Development Research Group",
    },
    "SE.ADT.LITR.ZS": {
        "nombre": "Tasa de alfabetización de adultos (% de personas de 15+ años)",
        "categoria": "Educación",
        "fuente_original": "UNESCO Institute for Statistics",
    },
    "SE.XPD.TOTL.GD.ZS": {
        "nombre": "Gasto público en educación (% del PIB)",
        "categoria": "Educación",
        "fuente_original": "UNESCO Institute for Statistics",
    },
    "SL.UEM.TOTL.ZS": {
        "nombre": "Desempleo total (% de la fuerza laboral, estimación OIT)",
        "categoria": "Laboral",
        "fuente_original": "International Labour Organization (ILO)",
    },
    "SP.URB.TOTL.IN.ZS": {
        "nombre": "Población urbana (% del total)",
        "categoria": "Demográfico",
        "fuente_original": "United Nations Population Division",
    },
}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def download_indicator(code: str, meta: dict, attempts: int = 3) -> dict | None:
    url = f"{BASE_URL}/{code}"
    params = {
        "format": "json",
        "per_page": 500,
        "date": DATE_RANGE,
    }

    print(f"  Descargando {code} - {meta['nombre']}...")

    last_error = None
    resp = None
    for attempt in range(1, attempts + 1):
        try:
            resp = requests.get(url, params=params, timeout=60)
            resp.raise_for_status()
            break
        except requests.RequestException as e:
            last_error = e
            print(f"    Intento {attempt}/{attempts} fallido: {e}")
            if attempt < attempts:
                time.sleep(2 * attempt)
    else:
        print(f"    ERROR: {last_error}")
        return None

    data = resp.json()

    if len(data) < 2 or data[1] is None:
        print(f"    ADVERTENCIA: Sin datos para {code}")
        return None

    records = data[1]

    json_path = OUTPUT_DIR / f"{code}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)

    csv_path = OUTPUT_DIR / f"{code}.csv"
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["anio", "valor", "indicador_codigo", "indicador_nombre", "pais"])
        for r in records:
            writer.writerow([
                r.get("date"),
                r.get("value"),
                code,
                meta["nombre"],
                "Ecuador",
            ])

    non_null = sum(1 for r in records if r.get("value") is not None)

    return {
        "codigo": code,
        "nombre": meta["nombre"],
        "categoria": meta["categoria"],
        "fuente_original": meta["fuente_original"],
        "registros_totales": len(records),
        "registros_con_valor": non_null,
        "registros_nulos": len(records) - non_null,
        "rango_anios": f"{records[-1]['date']}-{records[0]['date']}",
        "url_consulta": resp.url,
        "json_path": str(json_path),
        "csv_path": str(csv_path),
        "json_md5": md5_of_file(json_path),
        "csv_md5": md5_of_file(csv_path),
        "estado": "OK",
    }


def build_combined_csv(indicators_downloaded: list[str]):
    """Genera un CSV consolidado con todos los indicadores en formato largo."""
    combined_path = OUTPUT_DIR / "ecuador_indicadores_banco_mundial.csv"
    with open(combined_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["anio", "indicador_codigo", "indicador_nombre", "categoria", "valor"])
        for code in indicators_downloaded:
            csv_path = OUTPUT_DIR / f"{code}.csv"
            if not csv_path.exists():
                continue
            meta = INDICATORS[code]
            with open(csv_path, "r", encoding="utf-8") as src:
                reader = csv.DictReader(src)
                for row in reader:
                    writer.writerow([
                        row["anio"],
                        code,
                        meta["nombre"],
                        meta["categoria"],
                        row["valor"],
                    ])
    print(f"\n  CSV consolidado: {combined_path}")
    print(f"  MD5: {md5_of_file(combined_path)}")
    return combined_path


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print("=" * 70)
    print("DESCARGA DE INDICADORES DEL BANCO MUNDIAL PARA ECUADOR")
    print(f"Fecha de ejecución: {timestamp}")
    print(f"Rango de años: {DATE_RANGE}")
    print(f"Indicadores a descargar: {len(INDICATORS)}")
    print("=" * 70)

    log_entries = []
    downloaded = []

    for code, meta in INDICATORS.items():
        result = download_indicator(code, meta)
        if result:
            result["fecha_descarga"] = timestamp
            log_entries.append(result)
            downloaded.append(code)
            print(f"    OK: {result['registros_con_valor']} valores, {result['registros_nulos']} nulos")
        else:
            log_entries.append({
                "codigo": code,
                "nombre": meta["nombre"],
                "fecha_descarga": timestamp,
                "estado": "ERROR",
            })

    if downloaded:
        build_combined_csv(downloaded)

    log_path = LOG_DIR / "descarga_banco_mundial.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "api_base_url": BASE_URL,
            "pais": "Ecuador (ECU)",
            "rango_anios": DATE_RANGE,
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "indicadores": log_entries,
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Exitosos: {len(downloaded)}/{len(INDICATORS)}")
    print(f"  Log guardado en: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
