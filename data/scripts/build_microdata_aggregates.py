"""
Construye agregados desde microdatos del INEC.

Esta capa complementa los tabulados oficiales. No reemplaza los indicadores
nacionales usados por el dashboard; agrega cortes desde microdatos para
analisis por area, provincia, sexo y grupos de edad cuando las columnas existen.
"""

from __future__ import annotations

import json
import math
import re
from datetime import datetime
from pathlib import Path

import pandas as pd

RAW_DIR = Path("data/raw")
PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")

PERSON_TIC_PATTERNS = ("enemdu_persona_tics", "multibdd_personas")
HOUSEHOLD_TIC_PATTERNS = ("enemdu_vivienda_hogar_tics", "multibdd_equipamiento")
PERSON_EMP_PATTERNS = ("enemdu_persona_", "enemdu_persona_2025_i_trimestre")
HOUSEHOLD_EMP_PATTERNS = ("enemdu_vivienda_hogar_", "enemdu_vivienda_hogar_2025_l_trimestre")

TIC_VARIABLE_LABELS = {
    "pt01a": "Persona usa telefono celular",
    "pt1a": "Persona usa internet",
    "pt2a": "Persona tiene celular activado",
    "pt2b": "Persona tiene telefono inteligente",
    "pt3a": "Persona analfabetismo digital",
    "pt4a01": "Uso de internet: obtener informacion",
    "pt4a02": "Uso de internet: comunicacion",
    "pt4a03": "Uso de internet: educacion/aprendizaje",
    "pt4a04": "Uso de internet: entretenimiento",
    "pt4a05": "Uso de internet: banca/compras",
    "pt4a06": "Uso de internet: tramites",
    "pt4a07": "Uso de internet: trabajo",
    "pt4a08": "Uso de internet: redes sociales",
    "pt4a09": "Uso de internet: otros",
    "vi07": "Hogar tiene acceso a internet",
    "vi09": "Hogar tiene computadora",
    "vi10": "Hogar tiene television",
    "vi11": "Hogar tiene telefono fijo",
    "vi12": "Hogar tiene telefono celular",
}

EMP_VARIABLE_LABELS = {
    "condact": "Condicion de actividad",
    "empleo": "Condicion de empleo",
    "desempleo": "Condicion de desempleo",
    "secemp": "Sectorizacion del empleo",
    "grupo1": "Grupo ocupacional",
    "rama1": "Rama de actividad",
}


def detect_separator(path: Path) -> str:
    with open(path, "rb") as f:
        sample = f.read(4096).decode("utf-8", errors="ignore")
    return ";" if sample.count(";") >= sample.count(",") else ","


def read_micro_csv(path: Path) -> pd.DataFrame:
    sep = detect_separator(path)
    last_error = None
    for encoding in ("utf-8", "utf-8-sig", "latin-1", "cp1252"):
        try:
            df = pd.read_csv(path, sep=sep, encoding=encoding, low_memory=False)
            df.columns = [str(c).strip().lower() for c in df.columns]
            return df
        except Exception as exc:
            last_error = exc
        try:
            df = pd.read_csv(path, sep=sep, encoding=encoding, engine="python", on_bad_lines="skip")
            df.columns = [str(c).strip().lower() for c in df.columns]
            return df
        except Exception as exc:
            last_error = exc
    raise RuntimeError(f"No se pudo leer {path}: {last_error}")


def norm_number(series: pd.Series) -> pd.Series:
    return pd.to_numeric(
        series.astype(str).str.replace(",", ".", regex=False).str.strip().replace({"": None, "nan": None}),
        errors="coerce",
    )


def first_existing(columns: set[str], names: list[str]) -> str | None:
    for name in names:
        if name in columns:
            return name
    return None


def period_from_path(path: Path, df: pd.DataFrame) -> str:
    if "periodo" in df.columns and df["periodo"].notna().any():
        value = str(df["periodo"].dropna().iloc[0]).strip()
        if re.fullmatch(r"\d{6}", value):
            return value
    match = re.search(r"(20\d{4})", str(path))
    if match:
        return match.group(1)
    year = re.search(r"(20\d{2})", str(path))
    return f"{year.group(1)}00" if year else "desconocido"


def year_from_period(period: str) -> int | None:
    if re.fullmatch(r"\d{6}", period):
        return int(period[:4])
    return None


