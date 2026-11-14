import numpy as np
import pytest

from use_cases.forecast_service import ForecastService


# ── Catálogo ──────────────────────────────────────────────────────────


def test_catalogo_incluye_las_tres_fuentes(forecast):
    catalogo = forecast.catalogo()

    assert len(catalogo) == 19
    fuentes = {item["fuente"] for item in catalogo}
    assert fuentes == {"INEC-ENEMDU-TIC", "Banco Mundial", "INEC-ENEMDU-Pobreza"}

    ids = {item["id"] for item in catalogo}
    assert "hogares_internet" in ids
    assert "pib_per_capita" in ids
    assert "pobreza_nacional" in ids


# ── Proyección principal ─────────────────────────────────────────────


def test_proyectar_serie_valida(forecast):
    resultado = forecast.proyectar("hogares_internet", horizonte=5)

    assert "error" not in resultado
    assert resultado["horizonte"] == 5
    assert len(resultado["historico"]) >= 4
    assert len(resultado["regresion_lineal"]["proyeccion"]) == 5
    assert len(resultado["escenarios"]["tendencial"]) == 5
    assert len(resultado["escenarios"]["optimista"]) == 5
    assert len(resultado["escenarios"]["pesimista"]) == 5

    # Las bandas de confianza deben contener al escenario tendencial
    for opt, tend, pes in zip(
        resultado["escenarios"]["optimista"],
        resultado["escenarios"]["tendencial"],
        resultado["escenarios"]["pesimista"],
    ):
        assert pes["valor"] <= tend["valor"] <= opt["valor"]

    assert resultado["validacion"]["metodo_recomendado"] in {"holt", "regresion_lineal", "arima", "media_movil"}
    assert 0.0 <= resultado["regresion_lineal"]["r2"] <= 1.0


def test_proyectar_incluye_tres_modelos(forecast):
    resultado = forecast.proyectar("hogares_internet", horizonte=5)

    # Los tres modelos deben proyectar el mismo horizonte.
    assert len(resultado["regresion_lineal"]["proyeccion"]) == 5
    assert "error" not in resultado["holt"]
    assert len(resultado["holt"]["proyeccion"]) == 5
    assert "error" not in resultado["arima"]
    assert len(resultado["arima"]["proyeccion"]) == 5

    # ARIMA reporta el orden seleccionado y su AIC.
    assert len(resultado["arima"]["orden"]) == 3
    assert isinstance(resultado["arima"]["aic"], float)

    # El backtesting cubre los tres métodos.
    assert set(resultado["validacion"]) == {"regresion_lineal", "holt", "arima", "media_movil", "metodo_recomendado"}
    assert "rmse" in resultado["validacion"]["media_movil"]
    assert "smape" in resultado["validacion"]["media_movil"]


def test_proyectar_serie_inexistente(forecast):
    resultado = forecast.proyectar("serie_que_no_existe", horizonte=5)

    assert "error" in resultado
    assert "disponibles" in resultado


def test_proyectar_horizonte_se_limita_a_15(forecast):
    resultado = forecast.proyectar("hogares_internet", horizonte=100)

    assert resultado["horizonte"] == 15
    assert len(resultado["escenarios"]["tendencial"]) == 15


def test_proyectar_horizonte_minimo_es_1(forecast):
    resultado = forecast.proyectar("hogares_internet", horizonte=0)

    assert resultado["horizonte"] == 1
    assert len(resultado["escenarios"]["tendencial"]) == 1


# ── Cierre de la brecha urbano-rural ─────────────────────────────────


def test_cierre_brecha_internet(forecast):
    resultado = forecast.cierre_brecha("internet")

    assert "error" not in resultado
    assert len(resultado["resultados"]) > 0
    for r in resultado["resultados"]:
        assert isinstance(r["significativo"], bool)
        assert r["significativo"] == (r["p_value"] < 0.05)
        if r["significativo"]:
            assert r["tendencia"] in {"Tendencia descendente significativa", "Tendencia ascendente significativa"}
        else:
            # Una pendiente no significativa nunca se describe como cierre o ampliación.
            assert r["tendencia"] == "Sin tendencia significativa"


def test_cierre_brecha_indicador_inexistente(forecast):
    resultado = forecast.cierre_brecha("indicador_que_no_existe")

    assert "error" in resultado


# ── Modelo explicativo: regresión múltiple ───────────────────────────


def test_regresion_multiple_estructura(forecast):
    resultado = forecast.regresion_multiple()

    assert "error" not in resultado
    assert 0.0 <= resultado["r2"] <= 1.0
    assert resultado["n_observaciones"] >= 5

    codigos = {c["codigo"] for c in resultado["coeficientes"]}
    assert codigos == {"const", "NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.XPD.TOTL.GD.ZS"}

    for c in resultado["coeficientes"]:
        assert c["significativo"] == (c["p_value"] < 0.05)

    assert "interpretacion" in resultado
    assert len(resultado["interpretacion"]) > 0


def test_regresion_multiple_interpretacion_asociativa_y_control_de_tendencia(forecast):
    resultado = forecast.regresion_multiple()

    texto = resultado["interpretacion"]
    for causal in ("incrementa", "reduce en", "impulsan"):
        assert causal not in texto
    assert "asociaciones, no efectos causales" in texto
    assert "." not in texto.split("R² = ")[1].split(";")[0]  # coma decimal en español

    control = resultado["control_tendencia"]
    assert control["variable"] == "NY.GDP.PCAP.CD"
    # Con la tendencia añadida el PIB per cápita deja de ser significativo (tesis, §4.3.2).
    assert control["p_value"] > 0.05
    assert str(f"{control['p_value']:.3f}").replace(".", ",") in texto


def test_regresion_multiple_reporta_vif(forecast):
    resultado = forecast.regresion_multiple()

    assert "vif" in resultado
    # VIF para cada predictor (no para el intercepto), positivo y >= 1.
    predictores = {"NY.GDP.PCAP.CD", "SI.POV.DDAY", "SE.XPD.TOTL.GD.ZS"}
    assert set(resultado["vif"]) == predictores
    for valor in resultado["vif"].values():
        assert valor is not None and valor >= 1.0

    # El VIF también aparece en cada coeficiente (salvo el intercepto).
    for c in resultado["coeficientes"]:
        if c["codigo"] == "const":
            assert c["vif"] is None
        else:
            assert c["vif"] == resultado["vif"][c["codigo"]]


# ── Helpers estadísticos (unitarios) ─────────────────────────────────


def test_metricas_error():
    real = np.array([10.0, 20.0])
    pred = np.array([12.0, 18.0])

    resultado = ForecastService._metricas_error(real, pred)

    assert resultado["mae"] == pytest.approx(2.0)
    assert resultado["mape"] == pytest.approx(15.0, rel=1e-3)
    assert resultado["n_test"] == 2


def test_proyeccion_lineal_tendencia_perfecta():
    anios = np.array([2020.0, 2021.0, 2022.0, 2023.0])
    valores = np.array([10.0, 20.0, 30.0, 40.0])

    resultado = ForecastService._proyeccion_lineal(anios, valores, horizonte=2)

    assert resultado["pendiente_anual"] == pytest.approx(10.0)
    assert resultado["r2"] == pytest.approx(1.0)
    assert len(resultado["proyeccion"]) == 2
    assert resultado["proyeccion"][0]["anio"] == 2024
    assert resultado["proyeccion"][0]["valor"] == pytest.approx(50.0)
