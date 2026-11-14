"""
Capa de Casos de Uso - Servicio de Aprendizaje Automático.

Implementa el componente de inteligencia artificial (aprendizaje
automático) del estudio, sobre los microdatos ENEMDU-TIC a nivel de hogar
(data/processed/ml_hogares_tic.csv, construido por
data/scripts/build_ml_dataset.py):

1. Modelo predictivo de acceso a internet del hogar (clasificación
   supervisada): regresión logística y Random Forest entrenados sobre
   características socioeconómicas del hogar y de su jefe, ponderados por
   el factor de expansión muestral (fexp). Se evalúan sobre una partición
   de prueba estratificada (25%) con AUC, exactitud, precisión,
   sensibilidad, F1 y matriz de confusión.

2. Evolución de determinantes (2022-2025): reentrena la regresión
   logística por ola anual con predictores estandarizados, para comparar
   cómo cambia el peso de cada factor socioeconómico en el tiempo.

3. Clustering de provincias (aprendizaje no supervisado): K-means sobre el
   perfil de brecha digital provincial (acceso total, acceso rural, brecha
   urbano-rural y variación 2022-2025), con estandarización previa y
   selección de k por coeficiente de silueta.

Los predictores excluyen deliberadamente el equipamiento tecnológico del
hogar para evitar fuga de información (el equipamiento es parte del mismo
constructo que la variable objetivo).
"""

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    brier_score_loss,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
    roc_curve,
    silhouette_score,
)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

from use_cases.data_port import DataPort

RANDOM_STATE = 42
TEST_SIZE = 0.25

# Predictores del modelo (ver docstring del módulo).
CATEGORICAS = ["area_label", "provincia", "jefe_sexo", "jefe_nivel_instruccion"]
NUMERICAS = [
    "jefe_edad", "n_miembros", "n_menores", "alguien_estudia",
    "jefe_ocupado", "jefe_afiliado_seguro", "vivienda_propia", "log_ingreso",
]

# Categoría de referencia de cada variable categórica (la que no recibe
# dummy). Para la instrucción del jefe se fija "Ninguno": con
# get_dummies(drop_first=True) la referencia habría sido "Alfabetización"
# (14 hogares en 2025), la primera en orden alfabético. Para provincia se
# mantiene la primera en orden alfabético (control, no se interpreta).
REFERENCIAS = {
    "area_label": "Rural",
    "jefe_sexo": "Hombre",
    "jefe_nivel_instruccion": "Ninguno",
}
N_PARTICIONES_AUC = 30

# Etiquetas legibles para el frontend y el documento de tesis.
ETIQUETAS = {
    "jefe_edad": "Edad del jefe de hogar",
    "n_miembros": "Número de miembros del hogar",
    "n_menores": "Número de menores de 18 años",
    "alguien_estudia": "Algún miembro asiste a clases",
    "jefe_ocupado": "Jefe de hogar ocupado",
    "jefe_afiliado_seguro": "Jefe afiliado a seguro social",
    "vivienda_propia": "Vivienda propia",
    "log_ingreso": "Ingreso per cápita (log)",
    "area_label_Urbana": "Área urbana",
    "jefe_sexo_Mujer": "Jefa de hogar mujer",
}


def _etiqueta(col: str) -> str:
    if col in ETIQUETAS:
        return ETIQUETAS[col]
    if col.startswith("provincia_"):
        return f"Provincia: {col.removeprefix('provincia_')}"
    if col.startswith("jefe_nivel_instruccion_"):
        return f"Instrucción del jefe: {col.removeprefix('jefe_nivel_instruccion_')}"
    return col


