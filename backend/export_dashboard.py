"""Exporta las respuestas del dashboard y el índice de provincias del frontend."""

import json
from pathlib import Path

from fastapi.testclient import TestClient

from main import app

SRC = Path(__file__).resolve().parent.parent / "frontend" / "src"


def write_json(path, value):
    path.write_text(
        json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


def main():
    groups = json.loads((SRC / "services" / "dashboardPaths.json").read_text(encoding="utf-8"))
    with TestClient(app) as client:
        for section, paths in groups.items():
            snapshots = {}
            for path in paths:
                response = client.get(f"/api{path}")
                response.raise_for_status()
                snapshots[path] = response.json()
            write_json(SRC / "assets" / f"dashboard-{section}.json", snapshots)

    geo = json.loads((SRC / "assets" / "ecuador_provincias.json").read_text(encoding="utf-8"))
    provinces = [
        {key: feature["properties"][key] for key in ("provincia_codigo", "provincia")}
        for feature in geo["features"]
    ]
    write_json(SRC / "assets" / "provincia-indice.json", provinces)


if __name__ == "__main__":
    main()
