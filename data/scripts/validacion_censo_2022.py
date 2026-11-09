"""
Validacion externa de las estimaciones provinciales de la ENEMDU-TIC con el
Censo de Poblacion y Vivienda 2022 (INEC).

Fuente: tabulado TIC del CPV 2022 (8 tablas).
    https://www.censoecuador.gob.ec/wp-content/uploads/2023/12/03_2022_CPV_TIC.xlsx
    Pagina de resultados: https://www.censoecuador.gob.ec/resultados-censo/

Estructura verificada (inspeccion manual del libro):
  - Hoja "3"   : hogares por disponibilidad de bienes y servicios TIC, segun
                 provincia y area. Filas de datos desde la fila 13 (Excel).
                 Columnas: B=provincia, C=area ("Total X"/"Urbana"/"Rural"),
                 D..M = pares (Si, No) de: telefono convencional, celular,
                 television pagada, INTERNET FIJO (cols J,K), computadora.
  - Hoja "3.1" : igual, por canton. B=provincia, C=canton, D=area
                 ("Total X"/"Urbana"/"Rural"), E..N = mismos pares
                 (Internet fijo = cols K,L).
  - Fila 13 de ambas hojas es el Total Nacional.

Indicador: % hogares con internet = Si / (Si + No) de la columna
"Internet fijo" de la tabla (el censo pregunta por servicio de internet en el
hogar; el encabezado del tabulado dice "Internet fijo").

Comparacion con ENEMDU-TIC 2022 (data/processed/inec_tic_provincias.csv,
area Total) usando las banderas de inestabilidad de
data/processed/concentracion_peso_provincial.csv.

Uso:
    .venv/bin/python data/scripts/validacion_censo_2022.py
"""

from __future__ import annotations

import hashlib
import json
import sys
import unicodedata
from datetime import date
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import openpyxl
import pandas as pd
import requests

PROJECT_DIR = Path(__file__).resolve().parents[2]
RAW_DIR = PROJECT_DIR / "data/raw/censo_2022"
PROC_DIR = PROJECT_DIR / "data/processed"
LOG_DIR = PROJECT_DIR / "data/logs"
FIG_DIR = PROJECT_DIR / "tesis/figuras"

URL = "https://www.censoecuador.gob.ec/wp-content/uploads/2023/12/03_2022_CPV_TIC.xlsx"
XLSX = RAW_DIR / "03_2022_CPV_TIC.xlsx"

INDICADOR = "Hogares con acceso a internet (%)"
FOCO = ["Pastaza", "Napo", "Morona Santiago"]

# Estilo igual a generar_figuras_tesis.py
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


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", str(s))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return " ".join(s.lower().split())


def descargar() -> tuple[str, str]:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    if not XLSX.exists():
        r = requests.get(URL, timeout=120)
        r.raise_for_status()
        XLSX.write_bytes(r.content)
        print(f"Descargado {XLSX.name} ({len(r.content)/1e6:.2f} MB)")
    else:
        print(f"Ya existe {XLSX.name}; no se vuelve a descargar")
    sha = hashlib.sha256(XLSX.read_bytes()).hexdigest()
    print(f"SHA-256: {sha}")
    return sha, date.today().isoformat()


def leer_hoja(wb, nombre: str, ncols_key: int, col_si: int) -> pd.DataFrame:
    """Lee una hoja de datos. ncols_key = columnas B.. de claves (2 o 3);
    col_si = indice base-0 de la columna 'Internet fijo - Si'."""
    ws = wb[nombre]
    rows = list(ws.iter_rows(values_only=True))
    # Verificacion de encabezados (no se asume el diseno)
    print(f"\n--- Hoja {nombre}: encabezados (filas 9-11) ---")
    for i in (8, 9, 10):
        print(i + 1, [c for c in rows[i] if c is not None])
    hdr = rows[9]
    assert hdr[col_si] == "Internet fijo", f"Hoja {nombre}: col {col_si} = {hdr[col_si]!r}"
    assert rows[10][col_si] == "Sí" and rows[10][col_si + 1] == "No"
    out = []
    for i, r in enumerate(rows[12:], start=13):
        if r[1] is None or not isinstance(r[col_si], (int, float)):
            continue
        keys = list(r[1:1 + ncols_key])
        out.append(keys + [i, r[col_si], r[col_si + 1]])
    cols = (["prov", "area"] if ncols_key == 2 else ["prov", "canton", "area"])
    return pd.DataFrame(out, columns=cols + ["fila_excel", "si", "no"])