class MLService:
    """Servicio de modelos de aprendizaje automático."""

    def __init__(self, repo: DataPort):
        self._repo = repo
        self._cache: dict = {}

    # ── Preparación de datos ─────────────────────────────────────────

    def _dataset(self, anio: int | None = None) -> pd.DataFrame:
        df = self._repo.ml_hogares
        if df.empty:
            raise ValueError("Dataset ml_hogares_tic.csv no disponible")
        if anio is not None:
            df = df[df["anio"] == anio]
        return df.copy()

    @staticmethod
    def _matriz(df: pd.DataFrame) -> tuple[pd.DataFrame, np.ndarray, np.ndarray]:
        """Construye la matriz de diseño X, el objetivo y y los pesos w."""
        d = df.copy()
        d["log_ingreso"] = np.log1p(d["ingreso_per_capita"])
        X = pd.get_dummies(d[CATEGORICAS], dtype=float)
        retirar = [f"{col}_{ref}" for col, ref in REFERENCIAS.items()]
        retirar.append(sorted(c for c in X.columns if c.startswith("provincia_"))[0])
        X = X.drop(columns=retirar)
        for col in NUMERICAS:
            X[col] = d[col].astype(float).values
        y = d["tiene_internet"].astype(int).values
        w = d["fexp_n"].astype(float).values
        return X, y, w

    @staticmethod
    def _escalar(Xtr: pd.DataFrame, Xte: pd.DataFrame) -> tuple[np.ndarray, np.ndarray, StandardScaler]:
        scaler = StandardScaler().fit(Xtr)
        return scaler.transform(Xtr), scaler.transform(Xte), scaler

    @staticmethod
    def _curva_roc(y_true, proba, pesos, n_puntos: int = 50) -> dict:
        """Puntos (fpr, tpr) de la curva ROC, submuestreados para exposición."""
        fpr, tpr, _ = roc_curve(y_true, proba, sample_weight=pesos)
        if len(fpr) > n_puntos:
            idx = np.linspace(0, len(fpr) - 1, n_puntos).round().astype(int)
            fpr, tpr = fpr[idx], tpr[idx]
        return {
            "fpr": [round(float(v), 4) for v in fpr],
            "tpr": [round(float(v), 4) for v in tpr],
        }

    @classmethod
    def _metricas(cls, y_true, proba, pesos) -> dict:
        pred = (proba >= 0.5).astype(int)
        vn, fp, fn, vp = confusion_matrix(y_true, pred).ravel()
        y_true_a = np.asarray(y_true)
        pesos_a = np.asarray(pesos, dtype=float)
        w_neg = float(pesos_a[y_true_a == 0].sum())
        w_pos = float(pesos_a[y_true_a == 1].sum())
        especificidad = float(
            pesos_a[(y_true_a == 0) & (pred == 0)].sum() / w_neg
        ) if w_neg > 0 else float("nan")
        sensibilidad = float(recall_score(y_true, pred, sample_weight=pesos))
        return {
            "auc": round(float(roc_auc_score(y_true, proba, sample_weight=pesos)), 4),
            "exactitud": round(float(accuracy_score(y_true, pred, sample_weight=pesos)), 4),
            "precision": round(float(precision_score(y_true, pred, sample_weight=pesos)), 4),
            "sensibilidad": round(float(recall_score(y_true, pred, sample_weight=pesos)), 4),
            "f1": round(float(f1_score(y_true, pred, sample_weight=pesos)), 4),
            "especificidad": round(especificidad, 4),
            "exactitud_balanceada": round((sensibilidad + especificidad) / 2, 4),
            # Exactitud de predecir siempre la clase mayoritaria (ponderada).
            "tasa_sin_informacion": round(max(w_pos, w_neg) / (w_pos + w_neg), 4),
            "brier": round(float(brier_score_loss(y_true, proba, sample_weight=pesos)), 4),
            "matriz_confusion": {
                "verdaderos_negativos": int(vn),
                "falsos_positivos": int(fp),
                "falsos_negativos": int(fn),
                "verdaderos_positivos": int(vp),
            },
            "curva_roc": cls._curva_roc(y_true, proba, pesos),
        }

    # ── 1. Modelo predictivo de acceso a internet ────────────────────

    def modelo_acceso(self, anio: int | None = None) -> dict:
        """
        Entrena y evalúa la regresión logística y el Random Forest para el
        año indicado (por defecto, el más reciente disponible).
        """
        disponibles = sorted(int(a) for a in self._repo.ml_hogares["anio"].unique())
        if not disponibles:
            return {"error": "No hay microdatos de hogares disponibles"}
        if anio is None:
            anio = disponibles[-1]
        if anio not in disponibles:
            return {"error": f"Año no disponible: {anio}", "disponibles": disponibles}

        clave = ("modelo_acceso", anio)
        if clave in self._cache:
            return self._cache[clave]

        df = self._dataset(anio)
        X, y, w = self._matriz(df)
        Xtr, Xte, ytr, yte, wtr, wte = train_test_split(
            X, y, w, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
        )

        # Regresión logística sobre predictores estandarizados.
        Xtr_s, Xte_s, _ = self._escalar(Xtr, Xte)
        logistica = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE)
        logistica.fit(Xtr_s, ytr, sample_weight=wtr)

        # Random Forest sobre predictores originales.
        bosque = RandomForestClassifier(
            n_estimators=300, min_samples_leaf=5, random_state=RANDOM_STATE, n_jobs=-1
        )
        bosque.fit(Xtr, ytr, sample_weight=wtr)

        coeficientes = [
            {
                "variable": _etiqueta(col),
                "coeficiente": round(float(c), 4),
                "odds_ratio": round(float(np.exp(c)), 4),
            }
            for col, c in sorted(
                zip(X.columns, logistica.coef_[0]), key=lambda t: abs(t[1]), reverse=True
            )
        ]
        importancias = [
            {"variable": _etiqueta(col), "importancia": round(float(v), 4)}
            for col, v in sorted(
                zip(X.columns, bosque.feature_importances_), key=lambda t: t[1], reverse=True
            )
        ]

        w_total = float(df["fexp_n"].sum())
        resultado = {
            "anio": int(anio),
            "anios_disponibles": disponibles,
            "objetivo": "Hogar con acceso a internet (vi20 = 1)",
            "datos": {
                "hogares": int(len(df)),
                "hogares_entrenamiento": int(len(Xtr)),
                "hogares_prueba": int(len(Xte)),
                "pct_con_internet_ponderado": round(
                    float((df["fexp_n"] * df["tiene_internet"]).sum() / w_total * 100), 2
                ),
                "n_predictores": int(X.shape[1]),
            },
            "modelos": {
                "regresion_logistica": {
                    "nombre": "Regresión logística",
                    "metricas": self._metricas(yte, logistica.predict_proba(Xte_s)[:, 1], wte),
                    "coeficientes": coeficientes,
                    "nota": (
                        "Coeficientes sobre predictores estandarizados: su magnitud es "
                        "comparable entre variables; odds ratio > 1 se asocia con mayor probabilidad "
                        "de acceso, < 1 con menor probabilidad. Regresión logística penalizada (L2, C = 1) "
                        "sin errores estándar: describe asociaciones, no contrasta hipótesis. "
                        "Referencias: área rural, jefe hombre, instrucción \"Ninguno\"."
                    ),
                },
                "random_forest": {
                    "nombre": "Random Forest",
                    "metricas": self._metricas(yte, bosque.predict_proba(Xte)[:, 1], wte),
                    "importancias": importancias,
                    "nota": "Importancia por reducción media de impureza (Gini).",
                },
            },
            "metodologia": {
                "particion": f"{int((1-TEST_SIZE)*100)} % entrenamiento / {int(TEST_SIZE*100)} % prueba, estratificada por la variable objetivo",
                "ponderacion": "Factor de expansión muestral (fexp) como peso de cada hogar",
                "exclusiones": (
                    "Se excluye el equipamiento tecnológico del hogar como predictor "
                    "para evitar fuga de información"
                ),
                "semilla": RANDOM_STATE,
            },
        }
        self._cache[clave] = resultado
        return resultado

    # ── 1b. Simulador de hogar ───────────────────────────────────────

    AMAZONIA = ("Morona Santiago", "Napo", "Orellana", "Pastaza", "Sucumbíos", "Zamora Chinchipe")

    @staticmethod
    def _cuantil_ponderado(valores: pd.Series, pesos: pd.Series, q: float = 0.5) -> float:
        orden = np.argsort(valores.values)
        v = valores.values[orden]
        acumulado = np.cumsum(pesos.values[orden])
        return float(v[min(np.searchsorted(acumulado, q * acumulado[-1]), len(v) - 1)])

    @staticmethod
    def _moda_ponderada(valores: pd.Series, pesos: pd.Series):
        return pesos.groupby(valores).sum().idxmax()

    def _perfil_de(self, df: pd.DataFrame) -> dict:
        """Perfil típico (mediana/moda ponderadas por fexp) de un grupo de hogares."""
        w = df["fexp_n"]
        perfil = {
            "ingreso_per_capita": round(self._cuantil_ponderado(df["ingreso_per_capita"], w), 0),
            "jefe_edad": int(self._cuantil_ponderado(df["jefe_edad"], w)),
            "n_miembros": int(self._cuantil_ponderado(df["n_miembros"], w)),
            "n_menores": int(self._cuantil_ponderado(df["n_menores"], w)),
        }
        for col in ("jefe_ocupado", "jefe_afiliado_seguro", "alguien_estudia", "vivienda_propia"):
            perfil[col] = int(self._moda_ponderada(df[col], w))
        for col in ("jefe_sexo", "jefe_nivel_instruccion", "area_label", "provincia"):
            perfil[col] = str(self._moda_ponderada(df[col], w))
        return perfil

    def _simulador(self, anio: int) -> dict:
        """Regresión logística del año, entrenada una sola vez (con caché)."""
        clave = ("simulador", anio)
        if clave in self._cache:
            return self._cache[clave]
        df = self._dataset(anio)
        X, y, w = self._matriz(df)
        Xtr, Xte, ytr, yte, wtr, wte = train_test_split(
            X, y, w, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
        )
        Xtr_s, Xte_s, scaler = self._escalar(Xtr, Xte)
        modelo = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE)
        modelo.fit(Xtr_s, ytr, sample_weight=wtr)
        auc = float(roc_auc_score(yte, modelo.predict_proba(Xte_s)[:, 1], sample_weight=wte))
        wt = df["fexp_n"]
        rangos = {
            "ingreso_per_capita": [0.0, float(df["ingreso_per_capita"].max())],
            "ingreso_per_capita_p99": float(self._cuantil_ponderado(df["ingreso_per_capita"], wt, 0.99)),
            "jefe_edad": [int(df["jefe_edad"].min()), int(df["jefe_edad"].max())],
            "n_miembros": [int(df["n_miembros"].min()), int(df["n_miembros"].max())],
            "n_menores": [int(df["n_menores"].min()), int(df["n_menores"].max())],
        }
        resultado = {
            "modelo": modelo, "scaler": scaler, "columnas": list(X.columns), "auc": auc,
            "base_nacional": float((wt * df["tiene_internet"]).sum() / wt.sum()),
            "hogares": int(len(df)), "rangos": rangos, "tipico": self._perfil_de(df),
            "provincias": sorted(df["provincia"].unique()),
        }
        self._cache[clave] = resultado
        return resultado

    def anio_simulador(self, anio: int | None) -> int:
        disponibles = sorted(int(a) for a in self._repo.ml_hogares["anio"].unique())
        if not disponibles:
            raise ValueError("Microdatos de hogares no disponibles")
        if anio is None:
            return disponibles[-1]
        if anio not in disponibles:
            raise ValueError(f"Año no disponible: {anio}")
        return anio

    def simulador_config(self, anio: int | None = None, provincias_inestables: list[str] | None = None) -> dict:
        """Valores por defecto, rangos, categorías y presets del simulador de hogar."""
        anio = self.anio_simulador(anio)
        sim = self._simulador(anio)
        df = self._dataset(anio)
        inestables = set(provincias_inestables or [])

        amazonia = df[
            (df["area_label"] == "Rural") & df["provincia"].isin(self.AMAZONIA)
            & ~df["provincia"].isin(inestables) & (df["jefe_nivel_instruccion"] == "Básica")
        ]
        pichincha = df[
            (df["area_label"] == "Urbana") & (df["provincia"] == "Pichincha")
            & (df["jefe_nivel_instruccion"] == "Superior")
        ]
        presets = []
        for pid, grupo in (("rural_amazonico", amazonia), ("urbano_pichincha", pichincha)):
            if len(grupo) < 30:
                continue
            perfil = self._perfil_de(grupo)
            if pid == "rural_amazonico":
                perfil["area_label"] = "Rural"
                perfil["jefe_nivel_instruccion"] = "Básica"
            else:
                perfil["area_label"] = "Urbana"
                perfil["provincia"] = "Pichincha"
                perfil["jefe_nivel_instruccion"] = "Superior"
            presets.append({"id": pid, "hogares_muestra": int(len(grupo)), "perfil": perfil})

        return {
            "anio": anio,
            "anios_disponibles": sorted(int(a) for a in self._repo.ml_hogares["anio"].unique()),
            "hogares": sim["hogares"],
            "auc": round(sim["auc"], 4),
            "base_nacional": round(sim["base_nacional"], 4),
            "por_defecto": sim["tipico"],
            "rangos": sim["rangos"],
            "categorias": {
                "jefe_sexo": ["Hombre", "Mujer"],
                "area_label": ["Urbana", "Rural"],
                "jefe_nivel_instruccion": ["Ninguno", "Alfabetización", "Básica", "Media/Bachillerato", "Superior"],
            },
            "provincias": [{"nombre": p, "inestable": p in inestables} for p in sim["provincias"]],
            "presets": presets,
        }

    def simular(self, perfil: dict, anio: int | None = None) -> dict:
        """
        Probabilidad de acceso a internet de un hogar hipotético según la
        regresión logística del año (modelo ya entrenado y en caché).
        Los valores numéricos se recortan al rango observado.
        """
        anio = self.anio_simulador(anio)
        sim = self._simulador(anio)
        r = sim["rangos"]
        if perfil["provincia"] not in sim["provincias"]:
            raise ValueError(f"Provincia no válida: {perfil['provincia']}")

        def acotar(valor, lo, hi):
            return min(max(float(valor), lo), hi)

        fila = {c: 0.0 for c in sim["columnas"]}
        ingreso = acotar(perfil["ingreso_per_capita"], *r["ingreso_per_capita"])
        fila["log_ingreso"] = float(np.log1p(ingreso))
        fila["jefe_edad"] = acotar(perfil["jefe_edad"], *r["jefe_edad"])
        fila["n_miembros"] = acotar(perfil["n_miembros"], *r["n_miembros"])
        fila["n_menores"] = acotar(perfil["n_menores"], r["n_menores"][0], min(r["n_menores"][1], fila["n_miembros"]))
        for col in ("jefe_ocupado", "jefe_afiliado_seguro", "alguien_estudia", "vivienda_propia"):
            fila[col] = 1.0 if perfil[col] else 0.0
        for col in ("area_label", "provincia", "jefe_sexo", "jefe_nivel_instruccion"):
            dummy = f"{col}_{perfil[col]}"
            if dummy in fila:
                fila[dummy] = 1.0
        x = sim["scaler"].transform(pd.DataFrame([fila], columns=sim["columnas"]))
        p = float(sim["modelo"].predict_proba(x)[0, 1])
        return {
            "anio": anio,
            "probabilidad": round(p, 4),
            "base_nacional": round(sim["base_nacional"], 4),
            "diferencia_pp": round((p - sim["base_nacional"]) * 100, 1),
            "auc": round(sim["auc"], 4),
            "hogares": sim["hogares"],
            "perfil_usado": {
                **perfil,
                "ingreso_per_capita": ingreso,
                "jefe_edad": int(fila["jefe_edad"]),
                "n_miembros": int(fila["n_miembros"]),
                "n_menores": int(fila["n_menores"]),
            },
        }

    # ── 2. Evolución de determinantes ────────────────────────────────

    def auc_particiones_repetidas(self, anio: int, n_particiones: int = N_PARTICIONES_AUC) -> dict:
        """
        AUC ponderado de la regresión logística en `n_particiones` particiones
        estratificadas 75/25 con semillas distintas: media, desviación estándar
        e intervalo percentil del 95 % entre particiones. Mide la variabilidad
        debida a la partición, no la incertidumbre muestral de la encuesta.
        """
        df = self._dataset(anio)
        X, y, w = self._matriz(df)
        aucs = []
        for semilla in range(n_particiones):
            Xtr, Xte, ytr, yte, wtr, wte = train_test_split(
                X, y, w, test_size=TEST_SIZE, random_state=semilla, stratify=y
            )
            Xtr_s, Xte_s, _ = self._escalar(Xtr, Xte)
            modelo = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE)
            modelo.fit(Xtr_s, ytr, sample_weight=wtr)
            aucs.append(roc_auc_score(yte, modelo.predict_proba(Xte_s)[:, 1], sample_weight=wte))
        aucs = np.asarray(aucs)
        return {
            "n_particiones": int(n_particiones),
            "auc_media": round(float(aucs.mean()), 4),
            "auc_desv": round(float(aucs.std(ddof=1)), 4),
            "auc_p025": round(float(np.percentile(aucs, 2.5)), 4),
            "auc_p975": round(float(np.percentile(aucs, 97.5)), 4),
        }

    def evolucion_determinantes(self) -> dict:
        """
        Entrena la regresión logística por ola anual y devuelve los
        coeficientes estandarizados de cada año, para comparar cómo cambia
        el peso de cada determinante socioeconómico en el tiempo.
        """
        clave = ("evolucion_determinantes",)
        if clave in self._cache:
            return self._cache[clave]

        anios = sorted(int(a) for a in self._repo.ml_hogares["anio"].unique())
        por_variable: dict[str, dict] = {}
        resumen_anios = []

        for anio in anios:
            df = self._dataset(anio)
            X, y, w = self._matriz(df)
            Xtr, Xte, ytr, yte, wtr, wte = train_test_split(
                X, y, w, test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=y
            )
            Xtr_s, Xte_s, _ = self._escalar(Xtr, Xte)
            modelo = LogisticRegression(max_iter=2000, random_state=RANDOM_STATE)
            modelo.fit(Xtr_s, ytr, sample_weight=wtr)
            auc = float(roc_auc_score(yte, modelo.predict_proba(Xte_s)[:, 1], sample_weight=wte))
            resumen_anios.append({
                "anio": anio, "hogares": int(len(df)), "auc": round(auc, 4),
                "auc_particiones": self.auc_particiones_repetidas(anio),
            })

            for col, c in zip(X.columns, modelo.coef_[0]):
                # Las provincias se omiten de la comparación temporal: son 23
                # variables indicadoras de control que dificultan la lectura del gráfico.
                if col.startswith("provincia_"):
                    continue
                por_variable.setdefault(col, {"variable": _etiqueta(col), "serie": []})
                por_variable[col]["serie"].append({"anio": anio, "coeficiente": round(float(c), 4)})

        # Ordena las variables por el peso absoluto en el año más reciente.
        variables = sorted(
            por_variable.values(),
            key=lambda v: abs(v["serie"][-1]["coeficiente"]),
            reverse=True,
        )

        resultado = {
            "anios": resumen_anios,
            "variables": variables,
            "nota": (
                "Coeficientes de regresión logística sobre predictores estandarizados, "
                "reentrenada de forma independiente para cada ola anual ENEMDU-TIC "
                "(las variables indicadoras de provincia se incluyen en el modelo como control, "
                "pero se omiten de esta comparación)."
            ),
        }
        self._cache[clave] = resultado
        return resultado

    # ── 3. Clustering de provincias ──────────────────────────────────

    def anio_clustering(self) -> int:
        """Año de las estimaciones provinciales que alimentan el agrupamiento."""
        return int(self._repo.tic_provincias["anio"].max())

    def clustering_provincias(self, n_clusters: int | None = None,
                              provincias_inestables: list[str] | None = None) -> dict:
        """
        Agrupa las provincias por su perfil de brecha digital con K-means.

        Rasgos por provincia (año más reciente): acceso total, acceso rural,
        brecha urbano-rural (puntos porcentuales) y variación del acceso
        total desde el primer año disponible. Si no se indica k, se elige el
        de mayor coeficiente de silueta en el rango 2-5.

        `provincias_inestables` (opcional) son las provincias cuya estimación se
        marca como inestable por concentración del peso de expansión; un grupo
        compuesto solo por ellas se rotula "Perfil atípico (estimación
        inestable)". Si no se informa, un grupo de una sola provincia se trata
        como atípico por su tamaño.
        """
        inestables = None if provincias_inestables is None else frozenset(provincias_inestables)
        clave = ("clustering", n_clusters, inestables and tuple(sorted(inestables)))
        if clave in self._cache:
            return self._cache[clave]

        prov = self._repo.tic_provincias.copy()
        prov = prov[prov["provincia"] != "Zonas no delimitadas"]
        anio_final = int(prov["anio"].max())
        anio_inicial = int(prov["anio"].min())

        pivot = prov.pivot_table(index=["provincia_codigo", "provincia", "anio"],
                                 columns="area", values="valor").reset_index()

        actual = pivot[pivot["anio"] == anio_final].set_index(["provincia_codigo", "provincia"])
        inicial = pivot[pivot["anio"] == anio_inicial].set_index(["provincia_codigo", "provincia"])

        rasgos = pd.DataFrame({
            "acceso_total": actual["Total"],
            "acceso_rural": actual["Rural"],
            "brecha_urbano_rural": actual["Urbana"] - actual["Rural"],
            "variacion_total": actual["Total"] - inicial["Total"],
        }).dropna()

        escala = StandardScaler().fit_transform(rasgos)

        if n_clusters is None:
            candidatos = {}
            for k in range(2, 6):
                km = KMeans(n_clusters=k, random_state=RANDOM_STATE, n_init=10).fit(escala)
                candidatos[k] = float(silhouette_score(escala, km.labels_))
            n_clusters = max(candidatos, key=candidatos.get)
            siluetas = {str(k): round(v, 4) for k, v in candidatos.items()}
        else:
            n_clusters = max(2, min(int(n_clusters), 6))
            siluetas = None

        km = KMeans(n_clusters=n_clusters, random_state=RANDOM_STATE, n_init=10).fit(escala)
        rasgos = rasgos.copy()
        rasgos["cluster"] = km.labels_
        silueta = float(silhouette_score(escala, km.labels_))

        # Ordena los clústeres por acceso total promedio (0 = más conectado)
        # para que las etiquetas sean estables e interpretables.
        orden = (
            rasgos.groupby("cluster")["acceso_total"].mean().sort_values(ascending=False)
        )
        mapa_orden = {old: new for new, old in enumerate(orden.index)}
        rasgos["cluster"] = rasgos["cluster"].map(mapa_orden)

        nombres_perfil = [
            "Conectividad alta",
            "Conectividad media con rezago rural",
            "Conectividad baja con rezago rural",
        ]

        def _es_atipico(grupo) -> bool:
            nombres = {idx[1] for idx in grupo.index}
            if inestables is None:
                return len(grupo) == 1
            return len(grupo) == 1 or nombres <= inestables

        grupos = {int(c): rasgos[rasgos["cluster"] == c] for c in sorted(rasgos["cluster"].unique())}
        atipicos = [c for c, g in grupos.items() if _es_atipico(g)]
        etiquetas = {}
        regulares = 0
        for c in grupos:
            if c in atipicos:
                nombres = {idx[1] for idx in grupos[c].index}
                base = "Perfil atípico" if len(atipicos) == 1 else f"Perfil atípico {atipicos.index(c) + 1}"
                inestable = inestables is None or nombres <= inestables
                etiquetas[c] = f"{base} (estimación inestable)" if inestable else base
            else:
                etiquetas[c] = nombres_perfil[regulares] if regulares < len(nombres_perfil) else f"Grupo {regulares + 1}"
                regulares += 1

        clusters = []
        for c, grupo in grupos.items():
            clusters.append({
                "cluster": int(c),
                "perfil": etiquetas[c],
                "estimacion_inestable": bool(
                    inestables is not None and {idx[1] for idx in grupo.index} <= inestables
                ),
                "n_provincias": int(len(grupo)),
                "promedios": {
                    "acceso_total": round(float(grupo["acceso_total"].mean()), 2),
                    "acceso_rural": round(float(grupo["acceso_rural"].mean()), 2),
                    "brecha_urbano_rural": round(float(grupo["brecha_urbano_rural"].mean()), 2),
                    "variacion_total": round(float(grupo["variacion_total"].mean()), 2),
                },
                "provincias": [
                    {
                        "provincia_codigo": str(idx[0]).zfill(2),
                        "provincia": idx[1],
                        "acceso_total": round(float(fila["acceso_total"]), 2),
                        "acceso_rural": round(float(fila["acceso_rural"]), 2),
                        "brecha_urbano_rural": round(float(fila["brecha_urbano_rural"]), 2),
                        "variacion_total": round(float(fila["variacion_total"]), 2),
                    }
                    for idx, fila in grupo.iterrows()
                ],
            })

        resultado = {
            "anio": anio_final,
            "anio_base_variacion": anio_inicial,
            "algoritmo": "K-means (rasgos estandarizados, k-means++, n_init=10)",
            "n_clusters": int(n_clusters),
            "coeficiente_silueta": round(silueta, 4),
            "siluetas_por_k": siluetas,
            "rasgos": [
                "acceso_total", "acceso_rural", "brecha_urbano_rural", "variacion_total",
            ],
            "clusters": clusters,
        }
        self._cache[clave] = resultado
        return resultado
