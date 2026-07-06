# Capítulo V — Marco Propositivo (Elaboración de la propuesta)

En coherencia con la modalidad de proyecto integrador, la investigación no concluye en el
análisis estadístico de los capítulos anteriores, sino que se materializa en un producto
tecnológico funcional. Este capítulo describe esa propuesta: qué es y qué problema resuelve
(§5.1), los recursos con que se construyó (§5.2), las etapas y la metodología de su desarrollo
(§5.3) y la presentación y validación de sus resultados (§5.4). El producto no sustituye a las
fuentes oficiales ni a los resultados del Capítulo IV; su aporte consiste en integrarlos en un
flujo reproducible de descarga, limpieza, análisis, predicción y visualización, de modo que
cada cifra citada en la tesis pueda ubicarse en una fuente, un script, un *endpoint* y una vista.

## 5.1 Descripción de la propuesta

La propuesta es un **sistema de analítica de datos sobre la brecha digital del Ecuador**,
compuesto por dos aplicaciones que operan de forma integrada: una **interfaz de programación de
aplicaciones (API) REST** que ejecuta la lógica de análisis y predicción sobre los datos
oficiales procesados, y un **tablero web interactivo (dashboard)** que consume esa API y presenta
los resultados en visualizaciones consultables. El sistema resuelve el problema de información
planteado en §1.1: la dispersión de los datos del INEC y del Banco Mundial en fuentes y formatos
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

## 5.2 Determinación de recursos

El desarrollo de la propuesta empleó los siguientes recursos:

- **Recursos humanos.** El equipo de titulación en su rol de análisis de datos y desarrollo de
  software (diseño de la arquitectura, implementación del *pipeline* de datos, de los servicios
  de análisis y del *frontend*), con el acompañamiento del tutor asignado.
- **Recursos de datos.** Fuentes oficiales de acceso libre: los tabulados y microdatos del
  módulo TIC y de los módulos de empleo y pobreza de la ENEMDU (INEC) y los *World Development
  Indicators* del Banco Mundial (§3.6.1), bajo licencia abierta con atribución. Para el módulo de
  aprendizaje automático se construyó adicionalmente un conjunto de 34 766 hogares a partir de los
  microdatos ENEMDU-TIC 2022–2025 y se incorporaron las proyecciones del *World Economic Outlook*
  del Fondo Monetario Internacional como referencia de validación externa (§4.4.3, §4.5).
- **Recursos tecnológicos (software).** Python 3.12 con las bibliotecas pandas, SciPy y
  statsmodels para el procesamiento y el análisis estadístico; scikit-learn para los modelos de
  aprendizaje automático (regresión logística, bosque aleatorio y K-means); FastAPI y Uvicorn
  para la API REST; Pydantic para la validación de datos; pytest y httpx para las pruebas; y
  React 19 con Vite, Recharts, react-router-dom y lucide-react para el *dashboard*. Todo el
  ecosistema es de código abierto y sin costo de licencia.
- **Recursos de hardware.** Un equipo de desarrollo estándar; el sistema no requiere
  infraestructura especializada, pues los datos procesados (cerca de 8.600 registros en siete
  archivos CSV) se mantienen en memoria sin necesidad de una base de datos (§5.3).

## 5.3 Etapas de acción para el desarrollo de la propuesta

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

## 5.4 Presentación y análisis de resultados del producto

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
retoman como líneas de trabajo futuro (Capítulo VI, §6.1.5).
