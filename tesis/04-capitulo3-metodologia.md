# Capítulo III — Marco Investigativo (Diseño metodológico)

## 3.1 Enfoque y tipo de investigación

Cuantitativo. El estudio mide variables numéricas (indicadores socioeconómicos y
tecnológicos) y analiza sus relaciones mediante técnicas estadísticas, en línea con el marco
teórico del Capítulo II (§2.2.3), que fundamenta cada técnica empleada. Se descarta un enfoque
cualitativo o mixto porque las cuatro preguntas directrices (§1.2) —evolución, estado actual,
relación estadística y proyección— exigen medir magnitudes, direcciones y significancia, no
interpretar percepciones o discursos.

## 3.2 Tipo y alcance

Descriptivo (caracteriza la evolución y el estado de la brecha digital), correlacional
(mide la asociación entre factores socioeconómicos y acceso TIC) y con un componente
explicativo y prospectivo (modelo de regresión múltiple y proyecciones). Este alcance
combinado responde directamente a la estructura de cuatro objetivos específicos del
Capítulo I: el alcance descriptivo atiende al OE1 (pasado) y parte del OE2 (presente); el
correlacional y explicativo, al OE3; y el prospectivo, al OE4.

## 3.3 Diseño

No experimental (no se manipulan variables; se observan datos secundarios ya producidos)
y longitudinal (series temporales: Banco Mundial 2000–2025; INEC TIC 2014–2025; INEC
empleo/pobreza 2007–2025/2026), con un corte transversal para el diagnóstico del año más
reciente (desagregaciones de 2025). La combinación longitudinal-transversal no es
redundante: la serie longitudinal permite caracterizar tendencias y proyectar (OE1, OE4),
mientras que el corte transversal más reciente permite desagregar la brecha con el mayor
nivel de detalle disponible —quintil, sexo, etnia y provincia— en un único momento
comparable (OE2). El diseño incorpora, además, un **componente de nivel micro**: los
microdatos de hogar de las cuatro olas del módulo ENEMDU-TIC (2022–2025) se emplean para
modelar la probabilidad de acceso a internet a escala de hogar individual (§3.6.3, OE3) y
para replicar el modelo por ola y examinar la estabilidad temporal de sus determinantes.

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

**Diseño muestral de la ENEMDU (heredado, no diseñado por este estudio).** La ENEMDU es una
encuesta de hogares de tipo probabilístico, estratificado y por conglomerados en dos etapas: en
la primera etapa se seleccionan las unidades primarias de muestreo (sectores censales, tanto
urbanos como rurales) dentro de estratos geográficos definidos por dominio de estudio (nacional,
urbano, rural y las principales ciudades autorrepresentadas); en la segunda etapa se seleccionan
sistemáticamente las viviendas dentro de cada sector seleccionado. Cada hogar encuestado recibe un
factor de expansión (`fexp`) —el inverso de su probabilidad de selección, ajustado por no
respuesta y proyección poblacional— que permite que las estimaciones muestrales representen a la
población total de hogares del Ecuador. Este estudio no interviene sobre ese diseño: **consume**
los tabulados ya expandidos por el INEC para las cifras nacionales (Capítulo IV, §4.1–§4.2) y, para
la desagregación provincial (§4.2.5), reagrega los microdatos de persona/hogar del módulo TIC
aplicando el propio `fexp` publicado por el INEC —nunca un conteo simple de encuestados—, tal
como se documenta en el diccionario de variables (Anexo A, §6.1). Omitir el factor de expansión al
reagregar microdatos habría subestimado sistemáticamente a las provincias con sectores rurales
sobre-muestreados por razones de precisión estadística, un error que se detectó y corrigió durante
la construcción de `data/processed/inec_tic_provincias.csv` (ver nota metodológica del mismo
anexo).

