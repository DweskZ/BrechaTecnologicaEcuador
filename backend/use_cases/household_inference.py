"""Inferencia del simulador a partir de parámetros serializables."""

import numpy as np
from scipy.special import expit


def simular_hogar(perfil: dict, anio: int, sim: dict) -> dict:
    r = sim["rangos"]
    if perfil["provincia"] not in sim["provincias"]:
        raise ValueError(f"Provincia no válida: {perfil['provincia']}")

    def acotar(valor, lo, hi):
        return min(max(float(valor), lo), hi)

    fila = {c: 0.0 for c in sim["columnas"]}
    ingreso = acotar(perfil["ingreso_per_capita"], *r["ingreso_per_capita"])
    fila["log_ingreso"] = float(np.log1p(ingreso))
    fila["jefe_edad"] = acotar(perfil["jefe_edad"], *r["jefe_edad"])
    fila["n_miembros"] = acotar(perfil["n_miembros"], *r["n_miembros"])
    fila["n_menores"] = acotar(perfil["n_menores"], r["n_menores"][0], min(r["n_menores"][1], fila["n_miembros"]))
    for col in ("jefe_ocupado", "jefe_afiliado_seguro", "alguien_estudia", "vivienda_propia"):
        fila[col] = 1.0 if perfil[col] else 0.0
    for col in ("area_label", "provincia", "jefe_sexo", "jefe_nivel_instruccion"):
        dummy = f"{col}_{perfil[col]}"
        if dummy in fila:
            fila[dummy] = 1.0
    # Usa el mismo orden de columnas y la misma escala del entrenamiento.
    x = np.array([fila[col] for col in sim["columnas"]])
    x = (x - sim["media"]) / sim["escala"]
    p = float(expit(x @ sim["coeficientes"] + sim["intercepto"]))
    return {
        "anio": anio,
        "probabilidad": round(p, 4),
        "base_nacional": round(sim["base_nacional"], 4),
        "diferencia_pp": round((p - sim["base_nacional"]) * 100, 1),
        "auc": round(sim["auc"], 4),
        "hogares": sim["hogares"],
        "perfil_usado": {
            **perfil,
            "ingreso_per_capita": ingreso,
            "jefe_edad": int(fila["jefe_edad"]),
            "n_miembros": int(fila["n_miembros"]),
            "n_menores": int(fila["n_menores"]),
        },
    }
