"""Resumen final de todos los datos procesados."""

import pandas as pd
from pathlib import Path

PROC = Path("data/processed")

print("=" * 70)
print("RESUMEN FINAL DE DATOS PROCESADOS")
print("=" * 70)

for f in sorted(PROC.glob("*.csv")):
    df = pd.read_csv(f)
    print(f"\n--- {f.name} ---")
    print(f"  Filas: {len(df):,} | Columnas: {len(df.columns)}")
    print(f"  Columnas: {list(df.columns)}")
    if "anio" in df.columns:
        print(f"  Rango años: {int(df['anio'].min())}-{int(df['anio'].max())}")
    if "indicador" in df.columns:
        print(f"  Indicadores: {df['indicador'].nunique()}")
        for ind in df["indicador"].unique():
            print(f"    - {ind}")
    if "indicador_codigo" in df.columns:
        print(f"  Indicadores: {df['indicador_codigo'].nunique()}")
    print(f"  Nulos totales: {df.isnull().sum().sum()}")
