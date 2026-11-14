"""Tests del servicio de aprendizaje automático (MLService)."""

import pytest


# ── Modelo de acceso a internet ───────────────────────────────────────


def test_modelo_acceso_estructura(ml):
    resultado = ml.modelo_acceso()

    assert "error" not in resultado
    assert resultado["anio"] >= 2022
    assert resultado["datos"]["hogares"] > 5000
    assert resultado["datos"]["hogares_entrenamiento"] > resultado["datos"]["hogares_prueba"]

    modelos = resultado["modelos"]
    assert set(modelos) == {"regresion_logistica", "random_forest"}


def test_modelo_acceso_metricas_razonables(ml):
    resultado = ml.modelo_acceso()

    for nombre in ("regresion_logistica", "random_forest"):
        metricas = resultado["modelos"][nombre]["metricas"]
        # Debe superar claramente al azar (AUC 0.5) y ser un valor válido.
        assert 0.65 <= metricas["auc"] <= 1.0
        assert 0.6 <= metricas["exactitud"] <= 1.0
        matriz = metricas["matriz_confusion"]
        total = sum(matriz.values())
        assert total == resultado["datos"]["hogares_prueba"]


def test_modelo_acceso_curva_roc(ml):
    resultado = ml.modelo_acceso()

    for nombre in ("regresion_logistica", "random_forest"):
        roc = resultado["modelos"][nombre]["metricas"]["curva_roc"]
        assert set(roc) == {"fpr", "tpr"}
        assert len(roc["fpr"]) == len(roc["tpr"]) > 1
        # La curva parte cerca de (0,0) y termina cerca de (1,1); es monótona.
        assert roc["fpr"][0] <= 0.05 and roc["tpr"][0] <= 0.05
        assert roc["fpr"][-1] >= 0.95 and roc["tpr"][-1] >= 0.95
        assert roc["fpr"] == sorted(roc["fpr"])
        assert roc["tpr"] == sorted(roc["tpr"])


def test_modelo_acceso_coeficientes_e_importancias(ml):
    resultado = ml.modelo_acceso()

    coefs = resultado["modelos"]["regresion_logistica"]["coeficientes"]
    assert len(coefs) > 10
    assert all("odds_ratio" in c for c in coefs)
    # Ordenados por magnitud absoluta descendente.
    magnitudes = [abs(c["coeficiente"]) for c in coefs]
    assert magnitudes == sorted(magnitudes, reverse=True)

    imps = resultado["modelos"]["random_forest"]["importancias"]
    assert len(imps) > 10
    valores = [i["importancia"] for i in imps]
    assert valores == sorted(valores, reverse=True)
    assert abs(sum(valores) - 1.0) < 0.02


def test_modelo_acceso_anio_invalido(ml):
    resultado = ml.modelo_acceso(anio=1999)

    assert "error" in resultado
    assert "disponibles" in resultado


def test_modelo_acceso_es_determinista(ml):
    a = ml.modelo_acceso()
    b = ml.modelo_acceso()

    assert a["modelos"]["regresion_logistica"]["metricas"] == b["modelos"]["regresion_logistica"]["metricas"]


# ── Evolución de determinantes ────────────────────────────────────────


def test_evolucion_determinantes(ml):
    resultado = ml.evolucion_determinantes()

    anios = [a["anio"] for a in resultado["anios"]]
    assert anios == sorted(anios)
    assert len(anios) >= 4
    assert all(0.6 <= a["auc"] <= 1.0 for a in resultado["anios"])

    variables = resultado["variables"]
    assert len(variables) >= 8
    for var in variables:
        assert len(var["serie"]) == len(anios)
        # Sin dummies de provincia en la comparación temporal.
        assert not var["variable"].startswith("Provincia:")


# ── Clustering de provincias ──────────────────────────────────────────


def test_clustering_provincias_estructura(ml):
    resultado = ml.clustering_provincias()

    assert 2 <= resultado["n_clusters"] <= 5
    assert -1.0 <= resultado["coeficiente_silueta"] <= 1.0

    total_provincias = sum(c["n_provincias"] for c in resultado["clusters"])
    assert total_provincias == 24  # sin "Zonas no delimitadas"

    for cluster in resultado["clusters"]:
        assert len(cluster["provincias"]) == cluster["n_provincias"]
        assert "acceso_total" in cluster["promedios"]


def test_clustering_ordenado_por_acceso(ml):
    resultado = ml.clustering_provincias()

    accesos = [c["promedios"]["acceso_total"] for c in resultado["clusters"]]
    assert accesos == sorted(accesos, reverse=True)


def test_clustering_k_fijo(ml):
    resultado = ml.clustering_provincias(n_clusters=3)

    assert resultado["n_clusters"] == 3
    assert resultado["siluetas_por_k"] is None


def test_clustering_etiquetas_del_perfil(ml):
    resultado = ml.clustering_provincias(n_clusters=3, provincias_inestables=["Pastaza"])

    perfiles = [c["perfil"] for c in resultado["clusters"]]
    assert perfiles[0] == "Conectividad alta"
    assert perfiles[1] == "Conectividad media con rezago rural"
    assert "Rezago crítico" not in " ".join(perfiles)
    atipico = next(c for c in resultado["clusters"] if c["n_provincias"] == 1)
    assert atipico["perfil"] == "Perfil atípico (estimación inestable)"
    assert atipico["estimacion_inestable"] is True
    assert [p["provincia"] for p in atipico["provincias"]] == ["Pastaza"]


