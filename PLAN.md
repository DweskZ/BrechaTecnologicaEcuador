# Plan de Desarrollo — Análisis de datos socioeconómicos y su impacto en recursos tecnológicos en Ecuador

> **Documento histórico.** El diagnóstico inicial de las secciones siguientes
> describe el estado anterior a la implementación de tendencias, provincias,
> proyecciones y aprendizaje automático. Para el estado ejecutable actual, ver
> `README.md` y las comprobaciones de `tesis/REVISION-ENTREGA.md`.

> Estructura de la tesis: **Pasado** (evolución histórica) · **Presente** (estado actual y brechas) · **Futuro** (proyecciones y escenarios)

## Diagnóstico del estado actual

| Dimensión temporal | Estado | Qué existe hoy |
|---|---|---|
| **Pasado** | 🟡 Parcial | Series históricas BM 2000–2025 e INEC 2017–2025, gráficas de evolución, correlaciones. Falta análisis formal de tendencias (tasas de crecimiento, períodos de aceleración/estancamiento). |
| **Presente** | 🟢 Cubierto | KPIs 2025, brechas urbano-rural, por quintil, por etnia. Falta contexto regional (Ecuador vs. América Latina) y vista por provincia. |
| **Futuro** | 🔴 Ausente | No existe ningún módulo de predicción. **Es el vacío principal frente al tema de tesis.** |

---

## Fase 1 — Consolidar el PASADO (análisis de tendencias)

Objetivo: pasar de "mostrar series" a "explicar la evolución" con métricas formales.

1. **Nuevo método en `AnalysisService`: `analizar_tendencia(indicador)`**
   - Tasa de crecimiento anual compuesta (CAGR) por indicador.
   - Variación absoluta por período (ej. 2000–2010 vs 2010–2025).
   - Regresión lineal sobre el tiempo (pendiente + R²) para cuantificar la velocidad de cambio.
   - Identificación del año de mayor cambio (ej. salto de conectividad post-pandemia 2020–2021).
2. **Evolución de la brecha**: ¿la brecha urbano-rural se está cerrando o ampliando? Calcular pendiente de la serie de brecha y reportar puntos porcentuales/año.
3. **Endpoint** `GET /api/analisis/tendencias` y enriquecer la página **Tendencias** del frontend con estas métricas (tarjetas de CAGR, anotaciones en las gráficas).

**Entregable para la tesis:** capítulo de análisis histórico con cifras concretas ("el acceso a internet creció X pp/año; la brecha urbano-rural se redujo de X a Y pp entre 2017 y 2025").

## Fase 2 — Completar el PRESENTE (contexto y profundidad)

1. **Comparación regional**: descargar los mismos indicadores del Banco Mundial para países vecinos (Colombia, Perú, Bolivia, Chile) y promedio de América Latina. Nuevo endpoint `GET /api/banco-mundial/comparacion-regional` + gráfica en el Dashboard ("¿dónde está Ecuador respecto a la región?").
2. **Vista por provincia** (si los tabulados ENEMDU lo permiten — verificar en `data/raw/inec_tic`): tabla o mapa coroplético del acceso a internet por provincia.
3. **Matriz de correlaciones completa**: endpoint que calcule todas las correlaciones entre los 9 indicadores BM de una vez (heatmap en la página Correlaciones), en lugar de pedirlas de a pares.
4. **Página de "Perfil de la brecha"**: combinar quintil + etnia + educación + sexo en una sola vista que responda "¿quién está excluido digitalmente en Ecuador hoy?".

**Entregable para la tesis:** capítulo de diagnóstico actual con posicionamiento regional y caracterización de los grupos más afectados.

## Fase 3 — Construir el FUTURO (módulo de predicción) ⭐ prioridad máxima

Objetivo: el componente que hoy no existe y que diferencia la tesis.

