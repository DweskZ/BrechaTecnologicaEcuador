"""
Reestimaciones de la revisión rigurosa de la tesis (informe tesis/revisiones/REVISION-RIGUROSA.md).

Calcula, de forma reproducible, las cifras que sustituyen a las del borrador:

  A. Series de tiempo del Banco Mundial (§4.3): n de cada correlación (Tabla 5),
     OLS en niveles, OLS con tendencia lineal, influencia del año 2000,
     estimación sin 2000 y solo 2009-2024, correlaciones y OLS en primeras
     diferencias.
  B. Modelo de hogar (§4.5): métricas con especificidad, tasa sin información y
     exactitud balanceada; categoría de referencia "Ninguno" (Tabla 11, con
     "Básica"); AUC con 30 particiones por ola (media e intervalo percentil);
     validación con GroupKFold por sector (UPM); calibración por perfiles y por
     deciles sobre la partición de prueba (Tabla 12).
  C. Pronóstico (§4.4): sensibilidad del orden ARIMA (d fijado con KPSS y AIC
     comparado solo entre modelos con el mismo d) y del hueco del año 2021.

Salidas: data/logs/revision_reestimaciones.json y
data/processed/revision_calibracion_deciles.csv.

Uso (desde la raíz del repositorio):
    .venv/bin/python data/scripts/revision_reestimaciones.py
"""

from __future__ import annotations

import json
import sys
import warnings
from pathlib import Path

import numpy as np
import pandas as pd
import statsmodels.api as sm
from scipy import stats
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import GroupKFold, train_test_split
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.holtwinters import Holt
from statsmodels.tsa.stattools import kpss

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "backend"))

from infrastructure.data_repository import DataRepository  # noqa: E402
from use_cases.forecast_service import ForecastService  # noqa: E402
from use_cases.ml_service import (  # noqa: E402
    RANDOM_STATE,
    TEST_SIZE,
    MLService,
)

SALIDA_JSON = RAIZ / "data" / "logs" / "revision_reestimaciones.json"
SALIDA_DECILES = RAIZ / "data" / "processed" / "revision_calibracion_deciles.csv"

Y = "IT.NET.USER.ZS"
X3 = ["NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.XPD.TOTL.GD.ZS"]
FACTORES = {
    "NY.GDP.PCAP.CD": "PIB per cápita",
    "SP.URB.TOTL.IN.ZS": "Población urbana",
    "SI.POV.DDAY": "Pobreza < 2,15 USD/día",
    "SE.XPD.TOTL.GD.ZS": "Gasto en educación",
    "SL.UEM.TOTL.ZS": "Desempleo",
}


def _r(x, n=4):
    return None if x is None or (isinstance(x, float) and np.isnan(x)) else round(float(x), n)


# ── A. Series de tiempo ──────────────────────────────────────────────

def _ols(df: pd.DataFrame, cols: list[str], y: str = Y) -> dict:
    X = sm.add_constant(df[cols])
    m = sm.OLS(df[y], X).fit()
    return {
        "n": int(m.nobs),
        "anios": [int(df["anio"].min()), int(df["anio"].max())],
        "r2": _r(m.rsquared), "r2_aj": _r(m.rsquared_adj), "p_modelo": _r(m.f_pvalue, 6),
        "coef": {c: {"b": _r(m.params[c], 6), "p": _r(m.pvalues[c], 6)} for c in X.columns},
    }