def classify_micro_file(path: Path) -> str:
    text = str(path).lower()
    name = path.name.lower()
    if any(p in name for p in PERSON_TIC_PATTERNS) and "inec_tic" in text:
        return "tic_persona"
    if any(p in name for p in HOUSEHOLD_TIC_PATTERNS) and "inec_tic" in text:
        return "tic_hogar"
    if any(p in name for p in PERSON_EMP_PATTERNS) and "inec_socioeconomico" in text:
        return "empleo_persona"
    if any(p in name for p in HOUSEHOLD_EMP_PATTERNS) and "inec_socioeconomico" in text:
        return "empleo_hogar"
    return "otro"


def discover_micro_csvs() -> list[Path]:
    paths = []
    for root in (RAW_DIR / "inec_tic", RAW_DIR / "inec_socioeconomico"):
        for path in root.rglob("*.csv"):
            text = str(path).lower()
            if "tabulados" in text or "tabulado" in text or "base_match" in text:
                continue
            normalized_text = text.replace("\\", "/")
            if "inec_socioeconomico" in normalized_text and "/pobreza/" in normalized_text:
                continue
            if classify_micro_file(path) != "otro":
                paths.append(path)
    return sorted(set(paths))


def add_standard_columns(df: pd.DataFrame, source: Path, kind: str) -> tuple[pd.DataFrame, dict]:
    columns = set(df.columns)
    factor_col = first_existing(columns, ["fexp", "fexp0", "factor", "factor_expansion"])
    area_col = first_existing(columns, ["area"])
    city_col = first_existing(columns, ["ciudad"])
    sex_col = first_existing(columns, ["p02", "s1p2", "sexo"])
    age_col = first_existing(columns, ["p03", "s1p3", "edad"])

    out = df.copy()
    if factor_col:
        out["_peso"] = norm_number(out[factor_col])
    else:
        out["_peso"] = 1.0
    out["_peso"] = out["_peso"].fillna(0)

    if area_col:
        out["_area"] = out[area_col].map({1: "Urbana", 2: "Rural", "1": "Urbana", "2": "Rural"}).fillna(out[area_col].astype(str))
    else:
        out["_area"] = "Sin dato"

    if city_col:
        city = out[city_col].astype(str).str.replace(r"\.0$", "", regex=True).str.zfill(5)
        out["_provincia_codigo"] = city.str[:2]
    else:
        out["_provincia_codigo"] = "Sin dato"

    if sex_col:
        out["_sexo"] = out[sex_col].map({1: "Hombre", 2: "Mujer", "1": "Hombre", "2": "Mujer"}).fillna(out[sex_col].astype(str))
    else:
        out["_sexo"] = "No aplica" if "hogar" in kind else "Sin dato"

    if age_col:
        age = norm_number(out[age_col])
        out["_edad_grupo"] = pd.cut(
            age,
            bins=[-math.inf, 4, 11, 17, 24, 34, 44, 64, math.inf],
            labels=["0-4", "5-11", "12-17", "18-24", "25-34", "35-44", "45-64", "65+"],
        ).astype(str)
        out.loc[age.isna(), "_edad_grupo"] = "Sin dato"
    else:
        out["_edad_grupo"] = "No aplica" if "hogar" in kind else "Sin dato"

    period = period_from_path(source, out)
    out["_periodo"] = period
    out["_anio"] = year_from_period(period)
    meta = {
        "periodo": period,
        "anio": year_from_period(period),
        "factor_col": factor_col,
        "area_col": area_col,
        "city_col": city_col,
        "sex_col": sex_col,
        "age_col": age_col,
    }
    return out, meta


def inventory_row(path: Path, kind: str, df: pd.DataFrame, meta: dict, status: str = "OK", error: str | None = None) -> dict:
    useful = []
    for col in sorted(df.columns):
        if col.startswith(("pt", "s7", "vi", "eqt", "condact", "empleo", "desempleo", "secemp", "grupo1", "rama1")):
            useful.append(col)
    return {
        "archivo": str(path),
        "tipo": kind,
        "estado": status,
        "error": error,
        "filas": int(len(df)),
        "columnas": int(len(df.columns)),
        "periodo": meta.get("periodo"),
        "anio": meta.get("anio"),
        "factor_col": meta.get("factor_col"),
        "area_col": meta.get("area_col"),
        "city_col": meta.get("city_col"),
        "sex_col": meta.get("sex_col"),
        "age_col": meta.get("age_col"),
        "variables_utiles": "|".join(useful[:80]),
        "variables_utiles_count": len(useful),
    }


