import pytest

from use_cases.analysis_service import AnalysisService, etiqueta_tendencia_brecha


# ── KPIs ──────────────────────────────────────────────────────────────


def test_calcular_kpis_incluye_indicadores_clave(service):
    kpis = service.calcular_kpis()

    assert "pobreza" in kpis
    assert "desempleo" in kpis
    assert kpis["pobreza"]["valor"] > 0
    assert kpis["desempleo"]["valor"] >= 0


# ── Correlaciones ─────────────────────────────────────────────────────


def test_correlacion_indicadores_pib_vs_internet(service):
    resultado = service.correlacion_indicadores("NY.GDP.PCAP.CD", "IT.NET.USER.ZS")

    assert "error" not in resultado
    assert resultado["n_observaciones"] >= 3
    assert -1.0 <= resultado["pearson"]["r"] <= 1.0
    assert -1.0 <= resultado["spearman"]["rho"] <= 1.0
    assert "interpretacion" in resultado


def test_correlacion_indicadores_codigo_invalido(service):
    resultado = service.correlacion_indicadores("CODIGO.INEXISTENTE", "IT.NET.USER.ZS")

    assert "error" in resultado


# ── Brechas digitales ────────────────────────────────────────────────


def test_brecha_urbano_rural_estructura(service):
    resultados = service.brecha_urbano_rural("internet")

    assert len(resultados) > 0
    for r in resultados:
        assert set(r.keys()) >= {"indicador", "anio", "urbana", "rural", "brecha"}
        assert r["brecha"] == pytest.approx(r["urbana"] - r["rural"], abs=1e-6)


def test_brecha_por_quintil(service):
    resultados = service.brecha_por_quintil()

    assert len(resultados) > 0
    for r in resultados:
        assert r["brecha_absoluta"] == pytest.approx(r["quintil_5"] - r["quintil_1"], abs=1e-6)


def test_brecha_por_etnia(service):
    resultados = service.brecha_por_etnia()

    assert len(resultados) > 0
    assert all("indicador" in r for r in resultados)


def test_brecha_por_etnia_usa_solo_el_periodo_mas_reciente(service):
    resultados = service.brecha_por_etnia()
    periodos = service._repo.tic_porcentajes
    for r in resultados:
        sub = periodos[(periodos["categoria_tipo"] == "Etnia") & (periodos["indicador"] == r["indicador"])]
        assert r["periodo"] == service._periodo_mas_reciente(sub["periodo"])
        esperado = sub[sub["periodo"] == r["periodo"]].set_index(sub[sub["periodo"] == r["periodo"]]["categoria_valor"].str.lower())["valor"]
        for etnia, valor in esperado.items():
            assert r[etnia] == valor


def test_kpi_pobreza_toma_el_ultimo_anio_y_mes(service):
    pobreza = service._repo.pobreza
    nac = pobreza[(pobreza["tipo"] == "Pobreza") & (pobreza["area"] == "Nacional")]
    ultimo = nac["anio"].max()
    esperado = nac[(nac["anio"] == ultimo) & (nac["mes"] == "dic")]
    if esperado.empty:
        esperado = nac[nac["anio"] == ultimo]
    kpi = service.calcular_kpis()["pobreza"]
    assert kpi["anio"] == int(ultimo)
    assert kpi["valor"] == float(esperado["valor"].iloc[0])


def test_comparacion_regional_conserva_cuatro_decimales(service):
    resultado = service.comparacion_regional()
    for ranking in resultado["ranking_actual"]:
        for pais in ranking["paises"]:
            assert pais["valor"] == round(pais["valor"], 4)


# ── Comparaciones temporales ────────────────────────────────────────


def test_evolucion_pobreza_vs_internet(service):
    resultados = service.evolucion_pobreza_vs_internet()

    assert len(resultados) > 0
    for r in resultados:
        assert set(r.keys()) == {"anio", "pobreza", "internet"}
    # Un solo punto por año y solo el indicador de hogares (no "personas").
    anios = [r["anio"] for r in resultados]
    assert len(anios) == len(set(anios))
    hogares = service._repo.tic_series
    hogares = hogares[(hogares["indicador"].str.startswith("Hogares con acceso a internet")) & (hogares["area"] == "Total")]
    esperado = dict(zip(hogares["anio"], hogares["valor"]))
    assert all(r["internet"] == esperado[r["anio"]] for r in resultados)


