"""
Construye el dataset de acceso a internet en el hogar por PROVINCIA.

Re-agrega los microdatos ENEMDU-TIC (2022-2025) aplicando el factor de
expansión (`fexp`), a diferencia del agregado genérico previo cuyos valores
provinciales no coincidían con las cifras oficiales. La variable de acceso a
internet del hogar es `vi20` (1 = el hogar tiene acceso a internet), validada
contra los porcentajes nacionales oficiales del INEC:

    2022 -> 60.4 % | 2023 -> 62.2 % | 2024 -> 66.0 % | 2025 -> 71.3 %

Salida: data/processed/inec_tic_provincias.csv con el acceso a internet del
hogar por provincia y año, desagregado en Total / Urbana / Rural.

Uso:
    python data/scripts/build_provincias_tic.py
"""

from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

import pandas as pd

RAW_DIR = Path("data/raw/inec_tic")
PROC_DIR = Path("data/processed")
LOG_DIR = Path("data/logs")

# Variable validada de acceso a internet del hogar (1 = Sí).
VAR_INTERNET_HOGAR = "vi20"
INDICADOR = "Hogares con acceso a internet (%)"

# Años con estructura ENEMDU-TIC homogénea (ciudad de 5 dígitos, vi20).
ANIOS = [2022, 2023, 2024, 2025]

# Catálogo oficial de provincias (División Política Administrativa, INEC).
PROVINCIAS = {
    "01": "Azuay", "02": "Bolívar", "03": "Cañar", "04": "Carchi",
    "05": "Cotopaxi", "06": "Chimborazo", "07": "El Oro", "08": "Esmeraldas",
    "09": "Guayas", "10": "Imbabura", "11": "Loja", "12": "Los Ríos",
    "13": "Manabí", "14": "Morona Santiago", "15": "Napo", "16": "Pastaza",
    "17": "Pichincha", "18": "Tungurahua", "19": "Zamora Chinchipe",
    "20": "Galápagos", "21": "Sucumbíos", "22": "Orellana",
    "23": "Santo Domingo de los Tsáchilas", "24": "Santa Elena",
    "90": "Zonas no delimitadas",
}

# Cifras oficiales nacionales para validar la re-agregación.
OFICIAL_NACIONAL = {2022: 60.4, 2023: 62.2, 2024: 66.0, 2025: 71.3}


def household_file(anio: int) -> Path:
    return (
        RAW_DIR
        / str(anio)
        / f"2_BDD_DATOS_ABIERTOS_ENEMDU_TICS_{anio}_07_CSV"
        / f"enemdu_vivienda_hogar_tics_{anio}_07.csv"
    )


def read_micro(path: Path) -> pd.DataFrame:
    """Lee el microdato probando separadores; elige el que da más columnas."""
    best = None
    for sep in (";", "\t", ","):
        try:
            df = pd.read_csv(path, sep=sep, encoding="latin-1", low_memory=False, on_bad_lines="skip")
        except Exception:
            continue
        if best is None or df.shape[1] > best.shape[1]:
            best = df
    if best is None:
        raise RuntimeError(f"No se pudo leer {path}")
    # Normaliza nombres de columna: minúsculas y elimina cualquier prefijo no
    # alfanumérico (p. ej. el BOM UTF-8, que leído como latin-1 aparece como "ï»¿").
    best.columns = [
        re.sub(r"^[^0-9a-z_]+", "", str(c).strip().lower()) for c in best.columns
    ]
    return best


def to_number(series: pd.Series) -> pd.Series:
    return pd.to_numeric(series.astype(str).str.replace(",", ".", regex=False), errors="coerce")


def weighted_share(values: pd.Series, weights: pd.Series, yes_value: int = 1) -> tuple[float, int, float]:
    mask = values.notna() & (weights > 0)
    if not mask.any():
        return float("nan"), 0, 0.0
    w = weights[mask]
    yes = (values[mask] == yes_value).astype(float)
    denom = float(w.sum())
    share = float((w * yes).sum() / denom * 100)
    return round(share, 2), int(mask.sum()), round(denom, 2)


def build() -> None:
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    filas: list[dict] = []
    validacion: list[dict] = []

    for anio in ANIOS:
        path = household_file(anio)
        if not path.exists():
            print(f"[AVISO] No existe {path}, se omite {anio}")
            continue

        df = read_micro(path)
        cols = set(df.columns)
        if VAR_INTERNET_HOGAR not in cols:
            print(f"[AVISO] {anio}: no se encontró '{VAR_INTERNET_HOGAR}', se omite")
            continue

        v = to_number(df[VAR_INTERNET_HOGAR])
        peso_col = next((c for c in ("fexp", "fexp0", "factor", "factor_expansion") if c in cols), None)
        w = to_number(df[peso_col]).fillna(0) if peso_col else pd.Series(1.0, index=df.index)

        area = to_number(df["area"]) if "area" in cols else pd.Series(index=df.index, dtype=float)
        # El código `ciudad` es de 6 dígitos (provincia[2] + cantón[2] + parroquia[2]).
        # Las provincias 01-09 pierden el cero inicial al guardarse como número, por lo
        # que se rellena a 6 dígitos antes de extraer el código de provincia.
        ciudad = df["ciudad"].astype(str).str.replace(r"\.0$", "", regex=True).str.zfill(6)
        prov_cod = ciudad.str[:2]

        # Validación nacional (Total).
        nac_share, _, _ = weighted_share(v, w)
        esperado = OFICIAL_NACIONAL.get(anio)
        validacion.append({
            "anio": anio,
            "nacional_calculado": nac_share,
            "nacional_oficial": esperado,
            "diferencia": round(nac_share - esperado, 2) if esperado is not None else None,
        })

        # Por provincia × {Total, Urbana, Rural}.
        for cod in sorted(prov_cod.dropna().unique()):
            if cod not in PROVINCIAS:
                continue
            sel = prov_cod == cod
            cortes = {
                "Total": sel,
                "Urbana": sel & (area == 1),
                "Rural": sel & (area == 2),
            }
            for area_label, mask in cortes.items():
                share, n, peso = weighted_share(v[mask], w[mask])
                if n == 0 or pd.isna(share):
                    continue
                filas.append({
                    "anio": anio,
                    "provincia_codigo": cod,
                    "provincia": PROVINCIAS[cod],
                    "area": area_label,
                    "indicador": INDICADOR,
                    "valor": share,
                    "n_muestra": n,
                    "peso_total": peso,
                })

    if not filas:
        raise RuntimeError("No se generó ninguna fila provincial; revisar microdatos crudos.")

    out = pd.DataFrame(filas).sort_values(["anio", "area", "provincia_codigo"]).reset_index(drop=True)
    out_path = PROC_DIR / "inec_tic_provincias.csv"
    out.to_csv(out_path, index=False, encoding="utf-8")

    log = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "variable": VAR_INTERNET_HOGAR,
        "indicador": INDICADOR,
        "anios": ANIOS,
        "filas": len(out),
        "validacion_nacional": validacion,
        "salida": str(out_path),
    }
    with open(LOG_DIR / "provincias_tic_cobertura.json", "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)

    print(f"OK -> {out_path} ({len(out)} filas)")
    print("Validación nacional (calculado vs oficial):")
    for v in validacion:
        print(f"  {v['anio']}: {v['nacional_calculado']} vs {v['nacional_oficial']} (dif {v['diferencia']})")


if __name__ == "__main__":
    build()
