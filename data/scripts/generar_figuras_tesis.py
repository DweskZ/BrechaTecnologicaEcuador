"""
Genera las Figuras 1-3 del Capitulo IV de la tesis (PNG, 200 dpi) a partir de
los datasets procesados y de la API en ejecucion (http://127.0.0.1:8000).

Paleta: slots categoricos validados de la skill dataviz (blue #2a78d6,
aqua/green #1baf7a, orange #eb6834). Cada serie lleva ademas un estilo de
linea/marcador distinto para que las figuras se distingan tambien en
blanco y negro (impresion).

Uso:
    python data/scripts/generar_figuras_tesis.py
"""

from __future__ import annotations

import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import pandas as pd
import requests

PROJECT_DIR = Path(__file__).resolve().parents[2]
PROC_DIR = PROJECT_DIR / "data/processed"
OUT_DIR = PROJECT_DIR / "tesis/figuras"
API = "http://127.0.0.1:8000"

# Paleta categorica (dataviz skill, slots 1/8/2) + ink/gridline.
BLUE = "#2a78d6"
ORANGE = "#eb6834"
GREEN = "#1baf7a"
RED = "#e34948"
INK = "#0b0b0b"
SECONDARY_INK = "#52514e"
MUTED = "#898781"
GRID = "#e1e0d9"
SURFACE = "#fcfcfb"

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Arial", "Segoe UI", "DejaVu Sans"],
    "font.size": 10,
    "axes.edgecolor": MUTED,
    "axes.labelcolor": SECONDARY_INK,
    "text.color": INK,
    "xtick.color": SECONDARY_INK,
    "ytick.color": SECONDARY_INK,
    "axes.grid": True,
    "grid.color": GRID,
    "grid.linewidth": 0.8,
    "figure.facecolor": SURFACE,
    "axes.facecolor": SURFACE,
    "savefig.facecolor": SURFACE,
})


def pct_formatter():
    return mticker.FuncFormatter(lambda v, _: f"{v:.0f}%")


# ---------------------------------------------------------------------------
# Figura 1: evolucion del acceso/uso de internet + brecha urbano-rural
# ---------------------------------------------------------------------------

def figura1():
    df = pd.read_csv(PROC_DIR / "inec_tic_series.csv")

    hogares = df[
        (df["indicador"] == "Hogares con acceso a internet (%)") & (df["area"] == "Total")
    ].sort_values("anio")
    personas = df[
        (df["indicador"] == "Personas que utilizan interneta  (%)") & (df["area"] == "Total")
    ].sort_values("anio")

    hog_urb = df[
        (df["indicador"] == "Hogares con acceso a internet (%)") & (df["area"] == "Urbana")
    ].sort_values("anio")
    hog_rur = df[
        (df["indicador"] == "Hogares con acceso a internet (%)") & (df["area"] == "Rural")
    ].sort_values("anio")
    brecha = hog_urb.merge(hog_rur, on="anio", suffixes=("_urb", "_rur"))
    brecha["brecha"] = brecha["valor_urb"] - brecha["valor_rur"]

    fig, (ax1, ax2) = plt.subplots(
        2, 1, figsize=(6.3, 5.6), dpi=200, sharex=True,
        gridspec_kw={"height_ratios": [2.1, 1]},
    )

    ax1.plot(hogares["anio"], hogares["valor"], color=BLUE, linewidth=2,
              marker="o", markersize=4, label="Hogares con acceso a internet")
    ax1.plot(personas["anio"], personas["valor"], color=ORANGE, linewidth=2,
              linestyle="--", marker="s", markersize=4,
              label="Personas que usan internet")
    ax1.set_ylabel("% (Total nacional)")
    ax1.yaxis.set_major_formatter(pct_formatter())
    ax1.set_ylim(0, 100)
    ax1.legend(frameon=False, loc="upper left", fontsize=9)
    ax1.set_title(
        "Evolución del acceso y uso de internet en Ecuador, 2014–2025",
        fontsize=11, fontweight="bold", color=INK, loc="left",
    )
    for spine in ("top", "right"):
        ax1.spines[spine].set_visible(False)

    ax2.bar(brecha["anio"], brecha["brecha"], color=GREEN, width=0.6,
             label="Brecha urbano-rural (hogares)")
    ax2.axhline(0, color=MUTED, linewidth=0.8)
    ax2.set_ylabel("Brecha (pp)")
    ax2.set_xlabel("Año")
    ax2.set_title(
        "Brecha urbano-rural en acceso de hogares (pp)",
        fontsize=9.5, color=SECONDARY_INK, loc="left",
    )
    for spine in ("top", "right"):
        ax2.spines[spine].set_visible(False)
    ax2.xaxis.set_major_locator(mticker.MaxNLocator(integer=True))

    fig.tight_layout()
    out = OUT_DIR / "figura1_tendencia.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Figura 2: brecha por provincia (extremos) + comparacion regional