def test_evolucion_empleo_vs_internet(service):
    resultados = service.evolucion_empleo_vs_internet()

    assert len(resultados) > 0
    for r in resultados:
        assert set(r.keys()) == {"anio", "empleo_adecuado", "internet"}
    anios = [r["anio"] for r in resultados]
    assert len(anios) == len(set(anios))


# ── Tendencias (Pasado) ──────────────────────────────────────────────


def test_calcular_tendencia_serie_perfecta():
    tendencia = AnalysisService._calcular_tendencia([2020, 2021, 2022, 2023], [10, 20, 30, 40], "Serie de prueba")

    assert tendencia["valor_inicial"] == 10
    assert tendencia["valor_final"] == 40
    assert tendencia["cambio_absoluto"] == 30
    assert tendencia["pendiente_anual"] == pytest.approx(10.0)
    assert tendencia["r2"] == pytest.approx(1.0)
    assert tendencia["cagr_pct"] == pytest.approx(((40 / 10) ** (1 / 3) - 1) * 100, abs=1e-3)
    assert tendencia["anio_mayor_cambio"] in (2021, 2022, 2023)


def test_analizar_tendencias_estructura(service):
    resultado = service.analizar_tendencias()

    assert set(resultado.keys()) == {"tic", "banco_mundial", "pobreza", "brechas_urbano_rural"}
    assert len(resultado["tic"]) > 0
    assert len(resultado["banco_mundial"]) > 0
    for t in resultado["tic"]:
        assert "cagr_pct" in t
        assert "pendiente_anual" in t
        assert "r2" in t

    etiquetas = {"Sin tendencia significativa", "Tendencia descendente significativa", "Tendencia ascendente significativa"}
    for b in resultado["brechas_urbano_rural"]:
        assert b["evolucion_brecha"] in etiquetas
        assert b["evolucion_brecha"] == etiqueta_tendencia_brecha(b["pendiente_anual"], b["p_value"])


@pytest.mark.parametrize("pendiente,p,esperado", [
    (-0.5, 0.236, "Sin tendencia significativa"),
    (0.5, 0.867, "Sin tendencia significativa"),
    (-0.5, 0.05, "Sin tendencia significativa"),
    (0.0, 0.001, "Sin tendencia significativa"),
    (-0.5, 0.01, "Tendencia descendente significativa"),
    (0.5, 0.01, "Tendencia ascendente significativa"),
])
def test_etiqueta_tendencia_brecha_no_sobreinterpreta(pendiente, p, esperado):
    assert etiqueta_tendencia_brecha(pendiente, p) == esperado


# ── Matriz de correlaciones (Presente) ──────────────────────────────


def test_matriz_correlaciones_diagonal_y_simetria(service):
    resultado = service.matriz_correlaciones()

    codigos = [i["codigo"] for i in resultado["indicadores"]]
    assert len(codigos) > 1

    matriz_por_codigo = {fila["codigo"]: fila for fila in resultado["matriz"]}
    for codigo in codigos:
        assert matriz_por_codigo[codigo][codigo] == 1.0

    # La matriz de correlación de Pearson es simétrica: r(x,y) == r(y,x)
    x, y = codigos[0], codigos[1]
    valor_xy = matriz_por_codigo[x][y]
    valor_yx = matriz_por_codigo[y][x]
    if valor_xy is not None and valor_yx is not None:
        assert valor_xy == pytest.approx(valor_yx)


# ── Perfil de la brecha digital (Presente) ───────────────────────────


def test_perfil_brecha_digital_estructura(service):
    resultado = service.perfil_brecha_digital()

    assert len(resultado["perfiles"]) > 0
    for perfil in resultado["perfiles"]:
        assert "indicador" in perfil
        assert "dimensiones" in perfil
        assert perfil["dimension_mas_critica"] in perfil["dimensiones"]
        assert perfil["brecha_mas_critica_pp"] >= 0


# ── Brecha por provincia (Presente) ──────────────────────────────────


def test_brecha_provincia_estructura(service):
    resultado = service.brecha_provincia()

    assert "error" not in resultado
    assert resultado["anio"] in resultado["anios_disponibles"]
    assert resultado["n_provincias"] == len(resultado["provincias"])
    assert resultado["n_provincias"] >= 20  # 24 provincias del Ecuador
    assert resultado["nacional"] is not None

    # Ordenado de mayor a menor acceso.
    totales = [p["total"] for p in resultado["provincias"]]
    assert totales == sorted(totales, reverse=True)

    for p in resultado["provincias"]:
        assert 0 <= p["total"] <= 100
        if p["brecha_urbano_rural"] is not None:
            assert p["brecha_urbano_rural"] == pytest.approx(p["urbana"] - p["rural"], abs=1e-6)


