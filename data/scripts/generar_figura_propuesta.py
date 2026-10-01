"""
Genera la Figura 1 del Capitulo III: diagrama de arquitectura de la propuesta.

El diagrama encadena los cinco bloques del sistema (datos -> nucleo de
pronostico -> validacion -> proyeccion y escenarios -> tablero). No contiene
ninguna cifra: describe el flujo, no resultados. Las metricas MAE/MAPE
concretas viven en las tablas del Capitulo IV y en la API.

La fuente equivalente en Mermaid esta en `tesis/figuras/figura1_propuesta.mmd`;
ambas deben mantenerse sincronizadas.

Paleta: la misma de `generar_figuras_tesis.py` (blue #2a78d6, green #1baf7a,
orange #eb6834), con relleno claro y borde saturado para que el diagrama se
lea tambien impreso en blanco y negro.

Uso:
    python data/scripts/generar_figura_propuesta.py
"""

from __future__ import annotations

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch

PROJECT_DIR = Path(__file__).resolve().parents[2]
OUT_PATH = PROJECT_DIR / "tesis/figuras/figura1_propuesta.png"

BLUE = "#2a78d6"
GREEN = "#1baf7a"
ORANGE = "#eb6834"
INK = "#0b0b0b"
SECONDARY_INK = "#52514e"
MUTED = "#898781"
SURFACE = "#fcfcfb"

BLUE_FILL = "#e7f0fb"
GREEN_FILL = "#e4f6ef"
ORANGE_FILL = "#fdeee7"
NEUTRAL_FILL = "#f2f1ec"

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Arial", "Segoe UI", "DejaVu Sans"],
    "font.size": 8,
    "text.color": INK,
    "figure.facecolor": SURFACE,
    "savefig.facecolor": SURFACE,
})


def caja(ax, x, y, ancho, alto, borde, relleno, grosor=1.3, estilo="solid", z=2):
    ax.add_patch(FancyBboxPatch(
        (x, y), ancho, alto,
        boxstyle="round,pad=0,rounding_size=1.2",
        linewidth=grosor, linestyle=estilo,
        edgecolor=borde, facecolor=relleno, zorder=z,
    ))


def rotulo(ax, x, y, texto, tamanio=8, peso="normal", color=INK, va="center", ha="center", cursiva=False):
    ax.text(x, y, texto, fontsize=tamanio, fontweight=peso, color=color,
            ha=ha, va=va, zorder=4,
            fontstyle="italic" if cursiva else "normal", linespacing=1.45)


def flecha(ax, x0, y0, x1, y1, color=SECONDARY_INK, grosor=1.2):
    ax.add_patch(FancyArrowPatch(
        (x0, y0), (x1, y1),
        arrowstyle="-|>", mutation_scale=9,
        linewidth=grosor, color=color, zorder=3,
        shrinkA=0, shrinkB=0,
    ))


def conector(ax, x0, y0, x1, y1, color=SECONDARY_INK, grosor=1.2):
    ax.plot([x0, x1], [y0, y1], color=color, linewidth=grosor, zorder=3, solid_capstyle="round")


