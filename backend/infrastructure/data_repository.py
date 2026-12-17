"""
Capa de Infraestructura - Repositorio de datos.

Responsabilidad: cargar los CSVs procesados y exponerlos como DataFrames.
Esta capa es la única que conoce los detalles de cómo se almacenan los datos
(archivos CSV, rutas, formatos). El resto del sistema trabaja con los DataFrames
sin saber de dónde provienen.
"""

from functools import cached_property
from pathlib import Path
from threading import Lock

import pandas as pd


class DataRepository:
    """
    Repositorio que carga y mantiene en memoria los datasets procesados.

    Implementa el patrón Repository: abstrae el acceso a datos para que
    los casos de uso no dependan de la fuente concreta (CSV, BD, API, etc.).
    """

    def __init__(self, data_dir: Path):
        self._data_dir = data_dir
        self._loaded = False
        self._dataset_lock = Lock()
        self._datasets = {}

        self.banco_mundial = pd.DataFrame()
        self.banco_mundial_pivot = pd.DataFrame()
        self.banco_mundial_regional = pd.DataFrame()
        self.tic_series = pd.DataFrame()
        self.tic_porcentajes = pd.DataFrame()
        self.tic_uso_internet = pd.DataFrame()
        self.tic_provincias = pd.DataFrame()
        self.empleo = pd.DataFrame()
        self.pobreza = pd.DataFrame()
        self.micro_inventario = pd.DataFrame()
        self.concentracion_peso = pd.DataFrame()
        self.fmi_weo = pd.DataFrame()

    def load(self):
        if self._loaded:
            return

        self.banco_mundial = pd.read_csv(self._data_dir / "banco_mundial_indicadores.csv")
        self.banco_mundial_pivot = pd.read_csv(self._data_dir / "banco_mundial_pivot.csv")
        self.banco_mundial_regional = pd.read_csv(self._data_dir / "banco_mundial_regional.csv")
        self.tic_series = pd.read_csv(self._data_dir / "inec_tic_series.csv")
        self.tic_porcentajes = pd.read_csv(self._data_dir / "inec_tic_porcentajes_2025.csv")
        self.tic_uso_internet = pd.read_csv(self._data_dir / "inec_tic_uso_internet.csv")
        self.tic_provincias = pd.read_csv(
            self._data_dir / "inec_tic_provincias.csv", dtype={"provincia_codigo": str}
        )
        self.empleo = pd.read_csv(self._data_dir / "inec_empleo_tasas.csv")
        self.pobreza = pd.read_csv(self._data_dir / "inec_pobreza.csv")
        self.micro_inventario = pd.read_csv(self._data_dir / "inventario_microdatos.csv")
        self.fmi_weo = pd.read_csv(self._data_dir / "fmi_weo_ecuador.csv")
        conc = self._data_dir / "concentracion_peso_provincial.csv"
        if conc.exists():
            self.concentracion_peso = pd.read_csv(conc, dtype={"provincia_codigo": str})

        self._normalizar_indicadores_tic()

        self._loaded = True
    def _load_dataset(self, filename: str, **kwargs) -> pd.DataFrame:
        with self._dataset_lock:
            if filename not in self._datasets:
                self._datasets[filename] = pd.read_csv(self._data_dir / filename, **kwargs)
            return self._datasets[filename]

    @property
    def micro_tic(self) -> pd.DataFrame:
        return self._load_dataset("inec_tic_micro_agregados.csv")

    @property
    def micro_empleo(self) -> pd.DataFrame:
        return self._load_dataset("inec_empleo_micro_agregados.csv")

    @property
    def ml_hogares(self) -> pd.DataFrame:
        return self._load_dataset("ml_hogares_tic.csv", dtype={"provincia_codigo": str})

    def _normalizar_indicadores_tic(self):
        """Corrige typos conocidos para estandarizar etiquetas en la API."""
        for df in (self.tic_series, self.tic_porcentajes):
            if "indicador" not in df.columns:
                continue
            df["indicador"] = (
                df["indicador"]
                .astype(str)
                .str.replace("interneta", "internet", case=False, regex=False)
                .str.replace("  (%)", " (%)", regex=False)
                .str.strip()
            )

    @cached_property
    def summary(self) -> dict:
        def _range(df, col="anio"):
            if len(df) == 0:
                return "N/A"
            return f"{int(df[col].min())}-{int(df[col].max())}"

        return {
            "banco_mundial": {"registros": len(self.banco_mundial), "rango": _range(self.banco_mundial)},
            "banco_mundial_regional": {"registros": len(self.banco_mundial_regional), "rango": _range(self.banco_mundial_regional)},
            "tic_series": {"registros": len(self.tic_series), "rango": _range(self.tic_series)},
            "tic_porcentajes": {"registros": len(self.tic_porcentajes)},
            "tic_uso_internet": {"registros": len(self.tic_uso_internet)},
            "tic_provincias": {"registros": len(self.tic_provincias), "rango": _range(self.tic_provincias)},
            "empleo": {"registros": len(self.empleo), "rango": _range(self.empleo)},
            "pobreza": {"registros": len(self.pobreza), "rango": _range(self.pobreza)},
            "micro_inventario": {"registros": len(self.micro_inventario), "rango": _range(self.micro_inventario)},
            "micro_tic": {"registros": len(self.micro_tic), "rango": _range(self.micro_tic)},
            "micro_empleo": {"registros": len(self.micro_empleo), "rango": _range(self.micro_empleo)},
            "ml_hogares": {"registros": len(self.ml_hogares), "rango": _range(self.ml_hogares)},
        }