def test_brecha_provincia_resumen_territorial(service):
    resultado = service.brecha_provincia()
    resumen = resultado["resumen"]

    assert resumen["valor_mayor"] >= resumen["valor_menor"]
    assert resumen["brecha_territorial_pp"] == pytest.approx(
        resumen["valor_mayor"] - resumen["valor_menor"], abs=1e-6
    )


def test_brecha_provincia_marca_estimaciones_inestables(service):
    resultado = service.brecha_provincia(anio=2025)
    resumen = resultado["resumen"]
    umbral = resumen["umbral_concentracion_pct"]
    assert umbral == 40.0

    for p in resultado["provincias"]:
        assert p["inestable"] == (p["peso_max_sector"] > umbral)
        assert (p["motivo"] is not None) == p["inestable"]
        assert p["n_muestra"] is not None  # n se conserva como información

    assert resumen["provincias_inestables"] == ["Pastaza"]
    assert resumen["provincia_menor_acceso"] == "Pastaza"
    assert resumen["brecha_territorial_pp"] == pytest.approx(66.04, abs=0.01)
    assert resumen["provincia_mayor_acceso_estable"] == "Azuay"
    assert resumen["provincia_menor_acceso_estable"] == "Napo"
    assert resumen["brecha_territorial_estable_pp"] == pytest.approx(30.93, abs=0.01)


def test_brecha_provincia_inestables_por_anio(service):
    esperado = {
        2022: [],
        2023: ["Morona Santiago"],
        2024: ["Napo", "Pastaza"],
        2025: ["Pastaza"],
    }
    for anio, provincias in esperado.items():
        resumen = service.brecha_provincia(anio=anio)["resumen"]
        assert sorted(resumen["provincias_inestables"]) == sorted(provincias)
    # Sin estimaciones marcadas la brecha estable coincide con la bruta.
    r22 = service.brecha_provincia(anio=2022)["resumen"]
    assert r22["brecha_territorial_estable_pp"] == r22["brecha_territorial_pp"]


def test_brecha_provincia_sin_archivo_de_concentracion_no_marca(repo):
    class RepoSinConcentracion:
        def __getattr__(self, nombre):
            if nombre == "concentracion_peso":
                import pandas as pd
                return pd.DataFrame()
            return getattr(repo, nombre)

    from use_cases.analysis_service import AnalysisService

    resultado = AnalysisService(repo=RepoSinConcentracion()).brecha_provincia(anio=2025)
    assert all(not p["inestable"] for p in resultado["provincias"])
    assert resultado["resumen"]["provincias_inestables"] == []


def test_brecha_provincia_anio_invalido_usa_mas_reciente(service):
    resultado = service.brecha_provincia(anio=1990)
    assert resultado["anio"] == max(resultado["anios_disponibles"])


# ── Comparación regional (Presente) ──────────────────────────────────


def test_comparacion_regional_incluye_ecuador(service):
    resultado = service.comparacion_regional()

    assert "error" not in resultado
    assert "Ecuador" in resultado["paises_comparados"]
    assert len(resultado["ranking_actual"]) > 0

    for ranking in resultado["ranking_actual"]:
        assert 1 <= ranking["posicion_ecuador"] <= ranking["total_paises"]
        assert any(p["pais_codigo"] == "ECU" for p in ranking["paises"])

    assert len(resultado["evolucion_uso_internet"]) > 0
    for fila in resultado["evolucion_uso_internet"]:
        assert "anio" in fila and "ECU" in fila


# ── Interpretación de correlaciones ──────────────────────────────────


@pytest.mark.parametrize(
    "r, p, esperado",
    [
        (0.1, 0.5, "no se encontró"),
        (0.9, 0.001, "muy fuerte"),
        (-0.7, 0.01, "fuerte"),
        (0.5, 0.01, "moderada"),
        (0.2, 0.01, "débil"),
    ],
)
def test_interpretar_correlacion(r, p, esperado):
    texto = AnalysisService._interpretar_correlacion(r, p).lower()
    assert esperado in texto
    if p <= 0.05 and r < 0:
        assert "negativa" in texto
    if p <= 0.05 and r > 0:
        assert "positiva" in texto
