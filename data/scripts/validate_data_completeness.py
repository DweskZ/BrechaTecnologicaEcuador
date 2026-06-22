"""
Valida completitud de datos descargados/procesados y genera un reporte auditable.
"""

from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import pandas as pd

RAW_DIR = Path("data/raw")
PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")

EXPECTED_WB = {
    "IT.NET.USER.ZS",
    "IT.CEL.SETS.P2",
    "IT.NET.BBND.P2",
    "NY.GDP.PCAP.CD",
    "SI.POV.DDAY",
    "SE.ADT.LITR.ZS",
    "SE.XPD.TOTL.GD.ZS",
    "SL.UEM.TOTL.ZS",
    "SP.URB.TOTL.IN.ZS",
}

MONTH_NAMES = {
    "enero": "01",
    "febrero": "02",
    "marzo": "03",
    "abril": "04",
    "mayo": "05",
    "junio": "06",
    "julio": "07",
    "agosto": "08",
    "septiembre": "09",
    "setiembre": "09",
    "octubre": "10",
    "noviembre": "11",
    "diciembre": "12",
    "dic": "12",
    "feb": "02",
}


def read_csv(path: Path) -> pd.DataFrame | None:
    if not path.exists():
        return None
    return pd.read_csv(path)


def dataset_summary(path: Path) -> dict:
    df = read_csv(path)
    if df is None:
        return {"estado": "FALTA_ARCHIVO", "archivo": str(path)}
    out = {
        "estado": "OK",
        "archivo": str(path),
        "filas": int(len(df)),
        "columnas": list(df.columns),
        "nulos_totales": int(df.isna().sum().sum()),
    }
    if "anio" in df.columns and len(df):
        out["rango_anios"] = [int(df["anio"].min()), int(df["anio"].max())]
        out["anios_count"] = int(df["anio"].nunique())
    if "indicador_codigo" in df.columns:
        out["indicadores"] = sorted(df["indicador_codigo"].dropna().unique().tolist())
        out["indicadores_count"] = len(out["indicadores"])
    elif "indicador" in df.columns:
        out["indicadores_count"] = int(df["indicador"].nunique())
    return out


def validate_banco_mundial() -> dict:
    processed = dataset_summary(PROC_DIR / "banco_mundial_indicadores.csv")
    raw_files = sorted((RAW_DIR / "banco_mundial").glob("*.csv"))
    raw_codes = {p.stem for p in raw_files if p.stem != "ecuador_indicadores_banco_mundial"}
    missing_raw = sorted(EXPECTED_WB - raw_codes)
    missing_processed = []
    if processed.get("estado") == "OK":
        missing_processed = sorted(EXPECTED_WB - set(processed.get("indicadores", [])))
    return {
        "estado": "OK" if not missing_raw and not missing_processed else "INCOMPLETO",
        "esperados": sorted(EXPECTED_WB),
        "raw_disponibles": sorted(raw_codes),
        "faltan_raw": missing_raw,
        "faltan_procesados": missing_processed,
        "procesado": processed,
    }


def validate_inec_tic() -> dict:
    years = sorted(int(p.name) for p in (RAW_DIR / "inec_tic").iterdir() if p.is_dir() and p.name.isdigit())
    missing_expected = sorted(set(range(2017, 2026)) - set(years))
    return {
        "estado": "OK" if set(years) >= {2017, 2018, 2019, 2020, 2022, 2023, 2024, 2025} else "REVISAR",
        "anios_raw": years,
        "faltan_2017_2025": missing_expected,
        "nota": "2021 puede no estar publicado/comparable para TIC.",
        "series": dataset_summary(PROC_DIR / "inec_tic_series.csv"),
        "porcentajes": dataset_summary(PROC_DIR / "inec_tic_porcentajes_2025.csv"),
    }


def validate_inec_socio() -> dict:
    empleo_dirs = sorted(p.name for p in (RAW_DIR / "inec_socioeconomico").glob("empleo_*") if p.is_dir())
    empleo = dataset_summary(PROC_DIR / "inec_empleo_tasas.csv")
    pobreza = dataset_summary(PROC_DIR / "inec_pobreza.csv")
    latest_raw_period = None
    for name in empleo_dirs:
        lower = name.lower()
        digits = "".join(ch for ch in lower if ch.isdigit())
        period = None
        if len(digits) == 6:
            period = digits
        elif lower.startswith("empleo_20") and len(digits) >= 4:
            year = digits[:4]
            for month_name, month_num in MONTH_NAMES.items():
                if month_name in lower:
                    period = f"{year}{month_num}"
                    break
        if period:
            latest_raw_period = max(latest_raw_period or period, period)
    latest_processed = None
    df_emp = read_csv(PROC_DIR / "inec_empleo_tasas.csv")
    if df_emp is not None and len(df_emp):
        latest_row = df_emp.sort_values(["anio", "mes"]).iloc[-1]
        latest_processed = f"{int(latest_row['anio']):04d}{int(latest_row['mes']):02d}"
    return {
        "estado": "OK" if latest_raw_period is None or latest_processed is None or latest_processed >= latest_raw_period else "REVISAR",
        "empleo_dirs_raw": empleo_dirs,
        "periodo_raw_mas_reciente": latest_raw_period,
        "periodo_procesado_mas_reciente": latest_processed,
        "empleo": empleo,
        "pobreza": pobreza,
    }


def validate_microdata() -> dict:
    inventario = dataset_summary(PROC_DIR / "inventario_microdatos.csv")
    tic = dataset_summary(PROC_DIR / "inec_tic_micro_agregados.csv")
    empleo = dataset_summary(PROC_DIR / "inec_empleo_micro_agregados.csv")
    datasets_ok = all(item.get("estado") == "OK" and item.get("filas", 0) > 0 for item in (inventario, tic, empleo))
    finite_ok = True
    for path in (PROC_DIR / "inec_tic_micro_agregados.csv", PROC_DIR / "inec_empleo_micro_agregados.csv"):
        df = read_csv(path)
        if df is not None and "valor" in df.columns:
            finite_ok = finite_ok and df["valor"].notna().all()
            finite_ok = finite_ok and df["valor"].between(-1_000_000, 1_000_000).all()
    return {
        "estado": "OK" if datasets_ok and finite_ok else "REVISAR",
        "inventario": inventario,
        "tic_micro_agregados": tic,
        "empleo_micro_agregados": empleo,
        "valores_finitos": bool(finite_ok),
    }


def main():
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    report = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "banco_mundial": validate_banco_mundial(),
        "inec_tic": validate_inec_tic(),
        "inec_socioeconomico": validate_inec_socio(),
        "microdatos": validate_microdata(),
    }
    path = LOG_DIR / "validacion_completitud.json"
    with open(path, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    print(f"\nReporte guardado en: {path}")


if __name__ == "__main__":
    main()
