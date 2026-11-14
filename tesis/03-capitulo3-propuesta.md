# Capítulo III — Propuesta

La propuesta de este trabajo de titulación tiene dos componentes inseparables. El primero es el **diseño metodológico** con el que se produce la evidencia: enfoque, tipo y alcance, diseño, población y muestra, operacionalización de variables y técnicas de recolección y análisis (§3.1–§3.7). El segundo es el **artefacto tecnológico** que materializa ese diseño: un sistema de analítica formado por una API y un tablero, del que se describen el propósito y los requisitos (§3.8), los recursos y las decisiones tecnológicas (§3.9), la arquitectura (§3.10), el desarrollo (§3.11) y la validación (§3.12). Así lo exige la modalidad de proyecto integrador.

El artefacto no sustituye a las fuentes oficiales ni al Capítulo IV: encadena descarga, limpieza, análisis, predicción y visualización, de modo que cada cifra pueda rastrearse hasta su fuente, el servicio de la API que la produce y la vista que la muestra (Anexo E).

## 3.1 Enfoque y tipo de investigación

El enfoque es cuantitativo. El estudio mide variables numéricas —indicadores socioeconómicos y tecnológicos— y analiza sus relaciones con técnicas estadísticas, siguiendo el marco teórico del Capítulo II (§2.2.3), que fundamenta cada una de ellas. Se descartó un enfoque cualitativo o mixto porque las cuatro preguntas directrices (§1.2) —evolución, estado actual, relación estadística y proyección— piden medir magnitudes, direcciones y significancia, no interpretar percepciones ni discursos.

## 3.2 Tipo y alcance

El alcance es descriptivo, correlacional, explicativo y prospectivo, porque cada objetivo específico exige un nivel distinto de análisis. El componente descriptivo caracteriza la evolución y el estado de la brecha digital y atiende al OE1 (pasado) y a parte del OE2 (presente). El correlacional mide la asociación entre los factores socioeconómicos y el acceso a las TIC y, junto con el explicativo —el modelo de regresión múltiple—, responde al OE3. El prospectivo, basado en las proyecciones, corresponde al OE4.

## 3.3 Diseño

El diseño es no experimental, con series de tiempo anuales y cortes transversales repetidos (no panel). Es no experimental porque no se manipula ninguna variable: se observan datos secundarios producidos por fuentes oficiales.

Las series de tiempo reúnen indicadores anuales nacionales del Banco Mundial y del INEC, cuya cobertura efectiva se resume en la Tabla B1 del Anexo B; permiten caracterizar tendencias y proyectar (OE1 y OE4). El corte transversal de julio de 2025 desagrega la brecha por área, quintil, sexo, etnia y provincia con el mayor detalle disponible en un único momento comparable (OE2).

A ello se suma un **componente de nivel micro**: los microdatos de hogar de las cuatro olas del módulo ENEMDU-TIC (julio de 2022 a 2025). Cada ola es un corte transversal de hogares distintos; no sigue a los mismos hogares y, por tanto, no constituye un panel. Con ellas se modela la probabilidad de acceso a internet del hogar (§3.6.3, OE3) y se repite el modelo ola por ola para comprobar si sus determinantes se mantienen en el tiempo.

## 3.4 Población y muestra

**Nivel agregado.** La unidad de análisis es el año: cada observación es el valor anual de un indicador nacional. La población objetivo es el Ecuador en los períodos que cubren las series oficiales. No se aplica muestreo, porque se emplean todas las observaciones disponibles de cada serie.

**Nivel micro.** La unidad de análisis es el hogar. La población objetivo son los hogares del Ecuador representados por el módulo de Tecnologías de la Información y la Comunicación (TIC) de la Encuesta Nacional de Empleo, Desempleo y Subempleo (ENEMDU) del INEC, levantado en julio de cada año. No se aplica muestreo propio. Cada hogar trae un factor de expansión publicado por el INEC, que se usa en todas las estimaciones (Anexo A).

La Tabla B2 resume cada ola: hogares del módulo y analizados, suma de los factores de expansión y porcentaje con internet. La ola de julio de 2025, fuente del diagnóstico transversal y de la desagregación provincial, comprende 8 607 hogares. Las cifras nacionales y por área proceden de los tabulados oficiales; las provinciales son una reagregación propia, con submuestras de 94 a 1 276 hogares por provincia en 2025, que se interpretan con cautela (§4.2.5). Los errores estándar y los intervalos de confianza de este estudio no incorporan el diseño muestral complejo de la encuesta.

**Criterio de estabilidad de las estimaciones provinciales.** Para cada provincia y año se calculó la proporción del peso de expansión que concentra su sector más pesado, identificado por la combinación de ciudad y conglomerado. Se consideró **inestable** toda estimación en la que un solo sector supera el 40 % de ese peso, porque entonces el valor depende de pocos hogares y no del conjunto de la submuestra.

