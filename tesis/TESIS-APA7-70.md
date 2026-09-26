# Resumen

Esta investigación examinó la relación entre condiciones socioeconómicas y acceso a recursos tecnológicos en Ecuador. Se integraron series oficiales del INEC y del Banco Mundial en un estudio cuantitativo, no experimental y longitudinal, con análisis descriptivo, correlacional y prospectivo. Se entrenaron modelos de clasificación con 34 766 hogares de la ENEMDU-TIC 2022–2025 y se agruparon las 24 provincias según su perfil de acceso. El acceso a internet de los hogares aumentó de 32,4 % en 2014 a 71,3 % en 2025, pero la brecha urbano-rural fue de 17,9 puntos porcentuales. La diferencia entre los quintiles extremos de ingreso fue de 33,5 puntos y la distancia entre las provincias extremas alcanzó 66,0 puntos. El uso de internet se asoció positivamente con el PIB per cápita (r = 0,93) y negativamente con la pobreza (r = −0,71). La regresión múltiple fue significativa (R² = 0,86; p < 0,001); el modelo a nivel de hogar alcanzó un AUC cercano a 0,80. Se concluye que ingreso, educación y territorio se asocian con el acceso, sin establecer causalidad, y que reducir la brecha rural requiere políticas focalizadas.

*Palabras clave:* brecha digital, Ecuador, desigualdad socioeconómica, acceso a internet, analítica de datos.


# Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

# Introducción

En Ecuador, conectarse a internet facilita estudiar, trabajar, acceder a servicios y participar
en la vida pública. Sin embargo, disponer de una conexión no garantiza que todas las personas
puedan aprovecharla del mismo modo. La brecha digital comprende diferencias de acceso, uso y
apropiación de las tecnologías de la información y la comunicación (TIC). Los estudios sobre
este fenómeno muestran que el ingreso, la educación y el lugar de residencia influyen en esas
diferencias, incluso cuando se amplía la infraestructura de conectividad (Hilbert, 2011;
Norris, 2001; van Dijk, 2020). Los análisis comparativos y longitudinales también encuentran
una relación persistente entre estas condiciones sociales y el acceso tecnológico (Chinn &
Fairlie, 2007; Cruz-Jesus et al., 2016; Mocnik & Sirec, 2010; Vicente & López, 2011).

América Latina y el Caribe no escapan a este patrón. La Comisión Económica para América
Latina y el Caribe (CEPAL, 2025) documenta que, pese al crecimiento sostenido del acceso en la
región, persisten brechas de acceso por ingreso y por área geográfica superiores a los 30
puntos porcentuales, además de un rezago marcado en habilidades digitales —Ecuador figura
entre los países de la región con menor penetración de habilidades básicas—. Este marco
regional es relevante porque sitúa el caso ecuatoriano dentro de un problema estructural
compartido, y no como una particularidad aislada del país.

En Ecuador, el acceso ha crecido, aunque de manera desigual. En 2025, el 71,3 % de los hogares
tenía internet y el 80,1 % de las personas lo utilizaba (Instituto Nacional de Estadística y
Censos [INEC], 2025b). Una década antes, en 2014, el uso era del 45,6 %. El promedio de 2025
oculta diferencias: el 76,6 % de los hogares urbanos tenía acceso, frente al 58,7 % de los
rurales. También había distancias por ingreso, pertenencia étnica y provincia. La diferencia
entre las provincias extremas superaba incluso la brecha urbano-rural. Por ello, la expansión
del servicio debe analizarse junto con la distribución de sus beneficios.

Analizar estas diferencias exige reunir datos que hoy se publican por separado. El INEC
presenta los indicadores de tecnología, empleo y pobreza en tabulados con distintas
periodicidades; el Banco Mundial ofrece series comparables entre países, pero algunas llegan
con uno o dos años de rezago respecto de la fuente nacional. Las diferencias de formato y
cobertura dificultan estudiar en una misma serie la relación entre condiciones
socioeconómicas y acceso tecnológico. Además, buena parte de los estudios sobre Ecuador se
concentra en un año, una fuente o un sector (§2.1.3).

Esta investigación aborda ese vacío mediante un enfoque de analítica de datos aplicado a
fuentes oficiales. Su objetivo general es analizar la influencia de los factores
socioeconómicos en el acceso a recursos tecnológicos en el Ecuador, integrando datos del INEC
y del Banco Mundial en un sistema reproducible que permite caracterizar la brecha digital en
cuatro dimensiones: su evolución histórica (pasado), su estado actual y su desagregación social
y territorial (presente), su relación estadística con los factores socioeconómicos (dimensión
explicativa) y su proyección futura (dimensión prospectiva). Los resultados pueden explorarse
mediante una interfaz de programación de aplicaciones (API) y un tablero interactivo con siete
páginas de visualización para su exploración por parte de investigadores, estudiantes y
tomadores de decisión. Esta decisión de diseño es consistente con el contexto institucional del
trabajo de titulación en la Universidad Laica Eloy Alfaro de Manabí (ULEAM): en la colección
de Ingeniería en Sistemas del repositorio institucional predominan los trabajos orientados a
resolver un problema concreto mediante un artefacto tecnológico, incluidos los presentados bajo
la modalidad de proyecto integrador, por lo que en esta investigación el dashboard se asume
como un instrumento de apoyo a la argumentación empírica y no como un fin autónomo en sí mismo
(Universidad Laica "Eloy Alfaro" de Manabí, s. f.).

El estudio permite contrastar la evidencia internacional con la trayectoria ecuatoriana
(§1.4). El sistema reproducible facilita actualizar los indicadores cuando se publiquen nuevos
datos. La desagregación por área, quintil de ingreso, sexo, etnia y provincia ofrece
información para orientar las acciones de infraestructura e inclusión digital de la Agenda de
Transformación Digital del Ecuador 2022-2025 (§2.3).

El presente trabajo se organiza en seis capítulos. El Capítulo I plantea el problema —con su
análisis macro, meso y micro—, la pregunta de investigación, los objetivos, la justificación,
los impactos esperados, la hipótesis y la delimitación del estudio; el Capítulo II desarrolla el
marco teórico, revisando los antecedentes internacionales, regionales y nacionales, las bases
teóricas y el marco legal y de política pública que sustentan la investigación; el Capítulo III
—marco investigativo— describe el diseño metodológico, con el enfoque, el diseño, la población y
muestra, y las técnicas de recolección y análisis empleadas; el Capítulo IV presenta el análisis
y los resultados organizados según los cuatro objetivos específicos; el Capítulo V —marco
propositivo— elabora la propuesta tecnológica del proyecto integrador (el sistema de analítica),
describiendo sus recursos, sus etapas de desarrollo y su validación funcional; y el Capítulo VI
discute los hallazgos a la luz del marco teórico y reconoce las limitaciones del estudio.
Finalmente, se exponen las conclusiones, las recomendaciones y las referencias bibliográficas.

# Capítulo I — El problema

## 1.1 Planteamiento del problema (análisis macro, meso y micro)


**Nivel macro (contexto global).** La brecha digital —entendida como la desigualdad en el acceso, uso y
apropiación de las TIC— se ha consolidado como un determinante del desarrollo y un
amplificador de las desigualdades socioeconómicas preexistentes (Hilbert, 2011). Desde los
primeros estudios comparativos entre países (Chinn & Fairlie, 2007; Norris, 2001) hasta la
evidencia más reciente de panel (Cruz-Jesus et al., 2016; Mocnik & Sirec, 2010), la
literatura converge en que el ingreso, la educación y el área de residencia condicionan de
forma sistemática el acceso a las TIC, y que esta desigualdad tecnológica no se corrige
automáticamente por la sola expansión de la infraestructura (§2.1, §2.2).

**Nivel meso (América Latina y el Caribe).** América Latina no es ajena a este patrón. La CEPAL (2025) reporta
que la región mantiene brechas de acceso por ingreso y por área geográfica superiores a los
30 puntos porcentuales, además de un rezago sostenido en habilidades digitales —Ecuador
figura entre los países con menor penetración de habilidades básicas de la región (24 %,
frente a un promedio regional de 45 %)—, lo que sitúa el caso ecuatoriano dentro de un
problema estructural compartido y no como una anomalía aislada (§2.1.2).

**Nivel micro (Ecuador).** En el Ecuador, el acceso a recursos tecnológicos está
distribuido de forma desigual entre áreas geográficas, niveles de ingreso y grupos
étnicos. En 2025, mientras el 76,6 % de los hogares urbanos disponía de acceso a internet,
en el área rural la cifra descendía al 58,7 %, una diferencia de 17,9 puntos porcentuales
(INEC, 2025b). Simultáneamente, persisten factores socioeconómicos como la pobreza por
ingresos —cuya incidencia nacional fue del 21,4 % en diciembre de 2025 (INEC, 2025a)— y una
tasa de desempleo del 2,6 % que convive con niveles altos de subempleo, que limitarían la
capacidad de los hogares para adquirir dispositivos y contratar servicios de conectividad.
A esto se suma una dimensión territorial poco explorada: la desagregación por provincia
(§4.2.5) revela que la diferencia entre la provincia con mayor y menor acceso a internet en
el hogar alcanza decenas de puntos porcentuales, una brecha considerablemente mayor que el
promedio urbano-rural nacional, lo que sugiere que la geografía por sí sola no explica el
fenómeno y que deben intervenir factores socioeconómicos locales (pobreza, empleo,
composición étnica) —hipótesis que este estudio contrasta de manera directa (§1.5, §4.3).

**El problema concreto de información.** Los datos necesarios para estudiar esta relación
se encuentran dispersos en múltiples fuentes institucionales (INEC y Banco Mundial), en
formatos heterogéneos que no facilitan su integración ni la correlación efectiva entre
las variables sociales y la disponibilidad tecnológica. El INEC publica indicadores TIC,
de empleo y de pobreza en tabulados separados, con formatos y periodicidades distintas
entre sí, mientras que el Banco Mundial ofrece series comparables internacionalmente pero
con rezagos de publicación de uno a dos años; ningún producto oficial actualmente
disponible une ambas fuentes en un dataset analítico único. Esto dificulta responder, con
evidencia integrada, en qué medida los factores socioeconómicos condicionan el acceso
tecnológico en el país, y explica por qué los antecedentes nacionales revisados (§2.1.3)
suelen limitarse a un año, una fuente o un sector específico en lugar de una mirada
longitudinal e integrada.

## 1.2 Formulación del problema

**Pregunta central:**
¿De qué manera los factores socioeconómicos influyen en el acceso a recursos tecnológicos
en el Ecuador durante el período de estudio?

**Sub-preguntas (preguntas directrices):**
- ¿Cómo ha evolucionado históricamente el acceso a recursos tecnológicos y la brecha
  digital urbano-rural en el Ecuador?
- ¿Cuál es el estado actual de la brecha digital según área, quintil de ingreso, sexo y
  etnia, y cómo se posiciona el Ecuador frente a la región?
- ¿Qué relación estadística existe entre los factores socioeconómicos (pobreza, empleo,
  ingreso, educación) y el acceso a internet?
- ¿Cómo evolucionarían los indicadores de acceso tecnológico y cuándo podría cerrarse la
  brecha urbano-rural si las tendencias actuales continúan?

## 1.3 Objetivos

### Objetivo general

Analizar la influencia de los factores socioeconómicos en el acceso a recursos
tecnológicos en el Ecuador, mediante técnicas de analítica de datos aplicadas a fuentes
oficiales del INEC y del Banco Mundial, con el fin de caracterizar la brecha digital en
sus dimensiones histórica, actual y prospectiva.

### Objetivos específicos

1. **Caracterizar** la evolución histórica del acceso a recursos tecnológicos en el
   Ecuador, identificando tendencias, ritmos de crecimiento y la trayectoria de la brecha
   digital urbano-rural. *(Dimensión: pasado.)*
2. **Diagnosticar** el estado actual de la brecha digital y su asociación con los factores
   socioeconómicos, desagregando el acceso tecnológico por área, quintil de ingreso, sexo
   y etnia, y contrastando la posición del Ecuador frente a la región. *(Dimensión: presente.)*
