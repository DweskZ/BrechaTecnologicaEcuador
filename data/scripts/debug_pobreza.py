"""Exploración rápida del Excel de pobreza para entender su estructura."""

import pandas as pd
from pathlib import Path

path = Path("data/raw/inec_socioeconomico/pobreza/tabulados_pobreza_diciembre_2025/202512_Tabulados_Pobreza_EXCEL.XLSX")
xls = pd.ExcelFile(path)

for sheet in ["1.1.1.pobre_nacional", "1.2.1.extpob_nacional"]:
    print(f"\n=== {sheet} ===")
    df = pd.read_excel(path, sheet_name=sheet, header=None)
    for i in range(min(10, len(df))):
        vals = [str(v)[:30] if pd.notna(v) else "NaN" for v in df.iloc[i]]
        print(f"  Row {i}: {vals[:8]}")