def weighted_total(df: pd.DataFrame) -> float:
    return float(df["_peso"].sum())


def aggregate_binary_share(df: pd.DataFrame, variable: str, dimensions: list[tuple[str, list[str]]], meta: dict, label: str, source: Path) -> list[dict]:
    rows = []
    values = norm_number(df[variable])
    valid = values.notna() & (df["_peso"] > 0)
    if not valid.any():
        return rows
    tmp = df.loc[valid, ["_peso", "_periodo", "_anio", "_area", "_provincia_codigo", "_sexo", "_edad_grupo"]].copy()
    tmp["_yes"] = (values.loc[valid] == 1).astype(float)
    tmp["_weighted_yes"] = tmp["_yes"] * tmp["_peso"]

    for dim_name, cols in dimensions:
        if cols:
            grouped = tmp.groupby(cols, dropna=False, observed=False)
        else:
            grouped = [("__total__", tmp)]
        for key, group in grouped:
            denom = weighted_total(group)
            if denom <= 0:
                continue
            share = float(group["_weighted_yes"].sum() / denom * 100)
            row = {
                "fuente_archivo": str(source),
                "tipo_microdato": meta["kind"],
                "periodo": meta["periodo"],
                "anio": meta["anio"],
                "variable": variable,
                "indicador": label,
                "metrica": "porcentaje_valor_1",
                "dimension": dim_name,
                "categoria": "Total",
                "valor": round(share, 4),
                "peso_total": round(denom, 4),
                "n_muestra": int(len(group)),
            }
            if cols:
                if not isinstance(key, tuple):
                    key = (key,)
                for col, value in zip(cols, key):
                    row[col.removeprefix("_")] = value
            rows.append(row)
    return rows


def aggregate_distribution(df: pd.DataFrame, variable: str, dimensions: list[tuple[str, list[str]]], meta: dict, label: str, source: Path) -> list[dict]:
    rows = []
    values = df[variable].astype(str).str.strip()
    valid = values.notna() & (values != "") & (values.str.lower() != "nan") & (df["_peso"] > 0)
    if not valid.any():
        return rows
    tmp = df.loc[valid, ["_peso", "_periodo", "_anio", "_area", "_provincia_codigo", "_sexo", "_edad_grupo"]].copy()
    tmp["_categoria"] = values.loc[valid]

    for dim_name, cols in dimensions:
        base_group_cols = cols
        if base_group_cols:
            denom_by_dim = tmp.groupby(base_group_cols, dropna=False, observed=False)["_peso"].sum()
            grouped = tmp.groupby(base_group_cols + ["_categoria"], dropna=False, observed=False)["_peso"].agg(["sum", "size"]).reset_index()
            for _, item in grouped.iterrows():
                key = tuple(item[col] for col in base_group_cols)
                denom = float(denom_by_dim.loc[key if len(key) > 1 else key[0]])
                if denom <= 0:
                    continue
                row = {
                    "fuente_archivo": str(source),
                    "tipo_microdato": meta["kind"],
                    "periodo": meta["periodo"],
                    "anio": meta["anio"],
                    "variable": variable,
                    "indicador": label,
                    "metrica": "distribucion_porcentual",
                    "dimension": dim_name,
                    "categoria": item["_categoria"],
                    "valor": round(float(item["sum"]) / denom * 100, 4),
                    "peso_total": round(denom, 4),
                    "n_muestra": int(item["size"]),
                }
                for col in base_group_cols:
                    row[col.removeprefix("_")] = item[col]
                rows.append(row)
        else:
            denom = weighted_total(tmp)
            grouped = tmp.groupby("_categoria", dropna=False)["_peso"].agg(["sum", "size"]).reset_index()
            for _, item in grouped.iterrows():
                rows.append(
                    {
                        "fuente_archivo": str(source),
                        "tipo_microdato": meta["kind"],
                        "periodo": meta["periodo"],
                        "anio": meta["anio"],
                        "variable": variable,
                        "indicador": label,
                        "metrica": "distribucion_porcentual",
                        "dimension": dim_name,
                        "categoria": item["_categoria"],
                        "valor": round(float(item["sum"]) / denom * 100, 4) if denom > 0 else None,
                        "peso_total": round(denom, 4),
                        "n_muestra": int(item["size"]),
                    }
                )
    return rows