3. **Determinar** la relación estadística entre los factores socioeconómicos (pobreza,
   empleo, ingreso, educación) y el acceso a internet, mediante análisis de correlación y
   un modelo de regresión múltiple. *(Dimensión: relación/explicativa.)*
4. **Proyectar** la evolución futura de los principales indicadores de acceso tecnológico
   y estimar el horizonte de cierre de la brecha urbano-rural bajo distintos escenarios.
   *(Dimensión: futuro.)*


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
  INEC y el Banco Mundial, y ofrece un instrumento analítico (API REST + dashboard
  interactivo) para explorar la brecha digital sin depender de hojas de cálculo manuales;
  este instrumento puede ser reutilizado por investigadores, estudiantes o funcionarios
  públicos para actualizar el diagnóstico a medida que se publiquen nuevos datos.
- **Social:** Identifica qué grupos poblacionales están más excluidos digitalmente —por
  área, quintil de ingreso, sexo, etnia y provincia—, un insumo directo para priorizar el
  diseño y la focalización de políticas públicas de conectividad e inclusión digital, en
  particular frente a los ejes de infraestructura digital y de cultura e inclusión digital
  de la Agenda de Transformación Digital del Ecuador 2022-2025 (§2.3).
- **Metodológica:** Demuestra la aplicación de técnicas de analítica de datos (integración
  de fuentes, análisis de tendencias, correlación, regresión múltiple con diagnóstico de
  multicolinealidad, y modelos de proyección con validación por backtesting) sobre datos
  secundarios oficiales, con un proceso íntegramente documentado y reproducible (Capítulo
  III), lo que puede servir de referencia metodológica para estudios similares sobre otras
  dimensiones de desigualdad en el país.

## 1.5 Hipótesis


Esta hipótesis se deriva directamente del marco teórico (§2.2.2): si el ingreso, la
educación y la pobreza son los determinantes del acceso tecnológico identificados de forma
convergente por la literatura internacional (Chinn & Fairlie, 2007; Mocnik & Sirec, 2010),
regional (CEPAL, 2018, 2025) y nacional (Botello-Peñaloza, 2015), entonces una asociación
análoga debería observarse también en la serie agregada del Ecuador durante el período de
estudio.

- **Hipótesis de investigación (Hi):** Los factores socioeconómicos se asocian
  significativamente con el acceso a recursos tecnológicos en el Ecuador; en particular,
  mayores niveles de PIB per cápita y de gasto público en educación, y menores niveles de
  pobreza, se asocian con un mayor acceso a internet.
- **Hipótesis nula (H0):** No existe asociación estadísticamente significativa entre los
  factores socioeconómicos y el acceso a recursos tecnológicos.


# Capítulo II — Marco teórico

Este capítulo establece la base conceptual del estudio. Primero se revisan los antecedentes
—internacionales, regionales y nacionales— que han abordado la relación entre los factores
socioeconómicos y la brecha digital (§2.1); luego se desarrollan las bases teóricas que
definen el fenómeno, sus determinantes y las técnicas analíticas empleadas (§2.2); y,
finalmente, se sitúa el estudio en el marco conceptual y de política pública pertinente
(§2.3). El propósito no es yuxtaponer citas, sino construir un argumento: la brecha digital
es una manifestación tecnológica de desigualdades socioeconómicas estructurales y, por
tanto, su análisis exige integrar datos sociales y tecnológicos a lo largo del tiempo.

La revisión de antecedentes cubre tres escalas —internacional, regional y nacional— porque cada
una aporta un tipo distinto de evidencia: los estudios internacionales (§2.1.1) establecen, con
muestras grandes de países, qué factores explican la brecha en general; los estudios regionales
(§2.1.2) sitúan a América Latina y a Ecuador dentro de un patrón compartido de desigualdad por
ingreso y área geográfica; y los estudios nacionales (§2.1.3) muestran cómo ese patrón se expresa
en microdatos ecuatorianos, aunque de forma fragmentada por año, sector o metodología. Las bases
teóricas (§2.2) traducen esa evidencia en un aparato conceptual operacional —niveles de brecha,
determinantes, técnicas analíticas e indicadores— que el Capítulo III retoma para diseñar la
metodología y el Capítulo IV para interpretar los resultados. El marco de política pública (§2.3),
finalmente, no es un añadido protocolario: fija el estándar normativo (acceso universal) frente al
cual se evalúa, en las conclusiones, si la trayectoria observada en Ecuador se aproxima o se aleja
de ese estándar.

## 2.1 Antecedentes / Estado del arte

### 2.1.1 Antecedentes internacionales

Norris (2001) distinguió brechas digitales globales, sociales y democráticas, y situó la
desigualdad tecnológica en un contexto económico y político. Chinn y Fairlie (2007), al
comparar países, identificaron el ingreso, la educación y la infraestructura como factores
asociados con el acceso a computadoras e internet. Estudios posteriores mostraron que estas
asociaciones también varían entre regiones y a lo largo del tiempo (Cruz-Jesus et al., 2016;
Vicente & López, 2011). Este conjunto de trabajos orienta la selección de variables del
presente estudio, sin suponer que las relaciones observadas en otros países se reproduzcan
con igual magnitud en Ecuador.

### 2.1.2 Antecedentes regionales (América Latina y el Caribe)

La CEPAL (2018) documentó diferencias de acceso por ingreso y territorio en América Latina;
su informe de 2025 señala que persisten dificultades de calidad de conexión y de habilidades
digitales. Estos antecedentes justifican examinar conjuntamente las brechas por quintil y
área en Ecuador. La comparación exige cautela porque las fuentes regionales y nacionales
pueden medir poblaciones, años e indicadores diferentes. Además, esta tesis mide
principalmente acceso y uso, por lo que sus resultados no describen por sí solos la calidad
de la conexión ni los beneficios que produce.

### 2.1.3 Antecedentes nacionales (Ecuador)

En el Ecuador, la evidencia empírica sobre los determinantes del acceso a internet, aunque
menos abundante, es convergente. Botello-Peñaloza (2015), utilizando los microdatos del INEC
y un modelo logit sobre la probabilidad de que un hogar use internet, halló que el ingreso y
el nivel educativo de los individuos ejercen las mayores influencias positivas sobre el uso
de internet, junto con brechas significativas de género y una clara desventaja del área rural
atribuible a la falta de infraestructura; su modelo explicó alrededor del 42 % de la
varianza. Este antecedente es central para el presente estudio porque confirma, a nivel de
microdato y para un año (2013), la dirección de las asociaciones que aquí se examinan a nivel
agregado y longitudinal.

Desde una perspectiva más reciente y cualitativa, Montalbán Román (2025), en un ensayo
académico de la propia Universidad Laica Eloy Alfaro de Manabí, argumenta que la brecha
digital perpetúa la desigualdad educativa y económica, afectando con mayor intensidad a las
comunidades vulnerables, y señala la pandemia de COVID-19 como catalizador del problema y, a
la vez, como impulso para reducirlo. En el plano de la política y el diagnóstico
institucional, el Banco Mundial (2024) elaboró un diagnóstico de la economía digital del
Ecuador que identifica las brechas de infraestructura y de habilidades como obstáculos para
el desarrollo.

Investigaciones más recientes profundizan el diagnóstico desde sectores específicos. En el
ámbito educativo, Muñoz Olvera et al. (2024) analizaron, mediante un diseño mixto de corte
transversal aplicado en 360 instituciones de educación secundaria ecuatorianas, el acceso y uso
de recursos tecnológicos, y documentaron diferencias significativas entre instituciones públicas
y privadas y entre zonas urbanas y rurales, junto con vacíos en la capacitación docente y en la
integración curricular de la tecnología; sus hallazgos son consistentes con la brecha
urbano-rural que este estudio cuantifica a escala nacional y provincial (§4.2). En el ámbito del
gobierno electrónico, Veintimilla Rojas (2025), en un trabajo de titulación de la Universidad
Técnica Particular de Loja, examinó la relación entre el índice de desarrollo del gobierno
electrónico y la brecha tecnológica en el Ecuador con una década de datos oficiales, y concluyó
que la exclusión tecnológica es más pronunciada en las zonas rurales, lo que refuerza la
necesidad de alfabetización digital para mejorar la relación ciudadano-Estado. Ambos estudios,
sin embargo, se concentran en un sector —educación o gobierno electrónico— sin integrar el
conjunto amplio de factores socioeconómicos (pobreza, empleo, PIB per cápita) que aquí se
contrasta con el acceso a las TIC de manera agregada y longitudinal. En conjunto, los
antecedentes nacionales revisados coinciden en el diagnóstico, pero mayoritariamente se basan en
un solo año, en una sola fuente, en un abordaje cualitativo o en un sector específico.

Desde la perspectiva institucional en la que se inscribe esta investigación, conviene añadir que
la propia ULEAM publica en su repositorio una colección específica de Ingeniería en Sistemas con
174 trabajos disponibles, en la que predominan desarrollos aplicados —sistemas web, aplicaciones
móviles, automatización, IoT y control de acceso— y donde incluso aparecen trabajos registrados
como modalidad de proyecto integrador (Universidad Laica "Eloy Alfaro" de Manabí, s. f.). Este
patrón institucional es relevante para delimitar el alcance de la presente tesis: el aporte
tecnológico no se evalúa por la cantidad de pantallas del sistema, sino por la capacidad del
artefacto construido para sustentar, con trazabilidad y evidencia reproducible, el análisis del
problema de investigación. En ese sentido, el dashboard desarrollado aquí se justifica como
instrumento analítico subordinado al objetivo central —explicar la brecha digital ecuatoriana a
partir de factores socioeconómicos— y no como producto de software desvinculado de la pregunta
científica.

**Síntesis del vacío.** La literatura revisada establece sólidamente *qué* factores se
asocian con la brecha digital (ingreso, educación, área, etnia, infraestructura) y que la
brecha es expresión de desigualdades estructurales. Sin embargo, para el caso ecuatoriano
persisten cuatro vacíos: (1) los estudios suelen ser transversales —un año— y no integran la
trayectoria histórica con la situación actual y su proyección; (2) la información
socioeconómica y tecnológica permanece dispersa entre el INEC y el Banco Mundial, en formatos
heterogéneos que dificultan su correlación; (3) la desagregación territorial fina (por
provincia, con factores de expansión) rara vez se explota; y (4) los estudios ecuatorianos
disponibles suelen enfocarse en un solo sector (educación, gobierno electrónico) en lugar de
integrar el conjunto de determinantes socioeconómicos con el acceso TIC de manera agregada. El
presente estudio aborda estos vacíos integrando fuentes oficiales en un sistema reproducible y
analizando la brecha digital en sus dimensiones histórica, actual, explicativa y prospectiva.

## 2.2 Bases teóricas

### 2.2.1 Brecha digital: definiciones y niveles

La **brecha digital** se define, en esta investigación, como la desigualdad en el acceso, el
uso y la apropiación de las tecnologías de la información y la comunicación (TIC) entre
distintos grupos sociales y territorios (Hilbert, 2011; van Dijk, 2020). Lejos de ser un
concepto binario —tener o no tener conexión—, es un fenómeno multidimensional. Siguiendo a
van Dijk (2020), se distinguen tres niveles: el **primer nivel** o brecha de acceso material,
referido a la disponibilidad de dispositivos y conexión a internet; el **segundo nivel** o
brecha de uso y habilidades, que distingue entre quienes, teniendo acceso, poseen o no las
competencias para aprovecharlo (Hargittai, 2002); y el **tercer nivel** o brecha de
resultados, relativo a los beneficios sociales y económicos que efectivamente se obtienen del
uso. La revisión sistemática de Scheerder et al. (2017) confirma que estos dos últimos niveles
—habilidades y resultados— están determinados, a su vez, por los mismos factores
socioeconómicos (ingreso, educación y edad) que explican el primer nivel, de modo que las
desigualdades de acceso tienden a prolongarse en desigualdades de uso y de aprovechamiento. La presente investigación se centra en el **primer nivel** (acceso de hogares y uso de
personas), por ser el directamente medible con los datos oficiales disponibles, sin desconocer
que el cierre del acceso no garantiza el cierre de las brechas de habilidades y resultados —una
advertencia recurrente en Norris (2001) y van Dijk (2020) que se retoma en la discusión. Conviene
además evitar una lectura puramente geográfica del primer nivel: Vicente y López (2011)
mostraron que, junto con la ubicación urbana o rural, los factores institucionales e ingreso
explican una parte sustancial de la brecha regional, por lo que en el Capítulo IV la brecha
territorial ecuatoriana (§4.2.5) se interpreta siempre en conjunto con el ingreso y la pobreza, y
no como un efecto autónomo de la ruralidad.

