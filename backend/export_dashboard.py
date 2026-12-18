"""Exporta las respuestas del dashboard y el índice de provincias del frontend."""

import json
from pathlib import Path

from fastapi.testclient import TestClient

from build_analytics import main as build_analytics
from use_cases.forecast_service import ForecastService

SRC = Path(__file__).resolve().parent.parent / "frontend" / "src"


def write_json(path, value):
    path.write_text(
        json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


def main():
    build_analytics()
    from main import app, precomputed

    groups = json.loads((SRC / "services" / "dashboardPaths.json").read_text(encoding="utf-8"))
    with TestClient(app) as client:
        def get(path):
            response = client.get(f"/api{path}")
            response.raise_for_status()
            return response.json()

        for section, paths in groups.items():
            snapshots = {path: get(path) for path in paths}
            if section == "correlaciones":
                indicators = (
                    "IT.NET.USER.ZS", "IT.CEL.SETS.P2", "IT.NET.BBND.P2",
                    "NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.ADT.LITR.ZS",
                    "SE.XPD.TOTL.GD.ZS", "SL.UEM.TOTL.ZS", "SP.URB.TOTL.IN.ZS",
                )
                for left_index, left in enumerate(indicators):
                    for right in indicators[left_index + 1:]:
                        path = f"/analisis/correlacion?var_x={left}&var_y={right}"
                        result = get(path)
                        snapshots[f"{left}|{right}"] = result
                        snapshots[f"{right}|{left}"] = {
                            **result,
                            "variable_x": right,
                            "variable_y": left,
                            "datos": [
                                {
                                    "anio": row["anio"],
                                    right: row[left],
                                    left: row[right],
                                }
                                for row in result["datos"]
                            ],
                        }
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
                snapshots["inferencia_simulador"] = {
                    year: {key: value for key, value in model.items() if key != "tipico"}
                    for year, model in precomputed["inferencia_simulador"].items()
                }
            write_json(SRC / "assets" / f"dashboard-{section}.json", snapshots)

    geo = json.loads((SRC / "assets" / "ecuador_provincias.json").read_text(encoding="utf-8"))
    provinces = [
        {key: feature["properties"][key] for key in ("provincia_codigo", "provincia")}
        for feature in geo["features"]
    ]
    write_json(SRC / "assets" / "provincia-indice.json", provinces)


if __name__ == "__main__":
    main()
