"""
Descomposición no lineal de Fairlie (2005) de la brecha digital de hogares
(Capítulo IV, sección de descomposición).

Pregunta: ¿la brecha de acceso a internet del hogar se asocia principalmente
con las características socioeconómicas observables de los hogares (ingreso,
educación, empleo, composición, vivienda) o con un componente no explicado
por ellas (oferta territorial, infraestructura, precios, factores no
observados y diferencias de coeficientes)?

Comparaciones (A = grupo con mayor acceso, B = grupo de referencia):
  (a) urbano (A) frente a rural (B)
  (b) quintil 5 (A) frente a quintil 1 (B) de ingreso per cápita del hogar
Muestras: cada ola ENEMDU-TIC 2022-2025 y el agrupado con efectos fijos de año.

Procedimiento (Fairlie 2005; procedimiento estándar `fairlie` de Stata):
  * Resultado: tiene_internet (hogar con internet, 0/1).
  * Modelo logit ponderado con el factor de expansión (fexp_n), con
    coeficientes de la muestra agrupada de ambos grupos (más un indicador de
    grupo cuyo efecto queda en la parte no explicada).
  * Explicada = media_w F(X_A b) - media_w F(X_B b). Se empareja cada hogar
    de A con uno de B por rango de la probabilidad predicha (acoplamiento
    exacto de cuantiles ponderados, que conserva las dos distribuciones
    marginales) y se sustituyen secuencialmente las variables de B por las
    de A. Como la contribución depende del orden, se promedia sobre
    permutaciones aleatorias del orden (NPERM_PUNTO por muestra).
  * No explicada = brecha total - explicada.
  * Errores estándar: bootstrap por conglomerados (sector = ciudad +
    conglomerado, UPM del INEC; se remuestrean sectores con reemplazo dentro
    de cada año; los quintiles se recalculan en cada réplica). IC percentil
    95 %.
  * Sensibilidades: (i) orden de grupos (aleatorio, fijo, inverso);
    (ii) sin las provincias-año marcadas como inestables en
    concentracion_peso_provincial.csv; (iii) coeficientes del grupo A o del
    grupo B en lugar de los agrupados. Validación: Oaxaca-Blinder lineal (LPM)
    con la misma especificación.

Quintiles: cortes ponderados por fexp_n (hogares) del ingreso per cápita del
hogar (`ingpc`), calculados por año. Con esta construcción, el acceso en jul-2025
es Q1 50,8 % y Q5 84,3 %, igual que las cifras publicadas por el INEC.

Uso:
    .venv/bin/python data/scripts/descomposicion_fairlie.py [--rep 1000]
"""

from __future__ import annotations

import argparse
import json
import multiprocessing as mp
import time
from datetime import datetime
from pathlib import Path

import numpy as np
import pandas as pd

PROJECT_DIR = Path(__file__).resolve().parents[2]
PROC_DIR = PROJECT_DIR / "data/processed"
LOG_DIR = PROJECT_DIR / "data/logs"

SEED = 20260515
ANIOS = [2022, 2023, 2024, 2025]
NPERM_PUNTO = 1000   # permutaciones del orden en la estimación puntual
NPERM_BOOT = 40      # permutaciones por réplica bootstrap
B_DEFECTO = 1000     # réplicas bootstrap (las usadas en los resultados de la tesis)
COMPARACIONES = ["urbano_rural", "q5_q1"]
# Coeficientes de la especificación principal. Urbano-rural: logit agrupado con
# indicador de grupo (opción por defecto de `fairlie`). Q5-Q1: logit agrupado SIN
# indicador, porque el indicador de grupo es casi colineal con el ingreso (el
# grupo se define por ingreso) y reparte de forma inestable el efecto entre
# pendiente de ingreso e indicador. La alternativa se reporta como sensibilidad.
PRINCIPAL = {"urbano_rural": "agrupado", "q5_q1": "agrupado_sd"}
ALTERNA = {"urbano_rural": "agrupado_sd", "q5_q1": "agrupado"}
MUESTRAS = ["2022", "2023", "2024", "2025", "agrupado"]

