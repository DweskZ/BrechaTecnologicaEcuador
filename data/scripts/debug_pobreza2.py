"""Explorar más filas del Excel de pobreza."""

import pandas as pd
from pathlib import Path

path = Path("data/raw/inec_socioeconomico/pobreza/tabulados_pobreza_diciembre_2025/202512_Tabulados_Pobreza_EXCEL.XLSX")

sheets_to_check = [
    ("1.1.1.pobre_nacional", "Pobreza Nacional"),
    ("1.1.2.pobre_urbana", "Pobreza Urbana"),
    ("1.1.3.pobre_rural", "Pobreza Rural"),
    ("1.2.1.extpob_nacional", "Pobreza Extrema Nacional"),
]

for sheet, label in sheets_to_check:
    print(f"\n=== {label} ({sheet}) ===")
    df = pd.read_excel(path, sheet_name=sheet, header=None)
    for i in range(8, min(20, len(df))):
        vals = [str(v)[:25] if pd.notna(v) else "" for v in df.iloc[i]]
        non_empty = [v for v in vals if v.strip()]
        if non_empty:
            print(f"  Row {i}: {non_empty}")
    print(f"  ... total rows: {len(df)}")
