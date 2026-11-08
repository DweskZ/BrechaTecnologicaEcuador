"""
Verifica la concentración del peso de expansión por sector censal (UPM) en las
estimaciones provinciales de acceso a internet del hogar (ENEMDU-TIC 2022-2025).

Criterio: una estimación provincial se marca como INESTABLE cuando un solo
sector censal concentra más del 40 % del peso de expansión (`fexp`) de la
provincia en ese año. El sector se identifica con `ciudad` (código de 6
dígitos) + `conglomerado` (UPM del INEC) del archivo vivienda-hogar.

Reutiliza la lectura y los cortes de `build_provincias_tic.py`.

Salidas:
    data/processed/concentracion_peso_provincial.csv  (provincia x año, Total)
    data/logs/concentracion_peso_provincial.json      (brechas y detalle)

Uso:
    python data/scripts/concentracion_peso_provincial.py
"""

from __future__ import annotations

import json
import sys
from datetime import datetime
from pathlib import Path

import pandas as pd

sys.path.insert(0, str(Path(__file__).parent))
import build_provincias_tic as base  # noqa: E402

UMBRAL_PCT = 40.0
PROC_DIR = base.PROC_DIR
LOG_DIR = base.LOG_DIR


def _brechas(sub: pd.DataFrame) -> dict:
    """Brecha extrema con todas las provincias y solo con las estables."""

    def extremos(d: pd.DataFrame) -> dict:
        mx = d.loc[d["valor"].idxmax()]
        mn = d.loc[d["valor"].idxmin()]
        return {
            "mayor": mx["provincia"], "valor_mayor": float(mx["valor"]),
            "menor": mn["provincia"], "valor_menor": float(mn["valor"]),
            "brecha_pp": round(float(mx["valor"] - mn["valor"]), 2),
            "n_provincias": int(len(d)),
        }

    return {
        "todas": extremos(sub),
        "estables": extremos(sub[~sub["inestable"]]),
    }


