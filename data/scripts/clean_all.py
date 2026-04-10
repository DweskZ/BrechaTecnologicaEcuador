"""
Limpieza y transformación de todos los datos descargados.
Genera archivos limpios y normalizados en data/processed/.

Basado en la exploración de los datos reales:
- INEC CSV usa ';' como separador y ',' como decimal
- Los tabulados TIC tienen headers en filas 1-3
- Las BDD del INEC TIC son microdatos con ';' como separador
- El Banco Mundial está en formato largo, solo necesita filtrar nulos
"""

import pandas as pd
import json
import hashlib
from pathlib import Path
from datetime import datetime
import warnings
warnings.filterwarnings("ignore")

RAW_DIR = Path("data/raw")
PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")


def save_csv(df: pd.DataFrame, path: Path, label: str):
    path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(path, index=False, encoding="utf-8")
    print(f"  Guardado: {path} ({len(df)} filas x {len(df.columns)} cols)")


# ============================================================
# 1. BANCO MUNDIAL
# ============================================================
def clean_banco_mundial():
    print("\n" + "=" * 70)
    print("1. LIMPIANDO DATOS DEL BANCO MUNDIAL")
    print("=" * 70)

    src = RAW_DIR / "banco_mundial/ecuador_indicadores_banco_mundial.csv"
    df = pd.read_csv(src)
    print(f"  Original: {len(df)} filas, {df['valor'].isna().sum()} nulos")

    df_clean = df.dropna(subset=["valor"]).copy()
    df_clean["anio"] = df_clean["anio"].astype(int)
    df_clean["valor"] = df_clean["valor"].astype(float).round(4)
    df_clean = df_clean.sort_values(["indicador_codigo", "anio"]).reset_index(drop=True)

    save_csv(df_clean, PROC_DIR / "banco_mundial_indicadores.csv", "Banco Mundial limpio")

    pivot = df_clean.pivot_table(index="anio", columns="indicador_codigo", values="valor")
    pivot = pivot.sort_index()
    save_csv(pivot.reset_index(), PROC_DIR / "banco_mundial_pivot.csv", "Banco Mundial pivoteado")

    return df_clean


# ============================================================
# 2. INEC TIC - Series históricas
# ============================================================
def clean_inec_tic_series():
    print("\n" + "=" * 70)
    print("2. LIMPIANDO SERIES TIC DEL INEC")
    print("=" * 70)

    csv_series = RAW_DIR / "inec_tic/2025/202507_Tabulados_TICs_CSV/3. Series.csv"
    if not csv_series.exists():
        print("  Archivo de series no encontrado")
        return None

    df = None
    for enc in ["utf-8", "latin-1", "cp1252", "utf-8-sig"]:
        try:
            df = pd.read_csv(csv_series, sep=";", header=None, encoding=enc)
            break
        except:
            continue

    if df is None:
        print("  No se pudo leer el archivo")
        return None

    print(f"  Original: {df.shape}")

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if vals[0] != "ENEMDU":
            continue

        indicador = vals[1]
        try:
            year_val = float(vals[2]) if vals[2] else None
        except ValueError:
            continue

        if year_val is None or year_val < 2000 or year_val > 2030:
            continue

        for col_idx, area in [(3, "Total"), (4, "Urbana"), (5, "Rural")]:
            if col_idx < len(vals) and vals[col_idx]:
                try:
                    val = float(vals[col_idx].replace(",", "."))
                    rows.append({
                        "indicador": indicador,
                        "anio": int(year_val),
                        "area": area,
                        "valor": round(val, 2),
                        "fuente": "INEC-ENEMDU-TIC",
                    })
                except ValueError:
                    pass

    if rows:
        df_series = pd.DataFrame(rows)
        df_series = df_series.sort_values(["indicador", "anio", "area"]).reset_index(drop=True)
        save_csv(df_series, PROC_DIR / "inec_tic_series.csv", "Series TIC")
        print(f"  Registros: {len(df_series)}, Indicadores: {df_series['indicador'].nunique()}")
        print(f"  Rango: {df_series['anio'].min()}-{df_series['anio'].max()}")
        return df_series

    return None