# ---------------------------------------------------------------------------

def figura2():
    prov = pd.read_csv(PROC_DIR / "inec_tic_provincias.csv", dtype={"provincia_codigo": str})
    prov_2025 = prov[
        (prov["anio"] == 2025)
        & (prov["indicador"] == "Hogares con acceso a internet (%)")
        & (prov["area"] == "Total")
    ].sort_values("valor", ascending=False)

    top = prov_2025.head(3)
    bottom = prov_2025.tail(3)
    extremos = pd.concat([top, bottom]).sort_values("valor")
    nacional = 71.34

    regional = json.loads((Path("tesis/figuras") / "_regional_cache.json").read_text(encoding="utf-8")) \
        if (Path("tesis/figuras") / "_regional_cache.json").exists() else None
    if regional is None:
        resp = requests.get(f"{API}/api/banco-mundial/comparacion-regional", timeout=10)
        resp.raise_for_status()
        regional = resp.json()

    ranking_internet = next(
        r for r in regional["ranking_actual"] if r["indicador_codigo"] == "IT.NET.USER.ZS"
    )
    paises_df = pd.DataFrame(ranking_internet["paises"]).sort_values("valor")

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.3, 4.2), dpi=200)

    colors_prov = [RED if v < nacional else BLUE for v in extremos["valor"]]
    ax1.barh(extremos["provincia"], extremos["valor"], color=colors_prov)
    ax1.axvline(nacional, color=MUTED, linewidth=1.2, linestyle="--")
    ax1.text(nacional + 1, -0.7, f"Nacional {nacional:.1f}%", fontsize=7.5,
              color=SECONDARY_INK, ha="left", va="top")
    ax1.set_xlabel("Hogares con acceso a internet (%)")
    ax1.set_title("Provincias extremas (2025)", fontsize=10, fontweight="bold",
                   color=INK, loc="left")
    ax1.xaxis.set_major_formatter(pct_formatter())
    for spine in ("top", "right"):
        ax1.spines[spine].set_visible(False)

    colors_pais = [ORANGE if p == "Ecuador" else GREEN for p in paises_df["pais"]]
    ax2.barh(paises_df["pais"], paises_df["valor"], color=colors_pais)
    ax2.set_xlabel("Individuos que usan internet (%)")
    ax2.set_title("Comparación regional (2024)", fontsize=10, fontweight="bold",
                   color=INK, loc="left")
    ax2.xaxis.set_major_formatter(pct_formatter())
    for spine in ("top", "right"):
        ax2.spines[spine].set_visible(False)

    fig.suptitle(
        "Brecha digital por provincia y comparación regional",
        fontsize=11, fontweight="bold", color=INK, x=0.02, ha="left", y=1.02,
    )
    fig.tight_layout()
    out = OUT_DIR / "figura2_brechas.png"
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Figura 3: proyeccion al 2030 con banda de escenarios
# ---------------------------------------------------------------------------

def _forecast(serie_id: str) -> dict:
    resp = requests.get(f"{API}/api/prediccion/{serie_id}", params={"horizonte": 5}, timeout=10)
    resp.raise_for_status()
    return resp.json()


