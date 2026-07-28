"""
Limpieza y transformacion completa de los datos descargados.

El script evita rutas congeladas cuando existen publicaciones mas recientes:
- Banco Mundial se reconstruye desde los CSV individuales de indicadores.
- INEC TIC usa el tabulado TIC mas reciente disponible para series y cortes.
- INEC empleo usa el tabulado de mercado laboral mas reciente disponible.
- INEC pobreza usa las hojas oficiales de incidencia nacional/urbana/rural.
"""

from __future__ import annotations

import hashlib
import json
import re
from datetime import datetime
from pathlib import Path

import pandas as pd

RAW_DIR = Path("data/raw")
PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")

BANCO_MUNDIAL_INDICATORS = {
    "IT.NET.USER.ZS": ("Individuos usando Internet (% de la poblacion)", "TIC"),
    "IT.CEL.SETS.P2": ("Suscripciones a telefonia movil (por cada 100 personas)", "TIC"),
    "IT.NET.BBND.P2": ("Suscripciones a banda ancha fija (por cada 100 personas)", "TIC"),
    "NY.GDP.PCAP.CD": ("PIB per capita (USD corrientes)", "Economico"),
    "SI.POV.DDAY": ("Tasa de pobreza (< $2.15/dia, % de la poblacion)", "Socioeconomico"),
    "SE.ADT.LITR.ZS": ("Tasa de alfabetizacion de adultos (% de personas de 15+ anos)", "Educacion"),
    "SE.XPD.TOTL.GD.ZS": ("Gasto publico en educacion (% del PIB)", "Educacion"),
    "SL.UEM.TOTL.ZS": ("Desempleo total (% de la fuerza laboral, estimacion OIT)", "Laboral"),
    "SP.URB.TOTL.IN.ZS": ("Poblacion urbana (% del total)", "Demografico"),
}

MONTHS = {
    "ene": 1,
    "feb": 2,
    "mar": 3,
    "abr": 4,
    "may": 5,
    "jun": 6,
    "jul": 7,
    "ago": 8,
    "sep": 9,
    "oct": 10,
    "nov": 11,
    "dic": 12,
}


def md5_of_file(filepath: Path) -> str:
    h = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            h.update(chunk)
    return h.hexdigest()


def save_csv(df: pd.DataFrame, path: Path) -> dict:
    path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(path, index=False, encoding="utf-8")
    info = {
        "archivo": str(path),
        "filas": int(len(df)),
        "columnas": int(len(df.columns)),
        "md5": md5_of_file(path),
    }
    print(f"  Guardado: {path} ({len(df):,} filas x {len(df.columns)} cols)")
    return info


def to_float(value) -> float | None:
    if pd.isna(value):
        return None
    text = str(value).strip().replace("%", "").replace(",", ".")
    text = text.replace("(2)", "").replace("(3)", "").replace("*", "").strip()
    if not text or text == "-":
        return None
    try:
        return float(text)
    except ValueError:
        return None


def parse_period(periodo: str) -> tuple[int, int] | None:
    text = str(periodo).strip().lower().replace(" ", "")
    match = re.match(r"([a-z]{3})-?(\d{2,4})$", text)
    if not match:
        return None
    month = MONTHS.get(match.group(1))
    year = int(match.group(2))
    if year < 100:
        year += 2000
    if not month:
        return None
    return year, month


def read_csv_no_header(path: Path) -> pd.DataFrame | None:
    for enc in ("utf-8", "utf-8-sig", "latin-1", "cp1252"):
        try:
            return pd.read_csv(path, sep=";", header=None, encoding=enc)
        except Exception:
            continue
    return None


def period_from_filename(path: Path) -> int:
    match = re.search(r"(20\d{4})", path.name)
    if match:
        return int(match.group(1))
    parent_match = re.search(r"(20\d{4})", str(path.parent))
    if parent_match:
        return int(parent_match.group(1))
    year_match = re.search(r"(20\d{2})", str(path))
    return int(year_match.group(1)) * 100 if year_match else 0


def latest_path(paths: list[Path]) -> Path | None:
    existing = [p for p in paths if p.exists()]
    if not existing:
        return None
    return sorted(existing, key=lambda p: (period_from_filename(p), str(p)))[-1]


