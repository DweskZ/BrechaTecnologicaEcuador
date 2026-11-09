# Capítulo III — Propuesta

La propuesta de este trabajo de titulación tiene dos componentes que no pueden separarse. El
primero es el **diseño metodológico** con el que se produce la evidencia: enfoque, tipo y alcance,
diseño, población y muestra, operacionalización de variables y técnicas de recolección y análisis
(§3.1–§3.7). El segundo es el **artefacto tecnológico** que materializa ese diseño y lo hace
reproducible: un sistema de analítica formado por una API y un tablero, del que se describen su
propósito (§3.8), sus recursos (§3.9), su arquitectura (§3.10), sus etapas de desarrollo (§3.11) y
su validación funcional (§3.12). Esa doble estructura responde a la modalidad de proyecto
integrador, en la que la investigación no termina en el análisis estadístico. El artefacto no
sustituye a las fuentes oficiales ni a los resultados del Capítulo IV; lo que aporta es encadenar
descarga, limpieza, análisis, predicción y visualización en un solo flujo, de modo que cada cifra
citada en la tesis pueda rastrearse hasta una fuente, un script, un *endpoint* y una vista.

## 3.1 Enfoque y tipo de investigación

El enfoque es cuantitativo. El estudio mide variables numéricas —indicadores socioeconómicos y
tecnológicos— y analiza sus relaciones con técnicas estadísticas, siguiendo el marco teórico del
Capítulo II (§2.2.3), que fundamenta cada una de ellas. Se descartó un enfoque cualitativo o mixto
porque las cuatro preguntas directrices (§1.2) —evolución, estado actual, relación estadística y
proyección— piden medir magnitudes, direcciones y significancia, no interpretar percepciones ni
discursos.

## 3.2 Tipo y alcance

El alcance es descriptivo, correlacional, explicativo y prospectivo a la vez, porque cada objetivo
específico exige un nivel distinto de análisis. El componente descriptivo caracteriza la evolución
y el estado de la brecha digital y atiende al OE1 (pasado) y a parte del OE2 (presente); el
correlacional mide la asociación entre los factores socioeconómicos y el acceso a las TIC y, junto
con el explicativo —el modelo de regresión múltiple—, responde al OE3; el prospectivo, basado en
las proyecciones, corresponde al OE4.

## 3.3 Diseño

El diseño es no experimental y longitudinal. No experimental porque no se manipula ninguna
variable: se observan datos secundarios ya producidos por las fuentes oficiales. Longitudinal
porque trabaja con series temporales —Banco Mundial 2000–2025, INEC TIC 2014–2025 e INEC de
empleo y pobreza 2007–2025— a las que se añade un corte transversal con las desagregaciones del
año más reciente, 2025. Esa combinación no es redundante, sino que reparte el trabajo entre los
objetivos: la serie longitudinal permite caracterizar tendencias y proyectar (OE1 y OE4), mientras
que el corte transversal más reciente permite desagregar la brecha con el mayor detalle disponible
—quintil, sexo, etnia y provincia— en un único momento comparable (OE2). A ello se suma un
**componente de nivel micro**: los microdatos de hogar de las cuatro olas del módulo ENEMDU-TIC
(2022–2025), con los que se modela la probabilidad de acceso a internet de cada hogar (§3.6.3,
OE3) y se replica el modelo ola por ola para comprobar si sus determinantes se mantienen estables
en el tiempo.

## 3.4 Población y muestra

La unidad de análisis son los indicadores agregados oficiales del Ecuador. La fuente
primaria del nivel micro es la Encuesta Nacional de Empleo, Desempleo y Subempleo
(ENEMDU) del INEC, muestra probabilística de hogares con factores de expansión (`fexp`).
Al trabajar con tabulados oficiales y microdatos secundarios, no se aplica muestreo propio;
se asume el diseño muestral del INEC. En particular, el módulo de Tecnologías de la
Información y la Comunicación (TIC) de la ENEMDU correspondiente a julio de 2025 —fuente del
corte transversal de diagnóstico y de la desagregación provincial— comprende 8.607 hogares
encuestados, ponderados mediante el factor de expansión para producir estimaciones
representativas, por diseño, a nivel nacional y urbano-rural; las estimaciones provinciales de
esta tesis son una reagregación propia de los microdatos, con submuestras de menor tamaño (de 94
a 1 276 hogares por provincia en 2025) que se interpretan con cautela (§4.2.5), y cuyos totales de
peso no se mantienen estables entre olas.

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
como se documenta en el diccionario de variables (Anexo A). Omitir el factor de expansión al
reagregar microdatos habría subestimado sistemáticamente a las provincias con sectores rurales
sobre-muestreados por razones de precisión estadística, un error que se detectó y corrigió durante
la construcción de `data/processed/inec_tic_provincias.csv` (ver nota metodológica del mismo anexo).