### 2.2.2 Factores socioeconómicos determinantes del acceso a las TIC

La literatura converge en un conjunto de determinantes socioeconómicos del acceso tecnológico,
que en este estudio constituyen las variables independientes:

- **Ingreso y nivel de desarrollo económico.** El ingreso per cápita es el determinante
  individual de mayor peso en la explicación de la brecha digital entre países (Chinn &
  Fairlie, 2007; Mocnik & Sirec, 2010) y entre hogares (Botello-Peñaloza, 2015), pues condiciona
  la capacidad de adquirir dispositivos y contratar servicios. Se aproxima mediante el PIB
  per cápita.
- **Pobreza.** Como cara inversa del ingreso, mayores niveles de pobreza restringen el acceso;
  la CEPAL (2018) documenta que la población sin conexión se concentra en los quintiles más
  bajos. A diferencia del PIB per cápita, que capta el nivel agregado de desarrollo económico, la
  incidencia de pobreza por ingresos capta directamente la proporción de hogares que no alcanza
  el umbral de consumo básico, por lo que ambas variables se incluyen de forma complementaria —no
  sustituta— en el modelo explicativo del Capítulo IV (§4.3.2): la primera aproxima la capacidad
  agregada del país y la segunda, la vulnerabilidad de sus hogares más pobres.
- **Educación y capital humano.** La escolaridad y la alfabetización se asocian positivamente
  con el uso de internet, tanto por la capacidad de uso como por la valoración de su utilidad
  (Botello-Peñaloza, 2015; Chinn & Fairlie, 2007); esta asociación se mantiene en el tiempo, aunque
  tiende a atenuarse a medida que el acceso se generaliza (Cruz-Jesus et al., 2016).
- **Empleo.** La inserción laboral condiciona el ingreso disponible y la necesidad funcional
  de conectividad; su efecto es menos directo y se incluye como variable de contexto. Un empleo
  formal, además, suele demandar competencias y usos digitales (correo electrónico, banca en
  línea, plataformas de trabajo remoto) que refuerzan la apropiación de las TIC más allá de la
  simple disponibilidad de ingreso, por lo que la tasa de empleo adecuado se incorpora en la
  matriz de correlaciones (§4.3.1) como variable de contexto, sin tratarla como determinante
  principal.
- **Urbanización.** La concentración urbana abarata el despliegue de infraestructura y, por
  tanto, se asocia con mayor acceso, lo que explica la persistente brecha urbano-rural
  (CEPAL, 2018; Norris, 2001), si bien esta asociación no es puramente geográfica: factores
  institucionales y el ingreso regional también contribuyen a explicarla (Vicente & López, 2011).

La hipótesis de la presente investigación (§1.5) se deriva directamente de este marco: si el
ingreso, la pobreza y la educación determinan el acceso a nivel internacional y de hogares,
debería observarse una asociación análoga en la serie agregada del Ecuador.

### 2.2.3 Técnicas de analítica de datos

El estudio integra análisis descriptivo de series temporales, correlaciones de Pearson y
Spearman, regresión lineal múltiple y pronósticos con validación retrospectiva (Draper &
Smith, 1998; Hyndman & Athanasopoulos, 2021). A escala de hogar, la regresión logística y
el bosque aleatorio permiten estimar probabilidades de acceso y comparar el desempeño
predictivo en datos separados para prueba (Breiman, 2001; Hosmer et al., 2013; James et al.,
2021). El agrupamiento K-means resume perfiles provinciales, cuya separación se evalúa con
el coeficiente de silueta (MacQueen, 1967; Rousseeuw, 1987). Cada técnica responde a una
pregunta distinta; ninguna asociación o predicción, por sí sola, identifica un efecto causal.
Las decisiones operativas y los criterios de evaluación se detallan en §3.6.3.

### 2.2.4 Indicadores y su medición

La validez de los resultados depende de la definición operativa precisa de cada indicador
(Hilbert, 2011). Los principales son: **hogares con acceso a internet** (porcentaje de hogares
con conexión, INEC ENEMDU-TIC); **personas que usan internet** (porcentaje de la población que
usó internet en los últimos doce meses); **analfabetismo digital** (porcentaje de personas que
no utilizan teléfono celular activado, computadora ni internet); **uso de internet a nivel
país** (indicador IT.NET.USER.ZS del Banco Mundial, basado en datos de la ITU); **pobreza por
ingresos** (incidencia según la línea nacional del INEC); y los factores de contexto del Banco
Mundial (PIB per cápita, gasto público en educación, urbanización, suscripciones móviles y de
banda ancha). La operacionalización completa —variable, dimensión, indicador, unidad y
fuente— se detalla en el diccionario de variables y se resume en el Capítulo III.

La calidad de estos indicadores depende, a su vez, de la calidad del diseño muestral que los
produce. Los indicadores del INEC provienen de la Encuesta Nacional de Empleo, Desempleo y
Subempleo (ENEMDU), un muestreo probabilístico, estratificado y por conglomerados con cobertura
nacional urbana y rural, cuyos resultados se expanden a la población total mediante factores de
expansión calculados por el propio instituto (§3.3); ignorar estos factores —o, peor, agregar los
microdatos sin ellos— produce estimaciones sesgadas, un riesgo que se documenta explícitamente en
el diccionario de variables a propósito de la reconstrucción de la serie provincial
de acceso a internet empleada en §4.2.5. Los indicadores del Banco Mundial, por su parte, provienen
de registros administrativos y encuestas armonizadas internacionalmente (principalmente de la
ITU y la UNESCO), lo que permite la comparación entre países pero introduce rezagos de publicación
de hasta dos años frente a la fuente nacional —una limitación que se hace explícita cada vez que
se contrastan cifras de ambas fuentes en el Capítulo IV.

## 2.3 Marco conceptual, legal y de política pública

El acceso a las TIC se inscribe, en el ordenamiento ecuatoriano, dentro del derecho a la
comunicación y al acceso a la información reconocido en la Constitución de la República del
Ecuador (2008), que asigna al Estado un rol en la garantía del acceso universal a las
tecnologías de la información. En el plano sectorial, la rectoría corresponde al Ministerio de
Telecomunicaciones y de la Sociedad de la Información (MINTEL), que ha impulsado políticas de
ampliación de la conectividad.

La Ley Orgánica de Telecomunicaciones (2015), publicada en el Registro Oficial Suplemento
N.º 439 del 18 de febrero de 2015, regula las telecomunicaciones y el espectro radioeléctrico
como sectores estratégicos del Estado (art. 1). Para este estudio son pertinentes las
obligaciones de acceso y servicio universal impuestas a los prestadores, así como la
consideración del acceso a las TIC al otorgar o renovar títulos habilitantes. Estas
disposiciones convierten el cierre de la brecha digital —en particular su primer nivel, de acceso
material (§2.2.1)— en una obligación normativa y no solo en un resultado esperado del mercado, lo
que es especialmente relevante frente a la persistente brecha urbano-rural documentada en el
Capítulo IV (§4.2.5): la ley provee el fundamento jurídico para que las recomendaciones de este
estudio (Conclusiones y recomendaciones) se dirijan a la extensión de infraestructura en las zonas menos
conectadas y no únicamente a la sensibilización ciudadana.

En el plano de la planificación de mediano plazo, el MINTEL (2022) formuló la *Agenda de
Transformación Digital del Ecuador 2022–2025*, que organiza
la política pública sectorial en siete ejes: infraestructura digital, cultura e inclusión digital,
economía digital, tecnologías emergentes para el desarrollo sostenible, gobierno digital,
interoperabilidad y tratamiento de datos, y seguridad digital y confianza. Dos de estos ejes se
conectan de forma directa con las variables de este estudio. El primero, **infraestructura
digital**, se propone ampliar el acceso a redes de banda ancha de alta capacidad de manera
asequible, con énfasis explícito en las zonas rurales —el mismo primer nivel de brecha que aquí se
mide como acceso de hogares y personas (§2.2.1, §4.1, §4.2)—. El segundo, **cultura e inclusión
digital**, busca incorporar competencias digitales en el sistema educativo formal, impulsar
programas de habilidades digitales y reducir la brecha de género en TIC, es decir, el segundo
nivel de brecha (habilidades y usos) que van Dijk (2020) y Hargittai (2002) sitúan como la
siguiente frontera una vez ampliado el acceso material. Este marco de política pública es
pertinente porque convierte el cierre de la brecha digital en un objetivo explícito y medible del
Estado ecuatoriano —no solo en un fenómeno de mercado— y porque ofrece el horizonte normativo
frente al cual se formulan las recomendaciones de este estudio (Conclusiones y recomendaciones): en la
medida en que los hallazgos del Capítulo IV muestren qué provincias, quintiles o grupos étnicos
concentran el rezago de acceso o de habilidades, dichos hallazgos permiten priorizar la ejecución
territorial de los ejes 1 y 2 de la Agenda.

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
como se documenta en el diccionario de variables. Omitir el factor de expansión al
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


> **Tabla 1.** *Operacionalización de las variables y fuentes de datos.*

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

*Nota.* ENEMDU-TIC = Encuesta Nacional de Empleo, Desempleo y Subempleo, módulo de tecnologías de la información y comunicación; INEC = Instituto Nacional de Estadística y Censos; ITU = Unión Internacional de Telecomunicaciones; ML = aprendizaje automático; PIB = producto interno bruto; USD = dólares estadounidenses; UNESCO = Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura.

## 3.6 Técnicas e instrumentos

El proceso documenta seis etapas: descarga, extracción, limpieza, consolidación, análisis y exposición de resultados mediante la API y el dashboard. Cada etapa conserva registros de procedencia y validación.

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
en el que cada fila es una observación, cada columna una variable y cada celda un valor. Los tabulados originales se transformaron a formato largo, con una fila por indicador, año y área, lo que permite comparar categorías sin alterar los valores publicados.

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
  de Holt (Holt, 2004; `statsmodels.tsa.holtwinters.Holt`), ARIMA y media móvil—, entre los que se elige el de menor error en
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

# Capítulo IV — Análisis y presentación de resultados

El presente capítulo expone los resultados del análisis de los factores socioeconómicos y
su relación con el acceso a recursos tecnológicos en el Ecuador. La presentación sigue el
orden de los objetivos específicos: la evolución histórica del acceso (§4.1), el
diagnóstico de la brecha digital actual y su desagregación territorial y social (§4.2), la
relación estadística entre los factores socioeconómicos y el acceso a internet con el
contraste de la hipótesis (§4.3) y la proyección de los indicadores con la estimación del
horizonte de cierre de la brecha y su validación contra referencias externas (§4.4). Dos
secciones adicionales profundizan estos resultados mediante técnicas de aprendizaje
automático: un modelo predictivo del acceso a internet a nivel de hogar, entrenado sobre
los microdatos de la encuesta (§4.5, profundización del OE3), y una tipología de perfiles
territoriales de brecha digital construida por agrupamiento no supervisado de las
provincias (§4.6, profundización del OE2). Todas las cifras provienen de los tabulados y
microdatos del INEC (2025b) y de los indicadores del Banco Mundial (2026), procesados por el
sistema desarrollado para este estudio; los cálculos derivados (tasas de crecimiento,
correlaciones, regresiones, proyecciones y modelos de aprendizaje automático) son de
elaboración propia.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

**Fuente de datos:** `GET /api/analisis/tendencias`; `inec_tic_series.csv`,
`banco_mundial_indicadores.csv`.

### 4.1.1 Tendencia del acceso a internet