def tic_variables(df: pd.DataFrame, kind: str) -> list[str]:
    cols = set(df.columns)
    selected = []
    if kind == "tic_persona":
        for col in sorted(cols):
            if col.startswith("pt") or col.startswith("s7"):
                nunique = df[col].astype(str).str.strip().nunique(dropna=True)
                if 1 < nunique <= 20:
                    selected.append(col)
    elif kind == "tic_hogar":
        for col in sorted(cols):
            if col.startswith("vi") or col.startswith("eqt"):
                nunique = df[col].astype(str).str.strip().nunique(dropna=True)
                if 1 < nunique <= 20:
                    selected.append(col)
    return selected[:40]


def dimensions_for(kind: str) -> list[tuple[str, list[str]]]:
    base = [
        ("total", []),
        ("area", ["_area"]),
        ("provincia", ["_provincia_codigo"]),
    ]
    if "persona" in kind:
        base.extend(
            [
                ("sexo", ["_sexo"]),
                ("edad_grupo", ["_edad_grupo"]),
                ("area_sexo", ["_area", "_sexo"]),
                ("area_edad", ["_area", "_edad_grupo"]),
            ]
        )
    return base


def build_microdata_outputs():
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    inventory = []
    tic_rows = []
    empleo_rows = []
    coverage = {"fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "archivos": []}

    for path in discover_micro_csvs():
        kind = classify_micro_file(path)
        try:
            df = read_micro_csv(path)
            df, meta = add_standard_columns(df, path, kind)
            meta["kind"] = kind
            inventory.append(inventory_row(path, kind, df, meta))

            file_report = {
                "archivo": str(path),
                "tipo": kind,
                "estado": "OK",
                "filas": int(len(df)),
                "periodo": meta.get("periodo"),
                "factor_col": meta.get("factor_col"),
                "variables_agregadas": [],
            }

            dims = dimensions_for(kind)
            if kind.startswith("tic_"):
                for var in tic_variables(df, kind):
                    label = TIC_VARIABLE_LABELS.get(var, f"Microdato TIC {var}")
                    tic_rows.extend(aggregate_binary_share(df, var, dims, meta, label, path))
                    file_report["variables_agregadas"].append(var)
            elif kind == "empleo_persona":
                for var, label in EMP_VARIABLE_LABELS.items():
                    if var in df.columns:
                        empleo_rows.extend(aggregate_distribution(df, var, dims, meta, label, path))
                        file_report["variables_agregadas"].append(var)

            coverage["archivos"].append(file_report)
            print(f"OK {kind}: {path} ({len(df):,} filas)")
        except Exception as exc:
            empty = pd.DataFrame()
            inventory.append(inventory_row(path, kind, empty, {}, status="ERROR", error=str(exc)))
            coverage["archivos"].append({"archivo": str(path), "tipo": kind, "estado": "ERROR", "error": str(exc)})
            print(f"ERROR {path}: {exc}")

    inv_df = pd.DataFrame(inventory)
    tic_df = pd.DataFrame(tic_rows)
    emp_df = pd.DataFrame(empleo_rows)

    inv_path = PROC_DIR / "inventario_microdatos.csv"
    tic_path = PROC_DIR / "inec_tic_micro_agregados.csv"
    emp_path = PROC_DIR / "inec_empleo_micro_agregados.csv"
    log_path = LOG_DIR / "microdatos_cobertura.json"

    inv_df.to_csv(inv_path, index=False, encoding="utf-8")
    tic_df.to_csv(tic_path, index=False, encoding="utf-8")
    emp_df.to_csv(emp_path, index=False, encoding="utf-8")

    coverage["resumen"] = {
        "archivos_inventariados": int(len(inv_df)),
        "tic_agregados": int(len(tic_df)),
        "empleo_agregados": int(len(emp_df)),
        "salidas": [str(inv_path), str(tic_path), str(emp_path)],
    }
    with open(log_path, "w", encoding="utf-8") as f:
        json.dump(coverage, f, ensure_ascii=False, indent=2)

    print("\nSalidas:")
    print(f"  {inv_path}: {len(inv_df):,} filas")
    print(f"  {tic_path}: {len(tic_df):,} filas")
    print(f"  {emp_path}: {len(emp_df):,} filas")
    print(f"  {log_path}")


if __name__ == "__main__":
    build_microdata_outputs()
