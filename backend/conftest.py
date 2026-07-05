"""
Fixtures compartidas para los tests del backend.

Carga los datasets reales desde `data/processed/` una sola vez por sesión
de pytest y construye los servicios de la capa de casos de uso sobre ellos,
siguiendo el mismo ensamblado de dependencias que `main.py`.
"""

from pathlib import Path

import pytest

from infrastructure.data_repository import DataRepository
from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService
from use_cases.ml_service import MLService

DATA_DIR = Path(__file__).parent.parent / "data" / "processed"


@pytest.fixture(scope="session")
def repo() -> DataRepository:
    repository = DataRepository(data_dir=DATA_DIR)
    repository.load()
    return repository


@pytest.fixture(scope="session")
def service(repo) -> AnalysisService:
    return AnalysisService(repo=repo)


@pytest.fixture(scope="session")
def forecast(repo) -> ForecastService:
    return ForecastService(repo=repo)


@pytest.fixture(scope="session")
def ml(repo) -> MLService:
    return MLService(repo=repo)