def clean_banco_mundial() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("1. BANCO MUNDIAL")
    print("=" * 70)

    rows = []
    coverage = {}
    for code, (name, category) in BANCO_MUNDIAL_INDICATORS.items():
        csv_path = RAW_DIR / "banco_mundial" / f"{code}.csv"
        if not csv_path.exists():
            coverage[code] = {"estado": "FALTA_ARCHIVO", "archivo": str(csv_path)}
            continue
        df = pd.read_csv(csv_path)
        before = len(df)
        df = df.dropna(subset=["valor"]).copy()
        coverage[code] = {
            "estado": "OK",
            "archivo": str(csv_path),
            "registros_totales": int(before),
            "registros_con_valor": int(len(df)),
            "registros_nulos": int(before - len(df)),
        }
        for _, row in df.iterrows():
            rows.append(
                {
                    "anio": int(row["anio"]),
                    "indicador_codigo": code,
                    "indicador_nombre": name,
                    "categoria": category,
                    "valor": round(float(row["valor"]), 4),
                }
            )

    if not rows:
        return None, {"estado": "SIN_DATOS", "indicadores": coverage}

    df_clean = pd.DataFrame(rows).sort_values(["indicador_codigo", "anio"]).reset_index(drop=True)
    files = [
        save_csv(df_clean, PROC_DIR / "banco_mundial_indicadores.csv"),
        save_csv(
            df_clean.pivot_table(index="anio", columns="indicador_codigo", values="valor").sort_index().reset_index(),
            PROC_DIR / "banco_mundial_pivot.csv",
        ),
    ]
    return df_clean, {"estado": "OK", "archivos": files, "indicadores": coverage}


def clean_inec_tic_series() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("2. INEC TIC - SERIES")
    print("=" * 70)

    candidates = list((RAW_DIR / "inec_tic").glob("*/**/3. Series.csv"))
    source = latest_path(candidates)
    if source is None:
        return None, {"estado": "FALTA_ARCHIVO", "candidatos": [str(p) for p in candidates]}

    df = read_csv_no_header(source)
    if df is None:
        return None, {"estado": "ERROR_LECTURA", "archivo": str(source)}

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if not vals or vals[0] != "ENEMDU":
            continue
        year_val = to_float(vals[2] if len(vals) > 2 else "")
        if year_val is None or year_val < 2000 or year_val > 2030:
            continue
        for col_idx, area in ((3, "Total"), (4, "Urbana"), (5, "Rural")):
            if col_idx >= len(vals):
                continue
            val = to_float(vals[col_idx])
            if val is not None:
                rows.append(
                    {
                        "indicador": vals[1],
                        "anio": int(year_val),
                        "area": area,
                        "valor": round(val, 2),
                        "fuente": "INEC-ENEMDU-TIC",
                    }
                )

    if not rows:
        return None, {"estado": "SIN_FILAS", "archivo": str(source)}
    out = pd.DataFrame(rows).sort_values(["indicador", "anio", "area"]).reset_index(drop=True)
    file_info = save_csv(out, PROC_DIR / "inec_tic_series.csv")
    return out, {"estado": "OK", "archivo_fuente": str(source), "salida": file_info}


def clean_inec_tic_percentages() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("3. INEC TIC - PORCENTAJES")
    print("=" * 70)

    candidates = list((RAW_DIR / "inec_tic").glob("*/**/2. Porcentaje.csv"))
    source = latest_path(candidates)
    if source is None:
        return None, {"estado": "FALTA_ARCHIVO", "candidatos": [str(p) for p in candidates]}

    df = read_csv_no_header(source)
    if df is None:
        return None, {"estado": "ERROR_LECTURA", "archivo": str(source)}

    categories = [
        "Total",
        "Urbana",
        "Rural",
        "Hombre",
        "Mujer",
        "Quintil 1",
        "Quintil 2",
        "Quintil 3",
        "Quintil 4",
        "Quintil 5",
        "Ninguno",
        "Educacion Basica",
        "Educacion Media / Bachillerato",
        "Superior",
        "Indigena",
        "Afroecuatoriano",
        "Montubio",
        "Mestizo",
    ]

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if not vals or vals[0] != "ENEMDU":
            continue
        for idx, category in enumerate(categories, start=3):
            if idx >= len(vals):
                continue
            val = to_float(vals[idx])
            if val is None:
                continue
            category_type = (
                "Nacional"
                if category == "Total"
                else "Area"
                if category in {"Urbana", "Rural"}
                else "Sexo"
                if category in {"Hombre", "Mujer"}
                else "Quintil"
                if "Quintil" in category
                else "Educacion"
                if category in {"Ninguno", "Educacion Basica", "Educacion Media / Bachillerato", "Superior"}
                else "Etnia"
            )
            rows.append(
                {
                    "periodo": vals[1],
                    "indicador": vals[2],
                    "categoria_tipo": category_type,
                    "categoria_valor": category,
                    "valor": round(val, 2),
                }
            )

    if not rows:
        return None, {"estado": "SIN_FILAS", "archivo": str(source)}
    out = pd.DataFrame(rows)
    file_info = save_csv(out, PROC_DIR / "inec_tic_porcentajes_2025.csv")
    save_csv(out, PROC_DIR / "inec_tic_porcentajes.csv")
    return out, {"estado": "OK", "archivo_fuente": str(source), "salida": file_info}


