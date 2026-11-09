import pytest
import pandas as pd
from fastapi.testclient import TestClient

import main
from main import app
from presentation.api import filter_microdata


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_status(client):
    resp = client.get("/api/status")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"


def test_cors_permite_frontend_local(client):
    resp = client.options(
        "/api/status",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert resp.status_code == 200
    assert resp.headers["access-control-allow-origin"] == "http://localhost:5173"


def test_cors_rechaza_origen_no_configurado(client):
    resp = client.options(
        "/api/status",
        headers={
            "Origin": "https://sitio-malicioso.example",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert "access-control-allow-origin" not in resp.headers


def test_cors_lee_origenes_desde_entorno(monkeypatch):
    monkeypatch.setenv(
        "ALLOWED_ORIGINS",
        "https://dashboard.example, https://admin.example ",
    )
    get_allowed_origins = getattr(main, "get_allowed_origins", None)
    assert get_allowed_origins is not None
    assert get_allowed_origins() == [
        "https://dashboard.example",
        "https://admin.example",
    ]


def test_cors_rechaza_comodin(monkeypatch):
    monkeypatch.setenv("ALLOWED_ORIGINS", "*")
    get_allowed_origins = getattr(main, "get_allowed_origins", None)
    assert get_allowed_origins is not None
    with pytest.raises(ValueError, match="ALLOWED_ORIGINS"):
        get_allowed_origins()


def test_kpis(client):
    resp = client.get("/api/kpis")
    assert resp.status_code == 200
    assert isinstance(resp.json(), dict)


def test_tendencias(client):
    resp = client.get("/api/analisis/tendencias")
    assert resp.status_code == 200
    data = resp.json()
    assert "tic" in data
    assert "brechas_urbano_rural" in data


def test_matriz_correlaciones(client):
    resp = client.get("/api/analisis/matriz-correlaciones")
    assert resp.status_code == 200
    assert "matriz" in resp.json()


def test_perfil_brecha(client):
    resp = client.get("/api/analisis/perfil-brecha")
    assert resp.status_code == 200
    assert "perfiles" in resp.json()


def test_regresion_multiple(client):
    resp = client.get("/api/analisis/regresion-multiple")
    assert resp.status_code == 200
    assert "r2" in resp.json()


def test_comparacion_regional(client):
    resp = client.get("/api/banco-mundial/comparacion-regional")
    assert resp.status_code == 200
    assert "ranking_actual" in resp.json()


def test_brecha_provincia(client):
    resp = client.get("/api/analisis/brecha-provincia")
    assert resp.status_code == 200
    data = resp.json()
    assert "provincias" in data
    assert data["n_provincias"] >= 20
    assert data["nacional"] is not None


def test_brecha_provincia_por_anio(client):
    resp = client.get("/api/analisis/brecha-provincia?anio=2022")
    assert resp.status_code == 200
    assert resp.json()["anio"] == 2022


def test_brecha_desagregaciones_tic(client):
    resp = client.get("/api/analisis/brecha-desagregaciones")
    assert resp.status_code == 200
    data = resp.json()
    assert data["periodo"] == "jul-25"
    assert {"sexo", "educacion"} <= set(data["dimensiones"])
    assert data["indicadores"]
    assert {"categoria", "valor"} <= set(data["sexo"][0].keys())


def test_resumen_tic(client):
    resp = client.get("/api/analisis/resumen-tic")
    assert resp.status_code == 200
    data = resp.json()
    assert data["periodo"] == "jul-25"
    assert data["hogares"]["total"] == 5256715
    assert data["referencias_poblacion"]["uso_internet_5_mas"] == 17400000
    assert any(row["indicador"] == "Hogares con acceso a internet (%)" for row in data["indicadores"])


def test_prediccion_catalogo(client):
    resp = client.get("/api/prediccion/catalogo")
    assert resp.status_code == 200
    assert len(resp.json()) == 19


def test_prediccion_serie_valida(client):
    resp = client.get("/api/prediccion/hogares_internet?horizonte=5")
    assert resp.status_code == 200
    assert resp.json()["horizonte"] == 5


def test_prediccion_horizonte_fuera_de_rango(client):
    resp = client.get("/api/prediccion/hogares_internet?horizonte=20")
    assert resp.status_code == 422


def test_prediccion_cierre_brecha(client):
    resp = client.get("/api/prediccion/cierre-brecha?indicador=internet")
    assert resp.status_code == 200
    assert "resultados" in resp.json()


def test_tic_uso_internet(client):
    resp = client.get("/api/tic/uso-internet")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) > 0
    assert {"periodo", "categoria", "valor"} <= set(data[0].keys())


def test_tic_uso_internet_filtrado_por_periodo(client):
    resp = client.get("/api/tic/uso-internet?periodo=jul-25")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) == 6
    assert all(row["periodo"] == "jul-25" for row in data)
    # La distribucion de primera opcion de uso debe sumar ~100 %
    assert abs(sum(row["valor"] for row in data) - 100) < 1


def test_microdatos_resumen(client):
    resp = client.get("/api/microdatos/resumen")
    assert resp.status_code == 200
    data = resp.json()
    assert data["inventario"]["registros"] > 0
    assert data["tic"]["registros"] > 0
    assert data["empleo"]["registros"] > 0


def test_microdatos_tic_filtrado(client):
    resp = client.get("/api/microdatos/tic?dimension=area&anio=2025&limit=20")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) > 0
    assert all(row["dimension"] == "area" for row in data)