**Submuestra analítica del modelo de nivel de hogar.** Para el componente de aprendizaje
automático (§3.6.3) se construyó un dataset consolidado con las cuatro olas del módulo TIC
(julio de 2022, 2023, 2024 y 2025), uniendo la base de hogares con la de personas mediante una
clave compuesta de identificación (ciudad-conglomerado-panel-vivienda-hogar) para derivar las
características del jefe de hogar y la composición del hogar. El resultado son 34 766 hogares
con información completa (entre 8 525 y 8 860 por ola, más del 99 % de cada muestra), cada uno
con su factor de expansión. La agregación ponderada del dataset reproduce las cifras oficiales
del INEC (por ejemplo, 71,4 % de hogares con internet en 2025, frente al 71,3 % del tabulado
oficial), lo que valida la construcción (script `data/scripts/build_ml_dataset.py`).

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
| Acceso a internet del hogar (micro) | Dependiente (modelo ML) | `vi20` = 1 | Binaria (0/1) | INEC ENEMDU-TIC (microdato) |
| Características del hogar y su jefe | Independientes (modelo ML) | área, provincia, tenencia de vivienda, tamaño y composición del hogar; sexo, edad, instrucción, ocupación, seguridad social e ingreso per cápita del jefe | Mixtas | INEC ENEMDU-TIC (microdato) |

## 3.6 Técnicas e instrumentos

El proceso completo —de la fuente oficial a la cifra citada en el Capítulo IV— sigue un
pipeline de seis etapas, cada una con su propio script y su propio registro de trazabilidad:

```
1. Descarga        →  2. Extracción   →  3. Limpieza      →  4. Consolidación
   (API BM /            (ZIP → CSV/       (codificación,      (datasets
   scraping INEC)         XLSX)            separadores,        analíticos
                                            tidy data)          data/processed/*.csv)

5. Análisis         →  6. Exposición y visualización
   (AnalysisService /     (API REST FastAPI  →  dashboard React:
   ForecastService /      Inicio, Brechas, Correlaciones,
   MLService)             Tendencias, Provincias, Proyecciones,
                          Modelo IA)
```

### 3.6.1 Recolección

Datos secundarios obtenidos mediante scripts automatizados que consumen la API REST del
Banco Mundial (WDI v2, `data/scripts/download_banco_mundial.py`) y rastrean el portal web
del INEC (`data/scripts/download_inec_tic.py`, `download_inec_socio_v2.py`), dado que el
INEC no ofrece una API pública equivalente. En total se descargaron 46 archivos —19 del
Banco Mundial (9 indicadores en JSON y CSV, más un consolidado), 17 del módulo TIC del
INEC (2017–2025, con 2021 ausente por el cambio metodológico de la pandemia) y 10 de los
módulos socioeconómicos (empleo y pobreza)—, de los que se extrajeron cerca de 384 archivos
individuales tras descomprimir los paquetes ZIP (`data/scripts/extract_zips.py`). Cada
descarga genera un log en formato JSON (`data/logs/`) con la fecha, la URL exacta, el
tamaño y el hash MD5 del archivo, lo que permite a cualquier investigador verificar que
obtuvo exactamente los mismos datos y en qué momento se recolectaron. Detalle completo en
`data/metadata/PROCESO_RECOLECCION.md`.

### 3.6.2 Procesamiento y limpieza

Los archivos crudos presentaron problemas típicos de fuentes administrativas heterogéneas:
codificación mixta (`latin-1`/`cp1252` en lugar de UTF-8), separador de campos con punto y
coma en vez de coma, separador decimal con coma en vez de punto, encabezados repartidos en
2–3 filas en lugar de una fila estándar, y formato ancho (una columna por categoría) en
lugar de formato largo. Se resolvieron con scripts dedicados (`clean_all.py` para Banco
Mundial, TIC y empleo; `clean_pobreza_v2.py` para el Excel de pobreza, de estructura más
compleja) que homologan la codificación, detectan el separador correcto, reconstruyen un
encabezado único y reestructuran los tabulados a formato largo (*tidy data*; Wickham, 2014),
en el que cada fila es una observación, cada columna una variable y cada celda un valor. Por
ejemplo, un tabulado del INEC en formato ancho como:

```
Encuesta | Periodo | Indicador            | Total | Urbana | Rural
ENEMDU   | jul-25  | Hogares con internet | 71,3  | 64,3   | 48,3
```

se transforma en el formato largo utilizado por el sistema:

```
indicador,anio,area,valor,fuente
Hogares con acceso a internet (%),2025,Total,71.3,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Urbana,64.3,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Rural,48.3,INEC-ENEMDU-TIC
```

El resultado son cinco datasets analíticos consolidados en `data/processed/` —indicadores
del Banco Mundial, series y porcentajes TIC del INEC, tasas de empleo y pobreza—, que suman
8.050 registros sin valores nulos, validados contrastando una muestra de cifras (PIB, uso de
internet, desempleo, pobreza) contra las publicaciones oficiales correspondientes. Detalle
completo en `data/metadata/PROCESO_LIMPIEZA.md`.

### 3.6.3 Análisis

- **Descriptivo y de tendencias:** tasa de crecimiento anual compuesta,
  `CAGR = (valor_final / valor_inicial)^(1/n) - 1`, donde *n* es el número de años entre
  ambos puntos; variación absoluta por período; y regresión lineal
  simple del valor sobre el tiempo (`scipy.stats.linregress`), de la que se reportan la
  pendiente (velocidad de cambio anual), el coeficiente de determinación R² y el valor *p*.
- **Correlacional:** coeficiente de Pearson (asociación lineal) y de Spearman (asociación
  monótona, robusta a valores atípicos y a relaciones no estrictamente lineales); ambos se
  calculan por pares de variables y se consolidan en una matriz de correlaciones con su
  significancia estadística asociada.
- **Explicativo:** regresión lineal múltiple por mínimos cuadrados ordinarios (OLS,
  `statsmodels`), con la especificación
  `Uso de internet (% población) = β₀ + β₁·PIB per cápita + β₂·Pobreza + β₃·Gasto en educación`,
  estimada sobre los años en que las cuatro series tienen dato simultáneo; se reporta el
  coeficiente, el error estándar, el valor *p* y el factor de inflación de la varianza (VIF)
  de cada predictor (§2.2.3), además de la significancia global del modelo (*p* < 0,05).
- **Prospectivo:** cuatro métodos por serie —regresión lineal con intervalos de
  predicción al 80 % y 95 % (fórmula de Draper y Smith, 1998), suavizado exponencial doble
  de Holt (`statsmodels.tsa.holtwinters.Holt`), ARIMA y media móvil—, entre los que se elige el de menor error en
  un *backtesting*: se reentrena cada modelo omitiendo los últimos dos años observados, se
  proyectan esos años y se comparan contra el valor real mediante el error absoluto medio
  (MAE) y el error porcentual absoluto medio (MAPE). Sobre el método recomendado se
  construyen tres escenarios (tendencial, optimista y pesimista) y, para la brecha
  urbano-rural, se estima el año en que la tendencia lineal cruzaría cero. Detalle completo
  en `data/metadata/METODOLOGIA_PREDICCION.md`.
- **Predictivo a nivel de hogar (aprendizaje supervisado):** regresión logística con
  predictores numéricos estandarizados (Hosmer et al., 2013) y bosque aleatorio de 300
  árboles (Breiman, 2001), entrenados sobre el dataset de microdatos descrito en §3.4 para
  predecir el acceso a internet del hogar (`vi20`) a partir de características exclusivamente
  socioeconómicas —se excluye deliberadamente el equipamiento tecnológico para evitar fuga de
  información—. Partición 75 % entrenamiento / 25 % prueba, estratificada por la variable
  objetivo y con semilla fija; entrenamiento y evaluación ponderados por el factor de
  expansión. Se reportan AUC, exactitud, precisión, sensibilidad, F1 y matriz de confusión
  sobre la partición de prueba, además de los coeficientes estandarizados y *odds ratios*
  (logística) y las importancias de variables (bosque aleatorio). El modelo se reentrena por
  ola anual (2022–2025) para examinar la estabilidad temporal de los determinantes.
- **Tipológico territorial (aprendizaje no supervisado):** agrupamiento K-means
  (MacQueen, 1967; inicialización k-means++, 10 arranques, semilla fija) de las 24 provincias
  sobre cuatro rasgos estandarizados de su perfil de brecha digital (acceso total, acceso
  rural, brecha urbano-rural interna y variación 2022–2025); el número de grupos se
  selecciona maximizando el coeficiente de silueta (Rousseeuw, 1987) en el rango k = 2–5.