1. **Nuevo caso de uso `ForecastService`** (`use_cases/forecast_service.py`):
   - **Suavizado exponencial de Holt** (`statsmodels`) para series cortas con tendencia — adecuado para las series INEC (9 puntos) y BM (26 puntos).
   - **Regresión lineal con intervalos de confianza** como método de contraste.
   - Proyección a 2030 de: acceso a internet (hogares y personas), analfabetismo digital, brecha urbano-rural, pobreza.
   - Validación: backtesting simple (entrenar hasta 2022, predecir 2023–2025, reportar MAE/MAPE) para justificar metodológicamente el modelo elegido.
2. **Escenarios**: optimista / tendencial / pesimista (intervalos de confianza 80% y 95%).
3. **Pregunta estrella**: *¿en qué año se cerraría la brecha urbano-rural si la tendencia continúa?* — extrapolar la serie de brecha hasta cruzar cero.
4. **Modelo explicativo**: regresión múltiple `internet ~ PIB per cápita + pobreza + gasto en educación` (con `statsmodels` OLS) para cuantificar el impacto de los factores socioeconómicos — esto conecta directamente con el título de la tesis.
5. **Endpoints**: `GET /api/prediccion/{indicador}?horizonte=5`, `GET /api/prediccion/cierre-brecha`, `GET /api/analisis/regresion-multiple`.
6. **Nueva página frontend "Proyecciones"**: gráfica con datos históricos (línea sólida) + proyección (línea punteada) + banda de confianza sombreada, selector de indicador y horizonte.

**Dependencias nuevas:** `statsmodels` (agregar a `requirements.txt`).

**Entregable para la tesis:** capítulo de proyecciones con metodología defendible (modelo, validación, intervalos de confianza, limitaciones).

## Fase 4 — Calidad y cierre documental

1. **Tests** (`pytest`) para `AnalysisService` y `ForecastService` — la Clean Architecture ya lo facilita y refuerza la justificación arquitectónica ante el tribunal.
2. **README.md raíz**: cómo instalar y ejecutar backend + frontend (hoy no existe).
3. **Actualizar `ARQUITECTURA.md`** con el nuevo servicio de predicción y la página de proyecciones.
4. **Documento metodológico de predicción** en `data/metadata/METODOLOGIA_PREDICCION.md`: justificación del modelo, supuestos, validación y limitaciones (series cortas, cambios estructurales) — material directo para el capítulo de metodología.

---

## Orden recomendado de ejecución

| # | Fase | Esfuerzo | Razón |
|---|------|----------|-------|
| 1 | Fase 3 (Futuro) | Alto | Es el vacío crítico frente al tema de tesis. |
| 2 | Fase 1 (Pasado) | Medio | Métricas de tendencia: rápidas de implementar, mucho valor narrativo. |
| 3 | Fase 4 (Calidad) | Medio | Tests y documentación metodológica para la defensa. |
| 4 | Fase 2 (Presente) | Medio/Bajo | Mejoras de contexto; valiosas pero el presente ya está razonablemente cubierto. |

## Mapa tesis ↔ sistema

- **Pasado** → páginas Tendencias + Brechas (evolución) + endpoint de tendencias → capítulo de análisis histórico.
- **Presente** → Dashboard + Brechas + Correlaciones → capítulo de diagnóstico.
- **Futuro** → página Proyecciones + regresión múltiple → capítulo de proyecciones y conclusiones.
- **Impacto socioeconómico → tecnología** → correlaciones + regresión múltiple (PIB, pobreza, educación como variables explicativas del acceso TIC).

---

## Estado de implementación y complementos pendientes (actualización)

> El sistema ya cubre las tres dimensiones del plan. **42 tests pasan** (`pytest`). El núcleo del software está terminado; lo que sigue son complementos opcionales, no bloqueantes para defender la tesis.

### Ya implementado (no rehacer)

