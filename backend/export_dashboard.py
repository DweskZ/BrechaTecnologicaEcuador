"""Exporta las respuestas del dashboard y el índice de provincias del frontend."""

import json
from pathlib import Path

from fastapi.testclient import TestClient

from build_analytics import main as build_analytics
from presentation.api import HogarSimulado
from use_cases.forecast_service import ForecastService

SRC = Path(__file__).resolve().parent.parent / "frontend" / "src"


def write_json(path, value):
    path.write_text(
        json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


def main():
    build_analytics()
    from main import app

    groups = json.loads((SRC / "services" / "dashboardPaths.json").read_text(encoding="utf-8"))
    with TestClient(app) as client:
        def get(path):
            response = client.get(f"/api{path}")
            response.raise_for_status()
            return response.json()

        for section, paths in groups.items():
            snapshots = {path: get(path) for path in paths}
            if section == "proyecciones":
                horizon = ForecastService.HORIZONTE_MAXIMO
                for series in snapshots["/prediccion/catalogo"]:
                    path = f"/prediccion/{series['id']}?horizonte={horizon}"
                    snapshots[path] = get(path)
            if section == "modelo":
                config = snapshots["/ml/simulador/config"]
                for year in config["anios_disponibles"]:
                    path = f"/ml/modelo-acceso?anio={year}"
                    snapshots[path] = get(path)
                simulations = []
                for profile in [config["por_defecto"], *(item["perfil"] for item in config["presets"])]:
                    body = HogarSimulado.model_validate({**profile, "anio": config["anio"]}).model_dump()
                    response = client.post("/api/ml/simular", json=body)
                    response.raise_for_status()
                    simulations.append({"perfil": body, "resultado": response.json()})
                snapshots["simulaciones_predefinidas"] = simulations
            write_json(SRC / "assets" / f"dashboard-{section}.json", snapshots)

    geo = json.loads((SRC / "assets" / "ecuador_provincias.json").read_text(encoding="utf-8"))
    provinces = [
        {key: feature["properties"][key] for key in ("provincia_codigo", "provincia")}
        for feature in geo["features"]
    ]
    write_json(SRC / "assets" / "provincia-indice.json", provinces)


if __name__ == "__main__":
    main()