def serie_tiempo(repo) -> dict:
    bm = repo.banco_mundial_pivot.sort_values("anio").reset_index(drop=True)
    out: dict = {}

    # Tabla 5: n de cada correlación (casos completos de cada par).
    t5 = {}
    for col, nombre in FACTORES.items():
        s = bm[["anio", Y, col]].dropna()
        pr = stats.pearsonr(s[Y], s[col])
        sp = stats.spearmanr(s[Y], s[col])
        t5[nombre] = {
            "n": int(len(s)), "anios": [int(s.anio.min()), int(s.anio.max())],
            "pearson": _r(pr.statistic), "p": _r(pr.pvalue, 6),
            "spearman": _r(sp.statistic), "p_spearman": _r(sp.pvalue, 6),
        }
    out["tabla5_correlaciones_niveles"] = t5

    muestra = bm[["anio", Y] + X3].dropna().reset_index(drop=True)
    out["muestra_ols_anios"] = [int(a) for a in muestra["anio"]]
    muestra["t"] = muestra["anio"] - muestra["anio"].min()
    out["ols_niveles"] = _ols(muestra, X3)
    out["ols_con_tendencia"] = _ols(muestra, X3 + ["anio"])
    out["corr_pib_anio"] = {
        "r_2000_2024": _r(stats.pearsonr(*bm[["anio", "NY.GDP.PCAP.CD"]].dropna().T.to_numpy()).statistic),
        "r_muestra_ols": _r(stats.pearsonr(muestra["anio"], muestra["NY.GDP.PCAP.CD"]).statistic),
    }
    out["corr_internet_anio_muestra"] = _r(stats.pearsonr(muestra["anio"], muestra[Y]).statistic)

    # Influencia del año 2000.
    X = sm.add_constant(muestra[X3])
    m = sm.OLS(muestra[Y], X).fit()
    infl = m.get_influence()
    cook = infl.cooks_distance[0]
    lev = infl.hat_matrix_diag
    out["influencia"] = {
        "cook_max": {"anio": int(muestra.loc[int(np.argmax(cook)), "anio"]), "valor": _r(cook.max(), 3)},
        "apalancamiento_2000": _r(lev[muestra.index[muestra.anio == 2000][0]], 3) if (muestra.anio == 2000).any() else None,
        "cook_2000": _r(cook[muestra.index[muestra.anio == 2000][0]], 3) if (muestra.anio == 2000).any() else None,
        "umbral_cook_4_sobre_n": _r(4 / len(muestra), 3),
        "umbral_apalancamiento_2k_sobre_n": _r(2 * (len(X3) + 1) / len(muestra), 3),
    }
    sin2000 = muestra[muestra.anio != 2000]
    out["ols_sin_2000"] = _ols(sin2000, X3)

    # Primeras diferencias entre años consecutivos.
    consec = bm.copy()
    cols = [Y] + list(FACTORES)
    d = pd.DataFrame({"anio": consec["anio"]})
    for c in cols:
        d["d_" + c] = consec[c].diff()
    d["gap"] = consec["anio"].diff()
    d = d[d["gap"] == 1]
    dif = {}
    for col, nombre in FACTORES.items():
        s = d[["d_" + Y, "d_" + col]].dropna()
        pr = stats.pearsonr(s["d_" + Y], s["d_" + col])
        dif[nombre] = {"n": int(len(s)), "r": _r(pr.statistic), "p": _r(pr.pvalue, 6)}
    out["correlaciones_primeras_diferencias"] = dif
    sd = d[["anio", "d_" + Y] + ["d_" + c for c in X3]].dropna()
    mod = sm.OLS(sd["d_" + Y], sm.add_constant(sd[["d_" + c for c in X3]])).fit()
    out["ols_primeras_diferencias"] = {
        "n": int(mod.nobs), "r2": _r(mod.rsquared), "p_modelo": _r(mod.f_pvalue, 6),
        "coef": {c: {"b": _r(mod.params[c], 6), "p": _r(mod.pvalues[c], 6)} for c in mod.params.index},
    }
    return out


# ── B. Modelo de hogar ───────────────────────────────────────────────

PERFILES = {
    "rural_instr_baja_ingreso_q1": lambda d, q: (
        (d.area_label == "Rural") & d.jefe_nivel_instruccion.isin(["Ninguno", "Alfabetización", "Básica"])
        & (d.ingreso_per_capita <= q[0.25])
    ),
    "urbano_instr_media_ingreso_intermedio": lambda d, q: (
        (d.area_label == "Urbana") & (d.jefe_nivel_instruccion == "Media/Bachillerato")
        & (d.ingreso_per_capita > q[0.25]) & (d.ingreso_per_capita <= q[0.75])
    ),
    "urbano_instr_superior_ingreso_q4": lambda d, q: (
        (d.area_label == "Urbana") & (d.jefe_nivel_instruccion == "Superior")
        & (d.ingreso_per_capita > q[0.75])
    ),
}