def test_clustering_atipico_sin_bandera_de_inestabilidad(ml):
    # Con la bandera disponible pero sin provincias inestables, el grupo de una
    # sola provincia sigue siendo atípico, pero no se rotula como inestable.
    resultado = ml.clustering_provincias(n_clusters=3, provincias_inestables=[])
    atipico = next(c for c in resultado["clusters"] if c["n_provincias"] == 1)
    assert atipico["perfil"] == "Perfil atípico"
    assert atipico["estimacion_inestable"] is False

    # Sin información de inestabilidad se usa el tamaño del grupo (una provincia).
    resultado = ml.clustering_provincias(n_clusters=3)
    atipico = next(c for c in resultado["clusters"] if c["n_provincias"] == 1)
    assert atipico["perfil"] == "Perfil atípico (estimación inestable)"


# ── Validación externa (ForecastService) ──────────────────────────────


def test_validacion_externa_pib_vs_fmi(forecast):
    resultado = forecast.validacion_externa()

    pib = resultado["pib_vs_fmi"]
    assert "error" not in pib
    assert "World Economic Outlook" in pib["fuente_externa"]
    assert len(pib["comparacion"]) >= 3
    for fila in pib["comparacion"]:
        assert fila["fmi_weo"] > 0
        assert abs(fila["diferencia_pct"]) < 50  # mismo orden de magnitud


def test_validacion_externa_meta_uit(forecast):
    resultado = forecast.validacion_externa()

    meta = resultado["internet_vs_meta_uit"]
    assert meta["anio_meta"] == 2030
    assert len(meta["resultados"]) == 2
    for r in meta["resultados"]:
        assert 0 < r["proyeccion_2030_tendencial"] <= 100
        assert r["meta_uit_pct"] == 95.0
        assert isinstance(r["cumpliria_meta_2030"], bool)


# ── Simulador de hogar ────────────────────────────────────────────────


@pytest.fixture(scope="module")
def perfil_base(ml):
    return dict(ml.simulador_config()["por_defecto"])


def test_simular_probabilidad_en_rango(ml, perfil_base):
    r = ml.simular(perfil_base)
    assert 0.0 <= r["probabilidad"] <= 1.0
    assert 0.0 < r["base_nacional"] < 1.0
    assert r["auc"] > 0.7


def test_simular_mas_ingreso_mas_probabilidad(ml, perfil_base):
    bajo = ml.simular({**perfil_base, "ingreso_per_capita": 50})["probabilidad"]
    alto = ml.simular({**perfil_base, "ingreso_per_capita": 1500})["probabilidad"]
    assert alto > bajo


def test_simular_mayor_instruccion_mayor_probabilidad(ml, perfil_base):
    ninguna = ml.simular({**perfil_base, "jefe_nivel_instruccion": "Ninguno"})["probabilidad"]
    superior = ml.simular({**perfil_base, "jefe_nivel_instruccion": "Superior"})["probabilidad"]
    assert superior > ninguna


def test_simular_recorta_valores_fuera_de_rango(ml, perfil_base):
    r = ml.simular({**perfil_base, "jefe_edad": 500, "ingreso_per_capita": -10, "n_miembros": 99})
    usado = r["perfil_usado"]
    assert usado["jefe_edad"] <= 98 and usado["ingreso_per_capita"] == 0
    assert 0.0 <= r["probabilidad"] <= 1.0


def test_simulador_presets_excluyen_provincias_inestables(ml):
    cfg = ml.simulador_config(2024, ["Napo", "Pastaza"])
    rural = next(p for p in cfg["presets"] if p["id"] == "rural_amazonico")
    assert rural["perfil"]["provincia"] not in ("Napo", "Pastaza")
    assert {p["id"] for p in cfg["presets"]} == {"rural_amazonico", "urbano_pichincha"}
    assert next(p for p in cfg["provincias"] if p["nombre"] == "Pastaza")["inestable"]


# ── Revisión rigurosa: categoría de referencia y métricas adicionales ──


def test_referencia_instruccion_es_ninguno(ml):
    coefs = ml.modelo_acceso()["modelos"]["regresion_logistica"]["coeficientes"]
    etiquetas = {c["variable"] for c in coefs}

    # "Ninguno" es la referencia (sin dummy); "Alfabetización" y "Básica" sí tienen dummy.
    assert "Instrucción del jefe: Ninguno" not in etiquetas
    assert "Instrucción del jefe: Básica" in etiquetas
    assert "Instrucción del jefe: Alfabetización" in etiquetas


def test_metricas_incluyen_especificidad_y_tasa_sin_informacion(ml):
    for nombre in ("regresion_logistica", "random_forest"):
        m = ml.modelo_acceso()["modelos"][nombre]["metricas"]
        assert 0.0 <= m["especificidad"] <= 1.0
        # La tasa sin información es la proporción de la clase mayoritaria (>= 0.5).
        assert 0.5 <= m["tasa_sin_informacion"] <= 1.0
        assert m["exactitud_balanceada"] == pytest.approx((m["sensibilidad"] + m["especificidad"]) / 2, abs=1e-3)
        assert 0.0 < m["brier"] < 0.25


def test_auc_particiones_repetidas(ml):
    r = ml.auc_particiones_repetidas(2025, n_particiones=5)

    assert r["n_particiones"] == 5
    assert r["auc_p025"] <= r["auc_media"] <= r["auc_p975"]
    assert 0.7 < r["auc_media"] < 0.9
