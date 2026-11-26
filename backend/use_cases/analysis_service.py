"""
Capa de Casos de Uso - Análisis estadístico.

Contiene la lógica de negocio del sistema: cálculos de correlaciones,
brechas digitales, KPIs y comparaciones. Esta capa depende solo de
las entidades del dominio y del repositorio de datos, nunca de
frameworks web ni de detalles de presentación.
"""

import re
from functools import lru_cache

import pandas as pd
import numpy as np
from scipy import stats

from use_cases.data_port import DataPort


class AnalysisService:
    """Servicio central de análisis estadístico."""

    # Un solo indicador por año: "internet" también coincide con "Personas que
    # utilizan internet" y duplicaba cada año con una serie de otra unidad.
    INDICADOR_HOGARES_INTERNET = "Hogares con acceso a internet"

    # Criterio de estabilidad de las estimaciones provinciales: si un solo
    # sector censal (UPM) concentra más de este porcentaje del peso de
    # expansión de la provincia, la estimación descansa en muy pocos hogares
    # y se marca como inestable. Verificado en
    # data/scripts/concentracion_peso_provincial.py (2022-2025).
    UMBRAL_CONCENTRACION_SECTOR = 40.0

    def __init__(self, repo: DataPort):
        self._repo = repo

    # ── KPIs ────────────────────────────────────────────────────────

    @lru_cache(maxsize=1)
    def calcular_kpis(self) -> dict:
        """Genera los indicadores clave de rendimiento para el dashboard."""
        kpis = {}

        latest_tic = self._repo.tic_series
        max_year = latest_tic["anio"].max()
        for _, row in latest_tic[(latest_tic["anio"] == max_year) & (latest_tic["area"] == "Total")].iterrows():
            key = row["indicador"].split("(")[0].strip().lower().replace(" ", "_")
            kpis[key] = {"valor": row["valor"], "anio": int(row["anio"]), "indicador": row["indicador"]}

        pob_nac = self._repo.pobreza[
            (self._repo.pobreza["tipo"] == "Pobreza") &
            (self._repo.pobreza["area"] == "Nacional")
        ].assign(_orden_mes=lambda d: (d["mes"] == "dic").astype(int)).sort_values(["anio", "_orden_mes"])
        if len(pob_nac) > 0:
            latest = pob_nac.iloc[-1]
            kpis["pobreza"] = {"valor": latest["valor"], "anio": int(latest["anio"]), "indicador": "Pobreza por ingresos (%)"}

        emp = self._repo.empleo[
            (self._repo.empleo["indicador"] == "Desempleo (%)") &
            (self._repo.empleo["desagregacion"] == "Total")
        ].sort_values(["anio", "mes"])
        if len(emp) > 0:
            latest = emp.iloc[-1]
            kpis["desempleo"] = {"valor": latest["valor"], "anio": int(latest["anio"]), "indicador": "Desempleo (%)"}

        return kpis

    # ── Correlaciones ───────────────────────────────────────────────

    @lru_cache(maxsize=128)
    def correlacion_indicadores(self, var_x: str, var_y: str) -> dict:
        """
        Calcula correlación de Pearson y Spearman entre dos indicadores
        del Banco Mundial. Retorna coeficientes, p-values e interpretación.
        """
        df = self._repo.banco_mundial_pivot
        if var_x not in df.columns or var_y not in df.columns:
            available = [c for c in df.columns if c != "anio"]
            return {"error": f"Indicador no encontrado. Disponibles: {available}"}

        valid = df[["anio", var_x, var_y]].dropna()
        if len(valid) < 3:
            return {"error": "Datos insuficientes para calcular correlación", "n": len(valid)}

        x = valid[var_x].values
        y = valid[var_y].values
        pearson_r, pearson_p = stats.pearsonr(x, y)
        spearman_r, spearman_p = stats.spearmanr(x, y)

        return {
            "variable_x": var_x,
            "variable_y": var_y,
            "n_observaciones": len(valid),
            "pearson": {"r": round(float(pearson_r), 4), "p_value": round(float(pearson_p), 6)},
            "spearman": {"rho": round(float(spearman_r), 4), "p_value": round(float(spearman_p), 6)},
            "interpretacion": self._interpretar_correlacion(pearson_r, pearson_p),
            "datos": valid.to_dict(orient="records"),
        }

    # ── Brechas digitales ───────────────────────────────────────────

    @lru_cache(maxsize=64)
    def brecha_urbano_rural(self, indicador: str = None) -> list[dict]:
        """
        Calcula la brecha entre áreas urbana y rural para indicadores TIC.
        Brecha = valor_urbana - valor_rural (puntos porcentuales).
        """
        df = self._repo.tic_series
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False, regex=False)]

        results = []
        for ind in df["indicador"].unique():
            sub = df[df["indicador"] == ind]
            urbana = sub[sub["area"] == "Urbana"].set_index("anio")["valor"]
            rural = sub[sub["area"] == "Rural"].set_index("anio")["valor"]
            common = urbana.index.intersection(rural.index)

            for anio in sorted(common):
                results.append({
                    "indicador": ind,
                    "anio": int(anio),
                    "urbana": round(float(urbana[anio]), 2),
                    "rural": round(float(rural[anio]), 2),
                    "brecha": round(float(urbana[anio] - rural[anio]), 2),
                })

        return results

    @staticmethod
    def _periodo_mas_reciente(periodos) -> str | None:
        """
        Devuelve el período más reciente de una serie con formato 'mmm-YY'
        (p. ej. 'jul-25'), seleccionando por año. Si el formato no puede
        interpretarse, cae al orden alfabético como respaldo.
        """
        valores = list(periodos.dropna().unique())
        if not valores:
            return None

        def anio(periodo) -> int:
            try:
                yy = int(str(periodo).split("-")[-1])
                return 2000 + yy if yy < 100 else yy
            except (ValueError, TypeError):
                return -1

        return max(valores, key=lambda p: (anio(p), str(p)))

    @lru_cache(maxsize=1)
    def brecha_por_quintil(self) -> list[dict]:
        """
        Calcula la brecha entre el quintil más rico (Q5) y el más pobre (Q1)
        para el período más reciente disponible de cada indicador.
        Demuestra la relación directa entre ingreso y acceso tecnológico.
        """
        quintiles = self._repo.tic_porcentajes[self._repo.tic_porcentajes["categoria_tipo"] == "Quintil"]
        results = []

        for ind in quintiles["indicador"].unique():
            sub = quintiles[quintiles["indicador"] == ind]
            periodo = self._periodo_mas_reciente(sub["periodo"]) if "periodo" in sub.columns else None
            if periodo is not None:
                sub = sub[sub["periodo"] == periodo]

            q1 = sub[sub["categoria_valor"] == "Quintil 1"]["valor"].values
            q5 = sub[sub["categoria_valor"] == "Quintil 5"]["valor"].values

            if len(q1) > 0 and len(q5) > 0:
                results.append({
                    "indicador": ind,
                    "periodo": periodo,
                    "quintil_1": round(float(q1[0]), 2),
                    "quintil_5": round(float(q5[0]), 2),
                    "brecha_absoluta": round(float(q5[0] - q1[0]), 2),
                    "ratio_q5_q1": round(float(q5[0] / q1[0]), 2) if q1[0] > 0 else None,
                })

        return results

    @lru_cache(maxsize=1)
    def brecha_por_etnia(self) -> list[dict]:
        """Compara indicadores TIC por autoidentificación étnica."""
        etnia = self._repo.tic_porcentajes[self._repo.tic_porcentajes["categoria_tipo"] == "Etnia"]
        results = []

        for ind in etnia["indicador"].unique():
            sub = etnia[etnia["indicador"] == ind]
            periodo = self._periodo_mas_reciente(sub["periodo"]) if "periodo" in sub.columns else None
            if periodo is not None:
                sub = sub[sub["periodo"] == periodo]
            row = {"indicador": ind, "periodo": periodo}
            for _, r in sub.iterrows():
                row[r["categoria_valor"].lower()] = r["valor"]
            results.append(row)

        return results

    @lru_cache(maxsize=32)
    def desagregaciones_tic(self, periodo: str | None = None) -> dict:
        """Devuelve los indicadores TIC desagregados por sexo y educación."""
        df = self._repo.tic_porcentajes
        periodo = periodo or self._periodo_mas_reciente(df["periodo"])
        sub = df[(df["periodo"] == periodo) & df["categoria_tipo"].isin(["Sexo", "Educacion"])]

        def rows(tipo):
            data = sub[sub["categoria_tipo"] == tipo]
            return [
                {
                    "indicador": row["indicador"],
                    "categoria": row["categoria_valor"],
                    "valor": round(float(row["valor"]), 2),
                }
                for _, row in data.iterrows()
            ]

        return {
            "periodo": periodo,
            "dimensiones": ["sexo", "educacion"],
            "indicadores": sorted(sub["indicador"].dropna().unique().tolist()),
            "sexo": rows("Sexo"),
            "educacion": rows("Educacion"),
        }

    @lru_cache(maxsize=1)
    def resumen_tic(self) -> dict:
        """Resumen 2025 de los indicadores TIC y referencias del informe INEC."""
        periodo = "jul-25"
        latest = self._repo.tic_series[self._repo.tic_series["anio"] == 2025]
        total = latest[latest["area"] == "Total"]
        indicadores = [
            {"indicador": row["indicador"], "valor": round(float(row["valor"]), 2), "unidad": "%"}
            for _, row in total.iterrows()
        ]
        return {
            "periodo": periodo,
            "fuente": "INEC, ENEMDU-TIC, julio 2025",
            "hogares": {
                "total": 5256715,
                "con_acceso_internet": 3750273,
                "sin_acceso_internet": 1506422,
            },
            "referencias_poblacion": {
                "uso_internet_5_mas": 17400000,
                "analfabetismo_15_49": 9000000,
            },
            "indicadores": indicadores,
            "definiciones": [
                {"clave": "equipamiento", "titulo": "Equipamiento tecnológico", "texto": "Hogares que disponen de computadora de escritorio, laptop o tablet."},
                {"clave": "uso_internet", "titulo": "Uso de internet", "texto": "Personas de 5 años y más que utilizaron internet."},
                {"clave": "smartphone", "titulo": "Teléfono inteligente", "texto": "Personas de 5 años y más con teléfono celular inteligente activado."},
                {"clave": "analfabetismo", "titulo": "Analfabetismo digital", "texto": "Personas de 15 a 49 años sin celular activado, sin uso de computadora y sin uso de internet durante los últimos 12 meses."},
            ],
        }

    # ── Comparaciones temporales ────────────────────────────────────

    @lru_cache(maxsize=1)
    def evolucion_pobreza_vs_internet(self) -> list[dict]:
        """
        Combina la evolución de pobreza con el acceso a internet.
        Permite visualizar si la reducción de pobreza coincide con
        el aumento del acceso a internet.
        """
        pobreza_nac = self._repo.pobreza[
            (self._repo.pobreza["tipo"] == "Pobreza") &
            (self._repo.pobreza["area"] == "Nacional") &
            (self._repo.pobreza["mes"] == "dic")
        ][["anio", "valor"]].rename(columns={"valor": "pobreza"})

        internet = self._repo.tic_series[
            (self._repo.tic_series["indicador"].str.contains(self.INDICADOR_HOGARES_INTERNET, case=False, regex=False)) &
            (self._repo.tic_series["area"] == "Total")
        ][["anio", "valor"]].rename(columns={"valor": "internet"})

        merged = pd.merge(pobreza_nac, internet, on="anio", how="inner")
        return merged.sort_values("anio").to_dict(orient="records")

    @lru_cache(maxsize=1)
    def evolucion_empleo_vs_internet(self) -> list[dict]:
        """
        Combina la evolución del empleo adecuado con el acceso a internet.
        """
        empleo = self._repo.empleo[
            (self._repo.empleo["indicador"] == "Empleo Adecuado/Pleno (%)") &
            (self._repo.empleo["desagregacion"] == "Total") &
            (self._repo.empleo["mes"] == 12)
        ][["anio", "valor"]].rename(columns={"valor": "empleo_adecuado"})

        internet = self._repo.tic_series[
            (self._repo.tic_series["indicador"].str.contains(self.INDICADOR_HOGARES_INTERNET, case=False, regex=False)) &
            (self._repo.tic_series["area"] == "Total")
        ][["anio", "valor"]].rename(columns={"valor": "internet"})

        merged = pd.merge(empleo, internet, on="anio", how="inner")
        return merged.sort_values("anio").to_dict(orient="records")

    # ── Comparativo de fuentes (Banco Mundial vs INEC) ──────────────

    @lru_cache(maxsize=1)
    def comparacion_fuentes(self) -> dict:
        """
        Confronta las dos fuentes del proyecto (Banco Mundial e INEC) sobre
        los conceptos que ambas miden con metodologías distintas: uso de
        internet, pobreza y desempleo. Devuelve metadatos de cada fuente y
        las tres series año a año superpuestas (BM vs INEC) para evidenciar
        convergencias y divergencias.
        """
        return {
            "metadatos": self._metadatos_fuentes(),
            "comparaciones": [
                {
                    "clave": "internet",
                    "titulo": "Uso de Internet",
                    "unidad": "%",
                    "descripcion": "Banco Mundial (ITU, % población, últimos 3 meses) "
                                   "vs INEC (personas 5+ años, últimos 12 meses)",
                    "serie": self._serie_comparada(
                        bm_codigo="IT.NET.USER.ZS",
                        inec_serie=self._serie_inec_internet(),
                    ),
                },
                {
                    "clave": "pobreza",
                    "titulo": "Pobreza",
                    "unidad": "%",
                    "descripcion": "Banco Mundial (SI.POV.DDAY, $2.15/día PPA) "
                                   "vs INEC (pobreza por ingresos, línea nacional)",
                    "serie": self._serie_comparada(
                        bm_codigo="SI.POV.DDAY",
                        inec_serie=self._serie_inec_pobreza(),
                    ),
                },
                {
                    "clave": "desempleo",
                    "titulo": "Desempleo",
                    "unidad": "%",
                    "descripcion": "Banco Mundial (SL.UEM.TOTL.ZS, estimación modelada OIT) "
                                   "vs INEC (ENEMDU, diciembre)",
                    "serie": self._serie_comparada(
                        bm_codigo="SL.UEM.TOTL.ZS",
                        inec_serie=self._serie_inec_desempleo(),
                    ),
                },
            ],
        }

    def _metadatos_fuentes(self) -> list[dict]:
        bm = self._repo.banco_mundial
        registros_inec = (
            len(self._repo.tic_series) + len(self._repo.empleo) +
            len(self._repo.pobreza) + len(self._repo.tic_porcentajes)
        )
        ind_inec = set()
        for df in (self._repo.tic_series, self._repo.empleo,
                   self._repo.pobreza, self._repo.tic_porcentajes):
            if "indicador" in df.columns:
                ind_inec.update(df["indicador"].unique())

        return [
            {
                "fuente": "Banco Mundial (WDI)",
                "cobertura": self._rango_anios([bm]),
                "registros": len(bm),
                "indicadores": int(bm["indicador_codigo"].nunique()),
                "granularidad": "País · anual",
                "metodologia": "ITU / OIT / Banco Mundial — estimaciones a nivel país",
            },
            {
                "fuente": "INEC (ENEMDU / Multipropósito)",
                "cobertura": self._rango_anios(
                    [self._repo.tic_series, self._repo.empleo, self._repo.pobreza]
                ),
                "registros": registros_inec,
                "indicadores": len(ind_inec),
                "granularidad": "Nacional · área · sexo · quintil · educación · etnia",
                "metodologia": "Encuesta de hogares (levantamiento nacional)",
            },
        ]

    def _serie_comparada(self, bm_codigo: str, inec_serie: dict) -> list[dict]:
        """Une la serie anual del Banco Mundial con la del INEC (outer join)."""
        bm = self._serie_bm(bm_codigo)
        anios = sorted(set(bm) | set(inec_serie))
        return [
            {
                "anio": anio,
                "banco_mundial": bm.get(anio),
                "inec": inec_serie.get(anio),
            }
            for anio in anios
        ]

    def _serie_bm(self, codigo: str) -> dict:
        df = self._repo.banco_mundial_pivot
        if codigo not in df.columns:
            return {}
        sub = df[["anio", codigo]].dropna()
        return {int(r["anio"]): round(float(r[codigo]), 2) for _, r in sub.iterrows()}

    def _serie_inec_internet(self) -> dict:
        df = self._repo.tic_series
        sub = df[
            (df["indicador"].str.contains("personas que utilizan internet", case=False, na=False)) &
            (df["area"] == "Total")
        ][["anio", "valor"]]
        return {int(r["anio"]): round(float(r["valor"]), 2) for _, r in sub.iterrows()}

    def _serie_inec_pobreza(self) -> dict:
        df = self._repo.pobreza
        sub = df[
            (df["tipo"] == "Pobreza") &
            (df["area"] == "Nacional") &
            (df["mes"] == "dic")
        ][["anio", "valor"]]
        return {int(r["anio"]): round(float(r["valor"]), 2) for _, r in sub.iterrows()}

    def _serie_inec_desempleo(self) -> dict:
        df = self._repo.empleo
        sub = df[
            (df["indicador"] == "Desempleo (%)") &
            (df["desagregacion"] == "Total") &
            (df["mes"] == 12)
        ][["anio", "valor"]]
        return {int(r["anio"]): round(float(r["valor"]), 2) for _, r in sub.iterrows()}

    @staticmethod
    def _rango_anios(dfs: list) -> str:
        anios = pd.concat([df["anio"] for df in dfs if "anio" in df.columns], ignore_index=True)
        anios = anios.dropna()
        if anios.empty:
            return "N/A"
        return f"{int(anios.min())}-{int(anios.max())}"

    # ── Análisis de tendencias (Pasado) ─────────────────────────────

    @lru_cache(maxsize=1)
    def analizar_tendencias(self) -> dict:
        """
        Cuantifica la evolución histórica de los indicadores: tasa de
        crecimiento (CAGR), pendiente de la tendencia lineal, R² y el
        año de mayor cambio interanual. Incluye también la evolución
        de la brecha urbano-rural (¿se cierra o se amplía?).
        """
        return {
            "tic": self._tendencias_tic(),
            "banco_mundial": self._tendencias_banco_mundial(),
            "pobreza": self._tendencias_pobreza(),
            "brechas_urbano_rural": self._tendencias_brechas(),
        }

    def _tendencias_tic(self) -> list[dict]:
        df = self._repo.tic_series
        resultados = []
        for ind in df["indicador"].unique():
            sub = df[(df["indicador"] == ind) & (df["area"] == "Total")].sort_values("anio")
            if len(sub) < 3:
                continue
            resultados.append(self._calcular_tendencia(sub["anio"].values, sub["valor"].values, ind))
        return resultados

    def _tendencias_banco_mundial(self) -> list[dict]:
        df = self._repo.banco_mundial_pivot
        nombres = self._nombres_indicadores_bm()
        resultados = []
        for codigo in df.columns:
            if codigo == "anio":
                continue
            sub = df[["anio", codigo]].dropna().sort_values("anio")
            if len(sub) < 3:
                continue
            nombre = nombres.get(codigo, codigo)
            tendencia = self._calcular_tendencia(sub["anio"].values, sub[codigo].values, nombre)
            tendencia["codigo"] = codigo
            resultados.append(tendencia)
        return resultados

    def _tendencias_pobreza(self) -> list[dict]:
        df = self._repo.pobreza
        resultados = []
        for tipo in df["tipo"].unique():
            for area in df["area"].unique():
                sub = df[(df["tipo"] == tipo) & (df["area"] == area) & (df["mes"] == "dic")].sort_values("anio")
                if len(sub) < 3:
                    continue
                resultados.append(self._calcular_tendencia(sub["anio"].values, sub["valor"].values, f"{tipo} - {area}"))
        return resultados

    def _tendencias_brechas(self) -> list[dict]:
        brechas = self.brecha_urbano_rural()
        if not brechas:
            return []
        df = pd.DataFrame(brechas)
        resultados = []
        for ind in df["indicador"].unique():
            sub = df[df["indicador"] == ind].sort_values("anio")
            if len(sub) < 3:
                continue
            tendencia = self._calcular_tendencia(sub["anio"].values, sub["brecha"].values, ind)
            if tendencia["pendiente_anual"] < 0:
                tendencia["evolucion_brecha"] = "se está cerrando"
            elif tendencia["pendiente_anual"] > 0:
                tendencia["evolucion_brecha"] = "se está ampliando"
            else:
                tendencia["evolucion_brecha"] = "estable"
            resultados.append(tendencia)
        return resultados

    def _nombres_indicadores_bm(self) -> dict:
        df = self._repo.banco_mundial[["indicador_codigo", "indicador_nombre"]].drop_duplicates()
        return dict(zip(df["indicador_codigo"], df["indicador_nombre"]))

    @staticmethod
    def _calcular_tendencia(anios, valores, nombre: str) -> dict:
        anios = np.asarray(anios, dtype=float)
        valores = np.asarray(valores, dtype=float)

        primero, ultimo = float(valores[0]), float(valores[-1])
        anio_ini, anio_fin = int(anios[0]), int(anios[-1])
        n_periodos = anio_fin - anio_ini

        cagr = None
        if primero > 0 and n_periodos > 0:
            cagr = ((ultimo / primero) ** (1 / n_periodos) - 1) * 100

        slope, intercept, r, p, _ = stats.linregress(anios, valores)

        diffs = np.diff(valores)
        anio_mayor_cambio = None
        mayor_cambio_anual = None
        if len(diffs) > 0:
            idx = int(np.argmax(np.abs(diffs)))
            anio_mayor_cambio = int(anios[idx + 1])
            mayor_cambio_anual = round(float(diffs[idx]), 3)

        return {
            "indicador": nombre,
            "periodo": f"{anio_ini}-{anio_fin}",
            "n_observaciones": len(anios),
            "valor_inicial": round(primero, 3),
            "valor_final": round(ultimo, 3),
            "cambio_absoluto": round(ultimo - primero, 3),
            "cagr_pct": round(float(cagr), 3) if cagr is not None else None,
            "pendiente_anual": round(float(slope), 4),
            "r2": round(float(r ** 2), 4),
            "p_value": round(float(p), 6),
            "anio_mayor_cambio": anio_mayor_cambio,
            "mayor_cambio_anual": mayor_cambio_anual,
        }

    # ── Matriz de correlaciones (Presente) ──────────────────────────

    @lru_cache(maxsize=1)
    def matriz_correlaciones(self) -> dict:
        """
        Calcula la correlación de Pearson entre todos los pares de
        indicadores del Banco Mundial, para visualizar de un vistazo
        qué factores socioeconómicos se relacionan más con el acceso
        tecnológico.
        """
        df = self._repo.banco_mundial_pivot
        cols = [c for c in df.columns if c != "anio"]
        nombres = self._nombres_indicadores_bm()

        matriz = []
        for x in cols:
            fila = {"codigo": x, "indicador": nombres.get(x, x)}
            for y in cols:
                if x == y:
                    fila[y] = 1.0
                    continue
                valid = df[[x, y]].dropna()
                if len(valid) < 3:
                    fila[y] = None
                    continue
                r, _ = stats.pearsonr(valid[x], valid[y])
                fila[y] = round(float(r), 4)
            matriz.append(fila)

        return {
            "indicadores": [{"codigo": c, "nombre": nombres.get(c, c)} for c in cols],
            "matriz": matriz,
        }

    # ── Perfil de la brecha digital (Presente) ──────────────────────

    @lru_cache(maxsize=1)
    def perfil_brecha_digital(self) -> dict:
        """
        Combina, para cada indicador TIC, las desagregaciones por área,
        sexo, quintil de ingreso, nivel educativo y etnia en un solo
        perfil. Identifica la dimensión con la mayor disparidad interna
        (la "brecha más crítica") por indicador.
        """
        df = self._repo.tic_porcentajes
        perfiles = []

        for ind in df["indicador"].unique():
            sub = df[df["indicador"] == ind]
            nacional = sub[sub["categoria_tipo"] == "Nacional"]["valor"]
            valor_nacional = round(float(nacional.iloc[0]), 2) if len(nacional) else None

            dimensiones = {}
            for tipo in ["Area", "Sexo", "Quintil", "Educacion", "Etnia"]:
                grupo = sub[sub["categoria_tipo"] == tipo]
                if grupo.empty:
                    continue
                valores = {row["categoria_valor"]: round(float(row["valor"]), 2) for _, row in grupo.iterrows()}
                vmax_key = max(valores, key=valores.get)
                vmin_key = min(valores, key=valores.get)
                dimensiones[tipo] = {
                    "valores": valores,
                    "brecha": round(valores[vmax_key] - valores[vmin_key], 2),
                    "grupo_mayor": vmax_key,
                    "grupo_menor": vmin_key,
                }

            if not dimensiones:
                continue

            dim_critica, info_critica = max(dimensiones.items(), key=lambda kv: kv[1]["brecha"])
            nombre_limpio = re.sub(r"[a-c](?=\s*\(%\))", "", ind).strip()

            perfiles.append({
                "indicador": nombre_limpio,
                "valor_nacional": valor_nacional,
                "dimensiones": dimensiones,
                "dimension_mas_critica": dim_critica,
                "brecha_mas_critica_pp": info_critica["brecha"],
                "grupo_mas_excluido": info_critica["grupo_menor"],
            })

        return {"perfiles": perfiles}

    # ── Brecha por provincia (Presente) ─────────────────────────────

    @lru_cache(maxsize=16)
    def brecha_provincia(self, anio: int = None) -> dict:
        """
        Acceso a internet del hogar por provincia para un año dado (por
        defecto, el más reciente). Devuelve el ranking de provincias con su
        valor total y la desagregación urbano-rural, la brecha territorial
        (provincia con mayor acceso vs. la de menor) y el valor nacional.

        Los datos provienen de `inec_tic_provincias.csv`, re-agregado desde
        los microdatos ENEMDU-TIC con factor de expansión (validado contra
        las cifras oficiales nacionales del INEC).
        """
        df = self._repo.tic_provincias
        if df.empty:
            return {"error": "Datos provinciales no disponibles"}

        anios = sorted(int(a) for a in df["anio"].unique())
        anio = int(anio) if anio in anios else anios[-1]
        indicador = df["indicador"].iloc[0]

        sub = df[df["anio"] == anio]
        n_muestra_por_provincia = (
            sub[sub["area"] == "Total"].set_index("provincia_codigo")["n_muestra"].to_dict()
            if "n_muestra" in sub.columns else {}
        )
        pivot = sub.pivot_table(
            index=["provincia_codigo", "provincia"],
            columns="area",
            values="valor",
            aggfunc="first",
        ).reset_index()
        concentracion = self._concentracion_peso(anio)

        provincias = []
        for _, row in pivot.iterrows():
            total = row.get("Total")
            urbana = row.get("Urbana")
            rural = row.get("Rural")
            if pd.isna(total):
                continue
            brecha_ur = None
            if pd.notna(urbana) and pd.notna(rural):
                brecha_ur = round(float(urbana - rural), 2)
            peso_max = concentracion.get(str(row["provincia_codigo"]).zfill(2))
            inestable = peso_max is not None and peso_max > self.UMBRAL_CONCENTRACION_SECTOR
            provincias.append({
                "provincia_codigo": row["provincia_codigo"],
                "provincia": row["provincia"],
                "total": round(float(total), 2),
                "urbana": round(float(urbana), 2) if pd.notna(urbana) else None,
                "rural": round(float(rural), 2) if pd.notna(rural) else None,
                "brecha_urbano_rural": brecha_ur,
                "n_muestra": int(n_muestra_por_provincia.get(row["provincia_codigo"], 0)) or None,
                "peso_max_sector": peso_max,
                "inestable": inestable,
                "motivo": (
                    f"Un solo sector censal concentra el {peso_max:.1f} % del peso de expansión "
                    f"provincial (umbral {self.UMBRAL_CONCENTRACION_SECTOR:.0f} %)"
                    if inestable else None
                ),
            })

        provincias.sort(key=lambda p: p["total"], reverse=True)

        # Valor nacional ponderado por el peso de expansión de cada provincia.
        totales = sub[sub["area"] == "Total"]
        nacional = None
        if not totales.empty and totales["peso_total"].sum() > 0:
            nacional = round(
                float((totales["valor"] * totales["peso_total"]).sum() / totales["peso_total"].sum()), 2
            )

        resumen = {}
        if provincias:
            mejor, peor = provincias[0], provincias[-1]
            resumen = {
                "provincia_mayor_acceso": mejor["provincia"],
                "valor_mayor": mejor["total"],
                "provincia_menor_acceso": peor["provincia"],
                "valor_menor": peor["total"],
                "brecha_territorial_pp": round(mejor["total"] - peor["total"], 2),
                "umbral_concentracion_pct": self.UMBRAL_CONCENTRACION_SECTOR,
                "provincias_inestables": [p["provincia"] for p in provincias if p["inestable"]],
            }
            estables = [p for p in provincias if not p["inestable"]]
            if estables:
                mejor_e, peor_e = estables[0], estables[-1]
                resumen.update({
                    "provincia_mayor_acceso_estable": mejor_e["provincia"],
                    "valor_mayor_estable": mejor_e["total"],
                    "provincia_menor_acceso_estable": peor_e["provincia"],
                    "valor_menor_estable": peor_e["total"],
                    "brecha_territorial_estable_pp": round(mejor_e["total"] - peor_e["total"], 2),
                })

        return {
            "indicador": indicador,
            "anio": anio,
            "anios_disponibles": anios,
            "nacional": nacional,
            "n_provincias": len(provincias),
            "provincias": provincias,
            "resumen": resumen,
        }

    def _concentracion_peso(self, anio: int) -> dict:
        """
        Porcentaje del peso de expansión provincial que concentra el sector
        censal más pesado, por código de provincia, para el año dado. Proviene
        de `concentracion_peso_provincial.csv`. Si el archivo no está
        disponible devuelve un dict vacío (ninguna estimación se marca).
        """
        df = getattr(self._repo, "concentracion_peso", None)
        if df is None or df.empty:
            return {}
        sub = df[df["anio"] == anio]
        return {
            str(c).zfill(2): float(v)
            for c, v in zip(sub["provincia_codigo"], sub["peso_max_sector_pct"])
        }

    # ── Comparación regional (Presente) ─────────────────────────────

    @lru_cache(maxsize=1)
    def comparacion_regional(self) -> dict:
        """
        Compara a Ecuador con países vecinos (Colombia, Perú, Bolivia,
        Chile) y el promedio de América Latina y el Caribe en indicadores
        TIC y económicos del Banco Mundial. Responde a la pregunta
        "¿dónde está Ecuador respecto a la región?".
        """
        df = self._repo.banco_mundial_regional
        if df.empty:
            return {"error": "Datos de comparación regional no disponibles"}

        indicadores = (
            df[["indicador_codigo", "indicador_nombre", "categoria"]]
            .drop_duplicates()
            .to_dict(orient="records")
        )

        ranking_actual = []
        for ind in indicadores:
            codigo = ind["indicador_codigo"]
            sub = df[df["indicador_codigo"] == codigo]
            ecu = sub[sub["pais_codigo"] == "ECU"]
            if ecu.empty:
                continue
            anio = int(ecu["anio"].max())
            anio_sub = sub[sub["anio"] == anio].sort_values("valor", ascending=False)

            paises = [
                {"pais_codigo": r["pais_codigo"], "pais": r["pais"], "valor": round(float(r["valor"]), 4)}
                for _, r in anio_sub.iterrows()
            ]
            posicion_ecuador = next(
                (i + 1 for i, p in enumerate(paises) if p["pais_codigo"] == "ECU"), None
            )

            ranking_actual.append({
                "indicador_codigo": codigo,
                "indicador_nombre": ind["indicador_nombre"],
                "categoria": ind["categoria"],
                "anio": anio,
                "paises": paises,
                "posicion_ecuador": posicion_ecuador,
                "total_paises": len(paises),
            })

        return {
            "paises_comparados": sorted(df["pais"].unique().tolist()),
            "ranking_actual": ranking_actual,
            "evolucion_uso_internet": self._evolucion_regional("IT.NET.USER.ZS"),
        }

    def _evolucion_regional(self, codigo: str) -> list[dict]:
        df = self._repo.banco_mundial_regional
        sub = df[df["indicador_codigo"] == codigo]
        if sub.empty:
            return []
        pivot = sub.pivot(index="anio", columns="pais_codigo", values="valor").sort_index()
        registros = []
        for anio, row in pivot.iterrows():
            registro = {"anio": int(anio)}
            for col, val in row.items():
                registro[col] = round(float(val), 2) if pd.notna(val) else None
            registros.append(registro)
        return registros

    # ── Helpers ─────────────────────────────────────────────────────

    @staticmethod
    def _interpretar_correlacion(r: float, p: float) -> str:
        fuerza = abs(r)
        if p > 0.05:
            return "No se encontró una correlación estadísticamente significativa (p > 0.05)"
        tipo = "positiva" if r > 0 else "negativa"
        if fuerza >= 0.8:
            return f"Correlación {tipo} muy fuerte (r={r:.3f}, p={p:.4f})"
        if fuerza >= 0.6:
            return f"Correlación {tipo} fuerte (r={r:.3f}, p={p:.4f})"
        if fuerza >= 0.4:
            return f"Correlación {tipo} moderada (r={r:.3f}, p={p:.4f})"
        return f"Correlación {tipo} débil (r={r:.3f}, p={p:.4f})"