De las 96 estimaciones provincia-año de 2022 a 2025, cuatro superan el umbral: Morona Santiago 2023 (44,9 %), Napo 2024 (60,2 %), Pastaza 2024 (69,7 %) y Pastaza 2025 (61,6 %); la mayor concentración restante es de 32,6 %. Las estimaciones inestables se publican con su cifra, pero se excluyen al determinar las provincias extremas y la brecha territorial. El tamaño de la submuestra se informa como dato complementario, no como criterio de exclusión.

**Submuestra analítica del modelo de hogar.** La base de hogares de las cuatro olas se unió con la de personas mediante una clave compuesta (ciudad, conglomerado, panel, vivienda y hogar) para derivar las características del jefe y la composición del hogar. El resultado son 34 766 hogares con información completa, entre 8 525 y 8 860 por ola (entre 98,9 % y 99,2 % de cada muestra). La agregación ponderada reproduce las cifras oficiales (71,4 % de hogares con internet en 2025, frente al 71,3 % del tabulado), lo que valida la construcción.

## 3.5 Operacionalización de variables

La Tabla 1 define las variables del estudio. El diccionario completo, con los 37 predictores del modelo de hogar, está en el Anexo A.

> **Tabla 1.** *Operacionalización de variables.*

| Variable | Dimensión | Indicador | Unidad | Fuente | Cobertura |
|---|---|---|---|---|---|
| Uso de internet (país) | Acceso; dependiente | Individuos que usan internet | % población | Banco Mundial (2026) | 2000–2024 |
| PIB per cápita | Económica | PIB per cápita | USD corrientes | Banco Mundial (2026) | 2000–2024 |
| Pobreza extrema internacional | Económica | Población bajo 2,15 USD diarios (PPA) | % población | Banco Mundial (2026) | 2000–2025 |
| Gasto en educación | Educativa | Gasto público en educación | % PIB | Banco Mundial (2026) | 2000, 2009–2024 |
| Desempleo; urbanización | Contexto | Desempleo total; población urbana | % | Banco Mundial (2026) | 2000–2025; 2000–2024 |
| Acceso a internet del hogar (serie) | Acceso; dependiente | Hogares con internet | % hogares | INEC (2025b) | 2014–2025, sin 2021 |
| Uso de TIC de las personas | Uso | Uso de internet, celular, teléfono inteligente; analfabetismo digital | % personas | INEC (2025b) | 2014–2025, sin 2021 |
| Pobreza por ingresos | Económica | Pobreza y pobreza extrema (línea nacional) | % personas | INEC (2025a) | 2007–2025 |
| Acceso a internet del hogar (micro) | Dependiente del modelo | Hogar con servicio de internet | Binaria | INEC (2025b), microdato | 2022–2025 |
| Territorio y vivienda | Predictores | Área, provincia, tenencia propia | Categórica | INEC (2025b), microdato | 2022–2025 |
| Hogar y jefe | Predictores | Miembros, menores, estudiantes; sexo, edad, instrucción, ocupación y seguro del jefe | Mixta | INEC (2025b), microdato | 2022–2025 |
| Ingreso del hogar | Predictor | Logaritmo del ingreso per cápita | USD mensuales | INEC (2025b), microdato | 2022–2025 |
| Ejes de desagregación | Descriptiva | Área, quintil, sexo, etnia, provincia | Categórica | INEC (2025b) | Julio de 2025; provincia 2022–2025 |

*Nota.* Elaboración propia. Los códigos de las variables figuran en el Anexo A.

## 3.6 Técnicas e instrumentos

El proceso, de la fuente oficial a la cifra citada en el Capítulo IV, sigue seis etapas: descarga, extracción, limpieza, consolidación, análisis, y exposición y visualización. Cada etapa tiene su programa y su registro de trazabilidad; el orden de ejecución figura en la Tabla B3.

### 3.6.1 Recolección

Todos los datos son secundarios y se obtuvieron con programas automatizados: uno consume la API pública del Banco Mundial (*World Development Indicators*, nueve indicadores) y otros rastrean el portal web del INEC, que no ofrece una API equivalente. La descarga inicial reunió 46 archivos: 19 del Banco Mundial, 17 del módulo TIC del INEC (2025b), correspondientes a las publicaciones de 2017 a 2025 (sin 2021, por el cambio metodológico de la pandemia), y 10 de empleo y pobreza. La última extracción de paquetes comprimidos produjo 439 archivos sin errores.

Cada descarga genera un registro JSON con la fecha, la dirección exacta, el tamaño y el *hash* MD5 del archivo, de modo que otro investigador pueda verificar que obtuvo los mismos datos. Los archivos crudos se conservan en el repositorio (cerca de 791 MB). La cobertura efectiva de cada serie, que no siempre coincide con el rango solicitado, se fija en la Tabla B1.

**Fuentes y comparaciones complementarias.** El Capítulo IV usa además estas fuentes secundarias ya publicadas:

- Posición regional (§4.2.7): indicadores del Banco Mundial (2026) de Colombia, Perú, Bolivia, Chile y el promedio de América Latina y el Caribe, e indicadores armonizados de la CEPAL (2025a) de hogares con internet por zona y por quintil.
- Validación provincial (§4.2.6): tabulado de uso de TIC del Censo 2022 (INEC, 2023).
- Uso de internet por tipo de servicio (§4.2.8): tabulado del módulo TIC de julio (INEC, 2025b).
- Contraste de proyecciones (§4.4.5): *World Economic Outlook* del FMI (2026) y metas de conectividad 2030 de la UIT y la ONU (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022).
- Inteligencia artificial y asequibilidad (§4.7 y Anexo H): Microsoft AI Economy Institute (2026), Soto et al. (2025), el precio de un plan de suscripción (OpenAI, 2026) y la meta de asequibilidad de Broadband Commission for Sustainable Development (2018).

### 3.6.2 Procesamiento y limpieza

Los archivos crudos presentaron problemas propios de fuentes administrativas heterogéneas: codificación distinta de UTF-8, punto y coma como separador de campos, coma decimal, encabezados repartidos en varias filas y formato ancho. Programas de limpieza dedicados —uno general y otro para el Excel de pobreza— homologan la codificación, detectan el separador, reconstruyen un encabezado único y reestructuran los tabulados a formato largo (*tidy data*; Wickham, 2014), en el que cada fila es una observación, cada columna una variable y cada celda un valor (ejemplo en la Tabla C1 del Anexo C).

El resultado son cinco conjuntos analíticos —Banco Mundial, series y porcentajes TIC, empleo y pobreza— que suman 8 400 registros sin valores nulos, validados contra una muestra de cifras oficiales. A ellos se suman los conjuntos de microdatos y de comparación externa de §3.4 y §3.6.1.

### 3.6.3 Análisis

Las técnicas siguen el orden del Capítulo IV; sus hiperparámetros figuran en la Tabla D1 del Anexo D.

#### Descriptivo y de tendencias (§4.1)

