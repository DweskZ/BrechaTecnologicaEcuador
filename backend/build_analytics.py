"""Precalcula las respuestas de modelos a partir de los CSV de este despliegue."""

import json
from pathlib import Path

from fastapi.encoders import jsonable_encoder

from infrastructure.data_repository import DataRepository
from use_cases.analysis_service import AnalysisService
from use_cases.forecast_service import ForecastService
from use_cases.ml_service import MLService

BACKEND_DIR = Path(__file__).resolve().parent


def main():
    repo = DataRepository(BACKEND_DIR.parent / "data" / "processed")
    repo.load()
    analysis = AnalysisService(repo)
    forecast = ForecastService(repo)
    ml = MLService(repo)
    years = sorted(int(year) for year in repo.ml_hogares["anio"].unique())
    models = {}
    simulator = {}
    for year in years:
        models[str(year)] = ml.modelo_acceso(year)
        summary = analysis.brecha_provincia(year).get("resumen", {})
        simulator[str(year)] = ml.simulador_config(year, summary.get("provincias_inestables", []))

    results = {
        "resumen_datasets": repo.summary,
        "ultimo_anio_simulador": years[-1],
        "inferencia_simulador": {str(year): ml.modelo_simulador(year) for year in years},
        "proyecciones": {
            item["id"]: forecast.proyectar(item["id"], ForecastService.HORIZONTE_MAXIMO)
            for item in forecast.catalogo()
        },
        "regresion": forecast.regresion_multiple(),
        "cierre": {"internet": forecast.cierre_brecha()},
        "validacion": forecast.validacion_externa(),
        "modelos": {**models, "None": models[str(years[-1])]},
        "simulador": {**simulator, "None": simulator[str(years[-1])]},
        "evolucion": ml.evolucion_determinantes(),
        "clusters": {str(k): ml.clustering_provincias(k) for k in [None, *range(2, 7)]},
    }
    output = BACKEND_DIR / "analytics.generated.json"
    temporary = output.with_suffix(".tmp")
    temporary.write_text(
        json.dumps(jsonable_encoder(results), ensure_ascii=False, allow_nan=False, separators=(",", ":")),
        encoding="utf-8",
    )
    temporary.replace(output)
    print(f"Resultados analíticos precalculados: {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
