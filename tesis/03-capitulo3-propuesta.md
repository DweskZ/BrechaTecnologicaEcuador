# Capítulo III — Propuesta

Este capítulo expone la propuesta del trabajo de titulación en sus dos componentes inseparables.
El primero es el **diseño metodológico** con el que se produce la evidencia: enfoque, tipo y
alcance, diseño, población y muestra, operacionalización de variables y técnicas de recolección y
análisis (§3.1–§3.7). El segundo es el **artefacto tecnológico** que materializa ese diseño y lo
hace reproducible: un sistema de analítica compuesto por una API y un tablero, del que se
describen su propósito (§3.8), sus recursos (§3.9), su arquitectura (§3.10), sus etapas de
desarrollo (§3.11) y su validación funcional (§3.12). En coherencia con la modalidad de proyecto
integrador, la investigación no concluye en el análisis estadístico: el artefacto no sustituye a
las fuentes oficiales ni a los resultados del Capítulo IV, pero encadena descarga, limpieza,
análisis, predicción y visualización en un flujo trazable, de modo que cada cifra citada en la
tesis pueda ubicarse en una fuente, un script, un *endpoint* y una vista.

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
como se documenta en el diccionario de variables (Anexo A). Omitir el factor de expansión al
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
los resultados en visualizaciones consultables. El sistema resuelve el problema de información
planteado en §1.2: la dispersión de los datos del INEC y del Banco Mundial en fuentes y formatos
heterogéneos que impiden su correlación directa. Frente a ese problema, el producto ofrece un
punto único donde las series históricas, las desagregaciones sociales y territoriales, las
correlaciones socioeconómicas y las proyecciones se calculan a partir de un mismo conjunto de
datos validado y se exponen de forma trazable.

El sistema se dirige a tres tipos de usuario: investigadores y estudiantes que necesitan
reproducir o extender el diagnóstico, y tomadores de decisión (por ejemplo, del MINTEL) que
requieren un panorama focalizado de la brecha para priorizar intervenciones. Cada uno de los
cuatro objetivos específicos del estudio tiene una representación operativa dentro del sistema:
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
  del Fondo Monetario Internacional como referencia de validación externa (§4.4.5, §4.5).
- **Recursos tecnológicos (software).** Python 3.12 con las bibliotecas pandas, SciPy y
  statsmodels para el procesamiento y el análisis estadístico; scikit-learn para los modelos de
  aprendizaje automático (regresión logística, bosque aleatorio y K-means); FastAPI y Uvicorn
  para la API REST; Pydantic para la validación de datos; pytest y httpx para las pruebas; y
  React 19 con Vite, Recharts, react-router-dom y lucide-react para el *dashboard*. Todo el
  ecosistema es de código abierto y sin costo de licencia.
- **Recursos de hardware.** Un equipo de desarrollo estándar; el sistema no requiere
  infraestructura especializada, pues los datos procesados (cerca de 8.600 registros en siete
  archivos CSV) se mantienen en memoria sin necesidad de una base de datos (§3.11).

## 3.10 Arquitectura de la propuesta

La arquitectura encadena cinco bloques: el *pipeline* de datos que descarga y normaliza las
fuentes oficiales (§3.6.1, §3.6.2); el núcleo de pronóstico, donde el suavizado exponencial doble
de Holt opera como método central y la regresión lineal (OLS) y ARIMA como contrastes (§3.6.3); la
validación por *backtesting* que selecciona el método por serie según su MAPE; la generación de la
proyección y de los escenarios tendencial, optimista y pesimista; y, finalmente, la exposición de
los resultados a través de la API REST y de las siete vistas del tablero. La Figura 1 representa
esa cadena de forma unificada.


> **Figura 1.** *Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero.*

![Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero](figuras/figura1_propuesta.png)

*Nota.* El diagrama encadena cinco bloques: (1) *pipeline* de datos, con la descarga desde la API del Banco Mundial y el portal del INEC, la limpieza y la consolidación en los datasets analíticos de `data/processed/`; (2) núcleo de pronóstico, donde el suavizado exponencial doble de Holt opera como método central y la regresión lineal (OLS) y ARIMA se ajustan en paralelo sobre la misma serie como algoritmos de contraste, mientras que la media móvil de ventana 3 figura como verificación de cordura y no como contraste; (3) validación por *backtesting* con retención de los dos últimos años y cálculo de MAE y MAPE, de donde sale el método recomendado por serie; (4) proyección y escenarios tendencial, optimista y pesimista, más la estimación del cierre de la brecha urbano-rural y el contraste con las proyecciones del FMI y la meta de conectividad 2030 de la UIT; y (5) exposición de resultados en la API REST y en las siete vistas del tablero. Las Figuras 2 a 8 de este documento son salidas analíticas del sistema (tendencias, brechas, proyección, curva ROC, determinantes y mapa de perfiles) y no sustituyen este diagrama de arquitectura. Elaboración propia; el diagrama se regenera con `data/scripts/generar_figura_propuesta.py` y su fuente editable en Mermaid está en `tesis/figuras/figura1_propuesta.mmd`.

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
   validación externa contra el FMI y las metas UIT); y `MLService` (modelo de acceso por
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
las mismas dependencias que ensambla el punto de entrada del sistema. Las pruebas confirman que
las cifras que el producto entrega (correlaciones, brechas, tendencias, proyecciones) coinciden
con los valores reportados en el Capítulo IV.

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

En conjunto, estos experimentos evidencian que el producto cumple su finalidad: no es un
complemento decorativo del documento, sino la implementación que operacionaliza el método de
integración, análisis y visualización de datos y que permite verificar de manera independiente
los resultados de la investigación. Sus límites —ausencia de autenticación, de gestión
multiusuario y de actualización automática programada— son coherentes con su naturaleza de
artefacto de investigación reproducible y no de plataforma institucional en producción, y se
retoman como líneas de trabajo futuro (§4.8.5 y §5.4).