- **Validación externa de proyecciones:** la proyección propia del PIB per cápita se
  contrasta con el *World Economic Outlook* del FMI (abril de 2026, descargado de su API
  pública mediante `data/scripts/download_fmi_weo.py`) y las proyecciones de uso y acceso a
  internet se contrastan con las metas de conectividad universal al 2030 de la UIT y la ONU
  (umbral del 95 %), distinguiendo entre validación de método (pronóstico contra pronóstico)
  y valoración normativa (pronóstico contra meta).

### 3.6.4 Herramientas

Python 3.12 (pandas para manipulación de datos; scipy para pruebas estadísticas y regresión
simple; statsmodels para OLS, VIF y Holt; scikit-learn para regresión logística, bosque
aleatorio y K-means; Pedregosa et al., 2011) implementa los servicios de análisis
(`AnalysisService`, `ForecastService` y `MLService`) expuestos mediante una API REST en FastAPI
bajo arquitectura limpia (Clean Architecture: capas de dominio, casos de uso y presentación), y
consumidos por un dashboard interactivo en React con siete páginas de visualización (`Inicio`,
`Brechas`, `Correlaciones`, `Tendencias`, `Provincias`, `Proyecciones` y `Modelo IA`), que
incluye mapas coropléticos provinciales construidos sobre límites administrativos de
geoBoundaries (Runfola et al., 2020). Esta decisión metodológica responde al propio carácter del
trabajo de titulación de pregrado: en la colección institucional de Ingeniería en Sistemas de la
ULEAM predominan soluciones aplicadas presentadas como trabajos de titulación o proyectos
integradores, donde el artefacto tecnológico cumple una función instrumental y demostrativa
respecto del problema abordado, antes que una lógica de expansión funcional propia de un producto
comercial (Universidad Laica "Eloy Alfaro" de Manabí, s. f.). En consecuencia, el tablero de esta
investigación se restringe a las vistas estrictamente necesarias para sostener los cuatro
objetivos específicos del estudio y su profundización mediante aprendizaje automático (página
`Modelo IA`). La arquitectura completa del sistema se documenta en `data/metadata/ARQUITECTURA.md`
y la metodología del componente de aprendizaje automático en `data/metadata/METODOLOGIA_ML.md`.

> El producto tecnológico (sistema de analítica: API REST y dashboard) y su validación
> funcional se desarrollan como propuesta del proyecto integrador en el Capítulo V — Marco
> Propositivo. Este capítulo se limita al diseño investigativo que sustenta los resultados del
> Capítulo IV.

## 3.7 Consideraciones metodológicas y éticas

- Datos oficiales de acceso libre con licencia CC BY 4.0; se respeta la atribución. No se
  recolectó información directa de personas, por lo que no aplica consentimiento informado
  ni existen riesgos de identificación individual: todas las cifras utilizadas son
  agregados estadísticos ya publicados o reagregados a partir de microdatos anonimizados
  por el propio INEC.
- Quiebre metodológico ENEMDU 2020–2021 (COVID-19): las comparaciones que involucren ese
  período se interpretan con cautela; no hay dato TIC 2021.
- La pobreza del INEC (línea nacional) no es comparable directamente con la del Banco
  Mundial ($2,15/día PPA); se usan como perspectivas complementarias.
- El rezago de publicación de 1–2 años en los indicadores macroeconómicos del Banco Mundial
  implica que, en algunos años recientes, la serie más actualizada disponible es la del
  INEC; el Capítulo IV señala explícitamente el año de corte de cada cifra para evitar
  comparaciones entre períodos distintos sin advertencia.
- La asociación estadística no se interpreta como causalidad (§2.2.3); los hallazgos del
  Capítulo IV se redactan con expresiones como "se asocia con" o "coincide con".
- Reproducibilidad: todo el proceso —descarga, limpieza, análisis— es ejecutable de nuevo a
  partir de los scripts versionados en `data/scripts/` y los logs en `data/logs/`, por lo
  que las cifras citadas en este documento pueden verificarse de manera independiente.
