import warnings; warnings.filterwarnings("ignore")
from pathlib import Path
import numpy as np, pandas as pd
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
from statsmodels.tsa.holtwinters import Holt
from statsmodels.tsa.arima.model import ARIMA
from scipy.optimize import curve_fit
from scipy import stats

BASE = Path(__file__).resolve().parents[2]
DATA = f"{BASE}/data/processed/inec_tic_series.csv"
OUTFIG = f"{BASE}/tesis/figuras/figura7_comparacion_modelos.png"
TARGET_YEAR = 2030

df = pd.read_csv(DATA)
cand = df[df["indicador"].str.contains("utilizan internet", case=False, na=False)]
print("indicador:", list(cand["indicador"].unique()), "| areas:", list(cand["area"].unique()))
s = cand[cand["area"] == "Total"].dropna(subset=["valor"]).sort_values("anio")
years = s["anio"].to_numpy(float); y = s["valor"].to_numpy(float)
print("SERIE (n=%d):" % len(y), list(zip(years.astype(int), y.round(1))))

future = np.arange(years[-1] + 1, TARGET_YEAR + 1)

def logistic(t, L, k, t0): return L / (1 + np.exp(-k * (t - t0)))

# ---- ajustes sobre toda la serie (proyección) ----
def fit_linear(tx, ty, fx):
    sl, ic, *_ = stats.linregress(tx, ty); return ic + sl * fx
def fit_holt(tx, ty, fx):
    return Holt(ty, initialization_method="estimated").fit(optimized=True).forecast(len(fx))
def fit_arima(tx, ty, fx):
    best = None
    for order in [(0,1,0),(1,1,0),(0,1,1),(1,1,1),(2,1,0),(1,1,2)]:
        try:
            m = ARIMA(ty, order=order).fit()
            if best is None or m.aic < best[0]: best = (m.aic, order, m)
        except Exception: pass
    return best[2].forecast(len(fx)), best[1]
def fit_logistic(tx, ty, fx):
    popt, _ = curve_fit(logistic, tx, ty, p0=[100, 0.2, tx.mean()],
                        bounds=([60, 0.01, 1990], [100, 2, 2060]), maxfev=20000)
    return logistic(fx, *popt), popt

proj = {}
proj["Regresión lineal"] = fit_linear(years, y, future)
proj["Holt"] = np.asarray(fit_holt(years, y, future))
arima_proj, arima_order = fit_arima(years, y, future); proj[f"ARIMA{arima_order}"] = np.asarray(arima_proj)
log_proj, log_par = fit_logistic(years, y, future); proj["Crecimiento logístico"] = np.asarray(log_proj)

# ---- backtesting: se ocultan los últimos 2 años ----
NT = 2
def backtest(fn):
    pred = np.asarray(fn(years[:-NT], y[:-NT], years[-NT:]))
    if isinstance(pred, tuple): pred = pred[0]
    te = y[-NT:]
    mae = float(np.mean(np.abs(te - pred))); mape = float(np.mean(np.abs((te - pred) / te)) * 100)
    return mae, mape
bt = {}
bt["Regresión lineal"] = backtest(fit_linear)
bt["Holt"] = backtest(fit_holt)
bt[f"ARIMA{arima_order}"] = backtest(lambda a,b,c: fit_arima(a,b,c)[0])
bt["Crecimiento logístico"] = backtest(lambda a,b,c: fit_logistic(a,b,c)[0])

print("\n=== BACKTESTING (oculta últimos 2 años) y proyección %d ===" % TARGET_YEAR)
print(f"{'Modelo':22s} {'MAE':>7s} {'MAPE%':>7s} {'->'+str(TARGET_YEAR):>10s}")
rows = []
for k in proj:
    mae, mape = bt[k]; v = float(proj[k][-1])
    print(f"{k:22s} {mae:7.2f} {mape:7.2f} {v:10.1f}")
    rows.append((k, mae, mape, v))
best_model = min(rows, key=lambda r: r[2])[0]
print("Mejor por MAPE:", best_model)

# ---- figura comparativa ----
colors = {"Regresión lineal": "#1f77b4", "Holt": "#ff7f0e",
          f"ARIMA{arima_order}": "#d62728", "Crecimiento logístico": "#2ca02c"}
plt.figure(figsize=(9, 5))
plt.plot(years, y, color="black", lw=2.2, label="Histórico")
for k, p in proj.items():
    xx = np.concatenate([[years[-1]], future]); yy = np.concatenate([[y[-1]], p])
    plt.plot(xx, yy, lw=1.8, color=colors.get(k), label=k)
plt.axhline(100, color="gray", ls=":", lw=0.8)
plt.xlabel("Año"); plt.ylabel("Personas que utilizan internet (%)")
plt.title("Proyección del uso de internet en el Ecuador (%d): comparación de modelos" % TARGET_YEAR)
plt.legend(loc="lower right", frameon=True); plt.grid(alpha=0.3)
plt.tight_layout(); plt.savefig(OUTFIG, dpi=150, bbox_inches="tight")
print("\nFigura:", OUTFIG)
