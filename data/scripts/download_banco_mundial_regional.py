"""
Descarga automatizada de indicadores del Banco Mundial para la comparación
regional de Ecuador frente a países vecinos y el promedio de América Latina.

Fuente: World Bank Open Data - World Development Indicators
API: https://api.worldbank.org/v2/
Licencia: Creative Commons Atribución 4.0 Internacional

Países consultados: Ecuador (ECU), Colombia (COL), Perú (PER), Bolivia (BOL),
Chile (CHL) y América Latina y el Caribe - excl. altos ingresos (LAC, agregado).

Uso:
    python data/scripts/download_banco_mundial_regional.py
"""

import requests
import json
import csv
import hashlib
from datetime import datetime
from pathlib import Path

COUNTRIES = "ECU;COL;PER;BOL;CHL;LAC"
BASE_URL = f"https://api.worldbank.org/v2/country/{COUNTRIES}/indicator"
OUTPUT_DIR = Path("data/raw/banco_mundial_regional")
PROCESSED_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")
DATE_RANGE = "2000:2025"

INDICATORS = {
    "IT.NET.USER.ZS": {
        "nombre": "Individuos usando Internet (% de la población)",
        "categoria": "TIC",
    },
    "IT.CEL.SETS.P2": {
        "nombre": "Suscripciones a telefonía móvil (por cada 100 personas)",
        "categoria": "TIC",
    },
    "IT.NET.BBND.P2": {
        "nombre": "Suscripciones a banda ancha fija (por cada 100 personas)",
        "categoria": "TIC",
    },
    "NY.GDP.PCAP.CD": {
        "nombre": "PIB per cápita (USD corrientes)",
        "categoria": "Económico",
    },
}

PAISES_NOMBRE = {
    "ECU": "Ecuador",
    "COL": "Colombia",
    "PER": "Perú",
    "BOL": "Bolivia",
    "CHL": "Chile",
    "LAC": "América Latina y el Caribe",
}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def download_indicator(code: str, meta: dict) -> dict | None:
    url = f"{BASE_URL}/{code}"
    params = {"format": "json", "per_page": 1000, "date": DATE_RANGE}

    print(f"  Descargando {code} - {meta['nombre']}...")

    try:
        resp = requests.get(url, params=params, timeout=30)
        resp.raise_for_status()
    except requests.RequestException as e:
        print(f"    ERROR: {e}")
        return None

    data = resp.json()
    if len(data) < 2 or data[1] is None:
        print(f"    ADVERTENCIA: Sin datos para {code}")
        return None

    records = data[1]

    json_path = OUTPUT_DIR / f"{code}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)

    non_null = sum(1 for r in records if r.get("value") is not None)

    return {
        "codigo": code,
        "nombre": meta["nombre"],
        "categoria": meta["categoria"],
        "registros_totales": len(records),
        "registros_con_valor": non_null,
        "url_consulta": resp.url,
        "json_path": str(json_path),
        "json_md5": md5_of_file(json_path),
        "records": records,
    }


def build_processed_csv(downloaded: list[dict]):
    """Genera el CSV procesado en formato largo: pais x indicador x anio."""
    out_path = PROCESSED_DIR / "banco_mundial_regional.csv"
    with open(out_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["pais_codigo", "pais", "anio", "indicador_codigo", "indicador_nombre", "categoria", "valor"])
        for item in downloaded:
            for r in item["records"]:
                if r.get("value") is None:
                    continue
                iso3 = r.get("countryiso3code")
                pais = PAISES_NOMBRE.get(iso3, r.get("country", {}).get("value", iso3))
                writer.writerow([
                    iso3,
                    pais,
                    r.get("date"),
                    item["codigo"],
                    item["nombre"],
                    item["categoria"],
                    r.get("value"),
                ])
    print(f"\n  CSV procesado: {out_path}")
    print(f"  MD5: {md5_of_file(out_path)}")
    return out_path


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print("=" * 70)
    print("DESCARGA DE INDICADORES DEL BANCO MUNDIAL - COMPARACION REGIONAL")
    print(f"Fecha de ejecución: {timestamp}")
    print(f"Países: {COUNTRIES}")
    print(f"Rango de años: {DATE_RANGE}")
    print("=" * 70)

    log_entries = []
    downloaded = []

    for code, meta in INDICATORS.items():
        result = download_indicator(code, meta)
        if result:
            log_entries.append({k: v for k, v in result.items() if k != "records"} | {"fecha_descarga": timestamp})
            downloaded.append(result)
            print(f"    OK: {result['registros_con_valor']} valores")
        else:
            log_entries.append({"codigo": code, "nombre": meta["nombre"], "fecha_descarga": timestamp, "estado": "ERROR"})

    if downloaded:
        csv_path = build_processed_csv(downloaded)
    else:
        csv_path = None

    log_path = LOG_DIR / "descarga_banco_mundial_regional.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "api_base_url": BASE_URL,
            "paises": PAISES_NOMBRE,
            "rango_anios": DATE_RANGE,
            "licencia": "Creative Commons Atribución 4.0 Internacional",
            "csv_procesado": str(csv_path) if csv_path else None,
            "csv_md5": md5_of_file(csv_path) if csv_path else None,
            "indicadores": log_entries,
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'=' * 70}")
    print("RESUMEN")
    print(f"  Exitosos: {len(downloaded)}/{len(INDICATORS)}")
    print(f"  Log guardado en: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
