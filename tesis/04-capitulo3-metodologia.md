# Capítulo III — Metodología

> Extensión orientativa: 6–10 páginas. Describe el método **real** del estudio. Coherente
> con el enfoque declarado. Fuentes de verdad: `data/metadata/FUENTES.md`,
> `PROCESO_RECOLECCION.md`, `PROCESO_LIMPIEZA.md`, `METODOLOGIA_PREDICCION.md` y
> `diccionario_variables.md`.

## 3.1 Enfoque

Cuantitativo. El estudio mide variables numéricas (indicadores socioeconómicos y
tecnológicos) y analiza sus relaciones mediante técnicas estadísticas.

## 3.2 Tipo y alcance

Descriptivo (caracteriza la evolución y el estado de la brecha digital), correlacional
(mide la asociación entre factores socioeconómicos y acceso TIC) y con un componente
explicativo y prospectivo (modelo de regresión múltiple y proyecciones).

## 3.3 Diseño

No experimental (no se manipulan variables; se observan datos secundarios ya producidos)
y longitudinal (series temporales: Banco Mundial 2000–2025; INEC TIC 2014–2025; INEC
empleo/pobreza 2007–2025/2026), con un corte transversal para el diagnóstico del año más
reciente (desagregaciones de 2025).

## 3.4 Población y muestra

La unidad de análisis son los indicadores agregados oficiales del Ecuador. La fuente
primaria del nivel micro es la Encuesta Nacional de Empleo, Desempleo y Subempleo
(ENEMDU) del INEC, muestra probabilística de hogares con factores de expansión (`fexp`).
Al trabajar con tabulados oficiales y microdatos secundarios, no se aplica muestreo propio;
se asume el diseño muestral del INEC. En particular, el módulo de Tecnologías de la
Información y la Comunicación (TIC) de la ENEMDU correspondiente a julio de 2025 —fuente del
corte transversal de diagnóstico y de la desagregación provincial— comprende 8.607 hogares
encuestados, ponderados mediante el factor de expansión para producir estimaciones
representativas a nivel nacional, urbano-rural y provincial.

## 3.5 Operacionalización de variables

> Resumen; el detalle completo está en `data/metadata/diccionario_variables.md`.

| Variable | Tipo | Indicador | Unidad | Fuente |
|---|---|---|---|---|
| Acceso a internet (hogares) | Dependiente | Hogares con internet | % | INEC ENEMDU-TIC |
| Uso de internet (personas) | Dependiente | Personas que usan internet | % | INEC ENEMDU-TIC |
| Analfabetismo digital | Dependiente | % personas 15–49 sin celular/PC/internet | % | INEC ENEMDU-TIC |
| Uso de internet (país) | Dependiente | IT.NET.USER.ZS | % población | Banco Mundial (ITU) |
| Pobreza por ingresos | Independiente | Incidencia de pobreza | % | INEC ENEMDU |
| PIB per cápita | Independiente | NY.GDP.PCAP.CD | USD corrientes | Banco Mundial |
| Gasto en educación | Independiente | SE.XPD.TOTL.GD.ZS | % PIB | Banco Mundial (UNESCO) |
| Empleo / desempleo | Independiente | tasas ENEMDU | % | INEC ENEMDU |

## 3.6 Técnicas e instrumentos

### 3.6.1 Recolección
Datos secundarios obtenidos mediante scripts automatizados que consumen la API REST del
Banco Mundial (WDI v2) y rastrean el portal del INEC. Cada descarga genera un log con
fecha, URL y hash MD5 (`data/logs/`), garantizando reproducibilidad. Detalle en
`PROCESO_RECOLECCION.md`.

### 3.6.2 Procesamiento y limpieza
Conversión de codificación (latin-1/cp1252 → UTF-8), normalización de separadores,
eliminación de valores faltantes y consolidación en datasets analíticos
(`data/processed/*.csv`). Detalle en `PROCESO_LIMPIEZA.md`.

### 3.6.3 Análisis
- **Descriptivo y de tendencias:** tasa de crecimiento anual compuesta (CAGR), variación
  por período, regresión lineal sobre el tiempo (pendiente, R²).
- **Correlacional:** coeficientes de Pearson y Spearman; matriz de correlaciones.
- **Explicativo:** regresión múltiple OLS (uso de internet ~ PIB per cápita + pobreza +
  gasto en educación), con prueba de significancia (*p* < 0,05).
- **Prospectivo:** suavizado exponencial de Holt y regresión lineal con intervalos de
  predicción, validados por backtesting (MAE, MAPE); escenarios optimista/tendencial/
  pesimista. Detalle en `METODOLOGIA_PREDICCION.md`.

### 3.6.4 Herramientas
Python 3.12 (pandas, scipy, statsmodels), API REST en FastAPI bajo arquitectura limpia
(Clean Architecture), y un dashboard interactivo en React. La arquitectura del sistema se
documenta en `data/metadata/ARQUITECTURA.md`.

## 3.7 Consideraciones metodológicas y éticas

- Datos oficiales de acceso libre con licencia CC BY 4.0; se respeta la atribución.
- Quiebre metodológico ENEMDU 2020–2021 (COVID-19): las comparaciones que involucren ese
  período se interpretan con cautela; no hay dato TIC 2021.
- La pobreza del INEC (línea nacional) no es comparable directamente con la del Banco
  Mundial ($2,15/día PPA); se usan como perspectivas complementarias.
- La asociación estadística no se interpreta como causalidad.