def clean_inec_tic_uso_internet() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("3b. INEC TIC - USO DE INTERNET (SERVICIOS/ACTIVIDADES)")
    print("=" * 70)

    candidates = list((RAW_DIR / "inec_tic").glob("*/**/4. Uso de internet.csv"))
    source = latest_path(candidates)
    if source is None:
        return None, {"estado": "FALTA_ARCHIVO", "candidatos": [str(p) for p in candidates]}

    df = read_csv_no_header(source)
    if df is None:
        return None, {"estado": "ERROR_LECTURA", "archivo": str(source)}

    periods: list[tuple[int, str]] = []
    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if not periods:
            parsed_cols = [(idx, val) for idx, val in enumerate(vals) if parse_period(val)]
            if parsed_cols:
                periods = parsed_cols
            continue
        categoria = vals[1] if len(vals) > 1 else ""
        if not categoria:
            continue
        for col_idx, periodo in periods:
            val = to_float(vals[col_idx]) if col_idx < len(vals) else None
            if val is not None:
                rows.append(
                    {
                        "periodo": periodo,
                        "categoria": categoria,
                        "valor": round(val, 2),
                        "fuente": "INEC-ENEMDU-TIC",
                    }
                )

    if not rows:
        return None, {"estado": "SIN_FILAS", "archivo": str(source)}
    out = pd.DataFrame(rows).sort_values(["periodo", "categoria"]).reset_index(drop=True)
    file_info = save_csv(out, PROC_DIR / "inec_tic_uso_internet.csv")
    return out, {"estado": "OK", "archivo_fuente": str(source), "salida": file_info}


def latest_employment_table() -> tuple[Path | None, str | None]:
    csv_candidates = list((RAW_DIR / "inec_socioeconomico").glob("empleo_*/**/2. Tasas.csv"))
    excel_candidates = list((RAW_DIR / "inec_socioeconomico").glob("empleo_*/**/*Tabulados_Mercado_Laboral_EXCEL*"))
    candidates = csv_candidates + excel_candidates
    source = latest_path(candidates)
    if source is None:
        return None, None
    kind = "excel" if source.suffix.lower() in {".xlsx", ".xls"} else "csv"
    return source, kind


def read_employment_rates(source: Path, kind: str) -> pd.DataFrame | None:
    if kind == "excel":
        return pd.read_excel(source, sheet_name="2. Tasas", header=None)
    return read_csv_no_header(source)


def clean_inec_empleo() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("4. INEC EMPLEO")
    print("=" * 70)

    source, kind = latest_employment_table()
    if source is None or kind is None:
        return None, {"estado": "FALTA_ARCHIVO"}

    df = read_employment_rates(source, kind)
    if df is None:
        return None, {"estado": "ERROR_LECTURA", "archivo": str(source)}

    rows = []
    for _, row in df.iterrows():
        vals = [str(v).strip() if pd.notna(v) else "" for v in row]
        if not vals or not vals[0].startswith("ENEMDU"):
            continue
        parsed = parse_period(vals[1])
        if parsed is None:
            continue
        year, month = parsed
        indicador = vals[2] if len(vals) > 2 else ""
        for col_idx, label in ((3, "Total"), (4, "Urbana"), (5, "Rural"), (6, "Hombre"), (7, "Mujer")):
            if col_idx >= len(vals):
                continue
            val = to_float(vals[col_idx])
            if val is not None:
                rows.append(
                    {
                        "anio": year,
                        "mes": month,
                        "periodo": vals[1],
                        "indicador": indicador,
                        "desagregacion": label,
                        "valor": round(val, 2),
                    }
                )

    if not rows:
        return None, {"estado": "SIN_FILAS", "archivo": str(source)}

    out = pd.DataFrame(rows).sort_values(["indicador", "anio", "mes", "desagregacion"]).reset_index(drop=True)
    file_info = save_csv(out, PROC_DIR / "inec_empleo_tasas.csv")
    return out, {"estado": "OK", "archivo_fuente": str(source), "tipo_fuente": kind, "salida": file_info}