# ============================================================
# 3. INEC TIC - Porcentajes por categoría
# ============================================================
def clean_inec_tic_percentages():
    print("\n" + "=" * 70)
    print("3. LIMPIANDO TABULADOS TIC (PORCENTAJES)")
    print("=" * 70)

    csv_pct = RAW_DIR / "inec_tic/2025/202507_Tabulados_TICs_CSV/2. Porcentaje.csv"
    if not csv_pct.exists():
        print("  Archivo no encontrado")
        return None

    df = None
    for enc in ["utf-8", "latin-1", "cp1252", "utf-8-sig"]:
        try:
            df = pd.read_csv(csv_pct, sep=";", header=None, encoding=enc)
            break
        except:
            continue

    if df is None:
        return None

    categories = ["Total", "Urbana", "Rural", "Hombre", "Mujer",
                   "Quintil 1", "Quintil 2", "Quintil 3", "Quintil 4", "Quintil 5",
                   "Ninguno", "Educacion Basica", "Educacion Media / Bachillerato", "Superior",
                   "Indigena", "Afroecuatoriano", "Montubio", "Mestizo"]

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if vals[0] != "ENEMDU":
            continue

        periodo = vals[1]
        indicador = vals[2]
        for i, cat in enumerate(categories):
            col_idx = i + 3
            if col_idx < len(vals) and vals[col_idx]:
                try:
                    val = float(vals[col_idx].replace(",", "."))
                    cat_tipo = (
                        "Nacional" if cat == "Total" else
                        "Area" if cat in ["Urbana", "Rural"] else
                        "Sexo" if cat in ["Hombre", "Mujer"] else
                        "Quintil" if "Quintil" in cat else
                        "Educacion" if cat in ["Ninguno", "Educacion Basica", "Educacion Media / Bachillerato", "Superior"] else
                        "Etnia"
                    )
                    rows.append({
                        "periodo": periodo,
                        "indicador": indicador,
                        "categoria_tipo": cat_tipo,
                        "categoria_valor": cat,
                        "valor": round(val, 2),
                    })
                except ValueError:
                    pass

    if rows:
        df_pct = pd.DataFrame(rows)
        save_csv(df_pct, PROC_DIR / "inec_tic_porcentajes_2025.csv", "Porcentajes TIC 2025")
        print(f"  Registros: {len(df_pct)}, Indicadores: {df_pct['indicador'].nunique()}")
        return df_pct

    return None


# ============================================================
# 4. INEC EMPLEO - Tasas laborales
# ============================================================
def clean_inec_empleo():
    print("\n" + "=" * 70)
    print("4. LIMPIANDO DATOS DE EMPLEO")
    print("=" * 70)

    tasas_file = RAW_DIR / "inec_socioeconomico/empleo_dic2025/202512_Tabulados_Mercado_Laboral_CSV/2. Tasas.csv"
    if not tasas_file.exists():
        print("  Archivo no encontrado")
        return None

    df = None
    for enc in ["utf-8", "latin-1", "cp1252", "utf-8-sig"]:
        try:
            df = pd.read_csv(tasas_file, sep=";", header=None, encoding=enc)
            break
        except:
            continue

    if df is None:
        return None

    print(f"  Original: {df.shape}")

    month_map = {
        "ene": 1, "feb": 2, "mar": 3, "abr": 4,
        "may": 5, "jun": 6, "jul": 7, "ago": 8,
        "sep": 9, "oct": 10, "nov": 11, "dic": 12,
    }

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if not vals[0].startswith("ENEMDU"):
            continue

        periodo = vals[1]
        indicador = vals[2]

        parts = periodo.split("-")
        if len(parts) != 2:
            continue
        mes = month_map.get(parts[0].lower())
        anio_str = parts[1]
        if not mes or not anio_str:
            continue
        anio = int(anio_str)
        if anio < 100:
            anio += 2000

        for col_idx, desag in [(3, "Total"), (4, "Urbana"), (5, "Rural"), (6, "Hombre"), (7, "Mujer")]:
            if col_idx < len(vals) and vals[col_idx]:
                try:
                    val = float(vals[col_idx].replace(",", "."))
                    rows.append({
                        "anio": anio,
                        "mes": mes,
                        "periodo": periodo,
                        "indicador": indicador,
                        "desagregacion": desag,
                        "valor": round(val, 2),
                    })
                except ValueError:
                    pass

    if rows:
        df_tasas = pd.DataFrame(rows)
        df_tasas = df_tasas.sort_values(["indicador", "anio", "mes", "desagregacion"]).reset_index(drop=True)
        save_csv(df_tasas, PROC_DIR / "inec_empleo_tasas.csv", "Tasas de empleo")
        print(f"  Registros: {len(df_tasas)}, Indicadores: {df_tasas['indicador'].nunique()}")
        print(f"  Rango: {df_tasas['anio'].min()}-{df_tasas['anio'].max()}")
        return df_tasas

    return None