El acceso a internet en el Ecuador registró un crecimiento sostenido durante el período
2014–2025. La proporción de hogares con acceso a internet pasó de 32,4 % en 2014 a 71,3 %
en 2025, un incremento de 38,9 puntos porcentuales (en adelante, pp) que equivale a una
tasa de crecimiento anual compuesta (CAGR) de 7,4 %. El ajuste de una
regresión lineal sobre el tiempo arroja una pendiente de 3,80 pp por año con un coeficiente
de determinación elevado (R² = 0,96; *p* < 0,001), lo que indica una tendencia creciente
fuerte y estadísticamente significativa. De forma paralela, el porcentaje de personas que
utilizan internet creció de 45,6 % a 80,1 % en el mismo período (CAGR = 5,3 %; pendiente =
3,06 pp/año; R² = 0,96; *p* < 0,001).

Este crecimiento es coherente con la serie del Banco Mundial, según la cual el porcentaje de
individuos que usan internet en el Ecuador aumentó de 1,5 % en el año 2000 a 77,2 % en 2024
(CAGR = 18,0 %), confirmando que la masificación del acceso es un fenómeno estructural de
las últimas dos décadas y no un repunte coyuntural.

### 4.1.2 Trayectoria de la brecha urbano-rural

La brecha urbano-rural en el acceso a internet de los hogares —medida como la diferencia en
puntos porcentuales entre el área urbana y la rural— se redujo de 25,8 pp en 2014 (40,4 %
urbano frente a 14,6 % rural) a 17,9 pp en 2025 (76,6 % frente a 58,7 %). En el uso de
internet por personas, la brecha pasó de 21,0 pp (2014) a 16,8 pp (2025). No obstante, esta
reducción no siguió una trayectoria lineal: la brecha de acceso de los hogares se amplió
hasta alcanzar 34,5 pp en 2019, se contrajo abruptamente durante 2020 (27,0 pp) en el
contexto de la pandemia, y volvió a oscilar antes de caer a su mínimo histórico en 2025.
Como consecuencia, el ajuste lineal de la serie de brecha tiene una pendiente negativa
(−0,45 pp/año) pero un poder explicativo bajo y no significativo (R² = 0,15; *p* = 0,236).
Este resultado debe leerse con cautela: aunque la brecha actual es la menor del período, su
reducción no constituye una tendencia estadísticamente robusta, sino el resultado de un
salto reciente cuya persistencia no puede asumirse (este punto se retoma en §4.4.2).

## 4.2 Diagnóstico de la brecha digital actual (OE2 — Presente)

**Fuente de datos:** `/api/analisis/brecha-quintil`, `/brecha-etnia`,
`/brecha-urbano-rural`, `/perfil-brecha`, `/analisis/brecha-provincia`,
`/banco-mundial/comparacion-regional`; `inec_tic_porcentajes_2025.csv`,
`inec_tic_provincias.csv`, `inec_tic_uso_internet.csv`.

El diagnóstico se realiza sobre los datos más recientes (ENEMDU-TIC, julio de 2025). En 2025
el 71,3 % de los hogares disponía de acceso a internet y el 80,1 % de las personas lo
utilizaba, valores que, aun siendo máximos históricos, ocultan desigualdades pronunciadas
según el nivel de ingreso, el área de residencia, la autoidentificación étnica, el nivel de
instrucción y la provincia.

### 4.2.1 Brecha por quintil de ingreso

El acceso tecnológico aumenta de manera consistente con el nivel de ingreso del hogar. En el
acceso a internet de los hogares, el quintil más pobre (Q1) registró 50,8 % frente al 84,3 %
del quintil más rico (Q5), una brecha de 33,5 pp y una razón de 1,7 veces (ver Tabla 2). La
desigualdad es aún más marcada en el equipamiento tecnológico del hogar (Q1 = 11,6 %; Q5 = 57,8 %;
razón de 5,0 veces) y en la tenencia de teléfono inteligente (razón de 2,1 veces). El
analfabetismo digital muestra el patrón inverso: afecta al 7,4 % del Q1 frente al 0,3 % del
Q5. Estos resultados respaldan la idea de que la capacidad económica del hogar se asocia
estrechamente con la adquisición de dispositivos y con la contratación de servicios de
conectividad.

> **Tabla 2.** *Acceso tecnológico por quintil de ingreso (julio de 2025).*

| Indicador | Q1 (más pobre) | Q5 (más rico) | Brecha (pp) | Razón Q5/Q1 |
|---|---|---|---|---|
| Hogares con equipamiento tecnológico (%) | 11,6 | 57,8 | 46,2 | 4,98 |
| Hogares con acceso a internet (%) | 50,8 | 84,3 | 33,5 | 1,66 |
| Personas que usan internet (%) | 65,5 | 86,5 | 21,0 | 1,32 |
| Personas con teléfono inteligente (%) | 36,2 | 77,5 | 41,3 | 2,14 |

*Nota.* Elaboración propia a partir de INEC (2025b). Q1 y Q5 = quintiles de ingreso primero y quinto, respectivamente; pp = puntos porcentuales.

### 4.2.2 Brecha por área geográfica

En 2025 persiste una brecha territorial entre el área urbana y la rural: el acceso a
internet de los hogares fue de 76,6 % en zonas urbanas frente a 58,7 % en zonas rurales
(17,9 pp de diferencia), y el uso de internet por personas de 85,3 % frente a 68,5 %
(16,8 pp). Si bien estas diferencias son las menores del período analizado (§4.1.2),
mantienen a la población rural en clara desventaja, lo que es coherente con la menor
densidad de infraestructura de conectividad fuera de los centros urbanos.

### 4.2.3 Brecha por sexo y por etnia

La desagregación por sexo muestra diferencias reducidas y de sentido variable: en el acceso
a internet del hogar, los hogares con jefatura masculina registraron 73,2 % frente a 67,8 %
en los de jefatura femenina (5,4 pp); en cambio, en el uso individual de internet las
mujeres superan ligeramente a los hombres (82,1 % frente a 78,0 %). La brecha de género, por
tanto, no es el eje principal de exclusión digital en el país.

La desagregación por autoidentificación étnica revela una desigualdad mucho más marcada
(ver Tabla 3). En el acceso a internet de los hogares, la población indígena registró el
valor más bajo (46,1 %), seguida de la montubia (62,6 %) y la afroecuatoriana (64,2 %),
frente al 75,0 % de la población mestiza: una brecha de 28,9 pp entre el grupo más y menos
conectado. El mismo patrón se reproduce en el uso de internet por personas (indígena 57,3 %
frente a mestizo 83,6 %) y, de forma especialmente aguda, en el analfabetismo digital, que
afecta al 10,0 % de la población indígena frente al 1,0 % de la mestiza.

> **Tabla 3.** *Acceso tecnológico por autoidentificación étnica (julio de 2025).*

| Indicador | Indígena | Afroecuatoriano | Montubio | Mestizo |
|---|---|---|---|---|
| Hogares con acceso a internet (%) | 46,1 | 64,2 | 62,6 | 75,0 |
| Personas que usan internet (%) | 57,3 | 82,4 | 73,8 | 83,6 |
| Personas con teléfono inteligente (%) | 37,9 | 57,3 | 61,3 | 62,4 |
| Analfabetismo digital (%) | 10,0 | 2,9 | 3,7 | 1,0 |

*Nota.* Elaboración propia a partir de INEC (2025b).

### 4.2.4 Perfil del excluido digital

Al reunir las desagregaciones se observa que la educación marca una de las mayores diferencias.
Tiene internet el 38,0 % de los hogares cuyo jefe no tiene instrucción, frente al 88,5 % de
aquellos cuyo jefe cuenta con educación superior: una distancia de 50,5 puntos porcentuales.
En el uso individual, la diferencia llega a 61,3 puntos (29,7 % frente a 91,0 %). Los menores
niveles de acceso se concentran en hogares rurales, del quintil de ingreso más bajo, con
autoidentificación indígena y bajo nivel de instrucción. Estas características pueden
coincidir en un mismo hogar, por lo que una medida basada en un solo indicador dejaría fuera
parte del problema.

### 4.2.5 Dimensión provincial de la brecha

El análisis territorial por provincia —construido a partir de la re-agregación de los
microdatos ENEMDU-TIC con factor de expansión— revela una desigualdad espacial considerable
que la lectura nacional o urbano-rural no captura. En 2025, el acceso a internet de los
hogares osciló entre 86,3 % en Azuay (la provincia mejor conectada), seguida de Pichincha
(84,7 %), y apenas 20,3 % en Pastaza (la de menor acceso), lo que arroja una **brecha
territorial de 66,0 pp** entre la provincia más y la menos conectada (ver Tabla 4). Las
provincias amazónicas concentran los valores más bajos (Pastaza 20,3 %; Napo 55,4 %; Morona
Santiago 61,8 %; Orellana 62,8 %).

A la desigualdad entre provincias se suma una marcada desigualdad **interna** urbano-rural en
varias de ellas. Pastaza presenta la brecha intraprovincial más extrema (área urbana 71,9 %
frente a rural 15,6 %; 56,3 pp), seguida de Chimborazo (39,2 pp) y Morona Santiago
(37,6 pp). Esto indica que, en buena parte del país, el rezago se concentra en las zonas
rurales de provincias amazónicas y de la sierra central.

> **Tabla 4.** *Acceso a internet en el hogar por provincia (2025): provincias extremas.*

| Provincia | Total (%) | Urbana (%) | Rural (%) | Brecha U-R (pp) |
|---|---|---|---|---|
| Azuay | 86,3 | 91,0 | 79,5 | 11,5 |
| Pichincha | 84,7 | 85,7 | 76,5 | 9,2 |
| Sucumbíos | 79,8 | 87,1 | 69,8 | 17,3 |
| … | | | | |
| Napo | 55,4 | 76,3 | 48,5 | 27,8 |
| Morona Santiago | 61,8 | 90,5 | 52,8 | 37,6 |
| Pastaza | 20,3 | 71,9 | 15,6 | 56,3 |
| **Promedio nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC, 2025b). U-R = urbano-rural; pp = puntos porcentuales. Las estimaciones
provinciales se basan en submuestras de menor tamaño (del orden de 100 a 160 hogares por
provincia, y menos en el corte rural), por lo que deben interpretarse con mayor margen de
error que las cifras nacionales.

Cabe acotar que, entre 2022 y 2025, mientras el promedio nacional subió de 60,4 % a 71,3 %,
la brecha territorial entre la provincia extrema superior y la inferior aumentó (de 56,5 pp
en 2022 a 66,0 pp en 2025), debido a que Pastaza no solo no avanzó sino que retrocedió
(23,1 % en 2022 frente a 20,3 % en 2025). Este hallazgo matiza el optimismo de la mejora
nacional: el crecimiento agregado puede coexistir con el estancamiento o retroceso de las
provincias más rezagadas.

## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de hipótesis)

**Fuente de datos:** `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`,
`/analisis/regresion-multiple`.

### 4.3.1 Análisis de correlación

Se calcularon los coeficientes de correlación de Pearson y Spearman entre el uso de internet
(porcentaje de la población, Banco Mundial) y los principales factores socioeconómicos de
contexto, para el período 2000–2024 (ver Tabla 5). El uso de internet presenta una
correlación positiva muy fuerte y significativa con el PIB per cápita (*r* = 0,93;
*p* < 0,001) y con el grado de urbanización (*r* = 0,85; *p* < 0,001), y una correlación
negativa fuerte y significativa con la pobreza extrema (*r* = −0,71; *p* < 0,001). En
cambio, la relación con el gasto público en educación (*r* = 0,21; *p* = 0,42) y con el
desempleo (*r* = −0,18; *p* = 0,39) no resultó estadísticamente significativa.

> **Tabla 5.** *Correlación entre el uso de internet y factores socioeconómicos (2000–2024).*

| Factor (variable X) | *r* (Pearson) | *p* | Interpretación |
|---|---|---|---|
| PIB per cápita | 0,93 | <0,001 | Positiva muy fuerte |
| Población urbana (%) | 0,85 | <0,001 | Positiva muy fuerte |
| Pobreza < $2,15/día (%) | −0,71 | <0,001 | Negativa fuerte |
| Gasto en educación (% PIB) | 0,21 | 0,417 | No significativa |
| Desempleo (%) | −0,18 | 0,389 | No significativa |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La variable dependiente es el
porcentaje de individuos que usan internet (IT.NET.USER.ZS).

