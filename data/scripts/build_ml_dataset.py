"""
Construye el dataset de entrenamiento para el modelo predictivo de acceso
a internet del hogar (aprendizaje supervisado, Capítulo IV §4.5).

Une, para cada ola ENEMDU-TIC (2022-2025), el archivo de vivienda/hogar
(variable objetivo `vi20`: 1 = el hogar tiene acceso a internet) con las
características socioeconómicas del JEFE DE HOGAR (p04 == 1) y la
composición del hogar derivada del archivo de personas.

Decisión metodológica: los predictores son exclusivamente socioeconómicos
y demográficos (área, provincia, tenencia de la vivienda, tamaño y
composición del hogar, educación/edad/sexo/ocupación/afiliación del jefe,
ingreso per cápita). Se EXCLUYE deliberadamente el equipamiento tecnológico
del hogar (computadora, smartphone, smart TV) porque es parte del mismo
constructo que la variable objetivo (acceso a recursos tecnológicos) y
usarlo como predictor produciría fuga de información (leakage).

Salida: data/processed/ml_hogares_tic.csv (una fila por hogar y año).

Uso:
    python data/scripts/build_ml_dataset.py
"""

from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

import pandas as pd

PROJECT_DIR = Path(__file__).resolve().parents[2]
RAW_DIR = PROJECT_DIR / "data/raw/inec_tic"
PROC_DIR = PROJECT_DIR / "data/processed"
LOG_DIR = PROJECT_DIR / "data/logs"

# Años con estructura ENEMDU-TIC homogénea (vi20, ciudad 6 dígitos, fexp).
ANIOS = [2022, 2023, 2024, 2025]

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

# Nivel de instrucción (nnivins, ENEMDU): 1=Ninguno, 2=Centro de
# alfabetización, 3=Educación básica, 4=Educación media/bachillerato,
# 5=Superior.
NIVEL_INSTRUCCION = {
    1: "Ninguno",
    2: "Alfabetización",
    3: "Básica",
    4: "Media/Bachillerato",
    5: "Superior",
}

# Cifras oficiales nacionales de hogares con internet, para validación.
OFICIAL_NACIONAL = {2022: 60.4, 2023: 62.2, 2024: 66.0, 2025: 71.3}


def micro_file(anio: int, tipo: str) -> Path:
    return (
        RAW_DIR
        / str(anio)
        / f"2_BDD_DATOS_ABIERTOS_ENEMDU_TICS_{anio}_07_CSV"
        / f"enemdu_{tipo}_tics_{anio}_07.csv"
    )


def read_micro(path: Path) -> pd.DataFrame:
    """Lee el microdato probando separadores; elige el que da más columnas."""
    best = None
    for sep in (";", "\t", ","):
        try:
            df = pd.read_csv(path, sep=sep, encoding="latin-1", low_memory=False, on_bad_lines="error")
        except Exception:
            continue
        if best is None or df.shape[1] > best.shape[1]:
            best = df
    if best is None:
        raise RuntimeError(f"No se pudo leer {path}")
    best.columns = [re.sub(r"^[^0-9a-z_]+", "", str(c).strip().lower()) for c in best.columns]
    return best


def num(series: pd.Series) -> pd.Series:
    return pd.to_numeric(series.astype(str).str.replace(",", ".", regex=False), errors="coerce")


def clave_hogar(df: pd.DataFrame) -> pd.Series:
    """Clave compuesta de hogar a partir de los campos de diseño muestral."""
    partes = [
        df[c].astype(str).str.replace(r"\.0$", "", regex=True).str.strip()
        for c in ("ciudad", "conglomerado", "panelm", "vivienda", "hogar")
    ]
    clave = partes[0]
    for p in partes[1:]:
        clave = clave + "-" + p
    return clave


