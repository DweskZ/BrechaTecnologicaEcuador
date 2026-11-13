# Capítulo I — Introducción y planteamiento del problema

## 1.1 Introducción

La transformación digital ha situado a las tecnologías de la información y la comunicación
(TIC) en el centro del desarrollo socioeconómico contemporáneo. El acceso a internet dejó de
ser un servicio accesorio para convertirse en una condición de participación plena en la
educación, el trabajo, los servicios financieros y la vida pública. En este escenario, la
desigualdad en el acceso, el uso y la apropiación de las TIC —conocida como brecha digital—
se ha consolidado como un determinante del desarrollo y un amplificador de las desigualdades
socioeconómicas preexistentes (Hilbert, 2011; Norris, 2001).

El Ecuador ilustra esa tensión. El acceso a recursos tecnológicos ha crecido de forma sostenida,
pero de manera desigual entre áreas geográficas, niveles de ingreso, grupos étnicos y provincias,
y los datos necesarios para relacionar esa desigualdad con las condiciones socioeconómicas se
encuentran dispersos en fuentes institucionales con formatos y periodicidades distintas. El
planteamiento del problema (§1.2.1) documenta este contexto con las cifras oficiales y lo sitúa
en el marco internacional y regional.

El presente trabajo aborda ese vacío mediante un enfoque de analítica de datos aplicado a
fuentes oficiales. Su objetivo general es analizar la relación entre los factores
socioeconómicos y el acceso a recursos tecnológicos en el Ecuador, integrando datos del INEC
y del Banco Mundial en un sistema reproducible que permite caracterizar la brecha digital en
cuatro dimensiones: su evolución histórica (pasado), su estado actual y su desagregación social
y territorial (presente), su asociación estadística con los factores socioeconómicos (dimensión
explicativa) y su proyección futura (dimensión prospectiva). De este modo, el estudio describe
la brecha, la asocia con factores socioeconómicos y la proyecta, y ofrece además un instrumento
analítico —una interfaz de programación de aplicaciones (API) y un tablero interactivo con ocho
vistas analíticas— para su exploración por parte de investigadores, estudiantes y
tomadores de decisión.

En esta investigación el tablero se asume como un instrumento de apoyo a la argumentación
empírica y no como un fin autónomo.

La relevancia del trabajo es teórica, práctica y social. En lo teórico, permite contrastar si los
determinantes de la brecha digital identificados por la literatura internacional y regional se
observan en el caso ecuatoriano, tanto en la trayectoria agregada como entre hogares (§1.5). En
lo práctico, entrega un sistema reproducible y un instrumento analítico reutilizable, en lugar de
un diagnóstico estático que queda desactualizado apenas se publican nuevos datos. En lo social,
identifica qué grupos —por área, quintil de ingreso, sexo, etnia y provincia— están más
excluidos digitalmente, información útil para focalizar las acciones de conectividad e inclusión
digital de la Política Pública de Transformación Digital 2025-2030 (Ministerio de
Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2025; §2.3).

El documento se organiza en cinco capítulos. El Capítulo I introduce el tema y plantea el
problema, la pregunta de investigación, los objetivos, la justificación, las hipótesis, la
delimitación y las variables del estudio. El Capítulo II desarrolla el marco teórico, revisando
los antecedentes internacionales, regionales y nacionales, las bases teóricas y el marco legal y
de política pública. El Capítulo III expone la propuesta: el diseño metodológico de la
investigación y, sobre él, el sistema de analítica construido —su descripción, su arquitectura,
sus recursos, sus etapas de desarrollo y su validación funcional—. El Capítulo IV presenta y
analiza los resultados organizados según los cuatro objetivos específicos —complementados con un
modelo predictivo a nivel de hogar, una tipología territorial, una validación de las estimaciones
provinciales con el Censo 2022, un análisis de escenarios de asequibilidad de la inteligencia
artificial y una descomposición de la brecha— y los discute a la luz del marco teórico. El
Capítulo V expone las conclusiones ancladas al cumplimiento de cada objetivo, las limitaciones
del estudio, las recomendaciones y las líneas de investigación futura. Finalmente se incluyen las
referencias bibliográficas y los anexos que documentan las fuentes, el procesamiento de datos y
la arquitectura del sistema desarrollado.

## 1.2 Planteamiento y formulación del problema

### 1.2.1 Planteamiento del problema (análisis macro, meso y micro)