### 4.3.2 Modelo de regresión múltiple

Para estimar el efecto conjunto de los factores socioeconómicos se ajustó un modelo de
regresión lineal múltiple por mínimos cuadrados ordinarios (OLS), con el uso de internet como
variable dependiente y el PIB per cápita, la pobreza extrema y el gasto público en educación
como variables explicativas (n = 17 años, 2000–2024). El modelo es globalmente significativo
y de alto poder explicativo: R² = 0,86 (R² ajustado = 0,83; *p* del modelo < 0,001), es
decir, las tres variables en conjunto explican el 86 % de la variación histórica del uso de
internet (ver Tabla 6).

A nivel de coeficientes individuales, el PIB per cápita resultó positivo y significativo
(+0,014 pp de uso de internet por cada dólar adicional de PIB per cápita; *p* = 0,012). El
gasto en educación resultó significativo pero con signo negativo (*p* = 0,017), un resultado
contraintuitivo respecto a la hipótesis. La pobreza, pese a su fuerte correlación bivariada,
no resultó significativa dentro del modelo (*p* = 0,37).

> **Tabla 6.** *Coeficientes del modelo de regresión múltiple (variable dependiente: uso de
> internet, %).*

| Variable | Coeficiente | *p* | Significativo (*p* < 0,05) | VIF |
|---|---|---|---|---|
| Intercepto | 44,704 | 0,419 | No | — |
| PIB per cápita (USD) | 0,0136 | 0,012 | Sí | 8,46 |
| Pobreza < $2,15/día (%) | −1,197 | 0,366 | No | 18,23 |
| Gasto en educación (% PIB) | −14,866 | 0,017 | Sí | 5,58 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). n = 17; R² = 0,86; R² ajustado
= 0,83; *p* del modelo < 0,001. VIF = factor de inflación de la varianza; valores > 10
indican multicolinealidad severa y valores > 5, moderada (Gujarati & Porter, 2009).

El diagnóstico de multicolinealidad mediante el **factor de inflación de la varianza (VIF)**
—anunciado en la metodología (§3.6.3)— confirma la fuente de estas anomalías: la
pobreza presenta un VIF de 18,23, muy por encima del umbral de 10 que señala multicolinealidad
severa, y el PIB per cápita un VIF de 8,46, en la zona de alerta; solo el gasto en educación
(VIF = 5,58) se mantiene en un nivel moderado. En otras palabras, la pobreza comparte tanta
información con el resto de predictores —de forma destacada con el PIB per cápita y la
urbanización— que su varianza estimada se infla y su coeficiente pierde precisión y
significancia, pese a su fuerte asociación bivariada (§4.3.1). Por ello, el signo negativo del
gasto en educación y la pérdida de significancia de la pobreza dentro del modelo deben
interpretarse con cautela y no como evidencia de una relación causal inversa. Estos resultados
son consistentes con la presencia de multicolinealidad —los factores socioeconómicos están
fuertemente correlacionados entre sí (por ejemplo, pobreza y urbanización presentan
*r* = −0,96)— y con las limitaciones de una serie temporal corta (17 observaciones anuales).
En el análisis bivariado, el gasto en educación no muestra asociación significativa con el uso
de internet (§4.3.1), por lo que su coeficiente negativo en el modelo multivariado
probablemente refleja un artefacto estadístico antes que un efecto sustantivo. Se reporta este
hallazgo de manera transparente por exigencia de honestidad metodológica.

### 4.3.3 Contraste de la hipótesis

Sobre la base de los resultados anteriores se contrasta la hipótesis planteada en §1.5. La
hipótesis nula (H0) sostiene que no existe asociación estadísticamente significativa entre
los factores socioeconómicos y el acceso a recursos tecnológicos. Dado que el modelo de
regresión múltiple es globalmente significativo (*p* < 0,001) y que las correlaciones con el
PIB per cápita y con la pobreza son fuertes y significativas (*p* < 0,001), **se rechaza la
hipótesis nula**: los factores socioeconómicos se asocian de manera significativa con el
acceso a internet en el Ecuador.

