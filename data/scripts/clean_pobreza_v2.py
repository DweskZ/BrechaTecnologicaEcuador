"""
Limpieza del Excel de pobreza - versión corregida.
Formato: col1=mes (solo aparece cuando cambia), col2=año, col3=incidencia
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

for sheet, config in SHEETS_CONFIG.items():
    print(f"\nProcesando: {sheet} ({config['tipo']} - {config['area']})")
    df = pd.read_excel(path, sheet_name=sheet, header=None)

    current_mes = "dic"

    for i in range(8, len(df)):
        raw = [v for v in df.iloc[i]]
        vals = [str(v).strip() if pd.notna(v) else "" for v in raw]

        if vals[1] in ["Junio", "Diciembre", "Septiembre", "Marzo"]:
            current_mes = vals[1].lower()[:3]

        year = None
        incidencia = None

        for j in range(1, min(4, len(vals))):
            cleaned = vals[j].replace("(2)", "").replace("(3)", "").replace("*", "").strip()
            if not cleaned or cleaned == "-":
                continue
            try:
                num = float(cleaned)
                if 2000 <= num <= 2030:
                    year = int(num)
                elif 0 < num < 100 and year is None and incidencia is None:
                    pass
                elif year is not None and incidencia is None:
                    incidencia = num
                elif year is None and 0 < num < 100:
                    pass
            except ValueError:
                continue

        for j in range(1, min(5, len(raw))):
            val = raw[j]
            if pd.notna(val):
                try:
                    num = float(val)
                    if 2000 <= num <= 2030 and year is None:
                        year = int(num)
                    elif year is not None and incidencia is None and 0 < num < 100:
                        incidencia = num
                except (ValueError, TypeError):
                    pass

        if year and incidencia is not None:
            all_rows.append({
                "anio": year,
                "mes": current_mes,
                "tipo": config["tipo"],
                "area": config["area"],
                "indicador": "Incidencia",
                "valor": round(incidencia, 2),
            })

    print(f"  Filas extraídas hasta ahora: {len(all_rows)}")

if all_rows:
    df_final = pd.DataFrame(all_rows)
    df_final = df_final.sort_values(["tipo", "area", "anio"]).reset_index(drop=True)
    out_path = PROC_DIR / "inec_pobreza.csv"
    df_final.to_csv(out_path, index=False, encoding="utf-8")
    print(f"\nGuardado: {out_path}")
    print(f"Registros: {len(df_final)}")
    print(f"Rango: {df_final['anio'].min()}-{df_final['anio'].max()}")

    for tipo in df_final["tipo"].unique():
        for area in df_final["area"].unique():
            sub = df_final[(df_final["tipo"] == tipo) & (df_final["area"] == area)]
            if len(sub) > 0:
                print(f"\n  {tipo} - {area}: {len(sub)} registros ({sub['anio'].min()}-{sub['anio'].max()})")
                print(f"    Últimos 3: {sub.tail(3)[['anio','valor']].to_dict('records')}")
