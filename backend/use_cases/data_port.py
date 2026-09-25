"""Contrato de lectura que los casos de uso esperan del proveedor de datos."""

from typing import Protocol

import pandas as pd


class DataPort(Protocol):
    banco_mundial: pd.DataFrame
    banco_mundial_pivot: pd.DataFrame
    banco_mundial_regional: pd.DataFrame
    tic_series: pd.DataFrame
    tic_porcentajes: pd.DataFrame
    tic_uso_internet: pd.DataFrame
    tic_provincias: pd.DataFrame
    empleo: pd.DataFrame
    pobreza: pd.DataFrame
    micro_inventario: pd.DataFrame
    micro_tic: pd.DataFrame
    micro_empleo: pd.DataFrame
    ml_hogares: pd.DataFrame
    fmi_weo: pd.DataFrame

    @property
    def summary(self) -> dict: ...