def clean_inec_pobreza() -> tuple[pd.DataFrame | None, dict]:
    print("\n" + "=" * 70)
    print("5. INEC POBREZA")
    print("=" * 70)

    candidates = list((RAW_DIR / "inec_socioeconomico" / "pobreza").glob("**/*Tabulados_Pobreza_EXCEL*"))
    source = latest_path(candidates)
    if source is None:
        return None, {"estado": "FALTA_ARCHIVO", "candidatos": [str(p) for p in candidates]}

    sheets_config = {
        "1.1.1.pobre_nacional": {"tipo": "Pobreza", "area": "Nacional"},
        "1.1.2.pobre_urbana": {"tipo": "Pobreza", "area": "Urbana"},
        "1.1.3.pobre_rural": {"tipo": "Pobreza", "area": "Rural"},
        "1.2.1.extpob_nacional": {"tipo": "Pobreza Extrema", "area": "Nacional"},
        "1.2.2.extpob_urbana": {"tipo": "Pobreza Extrema", "area": "Urbana"},
        "1.2.3.extpob_rural": {"tipo": "Pobreza Extrema", "area": "Rural"},
    }

    rows = []
    sheet_coverage = {}
    xls = pd.ExcelFile(source)
    for sheet, config in sheets_config.items():
        if sheet not in xls.sheet_names:
            sheet_coverage[sheet] = {"estado": "FALTA_HOJA"}
            continue
        df = pd.read_excel(source, sheet_name=sheet, header=None)
        current_month = "dic"
        before = len(rows)
        for i in range(8, len(df)):
            raw = list(df.iloc[i])
            vals = [str(v).strip() if pd.notna(v) else "" for v in raw]
            if len(vals) > 1 and vals[1] in {"Junio", "Diciembre", "Septiembre", "Marzo"}:
                current_month = vals[1].lower()[:3]
            year = None
            incidence = None
            for val in raw[1:5]:
                num = to_float(val)
                if num is None:
                    continue
                if 2000 <= num <= 2030 and year is None:
                    year = int(num)
                elif year is not None and 0 < num < 100 and incidence is None:
                    incidence = num
            if year and incidence is not None:
                rows.append(
                    {
                        "anio": year,
                        "mes": current_month,
                        "tipo": config["tipo"],
                        "area": config["area"],
                        "indicador": "Incidencia",
                        "valor": round(incidence, 2),
                    }
                )
        sheet_coverage[sheet] = {"estado": "OK", "filas": len(rows) - before}

    if not rows:
        return None, {"estado": "SIN_FILAS", "archivo": str(source), "hojas": sheet_coverage}

    out = pd.DataFrame(rows).sort_values(["tipo", "area", "anio", "mes"]).reset_index(drop=True)
    file_info = save_csv(out, PROC_DIR / "inec_pobreza.csv")
    return out, {"estado": "OK", "archivo_fuente": str(source), "hojas": sheet_coverage, "salida": file_info}


def build_quality_summary(datasets: dict[str, pd.DataFrame | None]) -> dict:
    summary = {}
    for name, df in datasets.items():
        if df is None:
            summary[name] = {"estado": "SIN_DATOS"}
            continue
        item = {
            "estado": "OK",
            "filas": int(len(df)),
            "columnas": list(df.columns),
            "nulos_totales": int(df.isna().sum().sum()),
        }
        if "anio" in df.columns and len(df) > 0:
            item["rango_anios"] = [int(df["anio"].min()), int(df["anio"].max())]
            item["anios"] = sorted(int(x) for x in df["anio"].dropna().unique())
        if "indicador_codigo" in df.columns:
            item["indicadores"] = sorted(df["indicador_codigo"].dropna().unique().tolist())
        elif "indicador" in df.columns:
            item["indicadores"] = sorted(df["indicador"].dropna().unique().tolist())
        summary[name] = item
    return summary


def main():
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print("=" * 70)
    print("LIMPIEZA Y TRANSFORMACION DE DATOS")
    print(f"Fecha: {timestamp}")
    print("=" * 70)

    details = {}
    datasets = {}

    datasets["banco_mundial"], details["banco_mundial"] = clean_banco_mundial()
    datasets["inec_tic_series"], details["inec_tic_series"] = clean_inec_tic_series()
    datasets["inec_tic_porcentajes"], details["inec_tic_porcentajes"] = clean_inec_tic_percentages()
    datasets["inec_tic_uso_internet"], details["inec_tic_uso_internet"] = clean_inec_tic_uso_internet()
    datasets["inec_empleo"], details["inec_empleo"] = clean_inec_empleo()
    datasets["inec_pobreza"], details["inec_pobreza"] = clean_inec_pobreza()

    log_data = {
        "fecha_ejecucion": timestamp,
        "resultados": details,
        "calidad": build_quality_summary(datasets),
        "archivos_generados": [str(p) for p in sorted(PROC_DIR.glob("*.csv"))],
    }

    log_path = LOG_DIR / "limpieza_datos.json"
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump(log_data, f, ensure_ascii=False, indent=2)

    coverage_path = LOG_DIR / "cobertura_datos.json"
    with open(coverage_path, "w", encoding="utf-8") as f:
        json.dump(log_data["calidad"], f, ensure_ascii=False, indent=2)

    print(f"\n{'=' * 70}")
    print("RESUMEN DE LIMPIEZA")
    for name, info in log_data["calidad"].items():
        print(f"  {name}: {info.get('filas', 0):,} filas - {info['estado']}")
    print(f"\nLog: {log_path}")
    print(f"Cobertura: {coverage_path}")
    print("=" * 70)


if __name__ == "__main__":
    main()