def pct(df):
    df["hogares"] = df["si"] + df["no"]
    df["pct_internet"] = (100 * df["si"] / df["hogares"]).round(2)
    return df


def main() -> int:
    sha, fecha = descargar()
    wb = openpyxl.load_workbook(XLSX, read_only=True, data_only=True)

    # ---------- Hoja 3 (provincia x area) ----------
    t3 = leer_hoja(wb, "3", 2, 9)
    nac = t3[t3.prov == "Total Nacional"]
    nac_total = nac[nac.area == "Total Nacional"].iloc[0]
    nac_urb = nac[nac.area == "Urbana"].iloc[0]
    nac_rur = nac[nac.area == "Rural"].iloc[0]
    print("\nNacional (fila 13):", nac_total.si, nac_total.no)

    p = t3[t3.prov != "Total Nacional"].copy()
    p["area_n"] = np.where(p.area.str.startswith("Total "), "Total", p.area)
    prov = p.pivot(index="prov", columns="area_n", values=["si", "no"])
    prov.columns = [f"{a}_{b.lower()}" for a, b in prov.columns]
    prov = prov.reset_index().rename(columns={"prov": "provincia"})
    # Verificacion: suma de provincias == total nacional reportado por el libro
    chk = {
        "si_total": (prov.si_total.sum(), nac_total.si),
        "no_total": (prov.no_total.sum(), nac_total.no),
        "si_urbana": (prov.si_urbana.sum(), nac_urb.si),
        "si_rural": (prov.si_rural.sum(), nac_rur.si),
    }
    for k, (a, b) in chk.items():
        print(f"Chequeo {k}: suma provincias={a:,} vs nacional del libro={b:,} ->",
              "OK" if a == b else "DIFIERE")
    assert all(a == b for a, b in chk.values()), "Suma de provincias != total nacional"

    for a in ("total", "urbana", "rural"):
        prov[f"hogares_{a}"] = prov[f"si_{a}"] + prov[f"no_{a}"]
        prov[f"pct_internet_{a}"] = (100 * prov[f"si_{a}"] / prov[f"hogares_{a}"]).round(2)
    prov = prov[["provincia", "hogares_total", "si_total", "pct_internet_total",
                 "hogares_urbana", "si_urbana", "pct_internet_urbana",
                 "hogares_rural", "si_rural", "pct_internet_rural"]]
    prov = prov.rename(columns={"si_total": "hogares_con_internet_total",
                                "si_urbana": "hogares_con_internet_urbana",
                                "si_rural": "hogares_con_internet_rural"})

    nac_pct = round(100 * nac_total.si / (nac_total.si + nac_total.no), 2)
    nac_pct_u = round(100 * nac_urb.si / (nac_urb.si + nac_urb.no), 2)
    nac_pct_r = round(100 * nac_rur.si / (nac_rur.si + nac_rur.no), 2)
    print(f"Nacional: {nac_pct}% (urbana {nac_pct_u}%, rural {nac_pct_r}%); "
          f"{len(prov)} filas de provincia/zona")

    # ---------- Hoja 3.1 (canton x area) ----------
    t31 = leer_hoja(wb, "3.1", 3, 10)
    c = t31[~t31.prov.isin(["Total Nacional"])].copy()
    c["area_n"] = np.where(c.area.str.startswith("Total "), "Total", c.area)
    # Fila de total provincial: canton == "Total <prov>"; se excluye
    c = c[~c.canton.str.startswith("Total ")]
    can = c.pivot(index=["prov", "canton"], columns="area_n", values=["si", "no"])
    can.columns = [f"{a}_{b.lower()}" for a, b in can.columns]
    can = can.reset_index().rename(columns={"prov": "provincia", "canton": "canton"})
    for a in ("total", "urbana", "rural"):
        can[f"hogares_{a}"] = can[f"si_{a}"] + can[f"no_{a}"]
        can[f"pct_internet_{a}"] = np.where(
            can[f"hogares_{a}"] > 0,
            (100 * can[f"si_{a}"] / can[f"hogares_{a}"]).round(2), np.nan)
    # Verificacion: cantones suman el total nacional
    s_can = int(can.si_total.sum())
    print(f"Chequeo cantones: suma si_total={s_can:,} vs nacional {nac_total.si:,} ->",
          "OK" if s_can == nac_total.si else "DIFIERE")
    assert s_can == nac_total.si
    can = can[["provincia", "canton", "hogares_total", "si_total", "pct_internet_total",
               "hogares_urbana", "si_urbana", "pct_internet_urbana",
               "hogares_rural", "si_rural", "pct_internet_rural"]]
    can = can.rename(columns={"si_total": "hogares_con_internet_total",
                              "si_urbana": "hogares_con_internet_urbana",
                              "si_rural": "hogares_con_internet_rural"})

    # Zonas no delimitadas u otras filas no provinciales
    nombres_enc = set(prov.provincia)
    print("Filas de la hoja 3 (provincias/zonas):", sorted(nombres_enc))

    prov["anio_censo"] = 2022
    can["anio_censo"] = 2022
    prov.to_csv(PROC_DIR / "censo_2022_tic_provincia.csv", index=False)
    can.to_csv(PROC_DIR / "censo_2022_tic_canton.csv", index=False)

    # ---------- Comparacion con ENEMDU-TIC ----------
    enc = pd.read_csv(PROC_DIR / "inec_tic_provincias.csv", dtype={"provincia_codigo": str})
    enc = enc[(enc.area == "Total") & (enc.indicador == INDICADOR)]
    conc = pd.read_csv(PROC_DIR / "concentracion_peso_provincial.csv", dtype={"provincia_codigo": str})

    prov["k"] = prov.provincia.map(norm)
    enc = enc.assign(k=enc.provincia.map(norm))
    conc = conc.assign(k=conc.provincia.map(norm))
    # Alias de nombres que difieren entre fuentes
    alias = {}
    for k in enc.k.unique():
        if k not in set(prov.k):
            cand = [x for x in prov.k if x.startswith(k) or k.startswith(x)]
            if len(cand) == 1:
                alias[k] = cand[0]
    if alias:
        print("Alias de nombre aplicados:", alias)
        enc["k"] = enc.k.replace(alias)
        conc["k"] = conc.k.replace(alias)

    e22 = enc[enc.anio == 2022][["k", "provincia", "valor", "n_muestra"]]
    c22 = conc[conc.anio == 2022][["k", "peso_max_sector_pct", "valor_sin_sector_mayor", "inestable"]]
    cmp_ = (prov[["k", "pct_internet_total"]]
            .merge(e22, on="k", how="inner")
            .merge(c22, on="k", how="left"))
    cmp_ = cmp_.rename(columns={"pct_internet_total": "censo_pct", "valor": "encuesta_pct",
                                "n_muestra": "encuesta_n"})
    cmp_["dif_pp"] = (cmp_.encuesta_pct - cmp_.censo_pct).round(2)
    cmp_["abs_dif_pp"] = cmp_.dif_pp.abs()
    cmp_["inestable"] = cmp_["inestable"].fillna(False).astype(bool)
    cmp_ = cmp_[["provincia", "censo_pct", "encuesta_pct", "dif_pp", "abs_dif_pp",
                 "encuesta_n", "peso_max_sector_pct", "valor_sin_sector_mayor", "inestable"]]
    assert len(cmp_) == 24, f"Se esperaban 24 provincias, hay {len(cmp_)}"
    cmp_ = cmp_.sort_values("dif_pp").reset_index(drop=True)
    cmp_["anio_encuesta"] = 2022
    cmp_.to_csv(PROC_DIR / "validacion_censo_encuesta.csv", index=False)

    def stats(d):
        return {
            "n": int(len(d)),
            "mae_pp": round(float(d.abs_dif_pp.mean()), 2),
            "sesgo_medio_pp": round(float(d.dif_pp.mean()), 2),
            "rmse_pp": round(float(np.sqrt((d.dif_pp ** 2).mean())), 2),
            "max_abs_pp": round(float(d.abs_dif_pp.max()), 2),
            "correlacion_pearson": round(float(np.corrcoef(d.censo_pct, d.encuesta_pct)[0, 1]), 3),
        }

    resumen = {"todas": stats(cmp_), "sin_inestables": stats(cmp_[~cmp_.inestable])}
    resumen["n_inestables_2022"] = int(cmp_.inestable.sum())
    # Muy influyente: provincia con mayor |dif|
    resumen["mayor_diferencia"] = cmp_.loc[cmp_.abs_dif_pp.idxmax(), ["provincia", "dif_pp"]].to_dict()
    # Excluyendo ademas las 3 provincias foco (por si el 2022 ya es atipico)
    resumen["sin_foco"] = stats(cmp_[~cmp_.provincia.isin(FOCO)])

    # ---------- Pregunta clave: Pastaza, Napo, Morona 2022-2025 ----------
    foco_rows = []
    for nombre in FOCO:
        k = norm(nombre)
        cen = float(prov.loc[prov.k == k, "pct_internet_total"].iloc[0])
        cc = conc[conc.k == k].sort_values("anio")
        for _, r in cc.iterrows():
            foco_rows.append({
                "provincia": nombre, "anio": int(r.anio), "censo_2022_pct": cen,
                "encuesta_pct": r.valor, "valor_sin_sector_mayor": r.valor_sin_sector_mayor,
                "peso_max_sector_pct": r.peso_max_sector_pct, "n_muestra": int(r.n_muestra),
                "inestable": bool(r.inestable),
                "dist_censo_a_encuesta_pp": round(abs(cen - r.valor), 2),
                "dist_censo_a_sin_sector_pp": round(abs(cen - r.valor_sin_sector_mayor), 2),
            })
    foco = pd.DataFrame(foco_rows)
    print("\n=== Provincias foco ===")
    print(foco.to_string(index=False))
    fl = foco[foco.inestable]
    resumen["foco_inestables"] = {
        "n": int(len(fl)),
        "dist_media_censo_a_encuesta_pp": round(float(fl.dist_censo_a_encuesta_pp.mean()), 2),
        "dist_media_censo_a_sin_sector_pp": round(float(fl.dist_censo_a_sin_sector_pp.mean()), 2),
        "mas_cercano_a_sin_sector": int((fl.dist_censo_a_sin_sector_pp < fl.dist_censo_a_encuesta_pp).sum()),
        "filas": fl[["provincia", "anio", "censo_2022_pct", "encuesta_pct",
                     "valor_sin_sector_mayor", "dist_censo_a_encuesta_pp",
                     "dist_censo_a_sin_sector_pp"]].to_dict("records"),
    }

    # ---------- Manabi ----------
    man = can[can.provincia == "Manabí"].copy()
    man_out = man[man.canton.isin(["Manta", "Portoviejo"])][
        ["canton", "hogares_total", "pct_internet_total", "pct_internet_urbana", "pct_internet_rural"]]
    print("\n=== Manabí (Manta y Portoviejo) ===")
    print(man_out.to_string(index=False))
    man_prov = prov.loc[prov.provincia == "Manabí", "pct_internet_total"].iloc[0]

    # ---------- Salida por consola ----------
    print("\n=== Comparacion censo 2022 vs ENEMDU-TIC 2022 (area Total) ===")
    print(cmp_.drop(columns="anio_encuesta").to_string(index=False))
    print("\nResumen:", json.dumps(resumen, indent=2, ensure_ascii=False))
    print("\nNOTA: censo levantado nov-2022 a 2023; ENEMDU-TIC es jul-2022. "
          "Definiciones: el tabulado censal es 'Internet fijo' en el hogar; "
          "la encuesta mide 'hogares con acceso a internet'.")

    # ---------- Log ----------
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    log = {
        "fuente_url": URL,
        "pagina_resultados": "https://www.censoecuador.gob.ec/resultados-censo/",
        "fecha_descarga": fecha,
        "archivo": str(XLSX.relative_to(PROJECT_DIR)),
        "sha256": sha,
        "hojas_usadas": {"3": "provincia x area, filas Excel 13+, columna J/K = Internet fijo Si/No",
                         "3.1": "canton x area, filas Excel 13+, columna K/L = Internet fijo Si/No"},
        "indicador": "% hogares con internet = Si/(Si+No), columna 'Internet fijo' del tabulado",
        "n_provincias": int(len(prov)),
        "n_cantones": int(len(can)),
        "nacional": {"hogares": int(nac_total.si + nac_total.no), "con_internet": int(nac_total.si),
                     "pct": nac_pct, "pct_urbana": nac_pct_u, "pct_rural": nac_pct_r},
        "chequeos": {"suma_provincias_igual_nacional": True, "suma_cantones_igual_nacional": True},
        "resumen_comparacion_2022": resumen,
        "foco_pastaza_napo_morona": foco.to_dict("records"),
        "manabi": {"provincia_pct": float(man_prov),
                   "cantones": man_out.to_dict("records"),
                   "n_cantones_manabi": int(len(man))},
        "caveats": [
            "Censo: nov-2022 a 2023; ENEMDU-TIC: jul-2022.",
            "Censo reporta 'Internet fijo' en el hogar; ENEMDU 'acceso a internet' (puede incluir otras formas).",
            "No hay estimaciones inestables en 2022; la comparacion con 2023-2025 es de nivel, no de punto.",
        ],
    }
    (LOG_DIR / "validacion_censo_2022.json").write_text(
        json.dumps(log, indent=2, ensure_ascii=False, default=str), encoding="utf-8")

    # ---------- Figura ----------
    FIG_DIR.mkdir(parents=True, exist_ok=True)
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 4.9), gridspec_kw={"width_ratios": [1.05, 1]})
    lo, hi = 15, 90
    a1.plot([lo, hi], [lo, hi], color=MUTED, lw=1.2, ls="--", zorder=1, label="Línea de 45°")
    otras = cmp_[~cmp_.provincia.isin(FOCO) & ~cmp_.inestable]
    a1.scatter(otras.censo_pct, otras.encuesta_pct, s=38, color=BLUE, zorder=3,
               label="Provincias (ENEMDU 2022)")
    inest = cmp_[cmp_.inestable]
    if len(inest):
        a1.scatter(inest.censo_pct, inest.encuesta_pct, s=70, marker="D", color=RED,
                   zorder=4, label="Estimación inestable")
    f = cmp_[cmp_.provincia.isin(FOCO)]
    a1.scatter(f.censo_pct, f.encuesta_pct, s=70, marker="s", color=ORANGE, zorder=4,
               label="Pastaza, Napo, Morona Santiago")
    for _, r in f.iterrows():
        a1.annotate(r.provincia, (r.censo_pct, r.encuesta_pct), xytext={"Morona Santiago": (-8, 9), "Napo": (7, 5), "Pastaza": (-52, -14)}[r.provincia],
                    textcoords="offset points", fontsize=9, color=INK)
    a1.set_xlim(lo, hi); a1.set_ylim(lo, hi)
    a1.set_xlabel("Censo 2022: hogares con internet (%)")
    a1.set_ylabel("ENEMDU-TIC 2022: hogares con acceso a internet (%)")
    a1.set_title("(a) Nivel provincial, 2022", loc="left", fontsize=10.5, color=INK)
    a1.legend(frameon=False, fontsize=8.5, loc="upper left")
    a1.set_aspect("equal")
    r_all = resumen["todas"]
    a1.text(0.98, 0.04, f"r = {r_all['correlacion_pearson']:.2f}  ·  EAM = {r_all['mae_pp']:.1f} pp",
            transform=a1.transAxes, ha="right", fontsize=9, color=SECONDARY_INK)

    # Panel b: serie encuesta 2022-2025 vs nivel censal
    colores = {"Pastaza": ORANGE, "Napo": BLUE, "Morona Santiago": GREEN}
    marc = {"Pastaza": "o", "Napo": "s", "Morona Santiago": "^"}
    for nombre in FOCO:
        d = foco[foco.provincia == nombre]
        a2.plot(d.anio, d.encuesta_pct, color=colores[nombre], lw=1.6, marker=marc[nombre],
                ms=6, label=f"{nombre}", zorder=3)
        dd = d[d.inestable]
        a2.scatter(dd.anio, dd.encuesta_pct, s=150, facecolors="none", edgecolors=RED,
                   linewidths=1.8, zorder=4)
        a2.axhline(d.censo_2022_pct.iloc[0], color=colores[nombre], lw=1, ls=":", alpha=.9)
        a2.text(2025.08, d.censo_2022_pct.iloc[0], f"censo {d.censo_2022_pct.iloc[0]:.0f} %",
                fontsize=8, color=colores[nombre], va="center",
                bbox=dict(boxstyle="round,pad=0.15", fc=SURFACE, ec="none"))
    a2.scatter([], [], s=150, facecolors="none", edgecolors=RED, linewidths=1.8,
               label="Estimación inestable")
    a2.set_xlim(2021.8, 2026.0)
    a2.set_xticks([2022, 2023, 2024, 2025])
    a2.set_ylim(10, 70)
    a2.set_xlabel("Año de la encuesta")
    a2.set_ylabel("ENEMDU-TIC: hogares con internet (%)")
    a2.set_title("(b) Encuesta 2022-2025 frente al nivel censal 2022 (punteado)",
                 loc="left", fontsize=10.5, color=INK)
    a2.legend(frameon=False, fontsize=8.5, loc="upper left")
    for ax in (a1, a2):
        for s in ("top", "right"):
            ax.spines[s].set_visible(False)
    fig.tight_layout()
    fig.savefig(FIG_DIR / "figura_validacion_censo.png", dpi=200)
    plt.close(fig)
    print("\nFigura:", FIG_DIR / "figura_validacion_censo.png")
    return 0


if __name__ == "__main__":
    sys.exit(main())