**Criterio de estabilidad de las estimaciones provinciales.** Las submuestras provinciales son pequeñas y, en algunos casos, el peso de expansión se concentra en pocos hogares. Para cada provincia y año se calculó la proporción del peso de expansión (`fexp`) provincial que concentra su sector censal más pesado —la unidad primaria de muestreo, identificada por la combinación de los campos `ciudad` y `conglomerado` del microdato— y se definió como **inestable** toda estimación en la que un solo sector supere el 40 % de ese peso, porque entonces el valor ponderado depende de unos pocos hogares y no del conjunto de la submuestra (script `data/scripts/concentracion_peso_provincial.py`, salida `data/processed/concentracion_peso_provincial.csv`). De las 96 estimaciones provincia-año de 2022 a 2025, cuatro superan el umbral (Morona Santiago 2023, 44,9 %; Napo 2024, 60,2 %; Pastaza 2024, 69,7 %; y Pastaza 2025, 61,6 %), y la mayor concentración restante es de 32,6 %, de modo que el umbral separa casos claramente distintos. Las estimaciones inestables se publican con su cifra, pero se excluyen al determinar las provincias extremas y la brecha territorial. El tamaño de la submuestra (*n*) se informa como dato complementario y no se usa como criterio de exclusión.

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

Todos los datos son secundarios y se obtuvieron mediante scripts automatizados que consumen la
API REST del Banco Mundial (WDI v2, `data/scripts/download_banco_mundial.py`) y rastrean el portal
web del INEC (`data/scripts/download_inec_tic.py`, `download_inec_socio_v2.py`), dado que el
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
ENEMDU   | jul-25  | Hogares con internet | 71,3  | 76,6   | 58,7
```

se transforma en el formato largo utilizado por el sistema:

```
indicador,anio,area,valor,fuente
Hogares con acceso a internet (%),2025,Total,71.3,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Urbana,76.6,INEC-ENEMDU-TIC
Hogares con acceso a internet (%),2025,Rural,58.7,INEC-ENEMDU-TIC
```

El resultado son cinco datasets analíticos consolidados en `data/processed/` —indicadores
del Banco Mundial, series y porcentajes TIC del INEC, tasas de empleo y pobreza—, que suman
8.400 registros sin valores nulos, validados contrastando una muestra de cifras (PIB, uso de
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
  de cada predictor (§2.2.3), además de la significancia global del modelo (*p* < 0,05). Como las
  series anuales comparten tendencia, el contraste se acompaña de pruebas de robustez (§4.3.2):
  el mismo modelo con el año como regresor de tendencia, las correlaciones y el modelo en
  primeras diferencias entre años consecutivos, el diagnóstico de influencia (distancia de Cook y
  apalancamiento) y la estimación sin el año 2000 (script
  `data/scripts/revision_reestimaciones.py`). Cada correlación se calcula sobre los años con dato
  simultáneo del par de series, por lo que su *n* varía y se informa en la Tabla 7.
- **Prospectivo:** el método central es el **suavizado exponencial doble de Holt**
  (`statsmodels.tsa.holtwinters.Holt`, con parámetros estimados minimizando la suma de los cuadrados de los errores de predicción a un paso),
  porque las series disponibles son anuales, cortas y con tendencia pero sin estacionalidad
  (§2.2.3). Lo acompañan dos contrastes independientes: la **regresión lineal simple (OLS)**
  del indicador sobre el tiempo, con intervalos de predicción al 80 % y al 95 % calculados con
  la fórmula de Draper y Smith (1998) —de los que salen además los escenarios optimista y
  pesimista—, y un modelo **ARIMA** cuyo orden se elige por criterio de información de Akaike
  entre los candidatos (1,1,1), (0,1,1), (1,1,0) y (0,2,1). Como esos candidatos tienen órdenes de
  diferenciación distintos (*d* = 1 y *d* = 2), sus AIC no son estrictamente comparables
  (Hyndman & Athanasopoulos, 2021); por ello la elección final entre métodos se basa en el MAPE
  fuera de muestra, y §4.4.1 incluye una prueba de sensibilidad con *d* fijado mediante la prueba
  KPSS. Holt y ARIMA tratan 2020 y 2022 como años consecutivos (la serie TIC carece de 2021),
  supuesto cuya sensibilidad también se evalúa en §4.4.1. Una **media móvil de ventana 3** se
  calcula solo como verificación de cordura del servicio de pronóstico: al no poder extrapolar
  una tendencia, sirve de referente mínimo y no de contraste metodológico. Los cuatro se
  validan mediante *backtesting* con retención de los dos últimos años observados: se reentrena
  cada modelo sin ellos, se proyectan esos años y se comparan contra el valor real mediante el
  error absoluto medio (MAE) y el error porcentual absoluto medio (MAPE). El método recomendado
  por serie es el de menor MAPE; sobre él se construyen tres escenarios —tendencial, optimista y
  pesimista— con un horizonte acotado entre uno y quince años, y para la brecha urbano-rural se
  estima el año en que la tendencia lineal cruzaría cero. Detalle completo en
  `data/metadata/METODOLOGIA_PREDICCION.md`.
- **Predictivo a nivel de hogar (aprendizaje supervisado):** regresión logística con
  predictores numéricos estandarizados (Hosmer et al., 2013) y bosque aleatorio de 300
  árboles (Breiman, 2001), entrenados sobre el dataset de microdatos descrito en §3.4 para
  predecir el acceso a internet del hogar (`vi20`) a partir de características exclusivamente
  socioeconómicas —se excluye deliberadamente el equipamiento tecnológico para evitar fuga de
  información—. Partición 75 % entrenamiento / 25 % prueba, estratificada por la variable
  objetivo y con semilla fija; entrenamiento y evaluación ponderados por el factor de
  expansión. La regresión logística (`scikit-learn`) está penalizada (L2, C = 1) y no produce
  errores estándar, por lo que sus coeficientes describen asociaciones y no sirven para contrastar
  hipótesis; las categorías de referencia son área rural, jefe hombre e instrucción «Ninguno».
  Se reportan AUC, exactitud, precisión, sensibilidad, especificidad, F1, exactitud balanceada,
  tasa sin información (exactitud de predecir siempre la clase mayoritaria) y matriz de
  confusión sobre la partición de prueba; la capacidad discriminativa por ola se resume con
  la media y el intervalo percentil del AUC en 30 particiones estratificadas, y se verifica en
  2025 con una validación cruzada de cinco pliegues agrupada por sector (GroupKFold); la
  calibración se examina por perfiles y por deciles de probabilidad predicha sobre la partición de
  prueba (puntaje de Brier). Se reportan además los coeficientes estandarizados y *odds ratios*
  (logística) y las importancias de variables (bosque aleatorio). El modelo se reentrena por
  ola anual (2022–2025) para examinar la estabilidad temporal de los determinantes.
- **Tipológico territorial (aprendizaje no supervisado):** agrupamiento K-means
  (MacQueen, 1967; inicialización k-means++, 10 arranques, semilla fija) de las 24 provincias
  sobre cuatro rasgos estandarizados de su perfil de brecha digital (acceso total, acceso
  rural, brecha urbano-rural interna y variación 2022–2025); el número de grupos se
  selecciona maximizando el coeficiente de silueta (Rousseeuw, 1987) en el rango k = 2–5.
- **Descomposición no lineal de la brecha (Fairlie, 2005):** extensión de la descomposición de
  Blinder (1973) y Oaxaca (1973) a resultados binarios, aplicada al acceso a internet del hogar
  (§4.8). Compara urbano frente a rural y quintil 5 frente a quintil 1 de ingreso per cápita
  (cortes ponderados por año) en cada ola 2022–2025 y en la muestra agrupada con efectos fijos
  de año. Se estima un logit ponderado por el factor de expansión con el logaritmo del ingreso
  per cápita, la instrucción, la edad (y su cuadrado), el sexo, la ocupación y la afiliación a
  seguro del jefe, el tamaño del hogar, el número de menores, la presencia de estudiantes y la
  tenencia de la vivienda, sin incluir el área ni la provincia; la parte explicada se calcula con
  coeficientes agrupados mediante sustitución secuencial de las variables de un grupo por las del
  otro, emparejando hogares por rango de probabilidad predicha y promediando 1 000 ordenamientos
  aleatorios de las variables; la parte no explicada es el resto de la brecha. Los intervalos del
  95 % son percentiles de un *bootstrap* de 1 000 réplicas por conglomerados (sector = ciudad +
  conglomerado). La sensibilidad se evalúa con otros ordenamientos de grupos, sin las
  provincias-año inestables y con los coeficientes de cada grupo, y se valida con la
  descomposición lineal de Oaxaca-Blinder (modelo de probabilidad lineal). Esta descomposición
  describe asociaciones y no identifica efectos causales.
- **Validación externa de las estimaciones provinciales (Censo 2022):** las estimaciones
  provinciales de la ENEMDU-TIC de 2022 se contrastan con el porcentaje de hogares con internet
  fijo del Censo de Población y Vivienda 2022 (INEC, 2023), calculado como Sí/(Sí + No) en el
  tabulado «Uso de las Tecnologías de la Información y Comunicación» (sin ponderación adicional,
  pues es un conteo censal). Se reportan el error absoluto medio (EAM), el sesgo medio y la
  correlación de Pearson por provincia y, en las estimaciones provincia-año marcadas como
  inestables (§3.4), se compara el nivel censal con la estimación publicada y con la estimación
  sin el sector censal dominante. La comparación es una verificación de plausibilidad de nivel y no
  una validación estricta: difieren la fecha de referencia (el censo se levantó entre noviembre
  de 2022 y 2023; la ENEMDU-TIC, en julio) y la definición (el censo registra internet fijo en el
  hogar y la encuesta, acceso a internet del hogar, que puede incluir otras modalidades, de modo
  que los hogares con acceso solo móvil podrían estar subregistrados en el censo). Script:
  `data/scripts/validacion_censo_2022.py`.
- **Contraste externo de proyecciones:** la proyección propia del PIB per cápita se
  contrasta con el *World Economic Outlook* del FMI (abril de 2026, descargado de su API
  pública mediante `data/scripts/download_fmi_weo.py`) y las proyecciones de uso y acceso a
  internet se contrastan con las metas de conectividad universal al 2030 de la UIT y la ONU
  (umbral del 95 %), distinguiendo entre contraste de plausibilidad (pronóstico contra pronóstico)
  y valoración normativa (pronóstico contra meta).

### 3.6.4 Herramientas

Todo el análisis se programó en Python 3.12: pandas para la manipulación de datos, scipy para las
pruebas estadísticas y la regresión simple, statsmodels para OLS, el VIF y Holt, y scikit-learn
para la regresión logística, el bosque aleatorio y K-means (Pedregosa et al., 2011). Esas
bibliotecas sostienen los tres servicios de análisis del sistema —`AnalysisService`,
`ForecastService` y `MLService`—, que se exponen mediante una API REST escrita en FastAPI bajo
arquitectura limpia (*Clean Architecture*, con capas de dominio, casos de uso y presentación). Un
tablero interactivo en React consume esa API y presenta los resultados en siete páginas de
visualización —`Inicio`, `Brechas`, `Correlaciones`, `Tendencias`, `Provincias`, `Proyecciones` y
`Modelo IA`—, entre ellas mapas coropléticos provinciales trazados sobre los límites
administrativos de geoBoundaries (Runfola et al., 2020).

Que el tablero tenga exactamente esas siete vistas, y no más, es una decisión deliberada de
alcance. En la colección institucional de Ingeniería en Sistemas de la ULEAM predominan las
soluciones aplicadas presentadas como trabajos de titulación o proyectos integradores, en las que
el artefacto cumple una función instrumental y demostrativa frente al problema estudiado, no la
lógica de expansión funcional de un producto comercial (Universidad Laica "Eloy Alfaro" de Manabí,
s. f.). Por eso el tablero se limita a las vistas que hacen falta para sostener los cuatro
objetivos específicos del estudio y su profundización mediante aprendizaje automático (página
`Modelo IA`). La arquitectura completa se documenta en `data/metadata/ARQUITECTURA.md` y la
metodología del componente de aprendizaje automático, en `data/metadata/METODOLOGIA_ML.md`.

> Hasta aquí el capítulo ha expuesto el diseño investigativo que sustenta los resultados del
> Capítulo IV. El producto tecnológico que lo materializa —la API REST y el tablero— y su
> validación funcional se desarrollan en la segunda parte del capítulo (§3.8–§3.12).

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

## 3.8 Descripción de la propuesta

La propuesta es un **sistema de analítica de datos sobre la brecha digital del Ecuador**,
compuesto por dos aplicaciones que operan de forma integrada: una **interfaz de programación de
aplicaciones (API) REST** que ejecuta la lógica de análisis y predicción sobre los datos
oficiales procesados, y un **tablero web interactivo (dashboard)** que consume esa API y presenta
los resultados en visualizaciones consultables. El sistema atiende el problema de información
planteado en §1.2: los datos del INEC y del Banco Mundial están dispersos en fuentes y formatos
heterogéneos que impiden correlacionarlos directamente. El sistema reúne esas fuentes en un solo
lugar, donde las series históricas, las desagregaciones sociales y territoriales, las
correlaciones socioeconómicas y las proyecciones se calculan sobre un mismo conjunto de datos
validado y conservan la referencia a su origen.

El sistema se diseñó para tres perfiles de usuario: investigadores que necesitan verificar o
extender el diagnóstico, estudiantes que quieran reutilizar el *pipeline* de datos, y tomadores de
decisión —del MINTEL, por ejemplo— que requieren un panorama focalizado de la brecha para
priorizar intervenciones. Cada uno de los cuatro objetivos específicos del estudio tiene una
representación operativa dentro del sistema:
la evolución histórica (OE1) se observa en la vista de tendencias; el diagnóstico actual (OE2),
en las vistas de brechas y provincias; la relación socioeconómica (OE3), en la vista de
correlaciones; y la proyección (OE4), en la vista de proyecciones. A estas vistas se suma una
séptima —**Modelo IA**— que profundiza los objetivos OE2 y OE3 mediante técnicas de aprendizaje
automático: un modelo predictivo del acceso a internet a nivel de hogar (regresión logística y
bosque aleatorio sobre microdatos ENEMDU-TIC) y una tipología territorial de la brecha digital
obtenida por agrupamiento (K-means), visualizada como mapa coroplético (§4.5 y §4.6). En
consecuencia, el alcance del producto se delimita deliberadamente a las siete vistas necesarias
para sostener esos objetivos y su profundización analítica, en línea con el carácter instrumental
del artefacto discutido en §2.1.3 y §3.6.

### 3.8.1 Simulador de hogar de la página Modelo IA

La página *Modelo IA* incluye un simulador de hogar que devuelve la probabilidad predicha de
acceso a internet de un hogar hipotético. Opera sobre la regresión logística penalizada de la ola
ENEMDU-TIC más reciente (2025; 8 526 hogares y 37 predictores, con un AUC de 0,795 en la
partición de prueba), la misma que se reporta en §4.5. El usuario fija el ingreso per cápita, el
nivel de instrucción, la edad y el sexo del jefe del hogar, su condición de ocupación y de
afiliación a un seguro, el número de miembros y de menores, si alguien estudia, la tenencia de la
vivienda, el área y la provincia. La respuesta contiene la probabilidad del hogar, la línea base
nacional de la misma ola (71,4 % de los hogares con acceso, ponderado por el factor de expansión)
y la diferencia entre ambas en puntos porcentuales.

El simulador se expone mediante dos *endpoints* de la API: `GET /api/ml/simulador/config`, que
entrega los valores por defecto, los rangos observados, las categorías admisibles, la lista de
provincias y los perfiles predefinidos, y `POST /api/ml/simular`, que valida el perfil y devuelve
la probabilidad (`backend/presentation/api.py` y `backend/use_cases/ml_service.py`). Cuatro
decisiones de diseño acotan su alcance:

1. El modelo no se reentrena en cada consulta: la regresión logística de cada ola se ajusta una
   sola vez y se conserva en memoria (caché), de modo que la respuesta solo aplica el modelo ya
   ajustado.
2. Los valores numéricos se recortan al rango observado en la muestra (el número de menores,
   además, no puede exceder el de miembros), para que el simulador no extrapole más allá de los
   datos con que se estimó el modelo.
3. Los perfiles predefinidos se derivan de los datos —mediana y moda ponderadas por el factor de
   expansión de los hogares del grupo— y se descartan si el grupo tiene menos de 30 hogares en la
   muestra. El perfil rural amazónico excluye las provincias que el criterio de inestabilidad
   (§3.6.3) marca como poco fiables, y las provincias inestables se señalan como tales en el
   selector.
4. La interfaz advierte que el resultado es asociativo y no causal: el modelo describe cómo se
   relacionan las características del hogar con el acceso observado, no lo que ocurriría si un
   hogar cambiara de ingreso o de instrucción.

Por esa razón el simulador es una herramienta ilustrativa de las asociaciones del modelo, sujeta
a su desempeño moderado, y no un instrumento de decisión sobre hogares individuales (§4.9.5).

## 3.9 Determinación de recursos

El desarrollo de la propuesta empleó los siguientes recursos:

- **Recursos humanos.** El equipo de titulación en su rol de análisis de datos y desarrollo de
  software (diseño de la arquitectura, implementación del *pipeline* de datos, de los servicios
  de análisis y del *frontend*), con el acompañamiento del tutor asignado.
- **Recursos de datos.** Fuentes oficiales de acceso libre: los tabulados y microdatos del
  módulo TIC y de los módulos de empleo y pobreza de la ENEMDU (INEC) y los *World Development
  Indicators* del Banco Mundial (§3.6.1), bajo licencia abierta con atribución. Para el módulo de
  aprendizaje automático se construyó adicionalmente un conjunto de 34 766 hogares a partir de los
  microdatos ENEMDU-TIC 2022–2025 y se incorporaron las proyecciones del *World Economic Outlook*
  del Fondo Monetario Internacional como referencia de comparación externa (§4.4.5).
- **Recursos tecnológicos (software).** Python 3.12 con las bibliotecas pandas, SciPy y
  statsmodels para el procesamiento y el análisis estadístico; scikit-learn para los modelos de
  aprendizaje automático (regresión logística, bosque aleatorio y K-means); FastAPI y Uvicorn
  para la API REST; Pydantic para la validación de datos; pytest y httpx para las pruebas; y
  React 19 con Vite, Recharts, react-router-dom y lucide-react para el *dashboard*. Todo el
  ecosistema es de código abierto y sin costo de licencia.
- **Recursos de hardware.** Un equipo de desarrollo estándar; el sistema no requiere
  infraestructura especializada, pues los cinco datasets analíticos de §3.6.2 (8.400 registros)
  se mantienen en memoria sin necesidad de una base de datos (§3.11).

## 3.10 Arquitectura de la propuesta

La Figura 1 resume la arquitectura como una sola cadena que va del dato oficial a la vista del
tablero, y se lee de izquierda a derecha en cinco bloques. El primero es el *pipeline* de datos ya
descrito en §3.6.1 y §3.6.2: descarga las series desde la API del Banco Mundial y el portal del
INEC, las limpia y las consolida en los datasets analíticos de `data/processed/`. El segundo es el
núcleo de pronóstico, donde el suavizado exponencial doble de Holt opera como método central y la
regresión lineal (OLS) y ARIMA se ajustan en paralelo sobre la misma serie como contrastes
(§3.6.3). El tercero es la validación por *backtesting*, que retiene los dos últimos años
observados, calcula el MAE y el MAPE de cada método y devuelve el recomendado para cada serie; de
este bloque sale la Tabla 10 del Capítulo IV. El cuarto construye la proyección y los escenarios
tendencial, optimista y pesimista, estima el cierre de la brecha urbano-rural y contrasta el
resultado con las proyecciones del FMI y con la meta de conectividad 2030 de la UIT. El quinto
expone todo lo anterior en la API REST y en las siete vistas del tablero.

Lo que el diagrama hace explícito es que ningún bloque puede producir una cifra que no provenga
del anterior. Esa dependencia en un solo sentido es la cadena de trazabilidad que sostiene el
capítulo: cuando el Capítulo IV reporta una proyección, el diagrama indica por qué método se
calculó, con qué validación se eligió y en qué vista puede volver a consultarse.


> **Figura 1.** *Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero.*

![Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero](figuras/figura1_propuesta.png)

*Nota.* MAE = error absoluto medio; MAPE = error porcentual absoluto medio; OLS = mínimos cuadrados ordinarios; FMI = Fondo Monetario Internacional; UIT = Unión Internacional de Telecomunicaciones. La media móvil de ventana 3 aparece en el segundo bloque como verificación de cordura y no como contraste metodológico (§3.6.3). Las Figuras 2 a 10 de este documento son salidas analíticas del sistema —tendencias, brechas, validación censal, proyección, curva ROC, determinantes, mapa de perfiles y descomposición— y no sustituyen a este diagrama de arquitectura. Elaboración propia; el diagrama se regenera con `data/scripts/generar_figura_propuesta.py` y su fuente editable en Mermaid está en `tesis/figuras/figura1_propuesta.mmd`, de modo que ambos archivos deben actualizarse juntos.

## 3.11 Etapas de acción para el desarrollo de la propuesta

El producto se construyó siguiendo un **modelo de desarrollo iterativo e incremental con
construcción de prototipos** (Pressman & Maxim, 2015), adecuado para un proyecto en el que los
requisitos analíticos se precisan a medida que se exploran los datos: cada dimensión del análisis
(tendencias, brechas, correlaciones, proyecciones) se implementó como un incremento funcional
—primero en el servicio de análisis, luego expuesto por la API y finalmente visualizado en el
*dashboard*— y se refinó tras probarlo con datos reales. Sobre esa lógica incremental, la
arquitectura del sistema adopta el patrón de **Clean Architecture** (Martin, 2017), que separa la
lógica de negocio de los detalles de framework y de almacenamiento, de modo que las reglas de
análisis no dependen de FastAPI ni del formato CSV y pueden probarse de forma aislada.

El desarrollo se organizó en las siguientes etapas, que corresponden al *pipeline* de seis fases
descrito en §3.6:

1. **Recolección e ingesta.** Scripts automatizados descargan los datos desde la API del Banco
   Mundial y desde el portal del INEC, registrando en cada descarga la fecha, la URL, el tamaño
   y el *hash* del archivo para garantizar la reproducibilidad (§3.6.1).
2. **Procesamiento y limpieza.** Los archivos crudos se homologan (codificación, separadores,
   encabezados) y se reestructuran a formato largo (*tidy data*), produciendo cinco conjuntos de
   datos analíticos consolidados en `data/processed/` (§3.6.2).
3. **Diseño de la arquitectura.** Se definieron las cuatro capas del *backend* —dominio (las
   entidades `Indicador`, `BrechaDigital`, `ResultadoCorrelacion`, `KPI`, entre otras),
   casos de uso, infraestructura y presentación— con dependencias que apuntan siempre hacia la
   capa más interna (Martin, 2017).
4. **Implementación de los servicios de análisis.** Tres casos de uso concentran la lógica de
   negocio: `AnalysisService` (correlaciones de Pearson y Spearman, brechas urbano-rural, por
   quintil y por etnia, tendencias históricas, matriz de correlaciones, perfil de la brecha y
   comparación regional); `ForecastService` (proyecciones con regresión lineal y suavizado de
   Holt, *backtesting*, cierre de la brecha urbano-rural, regresión múltiple explicativa y
   contraste externo con el FMI y las metas UIT); y `MLService` (modelo de acceso por
   regresión logística y bosque aleatorio, evolución anual de los determinantes y agrupamiento
   provincial por K-means). Los tres se apoyan en el repositorio de datos y en SciPy, statsmodels
   y scikit-learn.
5. **Exposición mediante la API REST.** La capa de presentación publica los resultados en
   *endpoints* organizados por dominio funcional (estado, Banco Mundial, TIC, empleo, pobreza,
   análisis, predicción y aprendizaje automático), que devuelven los datos en formato JSON y
   cuentan con documentación automática (OpenAPI/Swagger).
6. **Construcción del dashboard.** El *frontend* en React consume la API mediante una única capa
   de acceso (`services/api.js`) y el *hook* `useApi`, y presenta los resultados en siete vistas
   con componentes reutilizables y gráficos de Recharts, incluida la vista *Modelo IA* y los mapas
   coropléticos provinciales construidos sobre los límites administrativos de geoBoundaries. Cada
   vista se corresponde con un objetivo específico del estudio o con su profundización mediante
   aprendizaje automático.

La decisión de no emplear una base de datos relacional responde al volumen reducido de los datos
procesados, que se cargan una sola vez en memoria al iniciar el servidor; de escalar el sistema,
la arquitectura por capas permitiría migrar a PostgreSQL modificando únicamente la capa de
infraestructura, sin alterar la lógica de análisis (Martin, 2017). El detalle completo de la
arquitectura se documenta en el Anexo E.

## 3.12 Validación funcional de la propuesta

Al no tratarse de un despliegue en producción con usuarios finales, la propuesta se evaluó
—conforme a la guía de titulación— mediante **experimentos de funcionalidad**, en tres niveles.

Primero, la **verificación funcional automatizada**: la suite de pruebas `pytest`
(`backend/tests/`) ejercita cada método público de los servicios de análisis y de predicción y
cada *endpoint* de la API de extremo a extremo, usando los datos reales de `data/processed/` con
las mismas dependencias que ensambla el punto de entrada del sistema. El alcance de esa
verificación es preciso y no debe sobreestimarse: las pruebas comprueban que los servicios se
ejecuten sobre los datos reales y que sus salidas sean estructural e internamente consistentes, y
contrastan el cálculo de los indicadores de error contra valores conocidos, pero no fijan las
cifras de MAE y MAPE de la Tabla 10, que el servicio de pronóstico recalcula en cada ejecución a
partir de las series. La correspondencia entre esas cifras y las que reporta el Capítulo IV se
comprobó consultando los *endpoints* de pronóstico, no mediante la suite de pruebas.

Segundo, la **verificación de integración y compilación**: se generó el *build* de producción del
*frontend* con Vite para comprobar que la interfaz compila sin errores y que consume
correctamente los *endpoints* de la API.

Tercero, la **evidencia de funcionamiento**: se capturaron las siete vistas del sistema en
ejecución (Anexo G). Cada captura demuestra que el *dashboard* expone los mismos resultados del
Capítulo IV de forma interactiva y trazable: los KPIs nacionales y la evolución de los
indicadores TIC (Figura G1), las brechas por área, quintil y etnia (Figura G2), el explorador de
correlaciones —donde, por ejemplo, el PIB per cápita frente al uso de internet reproduce
*r* = 0,927 (Figura G3)—, el cruce de series socioeconómicas y de conectividad (Figura G4), el
mapa y el *ranking* de las 24 provincias con la brecha territorial (Figura G5), las proyecciones
al 2030 con la validación por *backtesting* y el modelo explicativo de regresión múltiple, con
R² = 0,862 (Figura G6), y el modelo predictivo del acceso a internet del hogar con sus
determinantes, matrices de confusión y mapa de perfiles territoriales, con un AUC de 0,795
(Figura G7).

Los tres niveles, en conjunto, muestran que el sistema hace lo que la propuesta promete: integra
las fuentes oficiales, ejecuta el análisis y permite verificar los resultados del Capítulo IV sin
repetir a mano el proceso de integración. También delimitan lo que el sistema todavía no hace. No
cuenta con autenticación, ni con gestión de varios usuarios, ni con actualización automática
programada: son límites propios de un artefacto de investigación reproducible y no de una
plataforma institucional en producción, y se retoman como líneas de trabajo futuro (§4.9.5
y §5.4).