**Nivel macro (contexto global).** A escala global, la evidencia comparativa converge: desde los
primeros estudios entre países (Norris, 2001; Chinn & Fairlie, 2007) hasta los más recientes
(Močnik & Širec, 2010; Vicente & López, 2011; Cruz-Jesus et al., 2016), el ingreso, la
educación, la infraestructura y el área de residencia se asocian de forma sistemática con el
acceso a las TIC. La brecha digital, además, no se cierra de manera automática con la expansión
de la conectividad, sino que tiende a reproducir en el plano tecnológico las divisiones de
ingreso, educación y territorio (van Dijk, 2020; §2.1, §2.2). Por ello no es un fenómeno
tecnológico autónomo, sino uno estrechamente asociado a desigualdades socioeconómicas previas.

**Nivel meso (América Latina y el Caribe).** América Latina no es ajena a este patrón. La
Comisión Económica para América Latina y el Caribe (CEPAL, 2025b) reporta que, dentro de los países
de la región, las brechas de acceso por ingreso y por área geográfica superan en algunos casos los
30 puntos porcentuales, y que el Ecuador tiene el valor más bajo de nueve países en habilidades
digitales básicas (24 %, frente a un promedio de 45 %, en 2023), lo que sitúa el caso ecuatoriano dentro de un problema estructural compartido y no como una anomalía
aislada (§2.1.2).

**Nivel micro (Ecuador).** En el Ecuador, el acceso a internet ha crecido de forma sostenida pero
desigual. En 2025, el 71,3 % de los hogares disponía de acceso y el 80,1 % de las personas lo
utilizaba (Instituto Nacional de Estadística y Censos [INEC], 2025b), frente al 32,4 % de los
hogares y el 45,6 % de las personas en 2014: un avance de once años que, sin embargo, convive con
desigualdades pronunciadas. En 2025, mientras el 76,6 % de los hogares urbanos disponía de acceso
a internet, en el área rural la cifra descendía al 58,7 %, una diferencia de 17,9 puntos
porcentuales (INEC, 2025b), y persisten distancias según el nivel de ingreso y la pertenencia
étnica. Simultáneamente, siguen presentes factores socioeconómicos como la pobreza por ingresos
—cuya incidencia nacional fue del 21,4 % en diciembre de 2025 (INEC, 2025a)— y una tasa de
desempleo del 2,6 % que convive con niveles altos de subempleo, que limitarían la capacidad de
los hogares para adquirir dispositivos y contratar servicios de conectividad.

A esto se suma una dimensión territorial poco explorada. La desagregación por provincia (§4.2.5)
muestra que, en 2025, el acceso de los hogares osciló en un rango de 30,9 puntos porcentuales
entre las provincias extremas con estimación estable (Azuay y Napo). Esa cifra es el rango
observado entre los extremos de 23 estimaciones provinciales con submuestras pequeñas, no una
estimación de la brecha territorial, y no es directamente comparable con la brecha urbano-rural,
que contrasta dos grupos. Aun así, sugiere que la geografía por sí sola no explica el fenómeno y
motiva una pregunta de fondo: cuánta parte de la brecha se asocia con las características
socioeconómicas de los hogares (ingreso, educación del jefe, composición del hogar) y cuánta
persiste una vez igualadas esas características (§4.8).

**El problema concreto de información.** Los datos necesarios para estudiar esta relación
se encuentran dispersos en múltiples fuentes institucionales (INEC y Banco Mundial), en
formatos heterogéneos que no facilitan su integración ni la correlación efectiva entre
las variables sociales y la disponibilidad tecnológica. El INEC publica indicadores TIC,
de empleo y de pobreza en tabulados separados, con formatos y periodicidades distintas
entre sí, mientras que el Banco Mundial ofrece series comparables internacionalmente pero
con rezagos de publicación de uno a dos años; ningún producto oficial actualmente
disponible une ambas fuentes en un dataset analítico único. Esto dificulta responder, con
evidencia integrada, en qué medida los factores socioeconómicos se asocian con el acceso
tecnológico en el país, y explica por qué los antecedentes nacionales revisados (§2.1.3)
suelen limitarse a un año, una fuente o un sector específico en lugar de una mirada de largo
plazo e integrada.

### 1.2.2 Formulación del problema

**Pregunta central:**
¿Cómo se relacionan los factores socioeconómicos con el acceso a recursos tecnológicos
en el Ecuador durante el período de estudio?