def build() -> None:
    PROC_DIR.mkdir(parents=True, exist_ok=True)
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    filas: list[dict] = []
    rural_pastaza: dict = {}
    sensibilidad: list[dict] = []

    for anio in base.ANIOS:
        df = base.read_micro(base.household_file(anio))
        v = base.to_number(df[base.VAR_INTERNET_HOGAR])
        w = base.to_number(df["fexp"]).fillna(0)
        area = base.to_number(df["area"])
        ciudad = df["ciudad"].astype(str).str.replace(r"\.0$", "", regex=True).str.zfill(6)
        cong = df["conglomerado"].astype(str).str.replace(r"\.0$", "", regex=True)
        prov = ciudad.str[:2]
        sector = ciudad + "-" + cong
        sector_alt = prov + "-" + cong  # clave alternativa (sensibilidad)
        valido = v.notna() & (w > 0)

        for cod, nombre in base.PROVINCIAS.items():
            m = (prov == cod) & valido
            if not m.any():
                continue
            wp = w[m]
            pesos_sector = wp.groupby(sector[m]).sum()
            top = pesos_sector.idxmax()
            top_m = m & (sector == top)
            peso_max = float(pesos_sector.max() / wp.sum() * 100)
            alt = w[m].groupby(sector_alt[m]).sum()
            valor, n, peso = base.weighted_share(v[m], w[m])
            sin_top, _, _ = base.weighted_share(v[m & ~top_m], w[m & ~top_m])
            sin_pond = float((v[m] == 1).mean() * 100)
            filas.append({
                "anio": anio,
                "provincia_codigo": cod,
                "provincia": nombre,
                "valor": valor,
                "n_muestra": n,
                "peso_total": peso,
                "sector_mayor": top,
                "hogares_sector_mayor": int(top_m.sum()),
                "peso_max_sector_pct": round(peso_max, 1),
                "peso_max_sector_pct_clave_prov_cong": round(float(alt.max() / wp.sum() * 100), 1),
                "valor_sin_sector_mayor": sin_top,
                "acceso_sin_ponderar": round(sin_pond, 1),
                "inestable": bool(peso_max > UMBRAL_PCT),
            })

            if cod == "16" and anio == 2025:
                mr = m & (area == 2)
                ps = w[mr].groupby(sector[mr]).sum()
                tr = ps.idxmax()
                tm = mr & (sector == tr)
                rural_pastaza = {
                    "anio": 2025,
                    "peso_max_sector_rural_pct": round(float(ps.max() / w[mr].sum() * 100), 1),
                    "hogares_sector_rural": int(tm.sum()),
                    "hogares_sector_rural_con_internet": int((v[tm] == 1).sum()),
                    "hogares_rurales_muestra": int(mr.sum()),
                    "acceso_rural_ponderado": base.weighted_share(v[mr], w[mr])[0],
                    "acceso_rural_sin_ponderar": round(float((v[mr] == 1).mean() * 100), 1),
                    "acceso_rural_sin_sector_mayor": base.weighted_share(v[mr & ~tm], w[mr & ~tm])[0],
                }

    out = pd.DataFrame(filas).sort_values(["anio", "provincia_codigo"]).reset_index(drop=True)

    # Coherencia con la serie publicada en inec_tic_provincias.csv.
    ref = pd.read_csv(PROC_DIR / "inec_tic_provincias.csv", dtype={"provincia_codigo": str})
    ref = ref[ref["area"] == "Total"][["anio", "provincia_codigo", "valor", "n_muestra"]]
    cmp_ = out.merge(ref, on=["anio", "provincia_codigo"], suffixes=("", "_ref"))
    max_dif = float((cmp_["valor"] - cmp_["valor_ref"]).abs().max())
    n_dif = int((cmp_["n_muestra"] != cmp_["n_muestra_ref"]).sum())

    out_path = PROC_DIR / "concentracion_peso_provincial.csv"
    out.to_csv(out_path, index=False, encoding="utf-8")

    brechas = {int(a): _brechas(g) for a, g in out.groupby("anio")}
    marcadas = out[out["inestable"]][
        ["anio", "provincia", "peso_max_sector_pct", "hogares_sector_mayor", "valor",
         "valor_sin_sector_mayor", "acceso_sin_ponderar", "n_muestra"]
    ]
    sens = out[(out["peso_max_sector_pct_clave_prov_cong"] > UMBRAL_PCT) != out["inestable"]]

    log = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "criterio": f"un solo sector censal (ciudad + conglomerado) con > {UMBRAL_PCT} % del peso fexp provincial",
        "umbral_pct": UMBRAL_PCT,
        "coherencia_con_inec_tic_provincias": {"max_dif_valor_pp": max_dif, "filas_con_n_distinto": n_dif},
        "sensibilidad_clave_prov_conglomerado_cambia_marca": sens[["anio", "provincia"]].to_dict("records"),
        "estimaciones_inestables": marcadas.to_dict("records"),
        "brechas_extremas": brechas,
        "pastaza_2025_rural": rural_pastaza,
        "maximos_peso_sector_no_marcados": (
            out[~out["inestable"]].sort_values("peso_max_sector_pct", ascending=False)
            .head(5)[["anio", "provincia", "peso_max_sector_pct", "n_muestra"]].to_dict("records")
        ),
        "salida": str(out_path),
    }
    with open(LOG_DIR / "concentracion_peso_provincial.json", "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2, default=str)

    print(f"OK -> {out_path} ({len(out)} filas); dif max vs publicada: {max_dif} pp; n distinto: {n_dif}")
    print("\nEstimaciones inestables (> 40 %):")
    print(marcadas.to_string(index=False))
    print("\nMayores concentraciones no marcadas:")
    print(pd.DataFrame(log["maximos_peso_sector_no_marcados"]).to_string(index=False))
    print("\nBrecha extrema por año (todas vs estables):")
    for a, b in brechas.items():
        t, e = b["todas"], b["estables"]
        print(f"  {a}: todas {t['mayor']} {t['valor_mayor']} - {t['menor']} {t['valor_menor']} = {t['brecha_pp']} pp (n={t['n_provincias']}) | "
              f"estables {e['mayor']} {e['valor_mayor']} - {e['menor']} {e['valor_menor']} = {e['brecha_pp']} pp (n={e['n_provincias']})")
    print("\nPastaza 2025 rural:", rural_pastaza)
    print("Cambia la marca con clave prov+cong:", log["sensibilidad_clave_prov_conglomerado_cambia_marca"])


if __name__ == "__main__":
    build()
