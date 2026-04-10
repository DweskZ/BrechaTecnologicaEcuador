"""
Exploración profunda de los datos descargados.
Lee cada CSV/Excel clave y muestra: columnas, tipos, filas, valores nulos, primeras filas.
"""

import pandas as pd
from pathlib import Path
import warnings
warnings.filterwarnings("ignore")

RAW_DIR = Path("data/raw")

def explore_csv(filepath, label, sep=",", encoding="utf-8"):
    print(f"\n{'='*70}")
    print(f"ARCHIVO: {label}")
    print(f"Ruta: {filepath}")
    try:
        for enc in [encoding, "latin-1", "utf-8-sig", "cp1252"]:
            try:
                df = pd.read_csv(filepath, sep=sep, encoding=enc, low_memory=False)
                break
            except (UnicodeDecodeError, pd.errors.ParserError):
                continue
        else:
            print("  ERROR: No se pudo leer con ninguna codificación")
            return

        print(f"Filas: {len(df):,} | Columnas: {len(df.columns)}")
        print(f"\nColumnas y tipos:")
        for col in df.columns:
            nulls = df[col].isnull().sum()
            pct = nulls / len(df) * 100
            print(f"  {col:40s} {str(df[col].dtype):10s} nulls={nulls} ({pct:.1f}%)")
        print(f"\nPrimeras 3 filas:")
        print(df.head(3).to_string())
        print(f"\nÚltimas 2 filas:")
        print(df.tail(2).to_string())
        return df
    except Exception as e:
        print(f"  ERROR: {e}")
        return None


def explore_excel(filepath, label, sheet=0):
    print(f"\n{'='*70}")
    print(f"ARCHIVO EXCEL: {label}")
    print(f"Ruta: {filepath}")
    try:
        xls = pd.ExcelFile(filepath)
        print(f"Hojas: {xls.sheet_names}")
        df = pd.read_excel(filepath, sheet_name=sheet)
        print(f"Hoja '{xls.sheet_names[sheet] if isinstance(sheet, int) else sheet}': {len(df)} filas x {len(df.columns)} cols")
        print(f"\nColumnas:")
        for col in df.columns:
            print(f"  {col}")
        print(f"\nPrimeras 5 filas:")
        print(df.head(5).to_string())
        return df
    except Exception as e:
        print(f"  ERROR: {e}")
        return None


print("=" * 70)
print("EXPLORACIÓN DE DATOS DESCARGADOS")
print("=" * 70)

# === BANCO MUNDIAL ===
print("\n\n>>> SECCIÓN 1: BANCO MUNDIAL <<<")
explore_csv(RAW_DIR / "banco_mundial/ecuador_indicadores_banco_mundial.csv",
            "Banco Mundial - Consolidado")

explore_csv(RAW_DIR / "banco_mundial/IT.NET.USER.ZS.csv",
            "Banco Mundial - Uso de Internet")

# === INEC TIC 2025 ===
print("\n\n>>> SECCIÓN 2: INEC TIC <<<")

tic_2025_bases = RAW_DIR / "inec_tic/2025/2_BDD_DATOS_ABIERTOS_ENEMDU_TICS_2025_07_CSV"
if tic_2025_bases.exists():
    for f in sorted(tic_2025_bases.glob("*.csv")):
        explore_csv(f, f"TIC 2025 BDD - {f.name}")

tic_2025_tabs = RAW_DIR / "inec_tic/2025/202507_Tabulados_TICs_CSV"
if tic_2025_tabs.exists():
    for f in sorted(tic_2025_tabs.glob("*.csv")):
        if f.stat().st_size > 100:
            explore_csv(f, f"TIC 2025 Tabulados - {f.name}", sep=";")

# === INEC TIC 2022 (para comparar estructura antigua) ===
tic_2022_bases = RAW_DIR / "inec_tic/2022/2_BDD_DATOS_ABIERTOS_ENEMDU_TICS_2022_07_CSV"
if tic_2022_bases.exists():
    for f in sorted(tic_2022_bases.glob("*.csv")):
        explore_csv(f, f"TIC 2022 BDD - {f.name}")

# === INEC EMPLEO DIC 2025 ===
print("\n\n>>> SECCIÓN 3: INEC SOCIOECONÓMICO <<<")

empleo_tabs_dir = RAW_DIR / "inec_socioeconomico/empleo_dic2025/202512_Tabulados_Mercado_Laboral_CSV"
if empleo_tabs_dir.exists():
    for f in sorted(empleo_tabs_dir.glob("*.csv"))[:3]:
        explore_csv(f, f"Empleo Dic2025 - {f.name}", sep=";")

# === INEC POBREZA ===
pobreza_tabs = RAW_DIR / "inec_socioeconomico/pobreza/tabulados_pobreza_diciembre_2025"
if pobreza_tabs.exists():
    for f in sorted(pobreza_tabs.rglob("*.csv"))[:3]:
        explore_csv(f, f"Pobreza Dic2025 - {f.name}", sep=";")
    for f in sorted(pobreza_tabs.rglob("*.XLSX"))[:1]:
        explore_excel(f, f"Pobreza Dic2025 - {f.name}")
