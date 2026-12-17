"""
Capa de Presentación - API REST.

Define los endpoints HTTP del sistema. Esta capa solo se encarga de:
1. Recibir las peticiones HTTP y extraer los parámetros.
2. Delegar la lógica al servicio de análisis (caso de uso).
3. Devolver la respuesta en formato JSON.

No contiene lógica de negocio ni acceso directo a datos.
"""

from fastapi import APIRouter, Query, HTTPException, Request
from starlette.concurrency import run_in_threadpool
from fastapi.routing import APIRoute
from pydantic import BaseModel, Field
from typing import Callable, Literal, Optional, TYPE_CHECKING
import pandas as pd

from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService
from use_cases.data_port import DataPort
from use_cases.household_inference import simular_hogar

if TYPE_CHECKING:
    from use_cases.ml_service import MLService

class HogarSimulado(BaseModel):
    """Perfil de hogar para el simulador. Los numéricos se recortan al rango observado."""

    anio: Optional[int] = None
    ingreso_per_capita: float = Field(allow_inf_nan=False, description="USD mensuales por persona")
    jefe_nivel_instruccion: Literal["Ninguno", "Alfabetización", "Básica", "Media/Bachillerato", "Superior"]
    jefe_edad: float = Field(allow_inf_nan=False)
    jefe_sexo: Literal["Hombre", "Mujer"]
    jefe_ocupado: bool
    jefe_afiliado_seguro: bool
    n_miembros: float = Field(allow_inf_nan=False)
    n_menores: float = Field(allow_inf_nan=False)
    alguien_estudia: bool
    vivienda_propia: bool
    area_label: Literal["Urbana", "Rural"]
    provincia: str


def clean_records(df):
    cleaned = df.replace([float("inf"), float("-inf")], pd.NA).astype(object)
    cleaned = cleaned.where(pd.notna(cleaned), None)
    return cleaned.to_dict(orient="records")


def unique_values(df, column, cast=None):
    if column not in df.columns:
        return []
    values = df[column].dropna().unique().tolist()
    if cast:
        values = [cast(value) for value in values]
    return sorted(values)


def filter_microdata(
    df,
    fuente_tipo: Optional[str] = None,
    anio: Optional[int] = None,
    periodo: Optional[str] = None,
    variable: Optional[str] = None,
    indicador: Optional[str] = None,
    dimension: Optional[str] = None,
    area: Optional[str] = None,
    provincia_codigo: Optional[str] = None,
    sexo: Optional[str] = None,
    edad_grupo: Optional[str] = None,
    limit: int = 500,
):
    data = df
    if fuente_tipo and "tipo_microdato" in data.columns:
        data = data[data["tipo_microdato"] == fuente_tipo]
    if anio is not None and "anio" in data.columns:
        data = data[data["anio"] == anio]
    if periodo and "periodo" in data.columns:
        data = data[data["periodo"].astype(str) == str(periodo)]
    if variable and "variable" in data.columns:
        data = data[
            data["variable"].astype(str).str.contains(
                variable, case=False, na=False, regex=False
            )
        ]
    if indicador and "indicador" in data.columns:
        data = data[
            data["indicador"].astype(str).str.contains(
                indicador, case=False, na=False, regex=False
            )
        ]
    if dimension and "dimension" in data.columns:
        data = data[data["dimension"] == dimension]
    if area and "area" in data.columns:
        data = data[data["area"] == area]
    if provincia_codigo and "provincia_codigo" in data.columns:
        data = data[data["provincia_codigo"].astype(str).str.zfill(2) == str(provincia_codigo).zfill(2)]
    if sexo and "sexo" in data.columns:
        data = data[data["sexo"] == sexo]
    if edad_grupo and "edad_grupo" in data.columns:
        data = data[data["edad_grupo"] == edad_grupo]
    return data.head(limit)


class AnalyticsRoute(APIRoute):
    def get_route_handler(self):
        handle = super().get_route_handler()

        async def cached(request: Request):
            response = await handle(request)
            if (
                request.method == "GET"
                and response.status_code == 200
                and self.path not in {"/api/health", "/api/status"}
            ):
                response.headers["Cache-Control"] = "private, max-age=300"
            return response

        return cached


