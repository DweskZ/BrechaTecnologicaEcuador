"""
Descarga las proyecciones del World Economic Outlook (WEO) del FMI para
Ecuador, usadas como referencia externa para validar las proyecciones
propias del sistema (Capítulo V).

Fuente: API pública DataMapper del FMI
(https://www.imf.org/external/datamapper/api/v1/). El indicador NGDPDPC
es el PIB per cápita a precios corrientes (USD), la misma magnitud que el
indicador NY.GDP.PCAP.CD del Banco Mundial que proyecta el sistema.

Salida: data/processed/fmi_weo_ecuador.csv y log en data/logs/.

Uso:
    python data/scripts/download_fmi_weo.py
"""

from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import pandas as pd
import requests

PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")

API = "https://www.imf.org/external/datamapper/api/v1"
PAIS = "ECU"
INDICADORES = {
    "NGDPDPC": "PIB per cápita, precios corrientes (USD)",
}
ANIO_MIN = 2015


def descargar() -> None:
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    meta = requests.get(f"{API}/indicators", timeout=60).json()["indicators"]

    filas = []
    fuentes = {}
    for codigo, nombre in INDICADORES.items():
        info = meta.get(codigo, {})
        fuentes[codigo] = {
            "fuente": info.get("source", "").strip(),
            "unidad": info.get("unit", "").strip(),
            "ultima_modificacion": info.get("last-modified"),
        }
        data = requests.get(f"{API}/{codigo}/{PAIS}", timeout=60).json()
        valores = data["values"][codigo][PAIS]
        for anio_str, valor in sorted(valores.items(), key=lambda kv: int(kv[0])):
            anio = int(anio_str)
            if anio < ANIO_MIN:
                continue
            filas.append({
                "indicador_codigo": codigo,
                "indicador_nombre": nombre,
                "pais": PAIS,
                "anio": anio,
                "valor": round(float(valor), 2),
                "fuente": fuentes[codigo]["fuente"],
            })

    df = pd.DataFrame(filas)
    out_path = PROC_DIR / "fmi_weo_ecuador.csv"
    df.to_csv(out_path, index=False, encoding="utf-8")

    log = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "api": API,
        "pais": PAIS,
        "indicadores": fuentes,
        "filas": len(df),
        "rango": f"{int(df['anio'].min())}-{int(df['anio'].max())}",
        "salida": str(out_path),
    }
    with open(LOG_DIR / "descarga_fmi_weo.json", "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)

    print(f"OK -> {out_path} ({len(df)} filas, {log['rango']})")
    for codigo, info in fuentes.items():
        print(f"  {codigo}: {info['fuente']}")


if __name__ == "__main__":
    descargar()