def test_microdatos_empleo_filtrado(client):
    resp = client.get("/api/microdatos/empleo?dimension=sexo&variable=desempleo&limit=20")
    assert resp.status_code == 200
    data = resp.json()
    assert len(data) > 0
    assert all(row["dimension"] == "sexo" for row in data)


def test_filtro_microdatos_trata_regex_como_texto_literal():
    df = pd.DataFrame(
        {
            "variable": ["uso [internet]", "desempleo"],
            "indicador": ["acceso (hogar)", "tasa"],
        }
    )

    resultado_variable = filter_microdata(df, variable="[")
    resultado_indicador = filter_microdata(df, indicador="(")

    assert resultado_variable["variable"].tolist() == ["uso [internet]"]
    assert resultado_indicador["indicador"].tolist() == ["acceso (hogar)"]


def test_filtro_microdatos_rechaza_texto_demasiado_largo(client):
    resp = client.get("/api/microdatos/empleo", params={"variable": "x" * 101})
    assert resp.status_code == 422


@pytest.mark.parametrize("path", [
    "/api/tic/series",
    "/api/tic/porcentajes",
    "/api/empleo",
    "/api/analisis/brecha-urbano-rural",
    "/api/prediccion/cierre-brecha",
])
def test_filtros_de_indicador_son_literales_y_limitados(client, path):
    assert client.get(path, params={"indicador": "["}).status_code == 200
    assert client.get(path, params={"indicador": "x" * 101}).status_code == 422


# ── Simulador de hogar ────────────────────────────────────────────────


def _hogar_payload(client, **cambios):
    cfg = client.get("/api/ml/simulador/config").json()
    base = {k: v for k, v in cfg["por_defecto"].items()}
    for k in ("jefe_ocupado", "jefe_afiliado_seguro", "alguien_estudia", "vivienda_propia"):
        base[k] = bool(base[k])
    base.update(cambios)
    return base


def test_simular_endpoint_probabilidad_valida(client):
    resp = client.post("/api/ml/simular", json=_hogar_payload(client))
    assert resp.status_code == 200
    datos = resp.json()
    assert 0.0 <= datos["probabilidad"] <= 1.0
    assert 0.0 < datos["base_nacional"] < 1.0


def test_simular_endpoint_ingreso_monotono(client):
    bajo = client.post("/api/ml/simular", json=_hogar_payload(client, ingreso_per_capita=40)).json()
    alto = client.post("/api/ml/simular", json=_hogar_payload(client, ingreso_per_capita=1200)).json()
    assert alto["probabilidad"] > bajo["probabilidad"]


def test_simular_endpoint_instruccion_superior_mayor(client):
    ninguna = client.post("/api/ml/simular", json=_hogar_payload(client, jefe_nivel_instruccion="Ninguno")).json()
    superior = client.post("/api/ml/simular", json=_hogar_payload(client, jefe_nivel_instruccion="Superior")).json()
    assert superior["probabilidad"] > ninguna["probabilidad"]


def test_simular_endpoint_entradas_invalidas_422(client):
    assert client.post("/api/ml/simular", json=_hogar_payload(client, jefe_nivel_instruccion="Doctorado")).status_code == 422
    assert client.post("/api/ml/simular", json=_hogar_payload(client, provincia="Atlantida")).status_code == 422
    assert client.post("/api/ml/simular", json=_hogar_payload(client, jefe_edad="abc")).status_code == 422
    assert client.post("/api/ml/simular", json={}).status_code == 422


def test_cors_permite_post_del_simulador(client):
    resp = client.options(
        "/api/ml/simular",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )
    assert resp.status_code == 200