**Sub-preguntas (preguntas directrices):**
- ¿Cómo ha evolucionado históricamente el acceso a recursos tecnológicos y la brecha
  digital urbano-rural en el Ecuador?
- ¿Cuál es el estado actual de la brecha digital según área, quintil de ingreso, sexo y
  etnia, y cómo se posiciona el Ecuador frente a la región?
- ¿Qué asociación estadística existe entre los factores socioeconómicos (PIB per cápita,
  pobreza, gasto en educación, ingreso y educación del jefe del hogar) y el acceso a internet?
- ¿En qué medida las brechas de acceso por ingreso y por área se asocian con diferencias en las
  características observadas de los hogares, y cuánto de ellas persiste una vez igualadas esas
  características? *(Profundización de los objetivos 2 y 3, §4.8.)*
- ¿Cómo evolucionarían los indicadores de acceso tecnológico y cuándo podría cerrarse la
  brecha urbano-rural si las tendencias actuales continúan?

### 1.2.3 Diagrama causa-efecto del problema

El problema central se formula como *una brecha digital persistente y poco caracterizada con
evidencia integrada*. El esquema causa-efecto (Ishikawa) distingue dos tipos de ramas: los
factores asociados propuestos por la literatura, que el estudio examina pero no establece como
causas, y las limitaciones de información, que el estudio busca resolver.

```
 FACTORES ASOCIADOS PROPUESTOS EN LA LITERATURA        EFECTOS
─────────────────────────────────────┐          ┌─────────────────────────────────
 Socioeconómicos                      │          │ Exclusión digital de los
  · pobreza e ingreso desigual        │          │  grupos más vulnerables
  · bajo nivel educativo              │          │
 Territoriales                        │          │ Reproducción de la desigualdad
  · dispersión rural / amazónica      │──►       │  socioeconómica en el plano digital
  · baja densidad de infraestructura  │  PROBLEMA│
 Institucionales / de mercado         │          │ Persistencia de la brecha
  · cierre no automático de la        │          │  urbano-rural y territorial
    brecha por el mercado             │          │
─────────────────────────────────────┤          │ Diagnóstico fragmentado que
 LIMITACIONES DE INFORMACIÓN          │          │  dificulta focalizar la política
 QUE EL ESTUDIO ABORDA                │          │  pública de conectividad
  · datos dispersos INEC / Banco      │──►       │
    Mundial                           │          │
  · formatos heterogéneos             │          │
─────────────────────────────────────┘          └─────────────────────────────────

 PROBLEMA CENTRAL: brecha digital persistente y poco caracterizada con evidencia integrada
```

> **Esquema.** *Diagrama causa-efecto de la problemática central.* Nota. Elaboración propia.

## 1.3 Objetivos

### Objetivo general

Analizar la relación entre los factores socioeconómicos y el acceso a recursos
tecnológicos en el Ecuador, mediante técnicas de analítica de datos aplicadas a fuentes
oficiales del INEC y del Banco Mundial, con el fin de caracterizar la brecha digital en
sus dimensiones histórica, actual, explicativa y prospectiva.

### Objetivos específicos

1. **Caracterizar** la evolución histórica del acceso a recursos tecnológicos en el
   Ecuador, identificando tendencias, ritmos de crecimiento y la trayectoria de la brecha
   digital urbano-rural. *(Dimensión: pasado.)*
2. **Describir** la brecha digital actual, desagregada por área, quintil de ingreso, sexo,
   etnia y provincia, y compararla con la de la región. *(Dimensión: presente.)*
3. **Estimar y contrastar** la asociación entre los factores socioeconómicos y el acceso a
   internet, en el plano agregado y en el de los hogares, mediante análisis de correlación,
   regresión múltiple, un modelo a nivel de hogar y una descomposición de la brecha.
   *(Dimensión: explicativa.)*
4. **Proyectar** la evolución futura de los principales indicadores de acceso tecnológico
   y valorar si la tendencia observada permite estimar el horizonte de cierre de la brecha
   urbano-rural. *(Dimensión: futuro.)*

> **Trazabilidad:** cada objetivo específico se responde uno a uno en el Capítulo IV
> (OE1→§4.1, OE2→§4.2, OE3→§4.3, OE4→§4.4) y se cierra en una conclusión (C1–C4). Las
> secciones §4.5 (modelo de hogar) y §4.6 (tipología territorial) profundizan los objetivos 3 y 2,
> respectivamente; §4.8 (descomposición de Fairlie) contribuye a los objetivos 2 y 3; y §4.7
> (asequibilidad de la IA) es prospectiva y no responde a ningún objetivo específico. Las
> hipótesis se contrastan así: Hi1 en §4.3 y Hi2 en §4.5 y §4.8.

