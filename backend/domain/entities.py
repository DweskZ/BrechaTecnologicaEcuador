"""
Capa de Dominio - Entidades.

Define las estructuras de datos centrales del sistema.
Estas entidades son independientes de cualquier framework o fuente de datos.
Representan los conceptos del dominio del problema: indicadores, series, brechas.
"""

from pydantic import BaseModel
from typing import Optional


class Indicador(BaseModel):
    """Un indicador estadístico con su valor para un año y contexto."""
    codigo: Optional[str] = None
    nombre: str
    categoria: Optional[str] = None
    anio: int
    valor: float
    fuente: Optional[str] = None


class SerieIndicador(BaseModel):
    """Un punto de dato en una serie temporal de un indicador TIC."""
    indicador: str
    anio: int
    area: str
    valor: float


class IndicadorDesagregado(BaseModel):
    """Un indicador TIC desagregado por alguna dimensión sociodemográfica."""
    periodo: str
    indicador: str
    categoria_tipo: str
    categoria_valor: str
    valor: float


class TasaEmpleo(BaseModel):
    """Una tasa del mercado laboral para un período y desagregación."""
    anio: int
    mes: int
    periodo: str
    indicador: str
    desagregacion: str
    valor: float


class IndicadorPobreza(BaseModel):
    """Un indicador de pobreza para un año, tipo y área geográfica."""
    anio: int
    mes: str
    tipo: str
    area: str
    valor: float


class ResultadoCorrelacion(BaseModel):
    """Resultado de un análisis de correlación entre dos variables."""
    variable_x: str
    variable_y: str
    n_observaciones: int
    pearson_r: float
    pearson_p: float
    spearman_rho: float
    spearman_p: float
    interpretacion: str


class BrechaDigital(BaseModel):
    """Medición de brecha digital entre dos grupos (ej: urbano vs rural)."""
    indicador: str
    anio: Optional[int] = None
    grupo_superior: str
    valor_superior: float
    grupo_inferior: str
    valor_inferior: float
    brecha_absoluta: float
    ratio: Optional[float] = None


class KPI(BaseModel):
    """Un indicador clave de rendimiento para el dashboard."""
    nombre: str
    indicador: str
    valor: float
    anio: int