def modelo_hogar(repo, ml: MLService) -> dict:
    out: dict = {}
    res = ml.modelo_acceso()
    out["datos"] = res["datos"]
    out["tabla10"] = {
        k: {m: v for m, v in mod["metricas"].items() if m not in ("curva_roc", "matriz_confusion")}
        for k, mod in res["modelos"].items()
    }
    out["tabla10_matriz_confusion"] = {
        k: mod["metricas"]["matriz_confusion"] for k, mod in res["modelos"].items()
    }
    out["tabla11_logistica"] = res["modelos"]["regresion_logistica"]["coeficientes"][:14]
    out["tabla11_rf"] = res["modelos"]["random_forest"]["importancias"][:14]
    out["rf_importancia_instruccion"] = [
        i for i in res["modelos"]["random_forest"]["importancias"] if "Instrucción" in i["variable"]
    ]
    out["n_predictores"] = res["datos"]["n_predictores"]

    # AUC por ola: una partición (semilla 42) frente a 30 particiones.
    evo = ml.evolucion_determinantes()
    out["auc_por_ola"] = evo["anios"]
    out["coef_estandarizados_por_ola"] = {
        v["variable"]: [x["coeficiente"] for x in v["serie"]]
        for v in evo["variables"]
        if any(k in v["variable"] for k in ("miembros", "menores", "Ingreso", "Instrucción"))
    }

    # GroupKFold por sector (UPM = ciudad + conglomerado) en 2025.
    df = ml._dataset(2025)
    X, y, w = ml._matriz(df)
    partes = df["id_hogar"].str.split("-", expand=True)
    sector = (partes[0].str.zfill(6) + "-" + partes[1]).to_numpy()
    aucs, accs = [], []
    for tr, te in GroupKFold(n_splits=5).split(X, y, groups=sector):
        Xtr_s, Xte_s, _ = ml._escalar(X.iloc[tr], X.iloc[te])
        lg = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE).fit(Xtr_s, y[tr], sample_weight=w[tr])
        p = lg.predict_proba(Xte_s)[:, 1]
        aucs.append(roc_auc_score(y[te], p, sample_weight=w[te]))
        accs.append(float(np.average((p >= 0.5).astype(int) == y[te], weights=w[te])))
    out["groupkfold_sector_2025"] = {
        "k": 5, "n_sectores": int(len(set(sector))),
        "auc_media": _r(np.mean(aucs)), "auc_por_pliegue": [_r(a) for a in aucs],
        "exactitud_media": _r(np.mean(accs)),
    }

    # Calibración sobre la partición de prueba (misma semilla que la Tabla 10).
    d25 = df
    Xtr, Xte, ytr, yte, wtr, wte = train_test_split(
        X, y, w, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
    )
    # Los índices de train_test_split se conservan en X (RangeIndex) -> filas de d25.
    idx_te = Xte.index.to_numpy()
    Xtr_s, Xte_s, _ = ml._escalar(Xtr, Xte)
    lg = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE).fit(Xtr_s, ytr, sample_weight=wtr)
    from sklearn.ensemble import RandomForestClassifier
    rf = RandomForestClassifier(n_estimators=300, min_samples_leaf=5, random_state=RANDOM_STATE, n_jobs=-1)
    rf.fit(Xtr, ytr, sample_weight=wtr)
    p_lg = lg.predict_proba(Xte_s)[:, 1]
    p_rf = rf.predict_proba(Xte)[:, 1]
    te = d25.loc[idx_te].copy()
    te["p_lg"], te["p_rf"] = p_lg, p_rf

    # Cuartiles del ingreso per cápita (hogares de 2025, sin ponderar, como en el borrador).
    q = {0.25: float(d25["ingreso_per_capita"].quantile(0.25)), 0.75: float(d25["ingreso_per_capita"].quantile(0.75))}
    out["cuartiles_ingreso_per_capita_usd"] = {str(k): _r(v, 2) for k, v in q.items()}
    perfiles = {}
    for nombre, f in PERFILES.items():
        completo = d25[f(d25, q)]
        prueba = te[f(te, q)]
        perfiles[nombre] = {
            "n_muestra_2025": int(len(completo)),
            "obs_muestra_2025_pct": _r(np.average(completo.tiene_internet, weights=completo.fexp_n) * 100, 1),
            "n_prueba": int(len(prueba)),
            "observado_prueba_pct": _r(np.average(prueba.tiene_internet, weights=prueba.fexp_n) * 100, 1),
            "pred_logistica_prueba_pct": _r(np.average(prueba.p_lg, weights=prueba.fexp_n) * 100, 1),
            "pred_rf_prueba_pct": _r(np.average(prueba.p_rf, weights=prueba.fexp_n) * 100, 1),
        }
    out["tabla12_perfiles"] = perfiles

    # Calibración por deciles de la probabilidad predicha (logística), partición de prueba.
    te["decil"] = pd.qcut(te["p_lg"], 10, labels=False, duplicates="drop") + 1
    filas = []
    for dec, g in te.groupby("decil"):
        filas.append({
            "decil": int(dec), "n": int(len(g)),
            "pred_media_pct": _r(np.average(g.p_lg, weights=g.fexp_n) * 100, 1),
            "observado_pct": _r(np.average(g.tiene_internet, weights=g.fexp_n) * 100, 1),
        })
    dec_df = pd.DataFrame(filas)
    dec_df.to_csv(SALIDA_DECILES, index=False)
    out["calibracion_deciles_logistica"] = filas
    out["calibracion_resumen"] = {
        "dif_abs_media_pp": _r(np.average(np.abs(dec_df.pred_media_pct - dec_df.observado_pct), weights=dec_df.n), 2),
        "dif_abs_max_pp": _r(np.abs(dec_df.pred_media_pct - dec_df.observado_pct).max(), 2),
        "brier_logistica": out["tabla10"]["regresion_logistica"]["brier"],
        "brier_referencia_constante": _r(
            np.average((np.average(ytr, weights=wtr) - yte) ** 2, weights=wte), 4
        ),
    }
    return out