## 1.4 Justificación

- **Teórica:** Aporta evidencia local a la discusión sobre los determinantes
  socioeconómicos de la brecha digital, contrastando el caso ecuatoriano con el marco
  conceptual internacional (§2.1, §2.2). A diferencia de los antecedentes nacionales
  disponibles —transversales, dispersos entre fuentes o acotados a un sector (§2.1.3)—,
  este estudio integra la trayectoria histórica, el diagnóstico actual, la relación
  estadística y la proyección en un mismo marco analítico, lo que permite valorar si los
  determinantes identificados en la literatura internacional se sostienen también cuando
  se observan a lo largo del tiempo y no solo en un corte transversal.
- **Práctica:** Integra en un único sistema reproducible datos hasta hoy dispersos entre el
  INEC y el Banco Mundial, y ofrece un instrumento analítico (API REST y tablero
  interactivo) para explorar la brecha digital sin depender de hojas de cálculo manuales;
  este instrumento puede ser reutilizado por investigadores, estudiantes o funcionarios
  públicos para actualizar el diagnóstico a medida que se publiquen nuevos datos.
- **Social:** Identifica qué grupos poblacionales están más excluidos digitalmente —por
  área, quintil de ingreso, sexo, etnia y provincia—, un insumo para priorizar el diseño y la
  focalización de políticas públicas de conectividad e inclusión digital, en particular frente a
  las acciones de conectividad e inclusión digital de la Política Pública de Transformación
  Digital 2025-2030 (MINTEL, 2025; §2.3).
- **Metodológica:** Demuestra la aplicación de técnicas de analítica de datos (integración
  de fuentes, análisis de tendencias, correlación, regresión múltiple con diagnóstico de
  multicolinealidad, y modelos de proyección con validación por backtesting) sobre datos
  secundarios oficiales, con un proceso íntegramente documentado y reproducible (Capítulo
  III), lo que puede servir de referencia metodológica para estudios similares sobre otras
  dimensiones de desigualdad en el país.

### Impactos esperados

- **Impacto tecnológico.** La entrega de un sistema de analítica reproducible (API REST y
  tablero interactivo) que integra fuentes oficiales hasta hoy dispersas y automatiza el cálculo
  de brechas, correlaciones y proyecciones, disponible como base para futuras extensiones (§5.1).
- **Impacto social.** La identificación focalizada de los grupos y territorios más excluidos
  digitalmente —por área, quintil de ingreso, sexo, etnia y provincia—, insumo para orientar
  con mayor equidad las políticas de conectividad e inclusión digital (§1.4, §4.2).
- **Impacto económico.** Una base de evidencia para priorizar la inversión pública en
  conectividad hacia las zonas de mayor rezago, en lugar de un diagnóstico solo nacional que
  oculta la dispersión territorial; la estimación del retorno social de esa inversión queda fuera
  del alcance del estudio.

## 1.5 Hipótesis

El estudio es cuantitativo y de alcance correlacional-explicativo, por lo que formula hipótesis
asociacionales. Se derivan del marco teórico (§2.2.2): si el ingreso, la educación y la pobreza son
los determinantes del acceso tecnológico identificados de forma convergente por la literatura
internacional (Chinn & Fairlie, 2007; Cruz-Jesus et al., 2016), regional (CEPAL, 2018, 2025b) y
nacional (Botello-Peñaloza, 2015), una asociación análoga debería observarse tanto en la serie
agregada del Ecuador como entre sus hogares. Por ello se plantean dos pares de hipótesis, uno por
plano de análisis. En ambos el nivel de significancia es α = 0,05.

**Plano agregado (series anuales nacionales).**

- **Hipótesis de investigación 1 (Hi1):** Mayores niveles de PIB per cápita y de gasto público
  en educación, y menores niveles de pobreza, se asocian significativamente con un mayor acceso a
  internet, medido en la serie agregada por el porcentaje de personas que lo usan.
- **Hipótesis nula 1 (H01):** No existe asociación estadísticamente significativa entre estos
  factores socioeconómicos y el acceso a internet en la serie agregada.

**Plano de los hogares (microdatos ENEMDU-TIC).**