GRUPOS = ["Ingreso", "Educación", "Laboral", "Demografía", "Vivienda", "Efectos de año"]
# término -> (grupo, columnas)
TERMINOS = {
    "Ingreso per cápita (log)": "Ingreso",
    "Educación del jefe": "Educación",
    "Jefe ocupado": "Laboral",
    "Jefe afiliado a seguro": "Laboral",
    "Edad del jefe (y cuadrado)": "Demografía",
    "Jefe mujer": "Demografía",
    "Tamaño del hogar": "Demografía",
    "Número de menores": "Demografía",
    "Alguien estudia": "Demografía",
    "Vivienda propia": "Vivienda",
    "Efectos fijos de año": "Efectos de año",
}


# ---------------------------------------------------------------------------
# Datos
# ---------------------------------------------------------------------------

def cargar():
    d = pd.read_csv(PROJECT_DIR / "data/processed/ml_hogares_tic.csv",
                    dtype={"provincia_codigo": str})
    partes = d["id_hogar"].str.split("-", expand=True)
    d["sector"] = (d["anio"].astype(str) + "-" + partes[0].str.zfill(6) + "-" + partes[1])
    inest = pd.read_csv(PROC_DIR / "concentracion_peso_provincial.csv",
                        dtype={"provincia_codigo": str})
    inest = inest[inest["inestable"]][["anio", "provincia_codigo"]].assign(inestable=True)
    d = d.merge(inest, on=["anio", "provincia_codigo"], how="left")
    d["inestable"] = d["inestable"].fillna(False).astype(bool)
    return d


class Datos:
    """Matrices por término listas para indexar por posición."""

    def __init__(self, d: pd.DataFrame):
        self.d = d.reset_index(drop=True)
        d = self.d
        self.n = len(d)
        self.y = d["tiene_internet"].to_numpy(float)
        self.w = d["fexp_n"].to_numpy(float)
        self.anio = d["anio"].to_numpy(int)
        self.rural = (d["area_label"] == "Rural").to_numpy()
        self.ing = d["ingreso_per_capita"].to_numpy(float)
        self.inestable = d["inestable"].to_numpy()
        nivel = d["jefe_nivel_instruccion"]
        edad = d["jefe_edad"].to_numpy(float)
        cols = {
            "Ingreso per cápita (log)": np.log(self.ing)[:, None],
            "Educación del jefe": np.column_stack([
                nivel.eq("Básica"), nivel.eq("Media/Bachillerato"), nivel.eq("Superior")
            ]).astype(float),  # referencia: sin instrucción / alfabetización
            "Jefe ocupado": d[["jefe_ocupado"]].to_numpy(float),
            "Jefe afiliado a seguro": d[["jefe_afiliado_seguro"]].to_numpy(float),
            "Edad del jefe (y cuadrado)": np.column_stack([edad, edad ** 2 / 100]),
            "Jefe mujer": (d["jefe_sexo"] == "Mujer").to_numpy(float)[:, None],
            "Tamaño del hogar": d[["n_miembros"]].to_numpy(float),
            "Número de menores": d[["n_menores"]].to_numpy(float),
            "Alguien estudia": d[["alguien_estudia"]].to_numpy(float),
            "Vivienda propia": d[["vivienda_propia"]].to_numpy(float),
        }
        self.cols = cols
        self.term_names = list(cols)
        self.anio_dum = np.column_stack([(self.anio == a).astype(float) for a in ANIOS[1:]])
        # sectores por año -> lista de arrays de posiciones
        self.sectores = {}
        for a in ANIOS:
            pos = np.flatnonzero(self.anio == a)
            codes, uniq = pd.factorize(d["sector"].to_numpy()[pos])
            orden = np.argsort(codes, kind="stable")
            cortes = np.cumsum(np.bincount(codes))[:-1]
            self.sectores[a] = np.split(pos[orden], cortes)

    def matriz(self, idx, agrupado: bool):
        """X (constante + términos) y lista de (nombre, columnas) por término."""
        bloques = [np.ones((len(idx), 1))]
        terms = []
        c = 1
        for nombre in self.term_names:
            m = self.cols[nombre][idx]
            bloques.append(m)
            terms.append((nombre, list(range(c, c + m.shape[1]))))
            c += m.shape[1]
        if agrupado:
            m = self.anio_dum[idx]
            bloques.append(m)
            terms.append(("Efectos fijos de año", list(range(c, c + m.shape[1]))))
        return np.hstack(bloques), terms