def build_year(anio: int) -> pd.DataFrame | None:
    hogar_path = micro_file(anio, "vivienda_hogar")
    persona_path = micro_file(anio, "persona")
    if not hogar_path.exists() or not persona_path.exists():
        print(f"[AVISO] Faltan microdatos de {anio}, se omite")
        return None

    hog = read_micro(hogar_path)
    per = read_micro(persona_path)

    # El `id_hogar` publicado no es confiable en todas las olas (en 2023 el
    # archivo de hogares lo trae corrupto en notación científica), así que se
    # construye una clave compuesta con los campos de diseño muestral, que
    # cruza al 100% hogar-persona en las cuatro olas.
    for df in (hog, per):
        df["id_hogar"] = clave_hogar(df)

    # ── Hogar: objetivo, peso y contexto ────────────────────────────
    acceso = num(hog["vi20"])
    hog["tiene_internet"] = acceso.map({1: 1, 2: 0})
    hog["fexp_n"] = num(hog["fexp"]).fillna(0)
    hog["area_label"] = num(hog["area"]).map({1: "Urbana", 2: "Rural"})
    ciudad = hog["ciudad"].astype(str).str.replace(r"\.0$", "", regex=True).str.zfill(6)
    hog["provincia_codigo"] = ciudad.str[:2]
    hog["provincia"] = hog["provincia_codigo"].map(PROVINCIAS)
    # Tenencia de la vivienda: propia (3=la está pagando, 4=totalmente pagada).
    tenencia = num(hog["vi14"])
    hog["vivienda_propia"] = tenencia.isin([3, 4]).where(tenencia.notna()).astype("Int64")

    base = hog[[
        "id_hogar", "tiene_internet", "fexp_n", "area_label",
        "provincia_codigo", "provincia", "vivienda_propia",
    ]].copy()

    # ── Personas: composición del hogar ─────────────────────────────
    per["edad"] = num(per["p03"])
    per["asiste"] = num(per["p07"])
    comp = per.groupby("id_hogar").agg(
        n_miembros=("edad", "size"),
        n_menores=("edad", lambda s: int((s < 18).sum())),
        alguien_estudia=("asiste", lambda s: int((s == 1).any())),
    ).reset_index()

    # ── Jefe de hogar (p04 == 1) ────────────────────────────────────
    jefes = per[num(per["p04"]) == 1].copy()
    jefes = jefes.drop_duplicates(subset="id_hogar", keep="first")
    jefes["jefe_sexo"] = num(jefes["p02"]).map({1: "Hombre", 2: "Mujer"})
    jefes["jefe_edad"] = num(jefes["p03"])
    jefes["jefe_nivel_instruccion"] = num(jefes["nnivins"]).map(NIVEL_INSTRUCCION)
    condact = num(jefes["condact"])
    jefes["jefe_ocupado"] = condact.between(1, 6).where(condact.notna()).astype("Int64")
    # Seguro social (p05a): 10 = "ninguno"; el resto son afiliaciones.
    afiliacion = num(jefes["p05a"])
    jefes["jefe_afiliado_seguro"] = afiliacion.ne(10).where(afiliacion.notna()).astype("Int64")
    jefes["ingreso_per_capita"] = num(jefes["ingpc"])

    jefes = jefes[[
        "id_hogar", "jefe_sexo", "jefe_edad", "jefe_nivel_instruccion",
        "jefe_ocupado", "jefe_afiliado_seguro", "ingreso_per_capita",
    ]]

    df = base.merge(comp, on="id_hogar", how="left").merge(jefes, on="id_hogar", how="left")
    df.insert(0, "anio", anio)

    # Validación nacional ponderada contra la cifra oficial del INEC.
    w = df["fexp_n"]
    validos = df["tiene_internet"].notna() & w.gt(0)
    share = float((w[validos] * df.loc[validos, "tiene_internet"]).sum() / w[validos].sum() * 100)
    oficial = OFICIAL_NACIONAL.get(anio)
    print(f"  {anio}: {len(df):,} hogares | internet ponderado {share:.1f}% (oficial {oficial}%)")

    return df


def build() -> None:
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    print("Construyendo dataset ML de hogares (ENEMDU-TIC)...")
    frames = [df for anio in ANIOS if (df := build_year(anio)) is not None]
    if not frames:
        raise RuntimeError("No se generó ningún año; revisar microdatos crudos.")

    out = pd.concat(frames, ignore_index=True)

    # El modelo requiere casos completos; nunca se imputan respuestas binarias
    # desconocidas como ausencia de internet o afiliación.
    completas = out.dropna(subset=[
        "jefe_sexo", "jefe_edad", "jefe_nivel_instruccion", "ingreso_per_capita",
        "area_label", "provincia", "tiene_internet", "vivienda_propia",
        "jefe_ocupado", "jefe_afiliado_seguro",
    ])
    descartadas = len(out) - len(completas)

    out_path = PROC_DIR / "ml_hogares_tic.csv"
    completas.to_csv(out_path, index=False, encoding="utf-8")

    log = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "anios": ANIOS,
        "filas_totales": int(len(out)),
        "filas_completas": int(len(completas)),
        "filas_descartadas": int(descartadas),
        "pct_descartadas": round(descartadas / len(out) * 100, 2),
        "columnas": list(completas.columns),
        "salida": str(out_path),
    }
    with open(LOG_DIR / "ml_dataset.json", "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)

    print(f"OK -> {out_path} ({len(completas):,} filas, {descartadas} descartadas por datos incompletos)")


if __name__ == "__main__":
    build()