def figura3():
    personas = _forecast("personas_internet")
    hogares = _forecast("hogares_internet")

    fig, ax = plt.subplots(figsize=(6.3, 4.2), dpi=200)

    def plot_series(data: dict, color: str, label: str, marker: str):
        hist = pd.DataFrame(data["historico"])
        ax.plot(hist["anio"], hist["valor"], color=color, linewidth=2,
                 marker=marker, markersize=3.5, label=f"{label} (observado)")

        esc = data["escenarios"]
        tend = pd.DataFrame(esc["tendencial"])
        opt = pd.DataFrame(esc["optimista"])
        pes = pd.DataFrame(esc["pesimista"])

        last_hist = hist.iloc[-1]
        anios_proj = pd.concat([pd.Series([last_hist["anio"]]), tend["anio"]])
        valores_tend = pd.concat([pd.Series([last_hist["valor"]]), tend["valor"]])
        valores_opt = pd.concat([pd.Series([last_hist["valor"]]), opt["valor"]])
        valores_pes = pd.concat([pd.Series([last_hist["valor"]]), pes["valor"]])

        ax.plot(anios_proj, valores_tend, color=color, linewidth=2, linestyle="--",
                 label=f"{label} (proyección tendencial)")
        ax.fill_between(anios_proj, valores_pes.clip(upper=100), valores_opt.clip(upper=100),
                          color=color, alpha=0.15, linewidth=0)

        # Etiqueta directa del valor final (evita que el lector tenga que leer el eje).
        ultimo_anio, ultimo_valor = anios_proj.iloc[-1], valores_tend.iloc[-1]
        ax.annotate(f"{ultimo_valor:.1f}%", xy=(ultimo_anio, ultimo_valor),
                     xytext=(4, 0), textcoords="offset points",
                     fontsize=8, fontweight="bold", color=color, va="center")

    plot_series(personas, BLUE, "Personas que usan internet", "o")
    plot_series(hogares, ORANGE, "Hogares con acceso a internet", "s")

    ultimo_anio_obs = pd.DataFrame(personas["historico"])["anio"].max()
    ax.axvline(ultimo_anio_obs, color=MUTED, linewidth=1, linestyle=":")
    ax.annotate("Proyección →", xy=(0.83, 0.95), xycoords="axes fraction",
                 fontsize=8, color=MUTED, ha="right", va="top")

    ax.set_xlim(right=ultimo_anio_obs + 6.5)
    ax.set_ylim(0, 105)
    ax.yaxis.set_major_formatter(pct_formatter())
    ax.xaxis.set_major_locator(mticker.MaxNLocator(integer=True))
    ax.set_xlabel("Año")
    ax.set_ylabel("%")
    ax.set_title(
        "Proyección del acceso a internet al 2030 con banda de escenarios",
        fontsize=11, fontweight="bold", color=INK, loc="left",
    )
    ax.legend(frameon=False, loc="upper left", fontsize=7.5)
    for spine in ("top", "right"):
        ax.spines[spine].set_visible(False)

    fig.tight_layout()
    out = OUT_DIR / "figura3_proyeccion.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Figura 4: curva ROC del modelo de acceso a internet del hogar
# ---------------------------------------------------------------------------

def figura_roc():
    resp = requests.get(f"{API}/api/ml/modelo-acceso", timeout=120)
    resp.raise_for_status()
    data = resp.json()

    logistica = data["modelos"]["regresion_logistica"]
    bosque = data["modelos"]["random_forest"]

    import decimal

    def auc3(x):
        # Redondeo medio-arriba a 3 decimales, coherente con el texto de la tesis.
        q = decimal.Decimal(str(x)).quantize(decimal.Decimal("0.001"), rounding=decimal.ROUND_HALF_UP)
        return str(q).replace(".", ",")

    fig, ax = plt.subplots(figsize=(5.2, 4.6), dpi=200)
    ax.plot([0, 1], [0, 1], color=GRID, linewidth=1.0, linestyle="--", label="Azar (AUC = 0,50)")
    for modelo, color in ((logistica, BLUE), (bosque, GREEN)):
        roc = modelo["metricas"]["curva_roc"]
        auc = modelo["metricas"]["auc"]
        ax.plot(roc["fpr"], roc["tpr"], color=color, linewidth=2.0,
                label=f"{modelo['nombre']} (AUC = {auc3(auc)})")
    ax.set_xlim(0, 1); ax.set_ylim(0, 1.005)
    ax.set_xlabel("Tasa de falsos positivos (1 − especificidad)")
    ax.set_ylabel("Tasa de verdaderos positivos (sensibilidad)")
    ax.set_title(
        f"Curva ROC del modelo de acceso a internet del hogar ({data['anio']})",
        fontsize=10.5, fontweight="bold", color=INK, loc="left",
    )
    ax.legend(loc="lower right", frameon=False, fontsize=8.5)
    for spine in ("top", "right"):
        ax.spines[spine].set_visible(False)
    fig.tight_layout()
    out = OUT_DIR / "figura4_roc.png"
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Figura 5: determinantes del acceso segun el modelo de aprendizaje automatico
# ---------------------------------------------------------------------------

