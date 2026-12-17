"""
Punto de entrada del sistema.

Ensambla las capas de infraestructura, análisis y presentación.

Los servicios reciben un puerto de lectura y la composición conecta su
implementación CSV concreta.
"""

import json
import os
from asyncio import Semaphore
from contextlib import asynccontextmanager
from functools import cache
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from infrastructure.data_repository import DataRepository
from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService
from presentation.api import create_router

DATA_DIR = Path(__file__).parent.parent / "data" / "processed"
PRECOMPUTED_PATH = Path(__file__).with_name("analytics.generated.json")
DEFAULT_ALLOWED_ORIGINS = "http://localhost:5173,http://127.0.0.1:5173"


def get_allowed_origins() -> list[str]:
    """Obtiene una lista CORS explícita y rechaza configuraciones inseguras."""
    origins = [
        origin.strip().rstrip("/")
        for origin in os.getenv("ALLOWED_ORIGINS", DEFAULT_ALLOWED_ORIGINS).split(",")
        if origin.strip()
    ]
    origins = list(dict.fromkeys(origins))
    if not origins or "*" in origins:
        raise ValueError(
            "ALLOWED_ORIGINS debe contener orígenes HTTP(S) explícitos; no se permite '*'."
        )
    invalid = [origin for origin in origins if not origin.startswith(("http://", "https://"))]
    if invalid:
        raise ValueError("ALLOWED_ORIGINS contiene un origen sin esquema HTTP(S).")
    return origins


repo = DataRepository(data_dir=DATA_DIR)
service = AnalysisService(repo=repo)
precomputed = json.loads(PRECOMPUTED_PATH.read_text(encoding="utf-8")) if PRECOMPUTED_PATH.is_file() else {}
forecast_service = ForecastService(repo=repo, proyecciones=precomputed.get("proyecciones"))


@cache
def get_ml_service():
    from use_cases.ml_service import MLService

    return MLService(repo=repo)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    repo.load()
    _app.state.model_slots = Semaphore(1)
    yield


app = FastAPI(
    title="Sistema de Analítica - Brecha Digital Ecuador",
    description=(
        "API para el análisis de factores socioeconómicos y su impacto "
        "en el acceso a recursos tecnológicos en el Ecuador. "
        "Trabajo de Integración Curricular - ULEAM."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(GZipMiddleware, minimum_size=2048, compresslevel=3)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_allowed_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Accept", "Content-Type"],
)

app.include_router(create_router(service, forecast_service, get_ml_service, repo, precomputed))