No obstante, el respaldo a la hipótesis de investigación (Hi) es parcial. Se confirma de
forma robusta el componente referido al ingreso —mayores niveles de PIB per cápita se
asocian con mayor acceso— y, en el análisis bivariado, el componente referido a la pobreza
—menores niveles de pobreza se asocian con mayor acceso—. En cambio, no se confirma el
componente referido al gasto público en educación, cuya relación no es significativa en
términos bivariados y presenta un signo inesperado en el modelo multivariado. Conviene
reiterar que, por tratarse de un diseño no experimental sobre datos secundarios, estas
asociaciones no autorizan a inferir causalidad: describen una covariación histórica, no un
mecanismo causal demostrado.

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha`.

### 4.4.1 Proyección de los principales indicadores

Se proyectaron los principales indicadores de acceso hacia el año 2030 mediante cuatro métodos
—regresión lineal, suavizado exponencial de Holt, ARIMA y media móvil—, seleccionando para cada serie el método
con menor error en la validación por backtesting (entrenamiento sin los dos últimos años y
evaluación mediante MAE y MAPE). Para el uso de internet por personas, el método recomendado
fue la regresión lineal (MAPE = 0,3 %), que proyecta alcanzar el 95,4 % en 2030 en el
escenario tendencial (intervalo de escenarios entre 90,5 % y 100 %). Para el acceso de los
hogares, el método recomendado fue ARIMA (MAPE = 0,76 %), con una proyección tendencial de
94,5 % en 2030 (entre 83,5 % y 94,5 %). La tenencia de teléfono inteligente se proyecta hacia
el 68,6 % en 2030 mediante ARIMA (ver Tabla 7).

> **Tabla 7.** *Proyección de los indicadores de acceso al año 2030 (escenarios).*

| Indicador | 2025 (obs.) | 2030 pesimista | 2030 tendencial | 2030 optimista | Método | MAPE (%) |
|---|---|---|---|---|---|---|
| Personas que usan internet (%) | 80,1 | 90,5 | 95,4 | 100,0 | Regresión lineal | 0,3 |
| Hogares con acceso a internet (%) | 71,3 | 83,5 | 94,5 | 94,5 | ARIMA | 0,76 |
| Personas con teléfono inteligente (%) | 59,3 | 68,6 | 68,6 | 93,5 | ARIMA | 2,75 |

*Nota.* Elaboración propia. Los escenarios optimista y pesimista corresponden a los límites
del intervalo de predicción al 80 % de la regresión lineal y se expanden cuando es necesario
para contener la proyección del método recomendado por *backtesting*. La coincidencia de
dos escenarios refleja que la banda lineal queda por completo a un lado de la proyección
central, por lo que no debe interpretarse como una distribución probabilística calibrada.
Los porcentajes se interpretan dentro del rango 0–100 %.

El analfabetismo digital, por su parte, tiende a la práctica erradicación hacia finales de la
década (proyección lineal cercana a 0 % en 2030). Esta proyección, sin embargo, presenta un
error de validación elevado (MAPE > 100 %) debido a que la serie se aproxima a cero, donde el
error porcentual se vuelve inestable; por ello se interpreta cualitativamente —como una
tendencia hacia la reducción casi total— y no como una cifra puntual.

### 4.4.2 Horizonte de cierre de la brecha urbano-rural

Para estimar el horizonte de cierre de la brecha urbano-rural se ajustó una regresión lineal
sobre la serie temporal de la brecha (área urbana menos rural) y se proyectó el año en que
alcanzaría cero. En el acceso a internet de los hogares, la pendiente estimada es de
−0,45 pp por año, lo que situaría el cierre teórico de la brecha hacia el año 2081. Sin
embargo, este ajuste tiene un poder explicativo muy bajo y no significativo (R² = 0,15;
*p* = 0,236), reflejo de la trayectoria irregular descrita en §4.1.2. De hecho, la
proyección lineal de la brecha para 2030 (22,8 pp) es superior a la brecha observada en 2025
(17,9 pp), precisamente porque el modelo se ajusta sobre toda la serie histórica —de
brechas mayores— y no captura el descenso reciente.

La conclusión prudente es que, al ritmo histórico promedio, **la brecha urbano-rural no se
cerraría en el horizonte cercano** y su estimación de cierre es altamente incierta. El
mínimo alcanzado en 2025 es alentador, pero no constituye evidencia suficiente de una
convergencia sostenida; el cierre efectivo de la brecha territorial dependerá de
intervenciones de política pública dirigidas específicamente a las zonas rurales y a las
provincias más rezagadas identificadas en §4.2.5, antes que de la mera continuación de la
tendencia.

El mismo ejercicio aplicado a la brecha urbano-rural en el *uso* de internet por personas
ilustra con más fuerza esta cautela metodológica: el ajuste lineal sobre esa serie tiene un
poder explicativo prácticamente nulo (R² = 0,003; *p* = 0,867), y el año teórico de cierre que
arroja la extrapolación cae varios siglos hacia adelante, un resultado que carece de todo
significado sustantivo y que solo confirma que la tendencia histórica es, en este caso,
indistinguible de una ausencia de tendencia. Por ello, en el sistema desarrollado para este
estudio, cualquier año de cierre estimado más allá de un horizonte de aproximadamente medio
siglo se reporta como "no confiable" en lugar de mostrarse como una fecha puntual, para evitar
que una cifra matemáticamente válida pero sin poder predictivo se lea como un pronóstico. La
lectura correcta no es "la brecha se cerrará el año X", sino que **con los datos y el método
disponibles no puede estimarse de forma confiable cuándo se cerraría** ninguna de las dos
brechas —hogares o personas— si solo se extrapola la tendencia pasada.

> **Figura 1.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota.
> Elaboración propia.*

![Figura 1. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

### 4.4.3 Validación externa de las proyecciones

**Fuente de datos:** `/api/prediccion/validacion-externa`; `fmi_weo_ecuador.csv` (Fondo Monetario Internacional [FMI], 2026); metas de conectividad de la UIT y la ONU (International Telecommunication Union [ITU] & Office of the Secretary-General's Envoy on Technology, 2022).

Para valorar la plausibilidad de las proyecciones propias, estas se contrastaron con dos
referencias externas independientes. La primera es un contraste contra un **pronóstico
institucional**: la proyección del PIB per cápita generada por el sistema (método ARIMA,
seleccionado por backtesting) se comparó con la del *World Economic Outlook* de abril de
2026 del Fondo Monetario Internacional, que constituye el pronóstico macroeconómico de
referencia a nivel internacional. Ambas trayectorias resultan consistentes: la diferencia
absoluta promedio en el período 2025–2030 es de 5,97 %, con una divergencia que crece
gradualmente desde −2,09 % en 2025 hasta −9,09 % en 2030 (ver Tabla 8). La proyección propia
es sistemáticamente más conservadora que la del FMI —lo esperable, dado que el método de
ARIMA extrapola la serie histórica observada sin incorporar los supuestos de política
económica que el FMI sí modela—, pero se mantiene en el mismo orden de magnitud y con la
misma dirección, lo que respalda que el módulo prospectivo del sistema produce
extrapolaciones plausibles y no artefactos del método.

> **Tabla 8.** *Proyección propia del PIB per cápita frente al World Economic Outlook del
> FMI (USD corrientes).*

| Año | Sistema (ARIMA) | FMI WEO (abr. 2026) | Diferencia (%) |
|---|---|---|---|
| 2025 | 7 048,1 | 7 198,6 | −2,09 |
| 2026 | 7 221,5 | 7 574,9 | −4,66 |
| 2027 | 7 394,9 | 7 839,4 | −5,67 |
| 2028 | 7 568,3 | 8 102,7 | −6,60 |
| 2029 | 7 741,7 | 8 389,9 | −7,73 |
| 2030 | 7 915,1 | 8 706,5 | −9,09 |

*Nota.* Elaboración propia a partir de FMI (2026). La proyección propia parte del último
dato observado del Banco Mundial (2024); la del FMI incorpora estimaciones y supuestos de
política propios.

La segunda referencia es un contraste contra una **meta normativa**: las metas de
conectividad universal y significativa al año 2030 establecidas por la Unión Internacional
de Telecomunicaciones y la Oficina del Enviado para la Tecnología del Secretario General de
las Naciones Unidas, que fijan como aspiración la universalidad del uso de internet (población
de 15 años y más) y del acceso de los hogares, y consideran la meta "cumplida o casi
cumplida" a partir del 95 % (ITU & Office of the Secretary-General's Envoy on Technology,
2022). El contraste arroja un resultado dual: en el **uso individual de internet**, el
escenario tendencial del sistema (96,1 % en 2030, serie del Banco Mundial) alcanzaría el
umbral del 95 % precisamente en 2030, por lo que el Ecuador cumpliría la meta si la
tendencia se sostiene; en cambio, en el **acceso de los hogares**, el escenario tendencial
(94,45 % en 2030) quedaría ligeramente por debajo del umbral, que se alcanzaría hacia 2031, y el
escenario pesimista lo situaría más lejos (83,47 % en 2030). Conviene subrayar la
naturaleza distinta de ambos contrastes: la comparación con el FMI valida el método (dos
pronósticos independientes convergen), mientras que la meta UIT valora la suficiencia del
ritmo (a dónde debería llegar el país); que el primero sea favorable y el segundo solo
parcialmente refuerza la conclusión de §4.4.2: la trayectoria inercial es buena pero no
basta, especialmente en la dimensión del hogar, donde pesa la brecha territorial y rural
documentada en §4.2.

## 4.5 Modelo predictivo del acceso a internet a nivel de hogar (profundización del OE3)

**Fuente de datos:** `/api/ml/modelo-acceso`, `/api/ml/evolucion-determinantes`;
`ml_hogares_tic.csv` (construido desde los microdatos ENEMDU-TIC 2022–2025).

El análisis de §4.3 estableció la asociación entre factores socioeconómicos y acceso a
internet sobre series agregadas anuales (n = 17 años), un diseño informativo pero limitado
por el reducido número de observaciones y por la multicolinealidad entre agregados
nacionales. Para superar esas limitaciones, esta sección desciende al nivel del **hogar
individual**: se entrenaron modelos de clasificación supervisada que predicen si un hogar
tiene acceso a internet (variable `vi20` de la ENEMDU-TIC) a partir de sus características
socioeconómicas, usando los microdatos de la ola de julio de 2025 (8 526 hogares con
información completa, el 99,1 % de la muestra) ponderados por el factor de expansión.

### 4.5.1 Especificación y desempeño de los modelos

Se entrenaron dos modelos complementarios: una **regresión logística** (interpretable: sus
coeficientes cuantifican la dirección y magnitud del efecto de cada variable) y un **bosque
aleatorio** (*Random Forest*; capaz de capturar relaciones no lineales e interacciones). Los
predictores comprenden el área de residencia, la provincia, la tenencia de la vivienda, el
tamaño y la composición del hogar (número de miembros, menores de edad, asistencia de algún
miembro a clases) y las características del jefe de hogar (sexo, edad, nivel de instrucción,
ocupación, afiliación a la seguridad social e ingreso per cápita del hogar, en logaritmo).
De forma deliberada se **excluyó el equipamiento tecnológico del hogar** (computadora,
teléfono inteligente, televisor inteligente) como predictor, pues forma parte del mismo
constructo que la variable objetivo —el acceso a recursos tecnológicos— y su inclusión
habría inflado artificialmente el desempeño (fuga de información). Los modelos se evaluaron
sobre una partición de prueba del 25 % (2 132 hogares), estratificada y nunca vista durante
el entrenamiento.

Ambos modelos alcanzan un desempeño satisfactorio y prácticamente equivalente: un área bajo
la curva ROC (AUC) de 0,795 la regresión logística y de 0,797 el bosque aleatorio, con una
exactitud ponderada de 79,0 % y 78,3 % respectivamente (ver Tabla 9). Que un conjunto de
variables puramente socioeconómicas —sin ninguna variable tecnológica— permita clasificar
correctamente a cerca de cuatro de cada cinco hogares constituye, en sí mismo, el hallazgo
central: **la condición socioeconómica del hogar contiene información suficiente para
anticipar su acceso a internet**, lo que refuerza a escala micro el rechazo de la hipótesis
nula establecido en §4.3.3. La equivalencia entre ambos modelos indica, además, que la
relación es fundamentalmente aditiva y monótona: el bosque aleatorio, pese a su capacidad de
capturar no linealidades, no supera de forma material al modelo lineal.

> **Tabla 9.** *Desempeño de los modelos de clasificación sobre la partición de prueba
> (2 132 hogares, ola de julio de 2025; métricas ponderadas por factor de expansión).*

| Métrica | Regresión logística | Random Forest |
|---|---|---|
| AUC (ROC) | 0,795 | 0,797 |
| Exactitud | 0,790 | 0,783 |
| Precisión | 0,811 | 0,799 |
| Sensibilidad | 0,926 | 0,934 |
| F1 | 0,864 | 0,862 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b). AUC = área bajo la curva; ROC = curva característica operativa del receptor; F1 = media armónica de precisión y sensibilidad. Partición
75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo; semilla fija para
reproducibilidad. La sensibilidad elevada y la menor especificidad reflejan que la clase
mayoritaria es tener acceso (71,4 % ponderado): los modelos aciertan más al identificar
hogares conectados que hogares excluidos.

La curva característica operativa del receptor (ROC) de ambos modelos (Figura 2) se sitúa
claramente por encima de la diagonal de azar en todo el rango, confirmando visualmente la
capacidad discriminativa reportada en la Tabla 9 y la práctica equivalencia entre la regresión
logística y el bosque aleatorio.

> **Figura 2.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 2. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

### 4.5.2 Determinantes del acceso a nivel de hogar

Los coeficientes estandarizados de la regresión logística —cuyas magnitudes son comparables
entre variables— y las importancias del bosque aleatorio son convergentes en la
identificación de los determinantes (ver Tabla 10). En la regresión logística, los mayores
efectos positivos corresponden al tamaño del hogar (β = 1,17; *odds ratio* [OR] = 3,22), al
nivel de instrucción superior del jefe de hogar (β = 0,92; OR = 2,51 respecto a un jefe sin
instrucción) y medio (β = 0,85; OR = 2,35), a la presencia de algún miembro que asiste a
clases (β = 0,60; OR = 1,83) y al ingreso per cápita del hogar (β = 0,52; OR = 1,68). El
número de menores de 18 años presenta el mayor efecto negativo (β = −0,84; OR = 0,43),
manteniendo constante el tamaño del hogar: a igual número de miembros, los hogares con más
niños —típicamente de mayor dependencia económica— tienen menor probabilidad de estar
conectados. En el bosque aleatorio, el ingreso per cápita es la variable individual más
importante (22,6 % de la importancia total), seguida del tamaño del hogar (16,4 %) y de la
edad del jefe (13,8 %).

> **Tabla 10.** *Principales determinantes del acceso a internet del hogar según ambos
> modelos (ola de julio de 2025).*

| Variable | β (logística, estandarizado) | Odds ratio | Importancia RF |
|---|---|---|---|
| Número de miembros del hogar | +1,17 | 3,22 | 0,164 |
| Instrucción del jefe: superior | +0,92 | 2,51 | 0,020 |
| Instrucción del jefe: media/bachillerato | +0,85 | 2,35 | 0,024 |
| Número de menores de 18 años | −0,84 | 0,43 | 0,061 |
| Algún miembro asiste a clases | +0,60 | 1,83 | 0,054 |
| Ingreso per cápita (log) | +0,52 | 1,68 | 0,226 |
| Jefe afiliado a seguro social | +0,29 | 1,34 | 0,047 |
| Edad del jefe de hogar | −0,27 | 0,77 | 0,138 |

*Nota.* Elaboración propia. Los coeficientes de la regresión logística están estandarizados
(comparables entre sí); el odds ratio indica cuántas veces aumenta (>1) o disminuye (<1) la
probabilidad relativa de acceso por cada desviación estándar de la variable (o frente a la
categoría de referencia). La importancia del Random Forest es la reducción media de
impureza (las 37 variables del modelo suman 1). Las categorías de instrucción se comparan
contra "sin instrucción"; las variables de provincia se incluyen como control y se omiten
de la tabla.

Estos resultados confirman a nivel micro los tres determinantes que el análisis agregado
(§4.3) y la literatura (Botello-Peñaloza, 2015; Chinn & Fairlie, 2007) identifican: el
**ingreso**, la **educación** y la **composición del hogar**, y añaden matices que el
análisis agregado no podía revelar: el efecto protector de tener miembros estudiando
—coherente con la demanda educativa de conectividad—, la penalización asociada a la
dependencia infantil y el efecto negativo de la edad del jefe de hogar, que apunta a una
brecha generacional. Cabe reiterar que, por tratarse de datos observacionales de corte
transversal, estos coeficientes describen asociaciones y no efectos causales.

## 4.6 Perfiles territoriales de la brecha digital

El agrupamiento K-means de las 24 provincias utilizó acceso total y rural a internet, brecha urbano-rural y cambio entre 2022 y 2025. La selección por coeficiente de silueta produjo tres grupos (k = 3; silueta = 0,35). Diez provincias conforman el perfil de conectividad alta (78,0 % de acceso promedio y 6,9 puntos de brecha interna); trece integran el perfil de conectividad media con rezago rural (64,8 % y 24,0 puntos); Pastaza forma un perfil de rezago crítico (20,3 % de acceso y 56,3 puntos de brecha). Esta clasificación sugiere focalizar la intervención rural y priorizar Pastaza, sin interpretar la agrupación como una explicación causal (INEC, 2025b).

# Capítulo V — Marco Propositivo (Elaboración de la propuesta)

En coherencia con la modalidad de proyecto integrador, la investigación no concluye en el
análisis estadístico de los capítulos anteriores, sino que se materializa en un producto
tecnológico funcional. Este capítulo describe esa propuesta: qué es y qué problema resuelve
(§5.1), los recursos con que se construyó (la documentación de recursos), las etapas y la metodología de su desarrollo
(§5.2) y la presentación y validación de sus resultados (§5.3). El producto no sustituye a las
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

## 5.2 Etapas de acción para el desarrollo de la propuesta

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
infraestructura, sin alterar la lógica de análisis (Martin, 2017). El detalle de la arquitectura se documenta en el repositorio del proyecto.

## 5.3 Presentación y análisis de resultados del producto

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

Tercero, la **evidencia de funcionamiento**: se verificaron las siete vistas del sistema en
ejecución. El *dashboard* expone los resultados del Capítulo IV de forma interactiva y trazable:
los KPIs nacionales y la evolución de los indicadores TIC; las brechas por área, quintil y
etnia; el explorador de correlaciones —donde el PIB per cápita frente al uso de internet
reproduce *r* = 0,927—; el cruce de series socioeconómicas y de conectividad; el mapa y el
*ranking* de las 24 provincias; las proyecciones al 2030 con validación por *backtesting* y
el modelo explicativo de regresión múltiple, con R² = 0,862; y el modelo predictivo del acceso
a internet del hogar, con un AUC de 0,795.

Estas verificaciones muestran que el sistema integra, analiza y presenta los datos utilizados
en la investigación. También permiten contrastar las cifras de la interfaz con los resultados
del análisis. La aplicación todavía carece de autenticación, gestión multiusuario y
actualización automática programada, límites coherentes con su naturaleza de
artefacto de investigación reproducible y no de plataforma institucional en producción, y se
retoman como líneas de trabajo futuro (la discusión).

# Capítulo VI — Discusión

Este capítulo interpreta los resultados del Capítulo IV —y la propuesta tecnológica del
Capítulo V— a la luz del marco teórico y los antecedentes del Capítulo II. La discusión se
organiza por objetivo específico y culmina con las limitaciones del estudio. El argumento general que recorre el capítulo es que los
hallazgos empíricos del caso ecuatoriano confirman, con matices, el modelo teórico según el
cual la brecha digital es una expresión tecnológica de desigualdades socioeconómicas
estructurales.

## 6.1 Discusión por objetivo

### 6.1.1 Sobre la evolución histórica (OE1)

Los resultados muestran un crecimiento sostenido y estadísticamente robusto del acceso a
internet —de 32,4 % a 71,3 % de los hogares y de 45,6 % a 80,1 % de las personas entre 2014 y
2025— acompañado de una reducción de la brecha urbano-rural que, sin embargo, no constituye una
tendencia lineal significativa (§4.1). Este patrón es coherente con la advertencia central de
Norris (2001) y van Dijk (2020): la expansión del acceso no se traduce automáticamente en la
desaparición de las desigualdades. El hecho de que el acceso agregado crezca de forma
estadísticamente fuerte (R² = 0,96) mientras la brecha territorial sigue una trayectoria
irregular (R² = 0,15) ilustra empíricamente la tesis de que las brechas se desplazan y
recomponen antes que cerrarse de manera mecánica. Asimismo, el salto de adopción observado en
2020 coincide con lo señalado por Montalbán Román (2025) sobre el efecto catalizador de la
pandemia de COVID-19, que aceleró la incorporación digital pero sobre una estructura de
desigualdad preexistente.

### 6.1.2 Sobre el diagnóstico actual (OE2)

El diagnóstico de 2025 confirma que la brecha digital ecuatoriana reproduce las desigualdades
socioeconómicas, en línea con el marco de Hilbert (2011) y la evidencia regional de la CEPAL
(2018, 2025). Las brechas por quintil de ingreso (33,5 pp en acceso de hogares), por área
(17,9 pp) y por etnia (28,9 pp entre población indígena y mestiza) coinciden, en sentido y
magnitud, con los patrones que la CEPAL documenta para la región —donde las brechas por
quintil llegaban a 20 pp y las urbano-rurales promediaban 27 pp—. El perfil del excluido
digital identificado en §4.2.4 —rural, del quintil más pobre, indígena y con bajo nivel de
instrucción— reproduce casi exactamente el hallazgo de Botello-Peñaloza (2015) para los
hogares ecuatorianos de 2013, lo que sugiere que, pese al fuerte aumento del acceso en una
década, la *estructura* de la exclusión se ha mantenido estable. La preeminencia del nivel
educativo como eje de mayor desigualdad (hasta 61,3 pp en el uso individual) refuerza el papel
del capital humano que Chinn y Fairlie (2007) sitúan entre los principales determinantes.

La dimensión provincial (§4.2.5) amplía la literatura previa, que rara vez desciende a este
nivel de desagregación para el Ecuador: la brecha territorial de 66,0 pp entre Azuay y Pastaza
y, sobre todo, su ampliación entre 2022 y 2025, matizan el optimismo de la mejora nacional y
muestran que el crecimiento agregado puede coexistir con el estancamiento de las provincias más
rezagadas. La tipología territorial obtenida por aprendizaje no supervisado (§4.6) precisa
este diagnóstico: las 24 provincias no forman un continuo homogéneo sino tres perfiles
cualitativamente distintos —conectividad alta con área rural integrada, conectividad media con
rezago rural marcado, y el rezago crítico de Pastaza, que retrocede mientras el resto avanza—.
Este hallazgo dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no
se reduce a la dicotomía urbano-rural: en efecto, el rasgo que separa a los dos grupos
mayoritarios no es su nivel de acceso urbano —relativamente alto en ambos— sino la integración
o el abandono de sus zonas rurales internas, lo que desplaza el foco de la política desde el
promedio provincial hacia la brecha *dentro* de cada provincia. Finalmente, la posición
brecha territorial observada concuerda con el diagnóstico del Banco Mundial (2024).

### 6.1.3 Sobre la relación socioeconómica (OE3)

El contraste de hipótesis (§4.3) respalda el modelo teórico de determinantes: la fuerte
correlación del uso de internet con el PIB per cápita (*r* = 0,93) y con la pobreza
(*r* = −0,71), y la significancia global del modelo de regresión (R² = 0,86), confirman que
los factores socioeconómicos se asocian significativamente con el acceso tecnológico, en plena
coincidencia con Chinn y Fairlie (2007) —para quienes el ingreso es el determinante
principal— y con Botello-Peñaloza (2015). No obstante, dos resultados exigen una lectura
cuidadosa. Primero, la pérdida de significancia de la pobreza en el modelo multivariado, pese
a su fuerte correlación bivariada, se explica por la elevada multicolinealidad entre los
predictores (por ejemplo, pobreza y urbanización con *r* = −0,96), un problema metodológico
conocido en este tipo de modelos. Segundo, el signo negativo y significativo del gasto en
educación contradice la expectativa teórica; antes que interpretarlo como un efecto sustantivo
—lo que carecería de respaldo teórico—, se interpreta como un artefacto estadístico derivado
de la multicolinealidad y de la serie corta, máxime cuando el análisis bivariado no halla
asociación significativa. Reportar este resultado de forma transparente, en lugar de omitirlo,
es coherente con la exigencia de honestidad metodológica y con la advertencia, recurrente en
la literatura, de no confundir asociación con causalidad.

El modelo predictivo a nivel de hogar (§4.5) refuerza esta conclusión desde un diseño que
supera precisamente las dos debilidades del análisis agregado —la serie corta y la
multicolinealidad—, al trabajar con 8 526 hogares individuales de la ola de 2025 (y 34 766 en
el conjunto 2022–2025). Que un clasificador alimentado exclusivamente con variables
socioeconómicas alcance un AUC cercano a 0,80 demuestra que la condición socioeconómica del
hogar contiene información suficiente para anticipar su acceso a internet, lo que constituye
una confirmación independiente —a otra escala y con otra técnica— del rechazo de la hipótesis
nula. Los determinantes identificados (ingreso per cápita, nivel de instrucción del jefe de
hogar, composición del hogar) coinciden con los que Botello-Peñaloza (2015) halló con un
modelo logit sobre los microdatos de 2013, lo que indica que la estructura de la exclusión ha
permanecido estable durante más de una década, y con el peso del ingreso y del capital humano
que Chinn y Fairlie (2007) documentan entre países. La práctica equivalencia entre la
regresión logística y el bosque aleatorio (AUC de 0,795 frente a 0,797) aporta, además, un
matiz metodológico relevante: la relación entre condición socioeconómica y acceso es
esencialmente aditiva y monótona, sin interacciones complejas que el modelo lineal no capture
(James et al., 2021). Finalmente, la caída monótona del AUC entre 2022 y 2025 (de 0,834 a
0,795) admite una lectura sustantiva coherente con Cruz-Jesus et al. (2016), quienes
documentaron la reducción gradual —sin desaparición— de la brecha educativa digital en Europa:
a medida que el acceso se masifica, pierde estratificación socioeconómica; la desigualdad no
desaparece, pero se atenúa en el margen.

### 6.1.4 Sobre las proyecciones (OE4)

Las proyecciones (§4.4) sugieren que, de mantenerse las tendencias, el uso de internet
superaría el 95 % y el acceso de los hogares rondaría el 91 % hacia 2030. Estos escenarios son
plausibles a la luz de la trayectoria histórica y de la experiencia regional, pero deben
leerse como extrapolaciones condicionales, no como pronósticos deterministas. El hallazgo más
relevante para la política es que el horizonte de cierre de la brecha urbano-rural es lejano e
incierto (estimación hacia 2081, no significativa): la brecha no se cerraría por la mera
continuación de la tendencia. Este resultado dialoga directamente con van Dijk (2020) y la
CEPAL (2018, 2025), que insisten en que cerrar la brecha requiere intervención deliberada
—infraestructura, asequibilidad y habilidades— y no la sola difusión espontánea de la
tecnología. En otras palabras, el componente prospectivo del estudio convierte una
observación teórica en una implicación de política concreta.

La validación externa (§4.4.3) fortalece la credibilidad de estas extrapolaciones por dos
vías complementarias. Por un lado, la proyección propia del PIB per cápita converge con el
pronóstico independiente del FMI (diferencia absoluta promedio de 5,97 % en 2025–2030), lo que
indica que el módulo prospectivo no produce artefactos del método sino trayectorias del mismo
orden que las de un organismo especializado; la ligera posición conservadora de la proyección
propia es coherente con su naturaleza puramente extrapolativa. Por otro lado, el contraste con
las metas de conectividad universal al 2030 de la UIT y la ONU arroja un resultado dual que
enriquece la lectura de política: el uso individual de internet alcanzaría el umbral del 95 %
justo en 2030, pero el acceso de los hogares quedaría ligeramente por debajo (94,45 %), y no lo alcanzaría
hasta cerca de 2031. Esta asimetría entre persona y hogar es consistente con el peso de la
brecha territorial y rural documentada en §4.2 y §4.6: las personas pueden conectarse por vías
individuales (datos móviles) antes de que sus hogares dispongan de una conexión fija, de modo
que la meta más exigente —y la que mejor refleja la infraestructura— sigue requiriendo
intervención deliberada.

## 6.2 Limitaciones del estudio

La serie TIC tiene once observaciones anuales y un vacío en 2021; el período pandémico puede alterar la tendencia y aumentar la incertidumbre de las proyecciones. Las estimaciones provinciales, en especial las rurales, proceden de submuestras pequeñas. La regresión múltiple usa 17 años y presenta multicolinealidad; además, las series con tendencia común pueden producir correlaciones espurias. Los errores estándar y valores *p* no se corrigieron por la estratificación y conglomeración del diseño muestral, por lo que la significación estadística debe leerse como indicativa.

El estudio es observacional: las asociaciones no prueban causalidad. El clasificador de hogares tiene discriminación moderada (AUC cercano a 0,80) y la tipología de 24 provincias también es exploratoria (silueta = 0,35). Los indicadores del INEC y del Banco Mundial difieren en definición y calendario. El análisis se centra en acceso y uso, sin medir habilidades ni resultados digitales (Hargittai, 2002; van Dijk, 2020). El dashboard es un producto de investigación y todavía no cuenta con evaluación de adopción institucional.

# Conclusiones y recomendaciones

## Conclusiones

**C1 (responde a OE1 — evolución histórica).** El acceso a recursos tecnológicos en el
Ecuador creció de manera sostenida y estadísticamente significativa durante 2014–2025: el
acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso de internet por personas de
45,6 % a 80,1 %, con ritmos de crecimiento que sitúan a indicadores como la tenencia de
teléfono inteligente y la reducción del analfabetismo digital entre los más dinámicos. La
brecha urbano-rural alcanzó en 2025 su mínimo del período (17,9 pp en hogares; 16,8 pp en
personas), pero su trayectoria fue irregular y su reducción no constituye una tendencia
lineal estadísticamente robusta. Se concluye que el país ha avanzado decididamente en el
primer nivel de la brecha digital, sin que ello implique todavía una convergencia territorial
consolidada.

**C2 (responde a OE2 — diagnóstico actual).** En 2025 la brecha digital ecuatoriana
permanece fuertemente estructurada por condiciones socioeconómicas: el acceso aumenta con el
quintil de ingreso (brecha de 33,5 pp entre Q1 y Q5), es menor en el área rural (17,9 pp) y
en la población indígena (28,9 pp respecto a la mestiza), y su eje de mayor desigualdad es el
nivel educativo (hasta 61,3 pp). La desagregación por sexo, en cambio, muestra una brecha reducida y de sentido variable —favorable a los hogares de jefatura masculina en el acceso del hogar (5,4 pp), pero favorable a las mujeres en el uso individual de internet—, lo que la distingue de las demás dimensiones. El perfil del excluido digital corresponde a quienes acumulan
desventajas —hogares rurales, del quintil más pobre, indígenas y con bajo nivel de
instrucción— y se reproduce además territorialmente: la brecha entre la provincia más
conectada (Azuay) y la menos conectada (Pastaza) alcanza 66,0 pp e incluso se amplió entre
2022 y 2025. La tipología territorial construida por aprendizaje no supervisado precisa este
diagnóstico al identificar tres perfiles provinciales cualitativamente distintos: diez
provincias de conectividad alta con área rural integrada, trece de conectividad media cuyo
problema característico es el rezago de sus zonas rurales internas, y el caso crítico de
Pastaza, único territorio que retrocede mientras el resto avanza. En el plano regional, el
Ecuador se ubica rezagado frente a sus pares en uso de internet. Se concluye que el
crecimiento agregado del acceso convive con desigualdades estructurales persistentes y que la
política pública enfrenta tres problemas territoriales distintos, no un continuo homogéneo.

**C3 (responde a OE3 — relación socioeconómica).** Se rechaza la hipótesis nula: los factores
socioeconómicos se asocian de manera estadísticamente significativa con el acceso a internet.
El uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita
(*r* = 0,93) y negativa con la pobreza (*r* = −0,71), y el modelo de regresión múltiple es
globalmente significativo (R² = 0,86; *p* < 0,001), con el PIB per cápita como predictor
significativo. El respaldo a la hipótesis de investigación es, no obstante, parcial en el plano
agregado: se confirma el papel del ingreso, mientras que el efecto de la pobreza pierde
significancia en el modelo multivariado y el del gasto en educación no se confirma, atribuible
a multicolinealidad y a la brevedad de la serie. El modelo de aprendizaje automático a nivel de
hogar confirma la relación de forma independiente y a otra escala: con variables exclusivamente
socioeconómicas —ingreso per cápita, instrucción del jefe de hogar, composición del hogar—, los
clasificadores anticipan el acceso a internet de un hogar con un AUC cercano a 0,80, y la
jerarquía de esos determinantes se mantiene estable en las cuatro olas analizadas (2022–2025),
aunque su poder de discriminación disminuye a medida que el acceso se masifica. Se concluye que
los factores socioeconómicos —de manera destacada el ingreso y la educación— se asocian de forma significativa con el
acceso tecnológico, sin que ello autorice a inferir causalidad.

**C4 (responde a OE4 — futuro).** De mantenerse las tendencias, los principales indicadores de
acceso continuarían creciendo hacia 2030 (uso de internet por encima del 95 % y acceso de
hogares en torno al 94,5 % en el escenario tendencial). La validación externa respalda la
plausibilidad de estas proyecciones —la trayectoria propia del PIB per cápita converge con el
pronóstico independiente del FMI, con una diferencia absoluta promedio de 5,97 %— y, a la vez, califica
su suficiencia frente a las metas de conectividad universal de la UIT y la ONU: el uso
individual alcanzaría el umbral del 95 % en 2030, pero el acceso de los hogares quedaría por
debajo de la meta. Además, el horizonte de cierre de la brecha urbano-rural es lejano e
incierto: la tendencia de reducción no es significativa y su extrapolación sitúa el cierre
teórico muy lejos del horizonte de planificación. Se concluye que la brecha territorial no se
cerraría por la sola continuación de la tendencia y que su cierre depende de intervenciones
deliberadas de política pública.

**Conclusión general (responde a la pregunta central).** El ingreso, la pobreza, la educación,
el área de residencia, la pertenencia étnica y la provincia se asocian con diferencias en el
acceso tecnológico en Ecuador. El aumento del acceso durante la última década no ha eliminado
esas diferencias. Los resultados respaldan políticas dirigidas a los grupos y territorios con
menor conectividad. Para apoyar esas decisiones, el sistema reúne fuentes oficiales, muestra
la evolución de los indicadores y permite explorar asociaciones y proyecciones. Su componente
de aprendizaje automático modela el acceso a escala de hogar y agrupa perfiles territoriales;
estos resultados deben interpretarse dentro de las limitaciones del diseño observacional.

**Conclusión tecnológica del proyecto integrador.** La aplicación reúne los datos dispersos en
un *backend*, servicios estadísticos y un tablero interactivo. La API y las siete vistas del
*frontend* permiten consultar los resultados centrales de la tesis y contrastar las cifras
presentadas con las series procesadas. Esto ofrece a usuarios académicos y técnicos una forma
de explorar el análisis y de repetir sus pasos principales.

## Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en
conectividad en los grupos y territorios identificados como más excluidos: las zonas rurales,
los hogares del quintil de ingresos más bajo, la población indígena y, de forma prioritaria,
las provincias amazónicas y de la sierra central con mayor rezago (en particular Pastaza, Napo
y Morona Santiago). Dado que el nivel educativo es el principal eje de desigualdad, las
políticas de conectividad deben acompañarse de programas de alfabetización y competencias
digitales, abordando así no solo el primer nivel de la brecha, sino también el segundo. La
tipología territorial de §4.6 permite traducir esta recomendación en una **estrategia de
focalización diferenciada por perfil**, que se sintetiza en la Tabla 11: no todas las provincias
enfrentan el mismo problema, por lo que el mismo presupuesto rinde más si se asigna según el
perfil de cada territorio.

> **Tabla 11.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. |
| Rezago crítico | 1 (Pastaza) | Acceso muy bajo y en retroceso; brecha U-R extrema (56 pp) | Intervención integral y prioritaria (infraestructura troncal + última milla + asequibilidad), con seguimiento específico por su tendencia negativa. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La estrategia asume que la
focalización por perfil es más costo-eficiente que una asignación uniforme, dado que el
problema característico difiere entre grupos (universalización vs. brecha rural interna vs.
rezago estructural).

**A la academia.** Extender el modelado a nivel de hogar iniciado en este estudio hacia diseños
longitudinales de panel que sigan a los mismos hogares en el tiempo y permitan aproximarse a
relaciones causales más allá de la asociación; incorporar las dimensiones de habilidades y de
resultados del uso (segundo y tercer nivel de la brecha), no capturadas por los indicadores de
acceso; y refinar la tipología territorial con más rasgos (calidad y asequibilidad del
servicio) y unidades de menor escala (cantones).

**Técnicas / del sistema.** Mantener actualizado el pipeline de integración de datos a medida
que el INEC y el Banco Mundial publiquen nuevas mediciones; ampliar y consolidar la
desagregación provincial incorporada en este estudio; robustecer los modelos de proyección
conforme se acumulen más observaciones, reevaluando periódicamente el método recomendado por
backtesting; y reentrenar los modelos de aprendizaje automático con cada nueva ola de la
ENEMDU-TIC, monitoreando la evolución de su capacidad discriminativa como indicador indirecto
de la desestratificación del acceso.

**Al producto tecnológico.** Preparar una versión desplegable del dashboard con documentación de
uso, control de versiones de datos, actualización programada de fuentes y pruebas de calidad más
amplias (rendimiento, accesibilidad y seguridad básica). Esto permitiría que el sistema pase de
artefacto académico reproducible a herramienta institucional de consulta y apoyo a decisiones.

# Referencias

Banco Mundial. (2024). *Economía digital para América Latina y el Caribe: Diagnóstico de país, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. https://data.worldbank.org/indicator

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Chinn, M. D., & Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Comisión Económica para América Latina y el Caribe. (2018). *Estado de la banda ancha en América Latina y el Caribe 2017* (LC/TS.2018/11). Naciones Unidas. https://www.cepal.org/es/publicaciones/43365-estado-la-banda-ancha-america-latina-caribe-2017

Comisión Económica para América Latina y el Caribe. (2025). *Superar las trampas del desarrollo de América Latina y el Caribe en la era digital: El potencial transformador de las tecnologías digitales y la inteligencia artificial* (LC/CMSI.9/3/Rev.1). Naciones Unidas. https://www.cepal.org/es/publicaciones/80841-superar-trampas-desarrollo-america-latina-caribe-la-era-digital-potencial

Constitución de la República del Ecuador. (2008). Registro Oficial 449 de 20 de octubre de 2008.

Cruz-Jesus, F., Vicente, M. R., Bacao, F., & Oliveira, T. (2016). The education-related digital divide: An analysis for the EU-28. *Computers in Human Behavior, 56*, 72–82. https://doi.org/10.1016/j.chb.2015.11.027

Draper, N. R., & Smith, H. (1998). *Applied regression analysis* (3.ª ed.). Wiley.

Fondo Monetario Internacional. (2026). *World Economic Outlook database: Abril de 2026* [Conjunto de datos]. https://data.imf.org/Datasets/WEO

Gujarati, D. N., & Porter, D. C. (2009). *Basic econometrics* (5.ª ed.). McGraw-Hill.

Hargittai, E. (2002). Second-level digital divide: Differences in people's online skills. *First Monday, 7*(4). https://doi.org/10.5210/fm.v7i4.942

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Holt, C. C. (2004). Forecasting seasonals and trends by exponentially weighted moving averages. *International Journal of Forecasting, 20*(1), 5–10. https://doi.org/10.1016/j.ijforecast.2003.09.015

Hosmer, D. W., Lemeshow, S., & Sturdivant, R. X. (2013). *Applied logistic regression* (3.ª ed.). Wiley. https://doi.org/10.1002/9781118548387

Instituto Nacional de Estadística y Censos. (2025a). *Pobreza por ingresos: Resultados diciembre 2025* [Conjunto de datos]. https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Conjunto de datos]. https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

International Telecommunication Union & Office of the Secretary-General's Envoy on Technology. (2022). *Achieving universal and meaningful digital connectivity: Setting a baseline and targets for 2030*. https://www.itu.int/itu-d/meetings/statistics/wp-content/uploads/sites/8/2022/04/UniversalMeaningfulDigitalConnectivityTargets2030.pdf

James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). *An introduction to statistical learning: With applications in R* (2.ª ed.). Springer. https://doi.org/10.1007/978-1-0716-1418-1

Ley Orgánica de Telecomunicaciones. (2015). Registro Oficial Suplemento No. 439 de 18 de febrero de 2015. https://www.telecomunicaciones.gob.ec/wp-content/uploads/downloads/2016/05/Ley-Org%C3%A1nica-de-Telecomunicaciones.pdf

MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. En L. M. Le Cam & J. Neyman (Eds.), *Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability* (Vol. 1, pp. 281–297). University of California Press.

Martin, R. C. (2017). *Clean architecture: A craftsman's guide to software structure and design*. Prentice Hall.

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2022). *Agenda de Transformación Digital del Ecuador 2022–2025*. https://www.telecomunicaciones.gob.ec/wp-content/uploads/2022/08/Agenda-transformacion-digital-2022-2025.pdf

Mocnik, D., & Sirec, K. (2010). The determinants of Internet use controlling for income level: Cross-country empirical evidence. *Information Economics and Policy, 22*(3), 243–256. https://doi.org/10.1016/j.infoecopol.2010.01.002

Montalbán Román, E. O. (2025). *La brecha digital y su impacto en la desigualdad social* [Ensayo académico, Universidad Laica Eloy Alfaro de Manabí]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/8611

Muñoz Olvera, E. Y., Jácome Bastidas, E. G., & Medina Espinoza, G. J. (2024). Análisis de la brecha digital y el acceso a recursos tecnológicos en las instituciones de educación secundaria en Ecuador. *Ciencia Latina Revista Científica Multidisciplinar, 8*(2), 6698–6719. https://doi.org/10.37811/cl_rcm.v8i2.11086

Norris, P. (2001). *Digital divide: Civic engagement, information poverty, and the Internet worldwide*. Cambridge University Press. https://doi.org/10.1017/CBO9781139164887

Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8.ª ed.). McGraw-Hill Education.

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Scheerder, A., van Deursen, A. J. A. M., & van Dijk, J. A. G. M. (2017). Determinants of Internet skills, uses and outcomes. A systematic review of the second- and third-level digital divide. *Telematics and Informatics, 34*(8), 1607–1624. https://doi.org/10.1016/j.tele.2017.07.007

Universidad Laica "Eloy Alfaro" de Manabí. (s. f.). *Ingeniería en Sistemas* [Colección del repositorio institucional]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/17

van Dijk, J. A. G. M. (2020). *The digital divide*. Polity Press.

Veintimilla Rojas, C. M. (2025). *Análisis del gobierno electrónico y la brecha tecnológica en el Ecuador* [Tesis de grado, Universidad Técnica Particular de Loja]. Repositorio Institucional UTPL. https://dspace.utpl.edu.ec/handle/29.500.19856/73447

Vicente, M. R., & López, A. J. (2011). Assessing the regional digital divide across the European Union-27. *Telecommunications Policy, 35*(3), 220–237. https://doi.org/10.1016/j.telpol.2010.12.013

Wickham, H. (2014). Tidy data. *Journal of Statistical Software, 59*(10), 1–23. https://doi.org/10.18637/jss.v059.i10
