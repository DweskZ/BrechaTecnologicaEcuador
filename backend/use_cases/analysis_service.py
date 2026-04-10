"""
Capa de Casos de Uso - Análisis estadístico.

Contiene la lógica de negocio del sistema: cálculos de correlaciones,
brechas digitales, KPIs y comparaciones. Esta capa depende solo de
las entidades del dominio y del repositorio de datos, nunca de
frameworks web ni de detalles de presentación.
"""

import pandas as pd
import numpy as np
from scipy import stats

from infrastructure.data_repository import DataRepository


class AnalysisService:
    """Servicio central de análisis estadístico."""

    def __init__(self, repo: DataRepository):
        self._repo = repo

    # ── KPIs ────────────────────────────────────────────────────────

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
        ].sort_values("anio")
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

    def brecha_urbano_rural(self, indicador: str = None) -> list[dict]:
        """
        Calcula la brecha entre áreas urbana y rural para indicadores TIC.
        Brecha = valor_urbana - valor_rural (puntos porcentuales).
        """
        df = self._repo.tic_series
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False)]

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

    def brecha_por_quintil(self) -> list[dict]:
        """
        Calcula la brecha entre el quintil más rico (Q5) y el más pobre (Q1).
        Demuestra la relación directa entre ingreso y acceso tecnológico.
        """
        quintiles = self._repo.tic_porcentajes[self._repo.tic_porcentajes["categoria_tipo"] == "Quintil"]
        results = []

        for ind in quintiles["indicador"].unique():
            sub = quintiles[quintiles["indicador"] == ind]
            q1 = sub[sub["categoria_valor"] == "Quintil 1"]["valor"].values
            q5 = sub[sub["categoria_valor"] == "Quintil 5"]["valor"].values

            if len(q1) > 0 and len(q5) > 0:
                results.append({
                    "indicador": ind,
                    "quintil_1": round(float(q1[0]), 2),
                    "quintil_5": round(float(q5[0]), 2),
                    "brecha_absoluta": round(float(q5[0] - q1[0]), 2),
                    "ratio_q5_q1": round(float(q5[0] / q1[0]), 2) if q1[0] > 0 else None,
                })

        return results

    def brecha_por_etnia(self) -> list[dict]:
        """Compara indicadores TIC por autoidentificación étnica."""
        etnia = self._repo.tic_porcentajes[self._repo.tic_porcentajes["categoria_tipo"] == "Etnia"]
        results = []

        for ind in etnia["indicador"].unique():
            sub = etnia[etnia["indicador"] == ind]
            row = {"indicador": ind}
            for _, r in sub.iterrows():
                row[r["categoria_valor"].lower()] = r["valor"]
            results.append(row)

        return results

    # ── Comparaciones temporales ────────────────────────────────────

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
            (self._repo.tic_series["indicador"].str.contains("internet", case=False)) &
            (self._repo.tic_series["area"] == "Total")
        ][["anio", "valor"]].rename(columns={"valor": "internet"})

        merged = pd.merge(pobreza_nac, internet, on="anio", how="inner")
        return merged.sort_values("anio").to_dict(orient="records")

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
            (self._repo.tic_series["indicador"].str.contains("internet", case=False)) &
            (self._repo.tic_series["area"] == "Total")
        ][["anio", "valor"]].rename(columns={"valor": "internet"})

        merged = pd.merge(empleo, internet, on="anio", how="inner")
        return merged.sort_values("anio").to_dict(orient="records")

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