| Fase | Estado | Evidencia |
|---|---|---|
| Fase 1 — Pasado | ✅ Hecho | `AnalysisService.analizar_tendencias` (CAGR, pendiente, R², año de mayor cambio, evolución de la brecha); `GET /api/analisis/tendencias`; página Tendencias |
| Fase 2 — Presente | ✅ Hecho (salvo provincia) | Comparación regional, matriz de correlaciones, perfil de exclusión; endpoints `/banco-mundial/comparacion-regional`, `/analisis/matriz-correlaciones`, `/analisis/perfil-brecha` |
| Fase 3 — Futuro | ✅ Hecho | `ForecastService` (Holt + OLS, backtesting MAE/MAPE, escenarios, cierre de brecha, regresión múltiple); endpoints `/prediccion/*`, `/analisis/regresion-multiple`; página Proyecciones |
| Fase 4 — Calidad | ✅ Casi | Tests (42 ✓), README raíz, metadatos completos. Falta solo `METODOLOGIA_PREDICCION.md` revisado y capturas para anexos |
| Extra (no planeado) | ✅ Bonus | Comparativo de fuentes BM vs INEC (`/comparativo/fuentes`, página Comparativo) y explorador de Microdatos |

### Complementos que SÍ se pueden hacer (unir datos / construir más)

Ordenados por valor para la tesis. Cada uno indica el dato que falta unir o exponer.

1. **Dimensión provincial. ✅ IMPLEMENTADO.** Acceso a internet en el hogar por provincia (24 provincias, 2022–2025), re-agregado correctamente desde los microdatos ENEMDU-TIC con factor de expansión y **validado contra las cifras oficiales** (dif < 0,1 pp). Entregables:
   - script `data/scripts/build_provincias_tic.py` + dataset `data/processed/inec_tic_provincias.csv` (con diccionario oficial de provincias);
   - método `AnalysisService.brecha_provincia` y endpoint `GET /api/analisis/brecha-provincia`;
   - página **Provincias** en el frontend (ranking coloreado por intensidad, KPIs y tabla urbano-rural);
   - tests (servicio + API) y documentación en `diccionario_variables.md` §6.1.
   *Nota:* se detectó y corrigió que el agregado previo (`inec_tic_micro_agregados.csv`) tenía la provincia mal codificada (perdía el cero inicial, mezclando provincias) y un valor que no correspondía al acceso del hogar.
   *Valor:* responde la sub-pregunta espacial del Cap. I y alimenta el diagnóstico (OE2/§4.2).

2. **Modelo y correlaciones con fuentes INEC unidas.** Hoy la regresión múltiple y la matriz de correlaciones usan **solo Banco Mundial** (`banco_mundial_pivot`). Ya existen uniones por año (`evolucion_pobreza_vs_internet`, `evolucion_empleo_vs_internet`), pero no un modelo que **una** TIC + pobreza + empleo del INEC en una sola regresión nacional.
   *Valor:* fortalece OE3 con evidencia local (no solo macro internacional). *Cautela:* serie corta (≈9–11 años), reportar con n y límites.

3. **Tabla maestra anual unificada.** Un único `dataset_maestro_anual.csv` (año × variables: internet, pobreza, empleo, PIB, gasto educación…) consolidando las fuentes que hoy se unen en memoria.
   *Valor:* reproducibilidad y material directo para Anexo F; facilita correlaciones cruzadas.

4. **Exportador de resultados para anexos.** Script o endpoint que vuelque a CSV/figuras las tablas de §4.1–§4.4 (tendencias, brechas, regresión, proyecciones) → Anexo F y figuras 1–3.

5. **Cierre de calidad menor.** Migrar `@app.on_event("startup")` a *lifespan* (warning de FastAPI) y revisar `METODOLOGIA_PREDICCION.md`.

### Veredicto

Para **redactar y defender la tesis NO es indispensable** construir más: el sistema ya produce todas las cifras de los cuatro objetivos. El complemento con mayor retorno —si se quiere robustecer el diagnóstico— es el **#1 (provincial)**, porque el dato ya está recolectado y solo falta **unirlo, limpiarlo y exponerlo**.