# ============================================================
# 5. INEC POBREZA
# ============================================================
def clean_inec_pobreza():
    print("\n" + "=" * 70)
    print("5. LIMPIANDO DATOS DE POBREZA")
    print("=" * 70)

    pobreza_excel = RAW_DIR / "inec_socioeconomico/pobreza/tabulados_pobreza_diciembre_2025/202512_Tabulados_Pobreza_EXCEL.XLSX"
    if not pobreza_excel.exists():
        print("  Archivo Excel no encontrado")
        return None

    try:
        xls = pd.ExcelFile(pobreza_excel)
        print(f"  Hojas: {xls.sheet_names}")

        all_rows = []

        for sheet in xls.sheet_names:
            df = pd.read_excel(pobreza_excel, sheet_name=sheet, header=None)
            print(f"    Hoja '{sheet}': {df.shape}")

            for _, row in df.iterrows():
                vals = [str(v).strip() if pd.notna(v) else "" for v in row]
                if not any("ENEMDU" in v for v in vals[:2]):
                    continue

                periodo = vals[1] if len(vals) > 1 else ""
                indicador = vals[2] if len(vals) > 2 else ""

                for col_idx, area in [(3, "Total"), (4, "Urbana"), (5, "Rural")]:
                    if col_idx < len(vals) and vals[col_idx]:
                        try:
                            val_str = vals[col_idx].replace(",", ".").replace("%", "").strip()
                            val = float(val_str)
                            all_rows.append({
                                "hoja": sheet,
                                "periodo": periodo,
                                "indicador": indicador,
                                "area": area,
                                "valor": round(val, 2),
                            })
                        except ValueError:
                            pass

        if all_rows:
            df_pob = pd.DataFrame(all_rows)
            save_csv(df_pob, PROC_DIR / "inec_pobreza.csv", "Pobreza")
            print(f"  Registros: {len(df_pob)}")
            return df_pob

    except Exception as e:
        print(f"  Error: {e}")

    return None


# ============================================================
# MAIN
# ============================================================
def main():
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print("=" * 70)
    print("LIMPIEZA Y TRANSFORMACION DE DATOS")
    print(f"Fecha: {timestamp}")
    print("=" * 70)

    results = {}

    df_bm = clean_banco_mundial()
    if df_bm is not None:
        results["banco_mundial"] = {"filas": len(df_bm), "estado": "OK"}

    df_series = clean_inec_tic_series()
    if df_series is not None:
        results["inec_tic_series"] = {"filas": len(df_series), "estado": "OK"}

    df_pct = clean_inec_tic_percentages()
    if df_pct is not None:
        results["inec_tic_porcentajes"] = {"filas": len(df_pct), "estado": "OK"}

    df_emp = clean_inec_empleo()
    if df_emp is not None:
        results["inec_empleo"] = {"filas": len(df_emp), "estado": "OK"}

    df_pob = clean_inec_pobreza()
    if df_pob is not None:
        results["inec_pobreza"] = {"filas": len(df_pob), "estado": "OK"}

    log_path = LOG_DIR / "limpieza_datos.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump({
            "fecha_ejecucion": timestamp,
            "resultados": results,
            "archivos_generados": [str(p) for p in sorted(PROC_DIR.glob("*.csv"))],
        }, f, ensure_ascii=False, indent=2)

    print(f"\n{'='*70}")
    print("RESUMEN DE LIMPIEZA")
    for name, info in results.items():
        print(f"  {name}: {info['filas']} filas - {info['estado']}")
    print(f"\nArchivos en {PROC_DIR}:")
    for f in sorted(PROC_DIR.glob("*.csv")):
        size_kb = f.stat().st_size / 1024
        print(f"  {f.name} ({size_kb:.0f} KB)")
    print(f"\nLog: {log_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
