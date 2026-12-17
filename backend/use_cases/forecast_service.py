"""
Capa de Casos de Uso - Servicio de Predicción.

Genera proyecciones del componente "futuro" del análisis: evolución
esperada de los indicadores tecnológicos y socioeconómicos del Ecuador,
escenarios de proyección, validación por backtesting, estimación del
cierre de la brecha urbano-rural y un modelo explicativo (regresión
múltiple) del acceso a internet en función de factores socioeconómicos.

Métodos empleados:
- Regresión lineal simple (OLS) sobre el tiempo, con intervalos de
  predicción al 80% y 95% (fórmula clásica de Draper & Smith).
- Suavizado exponencial doble de Holt (statsmodels), adecuado para
  series cortas con tendencia.
- ARIMA (statsmodels), con selección del orden (p,d,q) por AIC entre
  un conjunto de candidatos aptos para series anuales cortas.
- Backtesting (entrenar con todos los datos menos los últimos 2 años,
  evaluar MAE/MAPE) para elegir el método recomendado por serie.
- Regresión lineal múltiple (OLS) para el modelo explicativo
  internet ~ PIB per cápita + pobreza + gasto en educación.
"""

import warnings
from functools import lru_cache

import numpy as np
import pandas as pd
from scipy import stats

from use_cases.data_port import DataPort