- **Hipótesis de investigación 2 (Hi2):** El ingreso per cápita del hogar y el nivel de
  instrucción del jefe se asocian positivamente con la probabilidad de que el hogar tenga acceso a
  internet, al controlar por las demás características del hogar (composición, ocupación y
  afiliación del jefe, tenencia de la vivienda, área y provincia).
- **Hipótesis nula 2 (H02):** Al controlar por esas características, el ingreso per cápita y la
  instrucción del jefe no se asocian con la probabilidad de acceso del hogar.

Hi1 se contrasta en §4.3 mediante la matriz de correlaciones (Pearson y Spearman) y el modelo de
regresión múltiple OLS que estima la asociación conjunta entre el PIB per cápita, la pobreza y el
gasto en educación y el uso de internet (*p* < 0,05; se reporta además el VIF de cada predictor,
§2.2.3). Hi2 se valora en §4.5 y §4.8: la regresión logística penalizada no produce errores
estándar (§4.5.1), de modo que no se contrasta con una prueba de significancia por coeficiente,
sino por el signo y la estabilidad de los coeficientes en las cuatro olas y por los intervalos de
confianza del 95 % de la descomposición de Fairlie. Rechazar una hipótesis nula respaldaría la
hipótesis de investigación correspondiente, pero no demostraría causalidad: la asociación
estadística no implica causalidad, y los hallazgos se interpretan siempre con esa cautela (§2.2.3,
§3.7).

## 1.6 Delimitación

- **Temporal:** Banco Mundial (2026), 2000–2024/2025; INEC (2025b), módulo TIC, 2014–2025 (sin dato 2021, por el
  cambio metodológico de la encuesta durante la pandemia de COVID-19); INEC empleo y
  pobreza 2007–2025/2026. Los microdatos de hogares corresponden a las olas de julio de 2022 a
  2025 de la ENEMDU-TIC. El estudio no proyecta más allá de 2030 ni retrocede antes del
  año 2000, límites que corresponden al rango efectivamente cubierto por las fuentes
  oficiales disponibles.
- **Espacial:** Ecuador (nacional, con desagregación urbano/rural y por provincia donde
  los microdatos lo permiten). Las comparaciones regionales usan indicadores armonizados ya
  publicados por la CEPAL (CEPALSTAT) y el Banco Mundial (§2.1.2, §4.2.7); no se procesan
  microdatos de otros países ni se releva información primaria en ellos.
- **Unidad de análisis:** el año, en las series nacionales agregadas; la provincia-año, en las
  estimaciones provinciales (24 unidades en cuatro olas); y el hogar, en los modelos de
  microdatos, que reúnen 34 766 hogares de la ENEMDU-TIC 2022–2025 en la muestra agrupada.
- **De contenido:** acceso y uso de TIC y su relación con factores socioeconómicos
  (pobreza, empleo, ingreso, educación) y de contexto (PIB, urbanización). Se excluyen
  aspectos de calidad de servicio (velocidad, latencia), ciberseguridad y consumo de
  contenidos, no porque carezcan de importancia, sino porque el INEC y el Banco Mundial no
  publican series históricas comparables sobre ellos para el período de estudio; abordarlos
  exigiría una fuente primaria (encuesta propia) fuera del alcance de este trabajo. Tampoco
  se abordan las brechas de segundo y tercer nivel —habilidades y resultados del uso
  (§2.2.1)— más allá de mencionarlas como limitación interpretativa, dado que los datos
  oficiales disponibles miden fundamentalmente el primer nivel (acceso).

## 1.7 Variables

- **Variables independientes (factores socioeconómicos):** pobreza por ingresos, pobreza
  extrema, empleo adecuado, subempleo, desempleo, ingreso per cápita, PIB per cápita,
  gasto público en educación, nivel de instrucción. En el plano agregado se aproximan por el
  PIB per cápita, la pobreza extrema, el gasto público en educación, la urbanización y el
  desempleo; en el plano de los hogares, por el ingreso per cápita, la instrucción del jefe, el
  área de residencia y la composición del hogar.
- **Variables dependientes (acceso a recursos tecnológicos):** hogares con acceso a
  internet, personas que usan internet, tenencia de celular y smartphone, analfabetismo
  digital, equipamiento tecnológico del hogar, suscripciones móviles y de banda ancha.
- **Variables de desagregación:** área (urbana/rural), quintil de ingreso, sexo, etnia,
  provincia.

> La operacionalización detallada (variable → dimensión → indicador → definición operativa)
> figura en el diccionario de variables (Anexo A) y se resume en el Capítulo III.