# ── C. Pronóstico ────────────────────────────────────────────────────

SERIES = ["hogares_internet", "personas_internet", "smartphone", "uso_internet_bm", "pobreza_nacional"]


def _d_kpss(v: np.ndarray) -> int:
    """Menor d (0-2) para el que KPSS (nivel, regresión 'c') no rechaza estacionariedad al 5 %."""
    x = v.copy()
    for d in range(3):
        try:
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                p = kpss(x, regression="c", nlags="auto")[1]
        except Exception:
            p = 0.0
        if p > 0.05:
            return d
        x = np.diff(x)
        if len(x) < 5:
            return d + 1
    return 2


def _mejor_arima(v: np.ndarray, d: int | None):
    """Mejor ARIMA por AIC; si d es None se comparan los cuatro órdenes del servicio."""
    ordenes = ForecastService.ORDENES_ARIMA if d is None else [
        (p, d, q) for p in (0, 1) for q in (0, 1) if not (p == 0 and q == 0 and d == 0)
    ]
    mejor = None
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        for o in ordenes:
            try:
                a = ARIMA(v, order=o, trend="t" if (d == 1) else None).fit()
            except Exception:
                continue
            if np.isfinite(a.aic) and (mejor is None or a.aic < mejor.aic):
                mejor = a
    return mejor


def _mape(real, pred):
    real, pred = np.asarray(real, float), np.asarray(pred, float)
    return float(np.mean(np.abs((real - pred) / real)) * 100)


def pronostico(fc: ForecastService) -> dict:
    out: dict = {}
    for sid in SERIES:
        info = fc._resolver_serie(sid)
        datos = info["datos"]
        anios = datos["anio"].to_numpy(float)
        v = datos["valor"].to_numpy(float)
        h = 2030 - int(anios[-1])
        fila: dict = {"n": int(len(v)), "ultimo_anio": int(anios[-1])}

        base = ForecastService._ajustar_arima(v)
        fila["servicio_actual"] = {
            "orden": list(base.model.order), "aic": _r(base.aic, 2),
            "valor_2030": _r(float(np.asarray(base.forecast(h))[-1]), 2),
        }
        d = _d_kpss(v)
        a = _mejor_arima(v, d)
        fila["d_kpss"] = d
        if a is not None:
            bt = _mejor_arima(v[:-2], _d_kpss(v[:-2]))
            fila["arima_d_fijo"] = {
                "orden": list(a.model.order), "aic": _r(a.aic, 2),
                "valor_2030": _r(float(np.asarray(a.forecast(h))[-1]), 2),
                "mape_backtest": _r(_mape(v[-2:], np.asarray(bt.forecast(2))), 2) if bt is not None else None,
            }
        # MAPE del servicio actual (misma ventana) para comparación directa.
        bt0 = ForecastService._ajustar_arima(v[:-2])
        fila["servicio_actual"]["mape_backtest"] = _r(_mape(v[-2:], np.asarray(bt0.forecast(2))), 2) if bt0 is not None else None

        # Hueco de 2021 (solo si la serie tiene un salto de dos años).
        saltos = np.where(np.diff(anios) > 1)[0]
        if len(saltos):
            idx = pd.Series(v, index=anios.astype(int)).reindex(range(int(anios[0]), int(anios[-1]) + 1))
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                nan_fit = ARIMA(idx.to_numpy(), order=tuple(base.model.order)).fit()
                interp = idx.interpolate().to_numpy()
                h_fit = Holt(interp, initialization_method="estimated").fit(optimized=True)
                h_orig = Holt(v, initialization_method="estimated").fit(optimized=True)
            fila["hueco_2021"] = {
                "arima_con_NaN_2021_valor_2030": _r(float(np.asarray(nan_fit.forecast(h))[-1]), 2),
                "holt_serie_original_valor_2030": _r(float(np.asarray(h_orig.forecast(h))[-1]), 2),
                "holt_interpolando_2021_valor_2030": _r(float(np.asarray(h_fit.forecast(h))[-1]), 2),
            }
        out[sid] = fila
    return out


def main() -> None:
    repo = DataRepository(data_dir=RAIZ / "data" / "processed")
    repo.load()
    resultado = {
        "A_serie_tiempo": serie_tiempo(repo),
        "B_modelo_hogar": modelo_hogar(repo, MLService(repo)),
        "C_pronostico": pronostico(ForecastService(repo)),
    }
    SALIDA_JSON.parent.mkdir(parents=True, exist_ok=True)
    SALIDA_JSON.write_text(json.dumps(resultado, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(resultado, ensure_ascii=False, indent=1))
    print(f"\nEscrito: {SALIDA_JSON.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