class ForecastService:
    """Servicio de proyecciones y modelos explicativos."""

    # Series TIC (INEC-ENEMDU), área "Total". `match` se usa con str.contains.
    CATALOGO_TIC = {
        "hogares_internet": {"match": "Hogares con acceso a internet", "nombre": "Hogares con acceso a Internet (%)"},
        "personas_internet": {"match": "Personas que utilizan internet", "nombre": "Personas que usan Internet (%)"},
        "analfabetismo_digital": {"match": "Analfabetismo digital", "nombre": "Analfabetismo Digital (%)"},
        "telefono_celular": {"match": "celular activado", "nombre": "Personas con teléfono celular activado (%)"},
        "smartphone": {"match": "inteligente", "nombre": "Personas con teléfono inteligente (%)"},
        "equipamiento_hogar": {"match": "Equipamiento tecnologico", "nombre": "Hogares con equipamiento tecnológico (%)"},
    }

    # Indicadores del Banco Mundial (banco_mundial_pivot.csv).
    CATALOGO_BM = {
        "uso_internet_bm": ("IT.NET.USER.ZS", "Individuos usando Internet, Banco Mundial (%)"),
        "suscripciones_moviles": ("IT.CEL.SETS.P2", "Suscripciones móviles (por 100 hab.)"),
        "banda_ancha": ("IT.NET.BBND.P2", "Banda ancha fija (por 100 hab.)"),
        "pib_per_capita": ("NY.GDP.PCAP.CD", "PIB per cápita (USD)"),
        "pobreza_internacional": ("SI.POV.DDAY", "Pobreza < $2.15/día (%)"),
        "desempleo_bm": ("SL.UEM.TOTL.ZS", "Desempleo, Banco Mundial (%)"),
        "alfabetizacion": ("SE.ADT.LITR.ZS", "Alfabetización de adultos (%)"),
        "gasto_educacion": ("SE.XPD.TOTL.GD.ZS", "Gasto público en educación (% PIB)"),
        "poblacion_urbana": ("SP.URB.TOTL.IN.ZS", "Población urbana (%)"),
    }

    # Series de pobreza INEC (medición de diciembre de cada año).
    CATALOGO_POBREZA = {
        "pobreza_nacional": ("Pobreza", "Nacional"),
        "pobreza_urbana": ("Pobreza", "Urbana"),
        "pobreza_rural": ("Pobreza", "Rural"),
        "pobreza_extrema_nacional": ("Pobreza Extrema", "Nacional"),
    }

    def __init__(self, repo: DataPort, proyecciones: dict | None = None):
        self._repo = repo
        self._proyecciones = proyecciones or {}

    # ── Catálogo ────────────────────────────────────────────────────

    def catalogo(self) -> list[dict]:
        """Lista las series disponibles para proyección."""
        items = []
        for sid, info in self.CATALOGO_TIC.items():
            items.append({"id": sid, "nombre": info["nombre"], "fuente": "INEC-ENEMDU-TIC"})
        for sid, (_, nombre) in self.CATALOGO_BM.items():
            items.append({"id": sid, "nombre": nombre, "fuente": "Banco Mundial"})
        for sid, (tipo, area) in self.CATALOGO_POBREZA.items():
            items.append({"id": sid, "nombre": f"{tipo} - {area} (%)", "fuente": "INEC-ENEMDU-Pobreza"})
        return items

    def _resolver_serie(self, serie_id: str):
        """Devuelve {'nombre': str, 'datos': DataFrame[anio, valor]} o None."""
        if serie_id in self.CATALOGO_TIC:
            info = self.CATALOGO_TIC[serie_id]
            df = self._repo.tic_series
            sub = df[
                (df["indicador"].str.contains(info["match"], case=False, na=False))
                & (df["area"] == "Total")
            ]
            if sub.empty:
                return None
            datos = sub[["anio", "valor"]].sort_values("anio").reset_index(drop=True)
            return {"nombre": info["nombre"], "datos": datos}

        if serie_id in self.CATALOGO_BM:
            codigo, nombre = self.CATALOGO_BM[serie_id]
            df = self._repo.banco_mundial_pivot
            if codigo not in df.columns:
                return None
            datos = (
                df[["anio", codigo]]
                .rename(columns={codigo: "valor"})
                .dropna()
                .sort_values("anio")
                .reset_index(drop=True)
            )
            return {"nombre": nombre, "datos": datos}

        if serie_id in self.CATALOGO_POBREZA:
            tipo, area = self.CATALOGO_POBREZA[serie_id]
            df = self._repo.pobreza
            sub = df[(df["tipo"] == tipo) & (df["area"] == area) & (df["mes"] == "dic")]
            datos = sub[["anio", "valor"]].sort_values("anio").reset_index(drop=True)
            return {"nombre": f"{tipo} - {area} (%)", "datos": datos}

        return None

    # ── Proyección principal ───────────────────────────────────────

    HORIZONTE_MAXIMO = 15

    def proyectar(self, serie_id: str, horizonte: int = 5) -> dict:
        """
        Proyecta una serie hacia el futuro con tres métodos (regresión
        lineal, Holt y ARIMA), valida los tres con backtesting y construye
        escenarios optimista/tendencial/pesimista.
        """
        horizonte = max(1, min(int(horizonte), self.HORIZONTE_MAXIMO))
        resultado = self._proyecciones.get(serie_id)
        if resultado is None:
            resultado = self._proyectar_serie(serie_id)
        if "error" in resultado or horizonte == self.HORIZONTE_MAXIMO:
            return resultado

        ajustado = {**resultado, "horizonte": horizonte}
        for metodo in ("regresion_lineal", "holt", "arima", "media_movil"):
            modelo = resultado[metodo]
            if "proyeccion" in modelo:
                ajustado[metodo] = {**modelo, "proyeccion": modelo["proyeccion"][:horizonte]}
        ajustado["escenarios"] = {
            nombre: valores[:horizonte] for nombre, valores in resultado["escenarios"].items()
        }
        return ajustado

    @lru_cache(maxsize=32)
    def _proyectar_serie(self, serie_id: str) -> dict:
        horizonte = self.HORIZONTE_MAXIMO
        info = self._resolver_serie(serie_id)
        if info is None:
            return {"error": f"Serie no encontrada: '{serie_id}'", "disponibles": [i["id"] for i in self.catalogo()]}

        datos = info["datos"]
        if len(datos) < 4:
            return {"error": "Serie con datos insuficientes para proyectar (mínimo 4 observaciones)", "n": len(datos)}

        anios = datos["anio"].to_numpy(dtype=float)
        valores = datos["valor"].to_numpy(dtype=float)

        regresion = self._proyeccion_lineal(anios, valores, horizonte)
        holt = self._proyeccion_holt(valores, anios, horizonte)
        arima = self._proyeccion_arima(valores, anios, horizonte)
        media_movil = self._proyeccion_media_movil(valores, anios, horizonte)

        bt_lineal = self._backtest_lineal(anios, valores)
        bt_holt = self._backtest_holt(valores)
        bt_arima = self._backtest_arima(valores)
        bt_media_movil = self._backtest_media_movil(valores)

        # Método recomendado: el de menor MAPE en backtesting.
        candidatos = {
            "regresion_lineal": bt_lineal,
            "holt": bt_holt,
            "arima": bt_arima,
            "media_movil": bt_media_movil,
        }
        validos = {k: v for k, v in candidatos.items() if v is not None and v.get("mape") is not None}
        recomendado = min(validos, key=lambda k: validos[k]["mape"]) if validos else "regresion_lineal"

        return {
            "serie_id": serie_id,
            "nombre": info["nombre"],
            "horizonte": horizonte,
            "historico": [{"anio": int(a), "valor": round(float(v), 3)} for a, v in zip(anios, valores)],
            "regresion_lineal": regresion,
            "holt": holt,
            "arima": arima,
            "media_movil": media_movil,
            "validacion": {
                "regresion_lineal": bt_lineal,
                "holt": bt_holt,
                "arima": bt_arima,
                "media_movil": bt_media_movil,
                "metodo_recomendado": recomendado,
            },
            "escenarios": self._construir_escenarios(regresion, holt, arima, recomendado, media_movil),
        }

    # ── Regresión lineal con intervalos de predicción ────────────────

    @staticmethod
    def _proyeccion_lineal(anios: np.ndarray, valores: np.ndarray, horizonte: int) -> dict:
        slope, intercept, r, p, _ = stats.linregress(anios, valores)
        n = len(anios)
        x_mean = anios.mean()
        sxx = float(np.sum((anios - x_mean) ** 2))
        residuos = valores - (intercept + slope * anios)
        gl = max(n - 2, 1)
        s = float(np.sqrt(np.sum(residuos ** 2) / gl)) if n > 2 else 0.0
        t80 = stats.t.ppf(0.90, df=gl)
        t95 = stats.t.ppf(0.975, df=gl)

        proyeccion = []
        for x0 in np.arange(anios[-1] + 1, anios[-1] + 1 + horizonte):
            y0 = intercept + slope * x0
            se_pred = s * np.sqrt(1 + 1 / n + ((x0 - x_mean) ** 2) / sxx) if sxx > 0 else s
            proyeccion.append({
                "anio": int(x0),
                "valor": round(float(max(y0, 0)), 3),
                "ic_80": [round(float(max(y0 - t80 * se_pred, 0)), 3), round(float(y0 + t80 * se_pred), 3)],
                "ic_95": [round(float(max(y0 - t95 * se_pred, 0)), 3), round(float(y0 + t95 * se_pred), 3)],
            })

        return {
            "pendiente_anual": round(float(slope), 4),
            "intercepto": round(float(intercept), 4),
            "r2": round(float(r ** 2), 4),
            "p_value": round(float(p), 6),
            "proyeccion": proyeccion,
        }

    # ── Suavizado exponencial de Holt ────────────────────────────────

    @staticmethod
    def _proyeccion_holt(valores: np.ndarray, anios: np.ndarray, horizonte: int) -> dict:
        from statsmodels.tsa.holtwinters import Holt

        try:
            modelo = Holt(valores, initialization_method="estimated").fit(optimized=True)
            pred = modelo.forecast(horizonte)
        except Exception as exc:
            return {"error": f"No se pudo ajustar el modelo Holt: {exc}"}

        proyeccion = [
            {"anio": int(a), "valor": round(float(max(v, 0)), 3)}
            for a, v in zip(np.arange(anios[-1] + 1, anios[-1] + 1 + horizonte), pred)
        ]
        return {
            "alpha": round(float(modelo.params["smoothing_level"]), 4),
            "beta": round(float(modelo.params["smoothing_trend"]), 4),
            "proyeccion": proyeccion,
        }

    # ── ARIMA ────────────────────────────────────────────────────────

    # Órdenes candidatos (p, d, q) aptos para series anuales cortas con
    # tendencia; se elige el de menor AIC entre los que convergen.
    ORDENES_ARIMA = ((1, 1, 1), (0, 1, 1), (1, 1, 0), (0, 2, 1))

    @classmethod
    def _ajustar_arima(cls, valores: np.ndarray):
        """Ajusta ARIMA probando los órdenes candidatos; devuelve el de menor AIC o None."""
        from statsmodels.tsa.arima.model import ARIMA

        mejor = None
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            for orden in cls.ORDENES_ARIMA:
                try:
                    ajuste = ARIMA(valores, order=orden).fit()
                except Exception:
                    continue
                if not np.isfinite(ajuste.aic):
                    continue
                if mejor is None or ajuste.aic < mejor.aic:
                    mejor = ajuste
        return mejor

    @classmethod
    def _proyeccion_arima(cls, valores: np.ndarray, anios: np.ndarray, horizonte: int) -> dict:
        ajuste = cls._ajustar_arima(valores)
        if ajuste is None:
            return {"error": "No se pudo ajustar ningún modelo ARIMA a la serie"}

        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            pred = ajuste.forecast(horizonte)

        proyeccion = [
            {"anio": int(a), "valor": round(float(max(v, 0)), 3)}
            for a, v in zip(np.arange(anios[-1] + 1, anios[-1] + 1 + horizonte), np.asarray(pred))
        ]
        return {
            "orden": list(ajuste.model.order),
            "aic": round(float(ajuste.aic), 2),
            "proyeccion": proyeccion,
        }

    @staticmethod
    def _proyeccion_media_movil(valores: np.ndarray, anios: np.ndarray, horizonte: int, ventana: int = 3) -> dict:
        """Proyección base con el promedio de las últimas tres observaciones."""
        nivel = float(np.mean(valores[-ventana:]))
        return {
            "ventana": ventana,
            "proyeccion": [
                {"anio": int(a), "valor": round(max(nivel, 0), 3)}
                for a in np.arange(anios[-1] + 1, anios[-1] + 1 + horizonte)
            ],
        }

    # ── Backtesting (validación de origen creciente) ──────────────────

    @staticmethod
    def _metricas_error(real: np.ndarray, pred: np.ndarray) -> dict:
        real = np.asarray(real, dtype=float)
        pred = np.asarray(pred, dtype=float)
        mae = float(np.mean(np.abs(real - pred)))
        with np.errstate(divide="ignore", invalid="ignore"):
            pct = np.abs((real - pred) / real)
        pct = pct[np.isfinite(pct)]
        mape = round(float(np.mean(pct)) * 100, 2) if len(pct) > 0 else None
        rmse = float(np.sqrt(np.mean((real - pred) ** 2)))
        denominator = (np.abs(real) + np.abs(pred)) / 2
        with np.errstate(divide="ignore", invalid="ignore"):
            smape_values = np.abs(real - pred) / denominator
        smape_values = smape_values[np.isfinite(smape_values)]
        smape = round(float(np.mean(smape_values)) * 100, 2) if len(smape_values) > 0 else None
        return {"mae": round(mae, 4), "rmse": round(rmse, 4), "mape": mape, "smape": smape, "n_test": len(real)}

    @staticmethod
    def _origenes_backtest(n: int, n_test: int, min_entrenamiento: int) -> list[int]:
        """Índices de corte para backtest temporal, siempre antes del bloque probado."""
        ultimo = n - n_test
        if ultimo < min_entrenamiento:
            return []
        # Como máximo cinco orígenes contiguos al final del tramo disponible.
        primero = max(min_entrenamiento, ultimo - 4)
        return list(range(primero, ultimo + 1))

    @classmethod
    def _backtest_temporal(cls, anios: np.ndarray, valores: np.ndarray, metodo: str, n_test: int = 2, ventana: int = 3) -> dict | None:
        """Evalúa varios cortes cronológicos; agrega el error de todas las predicciones."""
        minimos = {"regresion_lineal": 3, "holt": 4, "arima": 5, "media_movil": ventana}
        cortes = cls._origenes_backtest(len(valores), n_test, minimos[metodo])
        reales, predichos = [], []
        for corte in cortes:
            train = valores[:corte]
            try:
                if metodo == "regresion_lineal":
                    slope, intercept, *_ = stats.linregress(anios[:corte], train)
                    pred = intercept + slope * anios[corte:corte + n_test]
                elif metodo == "holt":
                    from statsmodels.tsa.holtwinters import Holt

                    pred = Holt(train, initialization_method="estimated").fit(optimized=True).forecast(n_test)
                elif metodo == "arima":
                    ajuste = cls._ajustar_arima(train)
                    if ajuste is None:
                        continue
                    with warnings.catch_warnings():
                        warnings.simplefilter("ignore")
                        pred = ajuste.forecast(n_test)
                else:
                    pred = np.repeat(np.mean(train[-ventana:]), n_test)
            except Exception:
                continue
            reales.extend(valores[corte:corte + n_test])
            predichos.extend(np.asarray(pred, dtype=float))
        if not reales:
            return None
        resultado = cls._metricas_error(np.asarray(reales), np.asarray(predichos))
        resultado.update({"n_origenes": len(reales) // n_test, "horizonte_backtest": n_test})
        return resultado

    def _backtest_lineal(self, anios: np.ndarray, valores: np.ndarray, n_test: int = 2) -> dict | None:
        return self._backtest_temporal(anios, valores, "regresion_lineal", n_test)

    def _backtest_holt(self, valores: np.ndarray, n_test: int = 2) -> dict | None:
        return self._backtest_temporal(np.arange(len(valores), dtype=float), valores, "holt", n_test)

    def _backtest_arima(self, valores: np.ndarray, n_test: int = 2) -> dict | None:
        return self._backtest_temporal(np.arange(len(valores), dtype=float), valores, "arima", n_test)

    def _backtest_media_movil(self, valores: np.ndarray, n_test: int = 2, ventana: int = 3) -> dict | None:
        return self._backtest_temporal(np.arange(len(valores), dtype=float), valores, "media_movil", n_test, ventana)

    # ── Escenarios optimista / tendencial / pesimista ────────────────

    @staticmethod
    def _construir_escenarios(regresion: dict, holt: dict, arima: dict, recomendado: str, media_movil: dict | None = None) -> dict:
        # Proyección por año del método recomendado (la lineal es el respaldo).
        por_metodo = {"holt": holt, "arima": arima, "media_movil": media_movil or {}}
        central_por_anio = {}
        modelo = por_metodo.get(recomendado, {})
        if "proyeccion" in modelo:
            central_por_anio = {p["anio"]: p["valor"] for p in modelo["proyeccion"]}

        escenarios = {"tendencial": [], "optimista": [], "pesimista": []}
        for p in regresion["proyeccion"]:
            anio = p["anio"]
            central = central_por_anio.get(anio, p["valor"])
            escenarios["tendencial"].append({"anio": anio, "valor": round(float(central), 3)})
            # El método central puede divergir de la regresión usada para la
            # banda; los escenarios siempre deben envolverlo.
            escenarios["optimista"].append({"anio": anio, "valor": max(p["ic_80"][1], central)})
            escenarios["pesimista"].append({"anio": anio, "valor": min(p["ic_80"][0], central)})
        return escenarios

    # ── Cierre de la brecha urbano-rural ─────────────────────────────

    @lru_cache(maxsize=32)
    def cierre_brecha(self, indicador: str = "internet") -> dict:
        """
        Para cada indicador TIC que tenga datos urbano/rural, ajusta una
        regresión lineal sobre la serie de brecha (urbana - rural) y
        estima en qué año se cerraría (brecha = 0) si la tendencia
        actual continúa, además de proyectar la brecha al año 2030.
        """
        df = self._repo.tic_series
        sub = df[df["indicador"].str.contains(indicador, case=False, na=False, regex=False)]
        if sub.empty:
            return {"error": f"Indicador no encontrado: '{indicador}'"}

        resultados = []
        for ind in sub["indicador"].unique():
            s = sub[sub["indicador"] == ind]
            urbana = s[s["area"] == "Urbana"].set_index("anio")["valor"]
            rural = s[s["area"] == "Rural"].set_index("anio")["valor"]
            comunes = sorted(set(urbana.index) & set(rural.index))
            if len(comunes) < 4:
                continue

            anios = np.array(comunes, dtype=float)
            brecha = np.array([urbana[a] - rural[a] for a in comunes], dtype=float)
            slope, intercept, r, p, _ = stats.linregress(anios, brecha)

            ultimo_anio = int(anios[-1])
            ultima_brecha = float(brecha[-1])
            anio_cierre = None
            if slope < 0:
                candidato = -intercept / slope
                if candidato > ultimo_anio:
                    anio_cierre = int(round(candidato))

            proyeccion_2030 = float(intercept + slope * 2030)
            if slope < 0:
                proyeccion_2030 = max(proyeccion_2030, 0.0)

            resultados.append({
                "indicador": ind,
                "anio_actual": ultimo_anio,
                "brecha_actual_pp": round(ultima_brecha, 3),
                "pendiente_anual_pp": round(float(slope), 4),
                "tendencia": "se está cerrando" if slope < 0 else ("se está ampliando" if slope > 0 else "estable"),
                "anio_estimado_cierre": anio_cierre,
                "brecha_proyectada_2030_pp": round(proyeccion_2030, 3),
                "r2": round(float(r ** 2), 4),
                "p_value": round(float(p), 6),
                "significativo": bool(p < 0.05),
            })

        if not resultados:
            return {"error": "Datos insuficientes (se requieren al menos 4 años con áreas Urbana y Rural)"}

        return {"resultados": resultados}

    # ── Validación externa (FMI y metas UIT) ─────────────────────────

    # Meta de conectividad universal 2030 (UIT / Enviado de Tecnología de la
    # ONU): 100% de hogares con internet y de población 15+ usando internet;
    # se considera "cumplida o casi cumplida" desde el 95%.
    META_UIT_PCT = 95.0
    ANIO_META = 2030

    @lru_cache(maxsize=1)
    def validacion_externa(self) -> dict:
        """
        Contrasta las proyecciones propias del sistema con referencias
        externas independientes: las proyecciones del World Economic
        Outlook (FMI) para el PIB per cápita, y las metas de conectividad
        universal y significativa 2030 de la UIT para los indicadores de
        acceso y uso de internet.
        """
        return {
            "pib_vs_fmi": self._comparar_pib_con_fmi(),
            "internet_vs_meta_uit": self._comparar_internet_con_meta(),
            "nota": (
                "La comparación con el FMI valida la plausibilidad de la proyección "
                "propia contra un pronóstico institucional independiente; la meta UIT "
                "es un referente normativo (a dónde se debería llegar), no un pronóstico."
            ),
        }

    def _comparar_pib_con_fmi(self) -> dict:
        fmi = self._repo.fmi_weo
        fmi = fmi[fmi["indicador_codigo"] == "NGDPDPC"][["anio", "valor"]]
        if fmi.empty:
            return {"error": "Sin datos del FMI (fmi_weo_ecuador.csv)"}

        propia = self.proyectar("pib_per_capita", horizonte=self.ANIO_META - 2024)
        if "error" in propia:
            return {"error": propia["error"]}

        ultimo_observado = propia["historico"][-1]["anio"]
        tendencial = {p["anio"]: p["valor"] for p in propia["escenarios"]["tendencial"]}
        fmi_por_anio = dict(zip(fmi["anio"].astype(int), fmi["valor"].astype(float)))

        comparacion = []
        diferencias_pct = []
        for anio in sorted(set(tendencial) & set(fmi_por_anio)):
            sistema = tendencial[anio]
            weo = fmi_por_anio[anio]
            dif_pct = (sistema - weo) / weo * 100
            diferencias_pct.append(abs(dif_pct))
            comparacion.append({
                "anio": int(anio),
                "sistema": round(sistema, 1),
                "fmi_weo": round(weo, 1),
                "diferencia": round(sistema - weo, 1),
                "diferencia_pct": round(dif_pct, 2),
            })

        return {
            "indicador": "PIB per cápita (USD corrientes)",
            "fuente_externa": str(self._repo.fmi_weo["fuente"].iloc[0]),
            "metodo_sistema": propia["validacion"]["metodo_recomendado"],
            "ultimo_anio_observado": int(ultimo_observado),
            "comparacion": comparacion,
            "diferencia_absoluta_pct_promedio": (
                round(float(np.mean(diferencias_pct)), 2) if diferencias_pct else None
            ),
        }

    def _comparar_internet_con_meta(self) -> dict:
        resultados = []
        for serie_id, poblacion in (
            ("hogares_internet", "Hogares con acceso a internet"),
            ("uso_internet_bm", "Personas que usan internet (15+ en la meta UIT)"),
        ):
            propia = self.proyectar(serie_id, horizonte=15)
            if "error" in propia:
                continue
            tendencial = {p["anio"]: p["valor"] for p in propia["escenarios"]["tendencial"]}
            pesimista = {p["anio"]: p["valor"] for p in propia["escenarios"]["pesimista"]}
            valor_2030 = tendencial.get(self.ANIO_META)
            if valor_2030 is None:
                continue

            # Año en que el escenario tendencial alcanza el umbral del 95%.
            anio_alcance = next(
                (a for a in sorted(tendencial) if tendencial[a] >= self.META_UIT_PCT), None
            )

            resultados.append({
                "serie_id": serie_id,
                "indicador": propia["nombre"],
                "poblacion_meta": poblacion,
                "ultimo_observado": propia["historico"][-1],
                "proyeccion_2030_tendencial": round(min(valor_2030, 100.0), 2),
                "proyeccion_2030_pesimista": round(min(pesimista.get(self.ANIO_META, valor_2030), 100.0), 2),
                "meta_uit_pct": self.META_UIT_PCT,
                "cumpliria_meta_2030": bool(valor_2030 >= self.META_UIT_PCT),
                "anio_estimado_alcance_meta": int(anio_alcance) if anio_alcance else None,
                "metodo_sistema": propia["validacion"]["metodo_recomendado"],
            })

        return {
            "anio_meta": self.ANIO_META,
            "referencia": (
                "UIT y Oficina del Enviado de Tecnología del Secretario General de la ONU "
                "(2022), metas de conectividad universal y significativa al 2030: la meta "
                "se considera cumplida o casi cumplida desde el 95%."
            ),
            "resultados": resultados,
        }

    # ── Modelo explicativo: regresión múltiple ───────────────────────

    @lru_cache(maxsize=1)
    def regresion_multiple(self) -> dict:
        """
        Modelo OLS que explica el uso de internet (Banco Mundial) en
        función de factores socioeconómicos: PIB per cápita, pobreza
        internacional y gasto público en educación. Cuantifica el
        impacto de cada factor sobre el acceso tecnológico.
        """
        from statsmodels.api import OLS, add_constant
        from statsmodels.stats.outliers_influence import variance_inflation_factor

        col_y = "IT.NET.USER.ZS"
        cols_x = ["NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.XPD.TOTL.GD.ZS"]
        etiquetas = {
            "const": "Intercepto",
            "NY.GDP.PCAP.CD": "PIB per cápita (USD)",
            "SI.POV.DDAY": "Pobreza < $2.15/día (%)",
            "SE.XPD.TOTL.GD.ZS": "Gasto público en educación (% PIB)",
        }

        df = self._repo.banco_mundial_pivot
        sub = df[["anio", col_y] + cols_x].dropna()
        if len(sub) < len(cols_x) + 2:
            return {"error": "Datos insuficientes para ajustar el modelo de regresión múltiple"}

        X = add_constant(sub[cols_x])
        y = sub[col_y]
        modelo = OLS(y, X).fit()

        # Factor de inflación de la varianza (VIF) de cada predictor, para
        # documentar la multicolinealidad entre los factores socioeconómicos.
        vif = {}
        for i, nombre_col in enumerate(X.columns):
            if nombre_col == "const":
                continue
            try:
                vif[nombre_col] = round(float(variance_inflation_factor(X.values, i)), 2)
            except Exception:
                vif[nombre_col] = None

        coeficientes = []
        for nombre_col in X.columns:
            coeficientes.append({
                "variable": etiquetas.get(nombre_col, nombre_col),
                "codigo": nombre_col,
                "coeficiente": round(float(modelo.params[nombre_col]), 6),
                "p_value": round(float(modelo.pvalues[nombre_col]), 6),
                "significativo": bool(modelo.pvalues[nombre_col] < 0.05),
                "vif": vif.get(nombre_col),
            })

        return {
            "variable_dependiente": "Individuos usando Internet, Banco Mundial (%)",
            "n_observaciones": int(modelo.nobs),
            "anios": {"min": int(sub["anio"].min()), "max": int(sub["anio"].max())},
            "r2": round(float(modelo.rsquared), 4),
            "r2_ajustado": round(float(modelo.rsquared_adj), 4),
            "f_pvalue": round(float(modelo.f_pvalue), 6),
            "coeficientes": coeficientes,
            "vif": vif,
            "interpretacion": self._interpretar_regresion(coeficientes, modelo),
        }

    @staticmethod
    def _interpretar_regresion(coeficientes: list[dict], modelo) -> str:
        partes = []
        for c in coeficientes:
            if c["codigo"] == "const":
                continue
            signo = "incrementa" if c["coeficiente"] > 0 else "reduce"
            sig = "estadísticamente significativo" if c["significativo"] else "no significativo"
            partes.append(
                f"Por cada unidad adicional de {c['variable']}, el uso de internet "
                f"{signo} en {abs(c['coeficiente']):.4f} puntos porcentuales "
                f"(p={c['p_value']:.4f}, {sig})."
            )
        resumen = (
            f"El modelo explica el {modelo.rsquared * 100:.1f}% de la variación en el uso "
            f"de internet (R²={modelo.rsquared:.4f}, p del modelo={modelo.f_pvalue:.6f})."
        )
        return resumen + " " + " ".join(partes)