# ---------------------------------------------------------------------------
# Utilidades estadísticas
# ---------------------------------------------------------------------------

def logistica(z):
    return 1.0 / (1.0 + np.exp(-z))


def logit_ponderado(X, y, w, iters=50, tol=1e-10):
    """Logit por máxima verosimilitud ponderada (IRLS)."""
    w = w / w.mean()
    b = np.zeros(X.shape[1])
    p0 = np.clip(np.average(y, weights=w), 1e-6, 1 - 1e-6)
    b[0] = np.log(p0 / (1 - p0))
    for _ in range(iters):
        p = logistica(X @ b)
        s = w * p * (1 - p) + 1e-12
        z = X @ b + (y - p) / np.maximum(p * (1 - p), 1e-12)
        XtW = X.T * s
        nuevo = np.linalg.solve(XtW @ X + 1e-9 * np.eye(X.shape[1]), XtW @ z)
        if np.max(np.abs(nuevo - b)) < tol:
            b = nuevo
            break
        b = nuevo
    return b


def cortes_quintiles(x, w):
    o = np.argsort(x, kind="stable")
    c = np.cumsum(w[o]) / w.sum()
    xs = x[o]
    return [xs[min(np.searchsorted(c, q), len(xs) - 1)] for q in (0.2, 0.4, 0.6, 0.8)]


def acoplar(lpA, wA, lpB, wB):
    """Acoplamiento exacto por rango (cuantiles ponderados) de A con B.

    Devuelve índices de A, índices de B y pesos de cada par (suman 1).
    """
    oA, oB = np.argsort(lpA, kind="stable"), np.argsort(lpB, kind="stable")
    cA, cB = np.cumsum(wA[oA]) / wA.sum(), np.cumsum(wB[oB]) / wB.sum()
    cA[-1] = cB[-1] = 1.0
    br = np.union1d(cA, cB)
    br = br[br > 0]
    ini = np.concatenate([[0.0], br[:-1]])
    dw = br - ini
    ok = dw > 1e-15
    mid = (ini + br)[ok] / 2
    iA = oA[np.minimum(np.searchsorted(cA, mid, side="right"), len(cA) - 1)]
    iB = oB[np.minimum(np.searchsorted(cB, mid, side="right"), len(cB) - 1)]
    return iA, iB, dw[ok] / dw[ok].sum()


def contribuciones(delta, lp0, wt, ordenes):
    """Sustitución secuencial B->A. delta: (K, T) cambios en el predictor lineal."""
    T = delta.shape[1]
    out = np.zeros(T)
    f0 = logistica(lp0)
    for orden in ordenes:
        lp = lp0.copy()
        f_ant = f0
        for j in orden:
            lp = lp + delta[:, j]
            f_nu = logistica(lp)
            out[j] += np.dot(wt, f_nu - f_ant)
            f_ant = f_nu
    return out / len(ordenes)


# ---------------------------------------------------------------------------
# Descomposición
# ---------------------------------------------------------------------------

def descomponer(X, y, w, esA, terms, rng, nperm, coef="agrupado", extras=False, total=None):
    """Descomposición de Fairlie A frente a B.

    coef: 'agrupado' (principal), 'A' o 'B'.
    extras=True añade órdenes de grupos (aleatorio, fijo, inverso) y LPM.
    """
    yA, yB, wA, wB = y[esA], y[~esA], w[esA], w[~esA]
    brecha = np.average(yA, weights=wA) - np.average(yB, weights=wB)
    if coef == "agrupado":
        Xd = np.column_stack([X, esA.astype(float)])
        b = logit_ponderado(Xd, y, w)[:-1]
    elif coef == "agrupado_sd":
        b = logit_ponderado(X, y, w)
    elif coef == "total_sd":
        b = logit_ponderado(*total)
    elif coef == "A":
        b = logit_ponderado(X[esA], yA, wA)
    else:
        b = logit_ponderado(X[~esA], yB, wB)
    XA, XB = X[esA], X[~esA]
    iA, iB, wt = acoplar(XA @ b, wA, XB @ b, wB)
    XAp, XBp = XA[iA], XB[iB]
    lp0 = XBp @ b
    T = len(terms)
    delta = np.column_stack([(XAp[:, c] - XBp[:, c]) @ b[c] for _, c in terms])
    expl = float(np.dot(wt, logistica(lp0 + delta.sum(1)) - logistica(lp0)))
    ordenes = [rng.permutation(T) for _ in range(nperm)]
    contrib = contribuciones(delta, lp0, wt, ordenes)
    res = {"brecha": float(brecha), "explicada": expl, "contrib_term": contrib,
           "tasaA": float(np.average(yA, weights=wA)), "tasaB": float(np.average(yB, weights=wB))}
    if extras:
        gnames = [GRUPOS[i] for i in range(len(GRUPOS))]
        gcols = {g: [j for j, (nm, _) in enumerate(terms) if TERMINOS[nm] == g] for g in gnames}
        gcols = {g: v for g, v in gcols.items() if v}
        gl = list(gcols)
        dg = np.column_stack([delta[:, gcols[g]].sum(1) for g in gl])
        og = [rng.permutation(len(gl)) for _ in range(nperm)]
        res["grupos"] = gl
        res["g_aleat"] = contribuciones(dg, lp0, wt, og)
        res["g_fijo"] = contribuciones(dg, lp0, wt, [np.arange(len(gl))])
        res["g_inverso"] = contribuciones(dg, lp0, wt, [np.arange(len(gl))[::-1]])
        res["lpm"] = oaxaca_lineal(X, y, w, esA, terms, con_dummy=(coef == "agrupado"))
    return res