def construir():
    # Formato apaisado: la version incrustada en la tesis se escala a 12,5 cm
    # de ancho, asi que un diagrama alto consumiria una pagina entera y
    # desbordaria el tope de 70 paginas de la version de entrega.
    fig, ax = plt.subplots(figsize=(6.3, 3.8), dpi=240)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.axis("off")

    columnas = (3.0, 35.65, 68.3)   # x de las tres columnas
    ancho_col = 28.7
    centros = tuple(x + ancho_col / 2 for x in columnas)

    # ── Bloque 1: datos ────────────────────────────────────────────
    caja(ax, 1, 84, 98, 14, BLUE, BLUE_FILL)
    rotulo(ax, 50, 94.5, "1 · Datos: fuentes oficiales", tamanio=9, peso="bold", color=BLUE)
    rotulo(ax, 50, 88,
           "INEC — ENEMDU-TIC, pobreza y empleo  ·  Banco Mundial — WDI  ·  FMI — WEO\n"
           "Descarga, limpieza y consolidación reproducibles en data/processed/",
           tamanio=7.2, color=SECONDARY_INK)

    conector(ax, 50, 84, 50, 74)

    # ── Bloque 2: núcleo de pronóstico (tres métodos en paralelo) ──
    caja(ax, 1, 38, 98, 43.5, MUTED, "#ffffff", grosor=1.0, estilo=(0, (4, 3)), z=1)
    rotulo(ax, 50, 78.5, "2 · Núcleo de pronóstico (ForecastService)", tamanio=9, peso="bold", color=SECONDARY_INK)

    # Barras de reparto y de reunión: los tres métodos se ajustan en
    # paralelo sobre la misma serie y entregan al mismo paso de validación.
    conector(ax, centros[0], 74, centros[2], 74, color=MUTED, grosor=1.0)
    conector(ax, centros[0], 50, centros[2], 50, color=MUTED, grosor=1.0)

    metodos = [
        (GREEN, GREEN_FILL, "Holt", "Suavizado exponencial doble\n(nivel + tendencia)", "MÉTODO CENTRAL", 2.0),
        (BLUE, BLUE_FILL, "OLS", "Regresión lineal con\nintervalos al 80 % y 95 %", "CONTRASTE", 1.1),
        (ORANGE, ORANGE_FILL, "ARIMA", "Orden (p, d, q)\nseleccionado por AIC", "CONTRASTE", 1.1),
    ]
    for x, centro, (borde, relleno, titulo, detalle, papel, grosor) in zip(columnas, centros, metodos):
        caja(ax, x, 54, ancho_col, 17, borde, relleno, grosor=grosor)
        rotulo(ax, centro, 67.3, titulo, tamanio=9.5, peso="bold", color=borde)
        rotulo(ax, centro, 61.5, detalle, tamanio=7, color=SECONDARY_INK)
        rotulo(ax, centro, 56.3, papel, tamanio=6.6, peso="bold", color=borde)
        flecha(ax, centro, 74, centro, 71, color=MUTED, grosor=1.0)
        conector(ax, centro, 54, centro, 50, color=MUTED, grosor=1.0)

    rotulo(ax, 3, 45,
           "Media móvil de 3 años: verificación de\ncordura, no es un contraste",
           tamanio=6.6, color=MUTED, cursiva=True, ha="left")

    # La salida del núcleo entra en la validación, primera caja de la fila
    # inferior, que se lee de izquierda a derecha.
    conector(ax, 50, 50, 50, 41)
    conector(ax, 50, 41, centros[0], 41)
    flecha(ax, centros[0], 41, centros[0], 31.5)

    # ── Bloques 3 a 5: validación, escenarios y tablero ────────────
    etapas = [
        (GREEN, GREEN_FILL, "3 · Validación\npor backtesting",
         "Hold-out de los dos\núltimos años · MAE y MAPE\nMétodo recomendado por serie"),
        (ORANGE, ORANGE_FILL, "4 · Proyección\ny escenarios",
         "Horizonte configurable\nTendencial, optimista\ny pesimista · cierre de brecha"),
        (BLUE, NEUTRAL_FILL, "5 · Dashboard\n(API REST y tablero)",
         "API REST (FastAPI)\nSiete vistas del tablero\nLos tres métodos, lado a lado"),
    ]
    for i, (x, centro, (borde, relleno, titulo, detalle)) in enumerate(zip(columnas, centros, etapas)):
        caja(ax, x, 2, ancho_col, 29.5, borde, relleno)
        rotulo(ax, centro, 24.5, titulo, tamanio=8.2, peso="bold", color=borde)
        rotulo(ax, centro, 12, detalle, tamanio=6.9, color=SECONDARY_INK)
        if i > 0:
            flecha(ax, x - 3.95, 16.75, x, 16.75)

    fig.tight_layout(pad=0.2)
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(OUT_PATH, bbox_inches="tight")
    plt.close(fig)
    print(f"Generado: {OUT_PATH.relative_to(PROJECT_DIR)}")


if __name__ == "__main__":
    construir()
