"""Reintento de descarga para indicadores que fallaron por timeout."""

import requests
import json
import csv
import hashlib
from pathlib import Path

BASE_URL = "https://api.worldbank.org/v2/country/ecu/indicator"
OUTPUT_DIR = Path("data/raw/banco_mundial")

RETRY_INDICATORS = {
    "SI.POV.DDAY": "Tasa de pobreza (< $2.15/día, % de la población)",
    "SE.ADT.LITR.ZS": "Tasa de alfabetización de adultos (% de personas de 15+ años)",
}

for code, nombre in RETRY_INDICATORS.items():
    url = f"{BASE_URL}/{code}"
    params = {"format": "json", "per_page": 500, "date": "2000:2025"}
    print(f"Reintentando {code} (timeout=60s)...")
    try:
        resp = requests.get(url, params=params, timeout=60)
        resp.raise_for_status()
        data = resp.json()
        if len(data) >= 2 and data[1]:
            records = data[1]
            json_path = OUTPUT_DIR / f"{code}.json"
            with open(json_path, "w", encoding="utf-8") as f:
                json.dump(records, f, ensure_ascii=False, indent=2)
            csv_path = OUTPUT_DIR / f"{code}.csv"
            with open(csv_path, "w", newline="", encoding="utf-8") as f:
                writer = csv.writer(f)
                writer.writerow(["anio", "valor", "indicador_codigo", "indicador_nombre", "pais"])
                for r in records:
                    writer.writerow([r.get("date"), r.get("value"), code, nombre, "Ecuador"])
            non_null = sum(1 for r in records if r.get("value") is not None)
            print(f"  OK: {non_null} valores, {len(records) - non_null} nulos")
        else:
            print(f"  Sin datos")
    except Exception as e:
        print(f"  ERROR: {e}")