def oaxaca_lineal(X, y, w, esA, terms, con_dummy=True):
    """Oaxaca-Blinder lineal (LPM) con coeficientes agrupados y dummy de grupo."""
    Xd = np.column_stack([X, esA.astype(float)]) if con_dummy else X
    sw = np.sqrt(w / w.mean())
    beta = np.linalg.lstsq(Xd * sw[:, None], y * sw, rcond=None)[0][:X.shape[1]]
    mA = np.average(X[esA], axis=0, weights=w[esA])
    mB = np.average(X[~esA], axis=0, weights=w[~esA])
    contrib = np.array([(mA[c] - mB[c]) @ beta[c] for _, c in terms])
    return {"explicada": float(contrib.sum()), "contrib_term": contrib}


def asignar_quintiles(dat: Datos, idx_por_anio):
    """Devuelve, por año, (posiciones, quintil 1..5)."""
    out = {}
    for a, idx in idx_por_anio.items():
        c = cortes_quintiles(dat.ing[idx], dat.w[idx])
        out[a] = (idx, np.searchsorted(c, dat.ing[idx], side="left") + 1)
    return out


def grupos_comparacion(dat, idx_por_anio, comp, muestra):
    """(idx, esA) para una comparación y muestra."""
    anios = ANIOS if muestra == "agrupado" else [int(muestra)]
    quint = asignar_quintiles(dat, {a: idx_por_anio[a] for a in anios}) if comp == "q5_q1" else None
    idxs, esA = [], []
    for a in anios:
        if comp == "urbano_rural":
            idx = idx_por_anio[a]
            idxs.append(idx)
            esA.append(~dat.rural[idx])
        else:
            idx, q = quint[a]
            m = (q == 5) | (q == 1)
            idxs.append(idx[m])
            esA.append(q[m] == 5)
    return np.concatenate(idxs), np.concatenate(esA)


def correr_una(dat, idx_por_anio, comp, muestra, rng, nperm, coef="agrupado", extras=False):
    idx, esA = grupos_comparacion(dat, idx_por_anio, comp, muestra)
    X, terms = dat.matriz(idx, agrupado=(muestra == "agrupado"))
    total = None
    if coef == "total_sd":
        ia = np.concatenate([idx_por_anio[a] for a in (ANIOS if muestra == "agrupado" else [int(muestra)])])
        Xt, _ = dat.matriz(ia, agrupado=(muestra == "agrupado"))
        total = (Xt, dat.y[ia], dat.w[ia])
    r = descomponer(X, dat.y[idx], dat.w[idx], esA, terms, rng, nperm, coef, extras, total)
    r["terms"] = [t for t, _ in terms]
    r["n"] = int(len(idx))
    r["nA"], r["nB"] = int(esA.sum()), int((~esA).sum())
    return r


def sumar_grupos(r_terms, contrib):
    g = {}
    for nm, v in zip(r_terms, contrib):
        g[TERMINOS[nm]] = g.get(TERMINOS[nm], 0.0) + v
    return g


