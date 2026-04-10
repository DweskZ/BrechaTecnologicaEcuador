"""
Limpieza específica del Excel de pobreza del INEC.
El formato tiene: filas vacías arriba, Período (mes + año en columnas separadas),
y valores de Incidencia, Brecha y Severidad.
"""

import pandas as pd
from pathlib import Path

path = Path("data/raw/inec_socioeconomico/pobreza/tabulados_pobreza_diciembre_2025/202512_Tabulados_Pobreza_EXCEL.XLSX")
PROC_DIR = Path("data/processed")
PROC_DIR.mkdir(parents=True, exist_ok=True)

SHEETS_CONFIG = {
    "1.1.1.pobre_nacional": {"tipo": "Pobreza", "area": "Nacional"},
    "1.1.2.pobre_urbana": {"tipo": "Pobreza", "area": "Urbana"},
    "1.1.3.pobre_rural": {"tipo": "Pobreza", "area": "Rural"},
    "1.2.1.extpob_nacional": {"tipo": "Pobreza Extrema", "area": "Nacional"},
    "1.2.2.extpob_urbana": {"tipo": "Pobreza Extrema", "area": "Urbana"},
    "1.2.3.extpob_rural": {"tipo": "Pobreza Extrema", "area": "Rural"},
}

all_rows = []
current_mes = None

for sheet, config in SHEETS_CONFIG.items():
    print(f"\nProcesando: {sheet} ({config['tipo']} - {config['area']})")
    df = pd.read_excel(path, sheet_name=sheet, header=None)

    current_mes = None
    for i in range(8, len(df)):
        vals = [str(v).strip() if pd.notna(v) else "" for v in df.iloc[i]]

        if vals[1] in ["Junio", "Diciembre", "Septiembre", "Marzo"]:
            current_mes = vals[1].lower()[:3]
            year_str = vals[2].replace("(2)", "").replace("(3)", "").strip()
            try:
                year = int(float(year_str))
            except:
                continue
            inc_str = vals[3].replace(",", ".").replace("-", "").strip()
            try:
                incidencia = float(inc_str)
            except:
                continue

            all_rows.append({
                "anio": year,
                "mes": current_mes,
                "tipo": config["tipo"],
                "area": config["area"],
                "indicador": "Incidencia",
                "valor": round(incidencia, 2),
            })
            continue

        year_str = vals[1].replace("(2)", "").replace("(3)", "").replace("*", "").strip()
        if not year_str:
            continue
        try:
            year = int(float(year_str))
        except:
            continue

        if year < 2000 or year > 2030:
            continue

        inc_str = vals[2].replace(",", ".").replace("-", "").strip() if len(vals) > 2 else ""
        try:
            incidencia = float(inc_str)
            all_rows.append({
                "anio": year,
                "mes": current_mes or "dic",
                "tipo": config["tipo"],
                "area": config["area"],
                "indicador": "Incidencia",
                "valor": round(incidencia, 2),
            })
        except:
            pass

if all_rows:
    df_final = pd.DataFrame(all_rows)
    df_final = df_final.sort_values(["tipo", "area", "anio", "mes"]).reset_index(drop=True)
    out_path = PROC_DIR / "inec_pobreza.csv"
    df_final.to_csv(out_path, index=False, encoding="utf-8")
    print(f"\nGuardado: {out_path}")
    print(f"Registros: {len(df_final)}")
    print(f"Tipos: {df_final['tipo'].unique()}")
    print(f"Areas: {df_final['area'].unique()}")
    print(f"Rango: {df_final['anio'].min()}-{df_final['anio'].max()}")
    print(f"\nMuestra:")
    print(df_final.head(10).to_string())
    print(f"\n...")
    print(df_final.tail(10).to_string())
else:
    print("No se extrajeron registros")