def figura4():
    resp = requests.get(f"{API}/api/ml/modelo-acceso", timeout=120)
    resp.raise_for_status()
    data = resp.json()

    logistica = data["modelos"]["regresion_logistica"]
    bosque = data["modelos"]["random_forest"]

    # Top coeficientes sin dummies de provincia (controles), para legibilidad.
    coefs = [c for c in logistica["coeficientes"] if not c["variable"].startswith("Provincia:")][:8]
    imps = [i for i in bosque["importancias"] if not i["variable"].startswith("Provincia:")][:8]

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(6.6, 4.0), dpi=200)

    cdf = pd.DataFrame(coefs).iloc[::-1]
    colores = [BLUE if v >= 0 else RED for v in cdf["coeficiente"]]
    ax1.barh(cdf["variable"], cdf["coeficiente"], color=colores)
    ax1.axvline(0, color=INK, linewidth=0.9)
    ax1.set_xlabel("Coeficiente estandarizado")
    ax1.set_title(f"Regresión logística (AUC = {logistica['metricas']['auc']:.2f})",
                   fontsize=9.5, fontweight="bold", color=INK, loc="left")
    ax1.tick_params(axis="y", labelsize=7.5)
    for spine in ("top", "right"):
        ax1.spines[spine].set_visible(False)

    idf = pd.DataFrame(imps).iloc[::-1]
    ax2.barh(idf["variable"], idf["importancia"], color=GREEN)
    ax2.set_xlabel("Importancia (Gini)")
    ax2.set_title(f"Random Forest (AUC = {bosque['metricas']['auc']:.2f})",
                   fontsize=9.5, fontweight="bold", color=INK, loc="left")
    ax2.tick_params(axis="y", labelsize=7.5)
    for spine in ("top", "right"):
        ax2.spines[spine].set_visible(False)

    fig.suptitle(
        f"Determinantes socioeconómicos del acceso a internet del hogar ({data['anio']})",
        fontsize=11, fontweight="bold", color=INK, x=0.02, ha="left", y=1.03,
    )
    fig.tight_layout()
    out = OUT_DIR / "figura5_modelo_ml.png"
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Figura 6: mapa de perfiles territoriales de brecha digital (K-means)
# ---------------------------------------------------------------------------

def figura5():
    from matplotlib.patches import Polygon as MplPolygon, Patch
    from matplotlib.collections import PatchCollection

    resp = requests.get(f"{API}/api/ml/clustering-provincias", timeout=60)
    resp.raise_for_status()
    data = resp.json()

    cluster_por_codigo = {}
    for cl in data["clusters"]:
        for p in cl["provincias"]:
            cluster_por_codigo[p["provincia_codigo"]] = cl["cluster"]

    geo = json.loads(
        Path("frontend/src/assets/ecuador_provincias.json").read_text(encoding="utf-8")
    )

    colores_cluster = {0: "#2464a4", 1: "#82acd8", 2: RED}
    etiquetas = {cl["cluster"]: f"{cl['perfil']} ({cl['n_provincias']})" for cl in data["clusters"]}
    # Pastaza queda aislada por una estimación inestable (§3.4); no se rotula como rezago crítico.
    etiquetas[2] = f"Perfil atípico (estimación inestable) ({data['clusters'][-1]['n_provincias']})"

    def rings(geometry):
        if geometry["type"] == "Polygon":
            return geometry["coordinates"]
        return [ring for poly in geometry["coordinates"] for ring in poly]

    fig, ax = plt.subplots(figsize=(6.0, 5.4), dpi=200)

    for feature in geo["features"]:
        cod = feature["properties"]["provincia_codigo"]
        if cod == "20":  # Galápagos se dibuja en recuadro aparte
            continue
        color = colores_cluster.get(cluster_por_codigo.get(cod), "#e5e5e0")
        patches = [MplPolygon(ring, closed=True) for ring in rings(feature["geometry"])]
        ax.add_collection(PatchCollection(patches, facecolor=color, edgecolor="white", linewidth=0.6))

    ax.autoscale_view()
    ax.set_aspect("equal")
    ax.axis("off")

    # Recuadro de Galápagos (esquina inferior izquierda).
    gal = next(f for f in geo["features"] if f["properties"]["provincia_codigo"] == "20")
    axg = fig.add_axes([0.10, 0.13, 0.20, 0.17])
    color_gal = colores_cluster.get(cluster_por_codigo.get("20"), "#e5e5e0")
    patches = [MplPolygon(ring, closed=True) for ring in rings(gal["geometry"])]
    axg.add_collection(PatchCollection(patches, facecolor=color_gal, edgecolor="white", linewidth=0.4))
    axg.autoscale_view()
    axg.set_aspect("equal")
    axg.set_xticks([]); axg.set_yticks([])
    for s in axg.spines.values():
        s.set_color(GRID)
    axg.set_title("Galápagos", fontsize=7, color=SECONDARY_INK)

    handles = [Patch(facecolor=colores_cluster[c], label=etiquetas[c]) for c in sorted(etiquetas)]
    ax.legend(handles=handles, loc="lower right", frameon=False, fontsize=8)
    ax.set_title(
        f"Perfiles territoriales de brecha digital, K-means ({data['anio']})",
        fontsize=11, fontweight="bold", color=INK, loc="left",
    )

    out = OUT_DIR / "figura6_clusters.png"
    fig.savefig(out, bbox_inches="tight")
    plt.close(fig)
    print(f"OK -> {out}")