# ---------------------------------------------------------------------------
# Bootstrap por conglomerados
# ---------------------------------------------------------------------------

_DAT = None


def _rep_boot(args):
    seed, nperm = args
    rng = np.random.default_rng(seed)
    idx_por_anio = {}
    for a in ANIOS:
        secs = _DAT.sectores[a]
        elegidos = rng.integers(0, len(secs), len(secs))
        idx_por_anio[a] = np.concatenate([secs[s] for s in elegidos])
    out = {}
    for comp in COMPARACIONES:
        for m in MUESTRAS:
            try:
                r = correr_una(_DAT, idx_por_anio, comp, m, rng, nperm, coef=PRINCIPAL[comp])
                g = sumar_grupos(r["terms"], r["contrib_term"])
                out[(comp, m)] = (r["brecha"], r["explicada"], g, r["contrib_term"])
            except Exception:
                out[(comp, m)] = None
    return out


def percentil(v, q):
    return float(np.percentile(v, q))


# ---------------------------------------------------------------------------
# Principal
# ---------------------------------------------------------------------------

def main():
    global _DAT
    ap = argparse.ArgumentParser()
    ap.add_argument("--rep", type=int, default=B_DEFECTO)
    ap.add_argument("--nperm", type=int, default=NPERM_PUNTO)
    args = ap.parse_args()
    t0 = time.time()

    d = cargar()
    dat = Datos(d)
    _DAT = dat
    idx_todo = {a: np.flatnonzero(dat.anio == a) for a in ANIOS}
    rng = np.random.default_rng(SEED)

    # ---- Comprobación de quintiles frente a cifras del INEC (jul-2025)
    q25 = asignar_quintiles(dat, {2025: idx_todo[2025]})[2025]
    acceso_q = {k: float(np.average(dat.y[q25[0]][q25[1] == k], weights=dat.w[q25[0]][q25[1] == k]) * 100)
                for k in (1, 5)}
    print(f"Acceso Q1/Q5 2025 (propio): {acceso_q[1]:.1f} / {acceso_q[5]:.1f} (INEC 50,8 / 84,3)")

    # ---- Estimaciones puntuales (principal y sensibilidades)
    filas_main, filas_contr = [], []
    puntual = {}
    sin_inest = {a: idx_todo[a][~dat.inestable[idx_todo[a]]] for a in ANIOS}

    def registrar_contr(comp, m, espec, r_terms, contrib, brecha, nivel="grupo", ic=None):
        if nivel == "grupo":
            g = contrib if isinstance(contrib, dict) else sumar_grupos(r_terms, contrib)
            items = list(g.items())
        else:
            items = list(zip(r_terms, contrib))
        for nombre, v in items:
            fila = {"comparacion": comp, "muestra": m, "especificacion": espec, "nivel": nivel,
                    "componente": nombre,
                    "grupo": nombre if nivel == "grupo" else TERMINOS[nombre],
                    "contribucion_pp": v * 100,
                    "pct_de_brecha": v / brecha * 100,
                    "ic95_inf_pp": np.nan, "ic95_sup_pp": np.nan,
                    "ic95_inf_pct": np.nan, "ic95_sup_pct": np.nan}
            if ic and (nivel, nombre) in ic:
                lo, hi, plo, phi = ic[(nivel, nombre)]
                fila.update(ic95_inf_pp=lo * 100, ic95_sup_pp=hi * 100,
                            ic95_inf_pct=plo, ic95_sup_pct=phi)
            filas_contr.append(fila)

    for comp in COMPARACIONES:
        for m in MUESTRAS:
            r = correr_una(dat, idx_todo, comp, m, rng, args.nperm, coef=PRINCIPAL[comp], extras=True)
            puntual[(comp, m)] = r
            rs = correr_una(dat, sin_inest, comp, m, rng, args.nperm, coef=PRINCIPAL[comp])
            ral = correr_una(dat, idx_todo, comp, m, rng, args.nperm // 5, coef=ALTERNA[comp])
            puntual[(comp, m, "alterna")] = ral
            rA = correr_una(dat, idx_todo, comp, m, rng, args.nperm // 5, coef="A")
            rB = correr_una(dat, idx_todo, comp, m, rng, args.nperm // 5, coef="B")
            puntual[(comp, m, "sin_inestables")] = rs
            puntual[(comp, m, "coefA")] = rA
            puntual[(comp, m, "coefB")] = rB
            print(f"  {comp:13s} {m:9s} brecha {r['brecha']*100:5.1f} pp | explicada {r['explicada']*100:5.1f} pp "
                  f"({r['explicada']/r['brecha']*100:5.1f} %) | LPM {r['lpm']['explicada']*100:5.1f} pp")

    # ---- Bootstrap
    print(f"Bootstrap por conglomerados: {args.rep} réplicas...")
    sembrillas = np.random.SeedSequence(SEED + 1).generate_state(args.rep)
    ctx = mp.get_context("fork")
    with ctx.Pool(max(1, mp.cpu_count() - 1)) as pool:
        reps = pool.map(_rep_boot, [(int(s), NPERM_BOOT) for s in sembrillas], chunksize=4)
    print(f"  bootstrap listo en {time.time() - t0:.0f} s")

    for comp in COMPARACIONES:
        for m in MUESTRAS:
            r = puntual[(comp, m)]
            v = [x[(comp, m)] for x in reps if x[(comp, m)] is not None]
            br = np.array([a[0] for a in v]); ex = np.array([a[1] for a in v])
            ex_pct = ex / br * 100; ne_pp = (br - ex) * 100; ne_pct = (1 - ex / br) * 100
            ic = lambda arr: (percentil(arr, 2.5), percentil(arr, 97.5))
            g_boot = {}
            for a in v:
                for gnm, val in a[2].items():
                    g_boot.setdefault(gnm, []).append((val, a[0]))
            t_boot = {}
            for a in v:
                for nm, val in zip(r["terms"], a[3]):
                    t_boot.setdefault(nm, []).append((val, a[0]))
            icmap = {}
            for gnm, lst in g_boot.items():
                arr = np.array(lst)
                icmap[("grupo", gnm)] = (percentil(arr[:, 0], 2.5), percentil(arr[:, 0], 97.5),
                                         percentil(arr[:, 0] / arr[:, 1] * 100, 2.5),
                                         percentil(arr[:, 0] / arr[:, 1] * 100, 97.5))
            for nm, lst in t_boot.items():
                arr = np.array(lst)
                icmap[("variable", nm)] = (percentil(arr[:, 0], 2.5), percentil(arr[:, 0], 97.5),
                                           percentil(arr[:, 0] / arr[:, 1] * 100, 2.5),
                                           percentil(arr[:, 0] / arr[:, 1] * 100, 97.5))
            b_pp = r["brecha"] * 100
            e_pp = r["explicada"] * 100
            lpm_pp = r["lpm"]["explicada"] * 100
            base = {"comparacion": comp, "muestra": m, "n": r["n"], "n_A": r["nA"], "n_B": r["nB"],
                    "acceso_A_pct": r["tasaA"] * 100, "acceso_B_pct": r["tasaB"] * 100, "brecha_pp": b_pp}
            ex_ic, br_ic = ic(ex * 100), ic(br * 100)
            filas_main.append({**base, "especificacion": "principal",
                "explicada_pp": e_pp, "explicada_ic_inf_pp": ex_ic[0], "explicada_ic_sup_pp": ex_ic[1],
                "explicada_pct": e_pp / b_pp * 100, "explicada_ic_inf_pct": ic(ex_pct)[0], "explicada_ic_sup_pct": ic(ex_pct)[1],
                "no_explicada_pp": b_pp - e_pp, "no_explicada_ic_inf_pp": ic(ne_pp)[0], "no_explicada_ic_sup_pp": ic(ne_pp)[1],
                "no_explicada_pct": 100 - e_pp / b_pp * 100, "no_explicada_ic_inf_pct": ic(ne_pct)[0], "no_explicada_ic_sup_pct": ic(ne_pct)[1],
                "lpm_explicada_pp": lpm_pp, "lpm_explicada_pct": lpm_pp / b_pp * 100,
                "brecha_ic_inf_pp": br_ic[0], "brecha_ic_sup_pp": br_ic[1], "n_replicas_validas": len(v)})
            registrar_contr(comp, m, "principal", r["terms"], r["contrib_term"], r["brecha"], "grupo", icmap)
            registrar_contr(comp, m, "principal", r["terms"], r["contrib_term"], r["brecha"], "variable", icmap)
            # sensibilidades (estimación puntual)
            registrar_contr(comp, m, "grupos_orden_aleatorio", None, dict(zip(r["grupos"], r["g_aleat"])), r["brecha"])
            registrar_contr(comp, m, "grupos_orden_fijo", None, dict(zip(r["grupos"], r["g_fijo"])), r["brecha"])
            registrar_contr(comp, m, "grupos_orden_inverso", None, dict(zip(r["grupos"], r["g_inverso"])), r["brecha"])
            registrar_contr(comp, m, "lpm", r["terms"], r["lpm"]["contrib_term"], r["brecha"], "grupo")
            etq_alt = "coef_agrupado_sin_indicador" if ALTERNA[comp] == "agrupado_sd" else "coef_agrupado_con_indicador"
            for etiqueta, rr in (("sin_inestables", puntual[(comp, m, "sin_inestables")]),
                                 (etq_alt, puntual[(comp, m, "alterna")]),
                                 ("coef_grupo_A", puntual[(comp, m, "coefA")]),
                                 ("coef_grupo_B", puntual[(comp, m, "coefB")])):
                bb, ee = rr["brecha"] * 100, rr["explicada"] * 100
                filas_main.append({"comparacion": comp, "muestra": m, "n": rr["n"], "n_A": rr["nA"], "n_B": rr["nB"],
                    "acceso_A_pct": rr["tasaA"] * 100, "acceso_B_pct": rr["tasaB"] * 100, "brecha_pp": bb,
                    "especificacion": etiqueta, "explicada_pp": ee, "explicada_pct": ee / bb * 100,
                    "no_explicada_pp": bb - ee, "no_explicada_pct": 100 - ee / bb * 100})
                registrar_contr(comp, m, etiqueta, rr["terms"], rr["contrib_term"], rr["brecha"], "grupo")

    df_main = pd.DataFrame(filas_main)
    df_c = pd.DataFrame(filas_contr)
    df_main.to_csv(PROC_DIR / "descomposicion_fairlie.csv", index=False, encoding="utf-8", float_format="%.4f")
    df_c.to_csv(PROC_DIR / "descomposicion_fairlie_contribuciones.csv", index=False, encoding="utf-8", float_format="%.4f")

    # ---- Validación del logit propio frente a statsmodels (una muestra)
    import statsmodels.api as sm
    idx, esA = grupos_comparacion(dat, idx_todo, "urbano_rural", "2025")
    X, _ = dat.matriz(idx, False)
    Xd = np.column_stack([X, esA.astype(float)])
    w = dat.w[idx] / dat.w[idx].mean()
    b_sm = sm.GLM(dat.y[idx], Xd, family=sm.families.Binomial(), freq_weights=w).fit().params
    b_pr = logit_ponderado(Xd, dat.y[idx], dat.w[idx])
    dif_max = float(np.max(np.abs(b_sm - b_pr)))

    log = {
        "fecha_ejecucion": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "semilla": SEED,
        "n_hogares": int(dat.n),
        "anios": ANIOS,
        "n_por_anio": {str(a): int((dat.anio == a).sum()) for a in ANIOS},
        "n_sectores_por_anio": {str(a): len(dat.sectores[a]) for a in ANIOS},
        "replicas_bootstrap": int(args.rep),
        "replicas_bootstrap_validas_min": int(df_main["n_replicas_validas"].min()),
        "permutaciones_estimacion_puntual": int(args.nperm),
        "permutaciones_por_replica_bootstrap": NPERM_BOOT,
        "conglomerado": "ciudad + conglomerado (UPM), remuestreo dentro de cada año",
        "quintiles": "cortes ponderados por fexp_n del ingreso per cápita, por año",
        "acceso_q1_q5_2025_propio_pct": {k: round(v, 2) for k, v in acceso_q.items()},
        "acceso_q1_q5_2025_inec_pct": {"1": 50.8, "5": 84.3},
        "max_dif_coef_logit_propio_vs_statsmodels": dif_max,
        "provincias_anio_inestables_excluidas": int(d[d["inestable"]].groupby(["anio", "provincia_codigo"]).ngroups),
        "hogares_excluidos_sensibilidad_inestables": int(dat.inestable.sum()),
        "segundos": round(time.time() - t0, 1),
    }
    with open(LOG_DIR / "descomposicion_fairlie.json", "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)
    print(f"max |dif| coef. logit propio vs statsmodels: {dif_max:.2e}")
    print(json.dumps(log, ensure_ascii=False, indent=1))
    figura(df_main, df_c)


# ---------------------------------------------------------------------------
# Figura
# ---------------------------------------------------------------------------

def figura(df_main=None, df_c=None):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    if df_main is None:
        df_main = pd.read_csv(PROC_DIR / "descomposicion_fairlie.csv", dtype={"muestra": str})
        df_c = pd.read_csv(PROC_DIR / "descomposicion_fairlie_contribuciones.csv", dtype={"muestra": str})
    INK, SEC, MUTED, GRID, SURF = "#0b0b0b", "#52514e", "#898781", "#e1e0d9", "#fcfcfb"
    plt.rcParams.update({"font.family": "sans-serif", "font.sans-serif": ["Arial", "Segoe UI", "DejaVu Sans"],
                         "font.size": 10, "axes.edgecolor": MUTED, "axes.labelcolor": SEC, "text.color": INK,
                         "xtick.color": SEC, "ytick.color": SEC, "axes.grid": True, "grid.color": GRID,
                         "grid.linewidth": 0.8, "figure.facecolor": SURF, "axes.facecolor": SURF,
                         "savefig.facecolor": SURF})
    colores = {"Ingreso": "#2a78d6", "Educación": "#1baf7a", "Laboral": "#eb6834",
               "Demografía": "#8b5fbf", "Vivienda": "#d9a521", "Efectos de año": "#b8b6ad"}
    titulos = {"urbano_rural": "(a) Urbano frente a rural", "q5_q1": "(b) Quintil 5 frente a quintil 1"}
    fig, axs = plt.subplots(1, 2, figsize=(11.5, 5.2), sharey=True)
    for ax, comp in zip(axs, COMPARACIONES):
        for i, m in enumerate(MUESTRAS):
            sub = df_c[(df_c.comparacion == comp) & (df_c.muestra == m) & (df_c.especificacion == "principal")
                       & (df_c.nivel == "grupo")]
            fila = df_main[(df_main.comparacion == comp) & (df_main.muestra == m) & (df_main.especificacion == "principal")].iloc[0]
            pos = neg = 0.0
            for g in ["Ingreso", "Educación", "Laboral", "Demografía", "Vivienda", "Efectos de año"]:
                v = sub[sub.grupo == g]["contribucion_pp"]
                if v.empty:
                    continue
                v = float(v.iloc[0])
                base = pos if v >= 0 else neg
                ax.bar(i, v, bottom=base, color=colores[g], width=0.62, edgecolor=SURF, linewidth=0.6,
                       label=g if i == 0 else None)
                if v >= 0: pos += v
                else: neg += v
            ne = float(fila["no_explicada_pp"])
            ax.bar(i, ne, bottom=pos if ne >= 0 else neg, color="none", width=0.62, edgecolor=INK,
                   hatch="///", linewidth=0.9, label="No explicada" if i == 0 else None)
            tope = pos + max(ne, 0)
            ax.text(i, tope + 0.8, f"{fila['brecha_pp']:.1f} pp\nexpl. {fila['explicada_pct']:.0f} %",
                    ha="center", va="bottom", fontsize=8.5, color=INK)
        ax.set_xticks(range(len(MUESTRAS)))
        ax.set_xticklabels(["2022", "2023", "2024", "2025", "Agrupado"])
        ax.set_title(titulos[comp], loc="left", fontsize=11, fontweight="bold")
        ax.axhline(0, color=MUTED, linewidth=0.8)
        ax.set_ylim(-14, 52)
        ax.grid(axis="x", visible=False)
    axs[0].set_ylabel("Contribución a la brecha (puntos porcentuales)")
    h, l = axs[0].get_legend_handles_labels()
    fig.legend(h, l, loc="lower center", ncol=7, frameon=False, fontsize=9)
    fig.tight_layout(rect=(0, 0.07, 1, 1))
    out = PROJECT_DIR / "tesis/figuras/figura_fairlie.png"
    fig.savefig(out, dpi=200, bbox_inches="tight")
    print("Figura ->", out)


if __name__ == "__main__":
    main()