Para cada serie se calcula la tasa de crecimiento anual compuesta, CAGR = (*V*final / *V*inicial)^(1/*n*) − 1, donde *n* es el número de años entre ambos puntos, y la variación absoluta por período. La tendencia se estima con una regresión lineal simple del valor sobre el tiempo, de la que se reportan la pendiente anual, el R² y el valor *p*.

#### Diagnóstico de brechas y validación territorial (§4.2)

Los indicadores TIC se desagregan por área, quintil, sexo, instrucción y etnia; la brecha es la diferencia en puntos porcentuales entre dos grupos. Las estimaciones provinciales reagregan los microdatos con el factor de expansión y se evalúan con el criterio de estabilidad de §3.4.

Se contrastan con el porcentaje de hogares con internet fijo del Censo 2022 (INEC, 2023), calculado como Sí/(Sí + No) sin ponderación adicional, por ser un conteo censal. Se reportan el error absoluto medio, el sesgo medio y la correlación de Pearson entre provincias. En las estimaciones inestables se compara además el nivel censal con la estimación sin el sector dominante.

Esa comparación verifica la plausibilidad del nivel y no es una validación estricta. Difieren la fecha de referencia (el censo se levantó entre noviembre de 2022 y 2023; la encuesta, en julio) y la definición (el censo registra internet fijo; la encuesta, acceso del hogar, que puede incluir el acceso solo móvil).

La comparación regional contrasta valores ya publicados, sin reprocesar microdatos de otros países. El uso por tipo de servicio se toma del tabulado oficial, que registra la primera opción declarada.

#### Correlación y regresión múltiple (§4.3)

La asociación entre el uso de internet y cada factor socioeconómico se mide con el coeficiente de Pearson, que capta la asociación lineal, y con el de Spearman, que capta la monótona y es robusto a valores atípicos. Cada correlación usa los años con dato simultáneo del par de series, por lo que su *n* varía y se informa en la Tabla 9.

El modelo explicativo es una regresión lineal múltiple por mínimos cuadrados ordinarios (OLS): uso de internet = β₀ + β₁·PIB per cápita + β₂·pobreza extrema + β₃·gasto en educación, estimada sobre los años con dato simultáneo de las cuatro series. Se reportan el coeficiente, el error estándar, el valor *p* y el factor de inflación de la varianza (VIF) de cada predictor (§2.2.3), y la significancia global.

Como las series anuales comparten tendencia, el contraste se acompaña de pruebas de robustez (§4.3.2). Estas incluyen el modelo con el año como regresor, las correlaciones y el modelo en primeras diferencias, el diagnóstico de influencia (distancia de Cook y apalancamiento) y la estimación sin el año 2000.

**Hipótesis del plano agregado.** Se contrasta Hi1 frente a H01 (§1.5) con un nivel de significancia α = 0,05. Hi1 se valora con las correlaciones y el modelo múltiple de §4.3. H01 se rechaza para un factor cuando su asociación es significativa (*p* < 0,05), lo que respaldaría Hi1 sin demostrar causalidad.

#### Pronóstico y contraste externo (§4.4)

El método central es el suavizado exponencial doble de Holt, apropiado para series anuales, cortas y con tendencia, pero sin estacionalidad (§2.2.3); sus parámetros se estiman minimizando la suma de cuadrados de los errores de predicción a un paso. Lo acompañan dos contrastes. El primero es la regresión lineal simple sobre el tiempo, con intervalos de predicción al 80 % y al 95 % según Draper y Smith (1998), de los que salen los escenarios optimista y pesimista. El segundo es un modelo ARIMA cuyo orden se elige por el criterio de información de Akaike (AIC) entre cuatro candidatos.

Como los candidatos tienen órdenes de diferenciación distintos, sus AIC no son estrictamente comparables (Hyndman & Athanasopoulos, 2021). Por ello la elección entre métodos se basa en el MAPE fuera de muestra, y §4.4.1 incluye una sensibilidad con la diferenciación fijada mediante la prueba KPSS. Holt y ARIMA tratan 2020 y 2022 como años consecutivos, porque la serie TIC carece de 2021; §4.4.1 evalúa ese supuesto. Una media móvil de ventana 3 sirve solo como verificación de cordura y referente mínimo.

Los cuatro métodos se validan con *backtesting*. Se retienen los dos últimos años observados, se reentrena cada modelo sin ellos y se comparan las proyecciones con el valor real mediante el error absoluto medio (MAE) y el error porcentual absoluto medio (MAPE). El método de menor MAPE se recomienda para cada serie y sobre él se construyen tres escenarios —tendencial, optimista y pesimista— con un horizonte de uno a quince años. Para la brecha urbano-rural se estima el año en que la tendencia lineal cruzaría cero.

La proyección del PIB per cápita se contrasta con el *World Economic Outlook* del FMI de abril de 2026. Las de uso y acceso a internet se contrastan con las metas de conectividad universal a 2030 de la UIT y la ONU (umbral del 95 %). Se distingue el contraste de plausibilidad (pronóstico frente a pronóstico) de la valoración normativa (pronóstico frente a meta).

#### Modelos a nivel de hogar (§4.5 y §4.6)

El modelo predictivo estima la probabilidad de que un hogar tenga internet a partir de características exclusivamente socioeconómicas del hogar y de su jefe. Se excluye el equipamiento tecnológico, porque forma parte del mismo constructo que la variable objetivo y produciría fuga de información.

Se comparan una regresión logística penalizada (Hosmer et al., 2013) y un bosque aleatorio (Breiman, 2001), con partición de 75 % para entrenamiento y 25 % para prueba, estratificada, con semilla fija y ponderada por el factor de expansión. La regresión logística no produce errores estándar, de modo que sus coeficientes describen asociaciones y no permiten contrastar hipótesis. Las categorías de referencia son área rural, jefe hombre e instrucción «Ninguno».

Se reportan el AUC, la exactitud, la precisión, la sensibilidad, la especificidad, el F1, la exactitud balanceada, la tasa sin información (exactitud de predecir siempre la clase mayoritaria) y la matriz de confusión. Se informan los coeficientes estandarizados y los *odds ratios*; del bosque, la importancia por reducción media de impureza, que tiende a favorecer a las variables continuas (Strobl et al., 2007), sin calcular la importancia por permutación.

La discriminación por ola se resume con la media y el intervalo percentil del AUC en 30 particiones estratificadas y, en 2025, con una validación cruzada de cinco pliegues agrupada por sector. La calibración se examina por perfiles y por deciles de probabilidad, con el puntaje de Brier. El modelo se reentrena en cada ola (2022–2025) para examinar la estabilidad de los determinantes.

**Hipótesis del plano de los hogares.** Hi2 se valora frente a H02 (§1.5) por el signo y la estabilidad de los coeficientes en las cuatro olas (§4.5) y por los intervalos del 95 % de la descomposición de §4.8. No se aplica una prueba de significancia por coeficiente, porque la regresión logística penalizada no ofrece errores estándar.

**Tipología territorial.** Un agrupamiento K-means (MacQueen, 1967) clasifica las 24 provincias según cuatro rasgos estandarizados: acceso total, acceso rural, brecha urbano-rural interna y variación 2022–2025. El número de grupos, entre 2 y 5, maximiza el coeficiente de silueta (Rousseeuw, 1987).

#### Descomposición no lineal de la brecha (§4.8)

La descomposición de Fairlie (2005) extiende la de Blinder (1973) y Oaxaca (1973) a resultados binarios. Se aplica al acceso a internet del hogar, comparando urbano frente a rural y quintil 5 frente a quintil 1 de ingreso per cápita (cortes ponderados por año). Se estima en cada ola 2022–2025 y en la muestra agrupada con efectos fijos de año.

Se ajusta un logit ponderado con el logaritmo del ingreso per cápita, la instrucción, la edad y su cuadrado, el sexo, la ocupación y el seguro del jefe, el tamaño del hogar, el número de menores, los estudiantes y la tenencia de la vivienda. No se incluyen el área ni la provincia. La parte explicada se calcula con coeficientes agrupados, sustituyendo secuencialmente las variables de un grupo por las del otro. Los hogares se emparejan por rango de probabilidad predicha y se promedian 1 000 ordenamientos aleatorios. La no explicada es el resto de la brecha.

Los intervalos del 95 % son percentiles de un *bootstrap* de 1 000 réplicas por conglomerados (sector = ciudad más conglomerado). La sensibilidad se evalúa con otros ordenamientos de grupos, sin las provincias-año inestables y con los coeficientes de cada grupo, y se valida con la descomposición lineal de Oaxaca-Blinder. Describe asociaciones y no identifica efectos causales.

#### Análisis complementarios (§4.7)

La posición regional en inteligencia artificial compara cifras de fuentes secundarias, ninguna proveniente de encuestas de hogares. La asequibilidad (Anexo H) es un cálculo de escenario: el precio mensual de una suscripción entre el ingreso per cápita mensual medio de cada quintil, con supuestos de 20 y 5 USD.

### 3.6.4 Herramientas

El análisis se programó en Python (3.12 o superior; verificado con la 3.14.6): pandas para los datos, SciPy para las pruebas y la regresión simple, statsmodels para OLS, el VIF, Holt y ARIMA, y scikit-learn para la regresión logística, el bosque aleatorio y K-means (Pedregosa et al., 2011). Esas bibliotecas sostienen tres servicios —análisis, pronóstico y aprendizaje automático— que una API REST en FastAPI expone bajo arquitectura limpia (§3.10).

Un tablero en React consume la API y presenta ocho vistas analíticas y un modo de defensa (§3.8), con mapas coropléticos provinciales sobre los límites de geoBoundaries (Runfola et al., 2020). Se limita a las vistas que sostienen los cuatro objetivos, en línea con el carácter instrumental del artefacto. Las versiones exactas se registran en la Tabla E4 del Anexo E.

## 3.7 Consideraciones metodológicas y éticas

Los datos son oficiales y de acceso libre, con licencia CC BY 4.0, y se respeta la atribución. No se recolectó información directa de personas: no aplica consentimiento informado ni existen riesgos de identificación individual, pues las cifras son agregados publicados o reagregados de microdatos anonimizados por el INEC.

El quiebre metodológico de la ENEMDU en 2020–2021 obliga a interpretar con cautela las comparaciones que involucren ese período; no hay dato TIC de 2021. La pobreza por ingresos del INEC (línea nacional) no es comparable con la del Banco Mundial (2,15 USD diarios en PPA), por lo que se usan como perspectivas complementarias.

Por el rezago de publicación del Banco Mundial, el Capítulo IV señala el año de corte de cada cifra. La asociación estadística no se interpreta como causalidad (§2.2.3).

**Reproducibilidad.** La descarga, la limpieza, el análisis y las figuras se ejecutan con programas versionados del repositorio, que conserva también los datos crudos y los registros de descarga, de modo que el procesamiento puede repetirse sin nuevas descargas. No existe un programa maestro: el orden de ejecución se deriva de las dependencias entre entradas y salidas (Tabla B3).

El archivo de requisitos de Python fija solo versiones mínimas y no hay archivo de bloqueo; las versiones instaladas en la verificación se registran en la Tabla E4. Las semillas son fijas: 42 en los modelos de aprendizaje automático y 20260515 en la descomposición de Fairlie. Las API del Banco Mundial, del FMI y de la CEPAL pueden devolver valores revisados, y no se verificó la reproducción con otras versiones de las bibliotecas.

## 3.8 Descripción de la propuesta

La propuesta es un **sistema de analítica de datos sobre la brecha digital del Ecuador**, compuesto por una **API REST**, que ejecuta el análisis y la predicción sobre los datos oficiales procesados, y un **tablero web interactivo** que consume esa API y presenta los resultados. Atiende el problema de información de §1.2: los datos del INEC y del Banco Mundial están dispersos en fuentes y formatos heterogéneos que impiden correlacionarlos. El sistema los reúne y calcula series históricas, desagregaciones, correlaciones y proyecciones sobre un mismo conjunto de datos validado, que conserva la referencia a su origen. Se dirige a investigadores, estudiantes y tomadores de decisión, como el MINTEL.

El tablero expone ocho vistas analíticas y un modo de defensa. **Narrativa** expone la investigación desde el problema hasta la conclusión, con cada sección encabezada por su hallazgo y con las cifras leídas desde la API, y **Detalles** ofrece tarjetas expandibles con el gráfico completo, la desagregación y la fuente de cada indicador. **Brechas** desagrega el acceso por área, quintil y etnia; **Correlaciones** explora la asociación entre pares de indicadores; **Tendencias** cruza pobreza y empleo con el acceso a internet; **Provincias** presenta el mapa y el *ranking* de las 24 provincias; **Proyecciones** muestra pronósticos, validación, modelo explicativo y contraste externo; y **Modelo IA** presenta el modelo predictivo del hogar, el simulador y la tipología territorial. El modo de defensa es una presentación con cifras en vivo.

La interfaz es bilingüe (español e inglés) y ofrece tema claro y oscuro. Dos páginas exploratorias del código, un comparativo de fuentes y un visor de microdatos, no están enlazadas a ninguna ruta.

Cada objetivo tiene una representación operativa: la evolución histórica (OE1) en Tendencias; el diagnóstico actual (OE2) en Brechas y Provincias; la relación socioeconómica (OE3) en Correlaciones y Modelo IA; y la proyección (OE4) en Proyecciones. La correspondencia completa con las rutas de la API y los servicios está en la Tabla E1 del Anexo E.

### 3.8.1 Simulador de hogar de la vista Modelo IA

El simulador devuelve la probabilidad predicha de acceso a internet de un hogar hipotético. Opera sobre la regresión logística penalizada de la ola 2025 (8 526 hogares, 37 predictores y AUC de 0,795 en la partición de prueba), la misma de §4.5. El usuario fija el ingreso per cápita, la instrucción, la edad y el sexo del jefe, su ocupación y afiliación a un seguro, el número de miembros y de menores, si alguien estudia, la tenencia de la vivienda, el área y la provincia. La respuesta incluye la probabilidad del hogar, la línea base nacional de la ola (71,4 %) y la diferencia en puntos porcentuales.

Se expone mediante dos servicios de la API: uno entrega los valores por defecto, los rangos observados, las categorías, las provincias y los perfiles predefinidos, y otro valida el perfil y devuelve la probabilidad (Tabla E1). Cuatro decisiones acotan su alcance:

1. El modelo no se reentrena en cada consulta: se ajusta una vez por ola y se conserva en memoria.
2. Los valores numéricos se recortan al rango observado, y el número de menores no puede exceder el de miembros, para no extrapolar más allá de los datos.
3. Los perfiles predefinidos se derivan de los datos —mediana y moda ponderadas— y se descartan si el grupo tiene menos de 30 hogares; el perfil rural amazónico excluye las provincias inestables (§3.4), que también se señalan en el selector.
4. La interfaz advierte que el resultado es asociativo y no causal.

Por ello ilustra las asociaciones del modelo y no es un instrumento de decisión sobre hogares individuales (§4.9.5).

### 3.8.2 Requisitos del sistema

Los requisitos se derivaron de lo que el sistema hace. La Tabla 2 los vincula con objetivos, vistas y grupos de la API.

> **Tabla 2.** *Requisitos funcionales y no funcionales del sistema.*

| Código | Requisito | Objetivo | Vista | Grupo de la API |
|---|---|---|---|---|
| RF1 | Presentar la evolución de los indicadores TIC y su cruce con pobreza y empleo | OE1 | Tendencias; Narrativa | Análisis; TIC |
| RF2 | Desagregar el acceso por área, quintil, sexo, instrucción y etnia, y compararlo con la región | OE2 | Brechas; Detalles | Análisis; Banco Mundial |
| RF3 | Estimar el acceso por provincia y marcar las estimaciones inestables | OE2 | Provincias | Análisis |
| RF4 | Agrupar las provincias en una tipología de brecha | OE2 | Modelo IA | Aprendizaje automático |
| RF5 | Medir la correlación entre el uso de internet y los factores socioeconómicos | OE3 | Correlaciones | Análisis |
| RF6 | Estimar la regresión múltiple del uso de internet, con VIF | OE3 | Proyecciones | Análisis |
| RF7 | Entrenar y evaluar el modelo de acceso del hogar, por ola | OE3 | Modelo IA | Aprendizaje automático |
| RF8 | Simular la probabilidad de acceso de un hogar hipotético | OE3 | Modelo IA | Aprendizaje automático |
| RF9 | Proyectar las series con tres métodos, validación y escenarios | OE4 | Proyecciones | Predicción |
| RF10 | Estimar el cierre de la brecha urbano-rural y contrastarla con el FMI y la UIT | OE4 | Proyecciones | Predicción |
| RNF1 | Reproducibilidad: programas versionados, registros con *hash*, semillas fijas | OE1–OE4 | — | — |
| RNF2 | Tiempo de respuesta: menos de 20 ms por consulta analítica; 1,7 s de carga inicial; 0,3 a 0,9 s en el primer cálculo de aprendizaje automático | OE1–OE4 | — | — |
| RNF3 | Portabilidad: Python 3.12 o superior y Node.js 18 o superior, sin base de datos | OE1–OE4 | — | — |
| RNF4 | Mantenibilidad: capas separadas y 103 pruebas del *backend* | OE1–OE4 | — | — |
| RNF5 | Accesibilidad: objetivo WCAG 2.2 AA; auditoría automatizada de 238 estados sin fallos | OE1–OE4 | Todas | — |

*Nota.* Elaboración propia. Los tiempos de RNF2 son mediciones propias con el cliente de pruebas de FastAPI, sin red, con tres repeticiones por consulta en un equipo de desarrollo. La auditoría de RNF5 no es una certificación de conformidad (§3.12).

## 3.9 Determinación de recursos

- **Recursos humanos.** El equipo de titulación y el tutor asignado.
- **Recursos de datos.** Los tabulados y microdatos de la ENEMDU (INEC) y los *World Development Indicators* (Banco Mundial), bajo licencia abierta con atribución (§3.6.1); un conjunto de 34 766 hogares construido para el aprendizaje automático; y las proyecciones del FMI como referencia externa.
- **Recursos tecnológicos.** Python con pandas, SciPy, statsmodels y scikit-learn; FastAPI, Uvicorn y Pydantic para la API; pytest y httpx para las pruebas; React 19 con Vite, Recharts, react-router-dom y lucide-react para el tablero; y Playwright y axe-core para las auditorías de accesibilidad. Todo es de código abierto.
- **Recursos de hardware.** Un equipo de desarrollo estándar: los archivos procesados que consume la API ocupan unos 10 MB y se cargan en memoria.

### 3.9.1 Decisiones tecnológicas

**FastAPI como *framework* de la API.** El sistema solo necesita servir resultados como API REST. Django, considerado como alternativa, es un *framework* completo con ORM, plantillas, autenticación y administración, y habría añadido complejidad innecesaria. FastAPI es más ligero, genera documentación automática (OpenAPI) y valida los tipos de los parámetros de forma nativa.

**React y Recharts para el tablero.** El repositorio no documenta una comparación con otras bibliotecas. Se eligió React por su ecosistema de visualización y Recharts porque ofrece, integrados con React, los gráficos de líneas, áreas (bandas de escenarios) y barras que el tablero necesita.

**Archivos CSV en memoria, sin base de datos.** Los archivos procesados son pocos y pequeños, y la API es de solo lectura; una base de datos relacional habría añadido instalación, configuración y migraciones sin beneficio real. Pandas ofrece operaciones vectorizadas de filtrado y agrupación que, con Python puro, exigirían más código y serían más lentas. Si el volumen creciera o se requiriera escritura concurrente, bastaría una nueva implementación del repositorio de datos, sin tocar los servicios.

**Arquitectura limpia.** El patrón (Martin, 2017) separa la lógica de análisis de los detalles del *framework* y del almacenamiento. La documentación del repositorio registra cuatro razones: independencia del *framework* y de la fuente de datos, prueba aislada de cada capa y facilidad para ubicar cada funcionalidad. No registra una arquitectura alternativa evaluada.

## 3.10 Arquitectura de la propuesta

La Figura 1 resume el flujo de datos y de pronóstico, no la arquitectura de software (§3.10.1). Se lee en cinco bloques. El primero es el *pipeline* de §3.6.1 y §3.6.2. El segundo es el núcleo de pronóstico, con Holt como método central y la regresión lineal y ARIMA como contrastes (§3.6.3). El tercero es el *backtesting*, que calcula el MAE y el MAPE de cada método y devuelve el recomendado por serie; de él sale la Tabla 12. El cuarto construye la proyección y los escenarios, estima el cierre de la brecha urbano-rural y la contrasta con el FMI y la meta 2030 de la UIT. El quinto expone todo en la API y el tablero.

Ningún bloque produce una cifra que no provenga del anterior. Esa dependencia unidireccional es la cadena de trazabilidad: cada proyección del Capítulo IV puede rastrearse hasta su método, su validación y su vista.

> **Figura 1.** *Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero.*

![Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero](figuras/figura1_propuesta.png)

*Nota.* MAE = error absoluto medio; MAPE = error porcentual absoluto medio; OLS = mínimos cuadrados ordinarios; FMI = Fondo Monetario Internacional; UIT = Unión Internacional de Telecomunicaciones. Elaboración propia.

### 3.10.1 Arquitectura de software por capas

El *backend* sigue la arquitectura limpia (Martin, 2017) en cinco elementos que corresponden a las carpetas del código (esquema en el Anexo E). Las dependencias apuntan hacia el interior: los servicios no conocen el *framework* web ni el formato de almacenamiento.

La **capa de dominio** define las entidades del problema —indicador, serie, brecha digital, resultado de correlación e indicador clave— como modelos con validación de tipos. La **capa de casos de uso** contiene la lógica de negocio en tres servicios (análisis, pronóstico y aprendizaje automático) y define el puerto de lectura de datos, el contrato que esos servicios esperan. La **capa de infraestructura** implementa ese puerto con un repositorio que carga los archivos procesados en memoria al iniciar. La **capa de presentación** publica los servicios como API REST con documentación automática. El **punto de composición**, el programa principal, instancia las dependencias concretas y las inyecta. Esa separación permite probar los servicios sin levantar un servidor (§3.12).

### 3.10.2 Despliegue y seguridad

El sistema se ejecuta en un solo equipo y la API no maneja credenciales ni almacena datos personales.

Los orígenes que CORS permite se leen de una variable de entorno, con los del servidor local por defecto; el servicio no arranca si la lista contiene un comodín o un origen sin esquema HTTP o HTTPS, y no se admiten credenciales. Solo se permiten consultas de lectura y la simulación. Los filtros de texto se interpretan de forma literal y con longitud máxima, y las entradas del simulador se validan por tipo y categoría. La extracción de paquetes comprimidos rechaza rutas fuera del destino, enlaces simbólicos y paquetes que excedan los límites de cantidad, tamaño o compresión. La Tabla E2 relaciona estas medidas con sus pruebas.

La política de seguridad del repositorio fija como condiciones previas a una publicación en Internet el uso de HTTPS tras un proxy inverso, límites de frecuencia y revisión de registros; no están implementadas.

### 3.10.3 Alcance y límites del sistema

El sistema es un artefacto de investigación reproducible, no una plataforma institucional. No cuenta con autenticación, gestión de varios usuarios ni actualización programada: los datos se renuevan volviendo a ejecutar los programas de descarga y limpieza.

La separación en capas se aprovecha solo en parte: las entidades del dominio están definidas, pero ningún servicio las importa, pues operan sobre tablas y devuelven estructuras básicas, y la capa de presentación lee directamente el puerto de datos en consultas simples de catálogo. El simulador y los modelos describen asociaciones y no son instrumentos de decisión sobre hogares individuales (§3.8.1). Estos límites se retoman como trabajo futuro (§4.9.5 y §5.4).

## 3.11 Etapas de acción para el desarrollo de la propuesta

El Capítulo II previó un enfoque iterativo e incremental (Pressman & Maxim, 2015). El historial del repositorio, con 112 confirmaciones entre el 9 de abril y el 9 de noviembre de 2026, permite reconstruir cinco incrementos, resumidos con su período, producto y evidencia en la Tabla E3 del Anexo E. Los primeros construyeron el flujo de datos y los servicios de análisis y pronóstico; el segundo añadió el aprendizaje automático y el mapa provincial; el tercero amplió la comparación de modelos y la interfaz bilingüe; el cuarto se dedicó a la accesibilidad y la seguridad; y el quinto, a la profundización analítica, el simulador y la presentación. La agrupación es una reconstrucción posterior por tema y período: el historial no distingue iteraciones formales ni registra requisitos previos.

## 3.12 Validación funcional de la propuesta

Al no tratarse de un despliegue con usuarios finales, la propuesta se validó —conforme a la guía de titulación— mediante pruebas de funcionalidad en tres niveles.

**Verificación automatizada.** La suite del *backend* consta de 103 pruebas en seis archivos, todas aprobadas en la última ejecución: 27 del servicio de análisis, 12 del de pronóstico, 20 del de aprendizaje automático y del contraste externo, 36 de la API de extremo a extremo, 6 de la extracción segura de paquetes y 2 de la validación de completitud de los datos. El *frontend* suma 13 pruebas de los catálogos de traducción, también aprobadas. Las pruebas usan los datos reales y las mismas dependencias que ensambla el punto de entrada, y verifican la estructura y la consistencia de las salidas, el cálculo sobre series de resultado conocido, el rechazo de entradas inválidas y la reproducibilidad del modelo (Tabla E2).

No fijan los errores de pronóstico de la Tabla 12 ni las cifras de desempeño de los modelos: solo exigen que el AUC supere 0,65. La correspondencia con el Capítulo IV se comprobó consultando los servicios, no mediante la suite.

**Integración y accesibilidad.** El *build* de producción del *frontend* con Vite se genera sin errores. Una auditoría automatizada con Playwright y axe-core, documentada en el repositorio con fecha 26 de septiembre de 2026, recorrió 238 estados de páginas y controles sin fallos frente al objetivo WCAG 2.2 AA; no equivale a una certificación de conformidad ni incluyó lectores de pantalla.

**Evidencia de funcionamiento.** El Anexo G presenta capturas de las vistas con cifras del Capítulo IV: *r* = 0,927 (Correlaciones), R² = 0,862 (Proyecciones) y AUC = 0,795 (Modelo IA).

No se realizó una evaluación de usabilidad con usuarios. En conjunto, los tres niveles muestran que el sistema integra las fuentes, ejecuta el análisis sobre los datos reales y permite verificar el Capítulo IV sin repetir a mano la integración; no acreditan su usabilidad ni su idoneidad para uso institucional (§3.10.3).
