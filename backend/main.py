"""
Punto de entrada del sistema.

Ensambla las capas de Clean Architecture:
  Infrastructure (DataRepository) → Use Cases (AnalysisService) → Presentation (API)

Este archivo es el único lugar donde se instancian las dependencias concretas.
El resto de las capas dependen de abstracciones, no de implementaciones.
"""

from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from infrastructure.data_repository import DataRepository
from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService
from use_cases.ml_service import MLService
from presentation.api import create_router

DATA_DIR = Path(__file__).parent.parent / "data" / "processed"

repo = DataRepository(data_dir=DATA_DIR)
service = AnalysisService(repo=repo)
forecast_service = ForecastService(repo=repo)
ml_service = MLService(repo=repo)

app = FastAPI(
    title="Sistema de Analítica - Brecha Digital Ecuador",
    description=(
        "API para el análisis de factores socioeconómicos y su impacto "
        "en el acceso a recursos tecnológicos en el Ecuador. "
        "Trabajo de Integración Curricular - ULEAM."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(create_router(service, forecast_service, ml_service))


@app.on_event("startup")
def startup():
    repo.load()