# ---------------------------------------------------------------------------
# Comparacion de metodos de pronostico (Holt central + OLS y ARIMA de contraste)
# ---------------------------------------------------------------------------

def figura_comparacion_modelos():
    data = _forecast("personas_internet")
    hist = pd.DataFrame(data["historico"])
    validacion = data["validacion"]

    metodos = (
        ("holt", "Holt (método central)", BLUE, "o", "-"),
        ("regresion_lineal", "Regresión lineal (OLS)", GREEN, "s", "--"),
        ("arima", "ARIMA", ORANGE, "^", "-."),
        ("media_movil", "Media móvil (verificación)", MUTED, "x", ":"),
    )

    fig, ax = plt.subplots(figsize=(6.3, 4.2), dpi=200)
    ax.plot(hist["anio"], hist["valor"], color=INK, linewidth=2, marker="o",
            markersize=3.5, label="Observado (INEC)")

    ultimo = hist.iloc[-1]
    for clave, etiqueta, color, marker, estilo in metodos:
        bloque = data.get(clave) or {}
        if "proyeccion" not in bloque:
            continue
        proy = pd.DataFrame(bloque["proyeccion"])
        anios = pd.concat([pd.Series([ultimo["anio"]]), proy["anio"]])
        valores = pd.concat([pd.Series([ultimo["valor"]]), proy["valor"]])
        mape = (validacion.get(clave) or {}).get("mape")
        sufijo = f" — MAPE {mape:.2f} %".replace(".", ",") if mape is not None else ""
        ax.plot(anios, valores, color=color, linewidth=1.8, linestyle=estilo,
                marker=marker, markersize=3.5, label=f"{etiqueta}{sufijo}")

    ax.axvline(ultimo["anio"], color=MUTED, linewidth=1, linestyle=":")
    ax.annotate("Proyección →", xy=(0.98, 0.97), xycoords="axes fraction",
                fontsize=8, color=MUTED, ha="right", va="top")
    ax.set_ylim(0, 105)
    ax.yaxis.set_major_formatter(pct_formatter())
    ax.xaxis.set_major_locator(mticker.MaxNLocator(integer=True))
    ax.set_xlabel("Año")
    ax.set_ylabel("%")
    ax.set_title(
        "Uso de internet: contraste entre métodos de pronóstico",
        fontsize=11, fontweight="bold", color=INK, loc="left",
    )
    ax.legend(frameon=False, loc="lower right", fontsize=7.5)
    for spine in ("top", "right"):
        ax.spines[spine].set_visible(False)

    fig.tight_layout()
    out = OUT_DIR / "figura_comparacion_modelos.png"
    fig.savefig(out)
    plt.close(fig)
    print(f"OK -> {out}")


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    figura1()
    figura2()
    figura3()
    figura_comparacion_modelos()
    figura_roc()
    figura4()
    figura5()