def create_router(
    service: AnalysisService,
    forecast: ForecastService,
    get_ml: Callable[[], "MLService"],
    repo: DataPort,
    precomputed: dict,
) -> APIRouter:
    router = APIRouter(prefix="/api", route_class=AnalyticsRoute)

    async def calcular_modelo(request: Request, calcular: Callable):
        async with request.app.state.model_slots:
            return await run_in_threadpool(calcular)

    @router.get("/health")
    async def health():
        return {"status": "ok"}

    # ── Estado ──────────────────────────────────────────────────

    @router.get("/status")
    def status():
        return {"status": "ok", "datasets": precomputed.get("resumen_datasets") or repo.summary}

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
        df = repo.banco_mundial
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

    @router.get("/comparativo/fuentes")
    def get_comparativo_fuentes():
        return service.comparacion_fuentes()

    @router.get("/banco-mundial/indicadores")
    def list_banco_mundial_indicators():
        df = repo.banco_mundial
        return (
            df.groupby(["indicador_codigo", "indicador_nombre", "categoria"])
            .agg(anio_min=("anio", "min"), anio_max=("anio", "max"), registros=("anio", "count"))
            .reset_index()
            .to_dict(orient="records")
        )

    # ── TIC ─────────────────────────────────────────────────────

    @router.get("/tic/series")
    def get_tic_series(
        indicador: Optional[str] = Query(None, max_length=100),
        area: Optional[str] = Query(None, description="Total, Urbana o Rural"),
    ):
        df = repo.tic_series
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False, regex=False)]
        if area:
            df = df[df["area"] == area]
        return df.to_dict(orient="records")

    @router.get("/tic/indicadores")
    def list_tic_indicators():
        return repo.tic_series["indicador"].unique().tolist()

    @router.get("/tic/porcentajes")
    def get_tic_porcentajes(
        indicador: Optional[str] = Query(None, max_length=100),
        categoria_tipo: Optional[str] = Query(None, description="Nacional, Area, Sexo, Quintil, Educacion, Etnia"),
    ):
        df = repo.tic_porcentajes
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False, regex=False)]
        if categoria_tipo:
            df = df[df["categoria_tipo"] == categoria_tipo]
        return df.to_dict(orient="records")

    @router.get("/tic/uso-internet")
    def get_tic_uso_internet(
        periodo: Optional[str] = Query(None, description="Ej.: jul-25"),
    ):
        """Distribución porcentual de la razón (primera opción) de uso de internet."""
        df = repo.tic_uso_internet
        if periodo:
            df = df[df["periodo"] == periodo]
        return df.to_dict(orient="records")

    # ── Empleo ──────────────────────────────────────────────────

    @router.get("/empleo")
    def get_empleo(
        indicador: Optional[str] = Query(None, max_length=100),
        desagregacion: Optional[str] = Query(None),
        anio_min: Optional[int] = Query(None),
        anio_max: Optional[int] = Query(None),
        solo_diciembre: bool = Query(False),
    ):
        df = repo.empleo
        if indicador:
            df = df[df["indicador"].str.contains(indicador, case=False, na=False, regex=False)]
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
        return repo.empleo["indicador"].unique().tolist()

    # ── Pobreza ─────────────────────────────────────────────────

    @router.get("/pobreza")
    def get_pobreza(
        tipo: Optional[str] = Query(None, description="Pobreza o Pobreza Extrema"),
        area: Optional[str] = Query(None, description="Nacional, Urbana o Rural"),
    ):
        df = repo.pobreza
        if tipo:
            df = df[df["tipo"] == tipo]
        if area:
            df = df[df["area"] == area]
        return df.to_dict(orient="records")

    # Microdatos

    @router.get("/microdatos/resumen")
    def get_microdatos_resumen():
        return {
            "inventario": {
                "registros": int(len(repo.micro_inventario)),
                "tipos": unique_values(repo.micro_inventario, "tipo"),
                "anios": unique_values(repo.micro_inventario, "anio", int),
            },
            "tic": {
                "registros": int(len(repo.micro_tic)),
                "anios": unique_values(repo.micro_tic, "anio", int),
                "variables": int(repo.micro_tic["variable"].nunique()) if "variable" in repo.micro_tic.columns else 0,
                "dimensiones": unique_values(repo.micro_tic, "dimension"),
            },
            "empleo": {
                "registros": int(len(repo.micro_empleo)),
                "anios": unique_values(repo.micro_empleo, "anio", int),
                "variables": int(repo.micro_empleo["variable"].nunique()) if "variable" in repo.micro_empleo.columns else 0,
                "dimensiones": unique_values(repo.micro_empleo, "dimension"),
            },
        }

    @router.get("/microdatos/inventario")
    def get_microdatos_inventario(
        tipo: Optional[str] = Query(None),
        anio: Optional[int] = Query(None),
        limit: int = Query(200, ge=1, le=1000),
    ):
        df = repo.micro_inventario
        if tipo:
            df = df[df["tipo"] == tipo]
        if anio is not None:
            df = df[df["anio"] == anio]
        return clean_records(df.head(limit))

    @router.get("/microdatos/catalogo")
    def get_microdatos_catalogo():
        def catalog(df):
            return {
                "variables": unique_values(df, "variable"),
                "indicadores": unique_values(df, "indicador"),
                "dimensiones": unique_values(df, "dimension"),
                "anios": unique_values(df, "anio", int),
                "periodos": unique_values(df, "periodo", str),
            }
        return {
            "tic": catalog(repo.micro_tic),
            "empleo": catalog(repo.micro_empleo),
        }

    @router.get("/microdatos/tic")
    def get_microdatos_tic(
        fuente_tipo: Optional[str] = Query(None, description="tic_persona o tic_hogar"),
        anio: Optional[int] = Query(None),
        periodo: Optional[str] = Query(None),
        variable: Optional[str] = Query(None, max_length=100),
        indicador: Optional[str] = Query(None, max_length=100),
        dimension: Optional[str] = Query(None),
        area: Optional[str] = Query(None),
        provincia_codigo: Optional[str] = Query(None),
        sexo: Optional[str] = Query(None),
        edad_grupo: Optional[str] = Query(None),
        limit: int = Query(500, ge=1, le=5000),
    ):
        df = filter_microdata(
            repo.micro_tic,
            fuente_tipo=fuente_tipo,
            anio=anio,
            periodo=periodo,
            variable=variable,
            indicador=indicador,
            dimension=dimension,
            area=area,
            provincia_codigo=provincia_codigo,
            sexo=sexo,
            edad_grupo=edad_grupo,
            limit=limit,
        )
        return clean_records(df)

    @router.get("/microdatos/empleo")
    def get_microdatos_empleo(
        fuente_tipo: Optional[str] = Query(None, description="empleo_persona"),
        anio: Optional[int] = Query(None),
        periodo: Optional[str] = Query(None),
        variable: Optional[str] = Query(None, max_length=100),
        indicador: Optional[str] = Query(None, max_length=100),
        dimension: Optional[str] = Query(None),
        area: Optional[str] = Query(None),
        provincia_codigo: Optional[str] = Query(None),
        sexo: Optional[str] = Query(None),
        edad_grupo: Optional[str] = Query(None),
        limit: int = Query(500, ge=1, le=5000),
    ):
        df = filter_microdata(
            repo.micro_empleo,
            fuente_tipo=fuente_tipo,
            anio=anio,
            periodo=periodo,
            variable=variable,
            indicador=indicador,
            dimension=dimension,
            area=area,
            provincia_codigo=provincia_codigo,
            sexo=sexo,
            edad_grupo=edad_grupo,
            limit=limit,
        )
        return clean_records(df)

    # ── Análisis ────────────────────────────────────────────────

    @router.get("/analisis/correlacion")
    def get_correlacion(
        var_x: str = Query(..., description="Código del indicador X (ej: NY.GDP.PCAP.CD)"),
        var_y: str = Query(..., description="Código del indicador Y (ej: IT.NET.USER.ZS)"),
    ):
        return service.correlacion_indicadores(var_x, var_y)

    @router.get("/analisis/brecha-urbano-rural")
    def get_brecha_urbano_rural(indicador: Optional[str] = Query(None, max_length=100)):
        return service.brecha_urbano_rural(indicador)

    @router.get("/analisis/brecha-quintil")
    def get_brecha_quintil():
        return service.brecha_por_quintil()

    @router.get("/analisis/brecha-etnia")
    def get_brecha_etnia():
        return service.brecha_por_etnia()

    @router.get("/analisis/brecha-desagregaciones")
    def get_brecha_desagregaciones(periodo: Optional[str] = Query(None)):
        return service.desagregaciones_tic(periodo)

    @router.get("/analisis/resumen-tic")
    def get_resumen_tic():
        return service.resumen_tic()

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

    @router.get("/analisis/brecha-provincia")
    def get_brecha_provincia(anio: Optional[int] = Query(None, description="Año (por defecto, el más reciente)")):
        return service.brecha_provincia(anio)

    @router.get("/analisis/regresion-multiple")
    async def get_regresion_multiple(request: Request):
        return precomputed.get("regresion") or await calcular_modelo(request, forecast.regresion_multiple)

    # ── Predicción ──────────────────────────────────────────────

    @router.get("/prediccion/catalogo")
    def get_prediccion_catalogo():
        return forecast.catalogo()

    @router.get("/prediccion/cierre-brecha")
    async def get_prediccion_cierre_brecha(request: Request, indicador: str = Query("internet", max_length=100)):
        return precomputed.get("cierre", {}).get(indicador) or await calcular_modelo(request, lambda: forecast.cierre_brecha(indicador))

    @router.get("/prediccion/validacion-externa")
    async def get_prediccion_validacion_externa(request: Request):
        return precomputed.get("validacion") or await calcular_modelo(request, forecast.validacion_externa)

    @router.get("/prediccion/{serie_id}")
    async def get_prediccion(request: Request, serie_id: str, horizonte: int = Query(5, ge=1, le=15)):
        if serie_id in precomputed.get("proyecciones", {}):
            return forecast.proyectar(serie_id, horizonte)
        return await calcular_modelo(request, lambda: forecast.proyectar(serie_id, horizonte))

    # ── Aprendizaje automático (ML) ─────────────────────────────

    @router.get("/ml/modelo-acceso")
    async def get_ml_modelo_acceso(
        request: Request,
        anio: Optional[int] = Query(None, description="Ola ENEMDU-TIC (por defecto, la más reciente)"),
    ):
        resultado = precomputed.get("modelos", {}).get(str(anio))
        if resultado is None:
            if "modelos" in precomputed:
                raise HTTPException(status_code=400, detail=f"Año no disponible: {anio}")
            resultado = await calcular_modelo(request, lambda: get_ml().modelo_acceso(anio))
        if "error" in resultado:
            raise HTTPException(status_code=400, detail=resultado["error"])
        return resultado

    def _inestables(anio: int) -> list[str]:
        try:
            resumen = service.brecha_provincia(anio).get("resumen", {})
        except Exception:
            return []
        return list(resumen.get("provincias_inestables", []))

    @router.get("/ml/simulador/config")
    async def get_ml_simulador_config(request: Request, anio: Optional[int] = Query(None)):
        try:
            config = precomputed.get("simulador", {}).get(str(anio))
            if config is not None:
                return config
            if "simulador" in precomputed:
                raise ValueError(f"Año no disponible: {anio}")

            def calcular():
                ml = get_ml()
                anio_ok = ml.anio_simulador(anio)
                return ml.simulador_config(anio_ok, _inestables(anio_ok))

            return await calcular_modelo(request, calcular)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc))

    @router.post("/ml/simular")
    async def post_ml_simular(request: Request, hogar: HogarSimulado):
        datos = hogar.model_dump()
        anio = datos.pop("anio")
        try:
            modelos = precomputed.get("inferencia_simulador")
            if modelos is None:
                return await calcular_modelo(request, lambda: get_ml().simular(datos, anio))
            anio = precomputed["ultimo_anio_simulador"] if anio is None else anio
            modelo = modelos.get(str(anio))
            if modelo is None:
                raise ValueError(f"Año no disponible: {anio}")
            return simular_hogar(datos, anio, modelo)
        except ValueError as exc:
            raise HTTPException(status_code=422, detail=str(exc))

    @router.get("/ml/evolucion-determinantes")
    async def get_ml_evolucion_determinantes(request: Request):
        return precomputed.get("evolucion") or await calcular_modelo(request, lambda: get_ml().evolucion_determinantes())

    @router.get("/ml/clustering-provincias")
    async def get_ml_clustering_provincias(
        request: Request,
        k: Optional[int] = Query(None, ge=2, le=6, description="Número de clústeres (por defecto, el de mayor silueta)"),
    ):
        resultado = precomputed.get("clusters", {}).get(str(k)) or await calcular_modelo(request, lambda: get_ml().clustering_provincias(k))
        if "error" in resultado:
            raise HTTPException(status_code=400, detail=resultado["error"])
        return resultado

    return router

