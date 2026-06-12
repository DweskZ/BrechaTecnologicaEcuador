"""
Capa de Presentación - API REST.

Define los endpoints HTTP del sistema. Esta capa solo se encarga de:
1. Recibir las peticiones HTTP y extraer los parámetros.
2. Delegar la lógica al servicio de análisis (caso de uso).
3. Devolver la respuesta en formato JSON.

No contiene lógica de negocio ni acceso directo a datos.
"""

from fastapi import APIRouter, Query
from typing import Optional

from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService

router = APIRouter(prefix="/api")


def create_router(service: AnalysisService, forecast: ForecastService) -> APIRouter:

    # ── Estado ──────────────────────────────────────────────────

    @router.get("/status")
    def status():
        return {"status": "ok", "datasets": service._repo.summary}

    @router.get("/kpis")
    def get_kpis():
        return service.calcular_kpis()

    # ── Banco Mundial ───────────────────────────────────────────

    @router.get("/banco-mundial")
    def get_banco_mundial(
        indicador: Optional[str] = Query(None, description="Código del indicador (ej: IT.NET.USER.ZS)"),
        anio_min: Optional[int] = Query(None),
        anio_max: Optional[int] = Query(None),
    ):
        df = service._repo.banco_mundial.copy()
        if indicador:
            df = df[df["indicador_codigo"] == indicador]
        if anio_min:
            df = df[df["anio"] >= anio_min]
        if anio_max:
            df = df[df["anio"] <= anio_max]
        return df.to_dict(orient="records")

    @router.get("/banco-mundial/comparacion-regional")
    def get_comparacion_regional():
        return service.comparacion_regional()

    @router.get("/banco-mundial/indicadores")
    def list_banco_mundial_indicators():
        df = service._repo.banco_mundial
        return (
            df.groupby(["indicador_codigo", "indicador_nombre", "categoria"])
            .agg(anio_min=("anio", "min"), anio_max=("anio", "max"), registros=("anio", "count"))
            .reset_index()
            .to_dict(orient="records")
        )

    # ── TIC ─────────────────────────────────────────────────────

    @router.get("/tic/series")
    def get_tic_series(
        indicador: Optional[str] = Query(None),
        area: Optional[str] = Query(None, description="Total, Urbana o Rural"),
    ):
        df = service._repo.tic_series.copy()
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False)]
        if area:
            df = df[df["area"] == area]
        return df.to_dict(orient="records")

    @router.get("/tic/indicadores")
    def list_tic_indicators():
        return service._repo.tic_series["indicador"].unique().tolist()

    @router.get("/tic/porcentajes")
    def get_tic_porcentajes(
        indicador: Optional[str] = Query(None),
        categoria_tipo: Optional[str] = Query(None, description="Nacional, Area, Sexo, Quintil, Educacion, Etnia"),
    ):
        df = service._repo.tic_porcentajes.copy()
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False)]
        if categoria_tipo:
            df = df[df["categoria_tipo"] == categoria_tipo]
        return df.to_dict(orient="records")

    # ── Empleo ──────────────────────────────────────────────────

    @router.get("/empleo")
    def get_empleo(
        indicador: Optional[str] = Query(None),
        desagregacion: Optional[str] = Query(None),
        anio_min: Optional[int] = Query(None),
        anio_max: Optional[int] = Query(None),
        solo_diciembre: bool = Query(False),
    ):
        df = service._repo.empleo.copy()
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False)]
        if desagregacion:
            df = df[df["desagregacion"] == desagregacion]
        if anio_min:
            df = df[df["anio"] >= anio_min]
        if anio_max:
            df = df[df["anio"] <= anio_max]
        if solo_diciembre:
            df = df[df["mes"] == 12]
        return df.to_dict(orient="records")

    @router.get("/empleo/indicadores")
    def list_empleo_indicators():
        return service._repo.empleo["indicador"].unique().tolist()

    # ── Pobreza ─────────────────────────────────────────────────

    @router.get("/pobreza")
    def get_pobreza(
        tipo: Optional[str] = Query(None, description="Pobreza o Pobreza Extrema"),
        area: Optional[str] = Query(None, description="Nacional, Urbana o Rural"),
    ):
        df = service._repo.pobreza.copy()
        if tipo:
            df = df[df["tipo"] == tipo]
        if area:
            df = df[df["area"] == area]
        return df.to_dict(orient="records")

    # ── Análisis ────────────────────────────────────────────────

    @router.get("/analisis/correlacion")
    def get_correlacion(
        var_x: str = Query(..., description="Código del indicador X (ej: NY.GDP.PCAP.CD)"),
        var_y: str = Query(..., description="Código del indicador Y (ej: IT.NET.USER.ZS)"),
    ):
        return service.correlacion_indicadores(var_x, var_y)

    @router.get("/analisis/brecha-urbano-rural")
    def get_brecha_urbano_rural(indicador: Optional[str] = Query(None)):
        return service.brecha_urbano_rural(indicador)

    @router.get("/analisis/brecha-quintil")
    def get_brecha_quintil():
        return service.brecha_por_quintil()

    @router.get("/analisis/brecha-etnia")
    def get_brecha_etnia():
        return service.brecha_por_etnia()

    @router.get("/analisis/pobreza-vs-internet")
    def get_pobreza_vs_internet():
        return service.evolucion_pobreza_vs_internet()

    @router.get("/analisis/empleo-vs-internet")
    def get_empleo_vs_internet():
        return service.evolucion_empleo_vs_internet()

    @router.get("/analisis/tendencias")
    def get_tendencias():
        return service.analizar_tendencias()

    @router.get("/analisis/matriz-correlaciones")
    def get_matriz_correlaciones():
        return service.matriz_correlaciones()

    @router.get("/analisis/perfil-brecha")
    def get_perfil_brecha():
        return service.perfil_brecha_digital()

    @router.get("/analisis/regresion-multiple")
    def get_regresion_multiple():
        return forecast.regresion_multiple()

    # ── Predicción ──────────────────────────────────────────────

    @router.get("/prediccion/catalogo")
    def get_prediccion_catalogo():
        return forecast.catalogo()

    @router.get("/prediccion/cierre-brecha")
    def get_prediccion_cierre_brecha(indicador: str = Query("internet")):
        return forecast.cierre_brecha(indicador)

    @router.get("/prediccion/{serie_id}")
    def get_prediccion(serie_id: str, horizonte: int = Query(5, ge=1, le=15)):
        return forecast.proyectar(serie_id, horizonte)

    return router
