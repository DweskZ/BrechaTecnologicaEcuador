# Resumen

La brecha digital se asocia con desigualdades socioeconómicas, pero en el Ecuador los datos para
estudiarla están dispersos en fuentes oficiales heterogéneas. Este trabajo analizó la relación entre
los factores socioeconómicos y el acceso a recursos tecnológicos mediante analítica de datos
aplicada a fuentes del INEC y del Banco Mundial. Con un enfoque cuantitativo, no experimental y longitudinal
(2000–2025), se integraron datos secundarios en un sistema reproducible y se aplicaron tendencias,
regresión, proyecciones validadas por *backtesting*, clasificación supervisada sobre 34 766 hogares de la ENEMDU-TIC
2022–2025, agrupamiento de provincias y una descomposición de Fairlie. El acceso de los hogares a
internet creció de 32,4 % (2014) a 71,3 % (2025), con brechas de 17,9 puntos porcentuales entre las
áreas urbana y rural, de 33,5 entre quintiles de ingreso y de 30,9 entre las provincias extremas con
estimación estable, cuyo nivel es plausible frente al Censo 2022. La asociación agregada del uso de
internet con el PIB per cápita (r = 0,93) permite rechazar la hipótesis nula solo en niveles: no se
sostiene al controlar la tendencia ni en primeras diferencias. A nivel de hogar, las variables
socioeconómicas discriminan el acceso con un AUC cercano a 0,80. La descomposición indica que la
brecha entre quintiles extremos se asocia casi por completo (98 %) con características observadas
de los hogares, en parte de forma mecánica, mientras que cerca del 40 % de la brecha urbano-rural
(9,9 puntos; IC 95 %: 7,4–12,4) permanece sin explicar, lo que es compatible con factores de oferta
territorial, sin demostrarlos. Las proyecciones sitúan el acceso de los hogares en 2030 entre
89,0 % y 94,5 %, por debajo del umbral de 95 % de la UIT, y la brecha urbano-rural no se cerraría
por la sola continuación de la tendencia. Los resultados describen asociaciones, no efectos
causales.

**Palabras clave:** brecha digital, factores socioeconómicos, acceso a internet, descomposición de
Fairlie, Ecuador.


# Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

# Capítulo I — Introducción y planteamiento del problema

## 1.1 Introducción

En Ecuador, conectarse a internet facilita estudiar, trabajar, acceder a servicios y participar
en la vida pública. Sin embargo, disponer de una conexión no garantiza que todas las personas
puedan aprovecharla del mismo modo. La brecha digital comprende diferencias de acceso, uso y
apropiación de las tecnologías de la información y la comunicación (TIC), y los estudios sobre
este fenómeno muestran que el ingreso, la educación y el lugar de residencia influyen en esas
diferencias incluso cuando se amplía la infraestructura de conectividad (Hilbert, 2011;
Norris, 2001; van Dijk, 2020). Los análisis comparativos y longitudinales encuentran una
relación persistente entre estas condiciones sociales y el acceso tecnológico (Chinn & Fairlie,
2007; Cruz-Jesus et al., 2016; Močnik & Širec, 2010; Vicente & López, 2011), y América Latina
no escapa a ese patrón (Comisión Económica para América Latina y el Caribe [CEPAL], 2025b).

En el caso ecuatoriano el acceso ha crecido de manera desigual. En 2025, el 71,3 % de los
hogares tenía internet y el 80,1 % de las personas lo utilizaba (Instituto Nacional de
Estadística y Censos [INEC], 2025b), frente a un 45,6 % de uso una década antes; pero ese
promedio oculta diferencias por área, ingreso, pertenencia étnica y provincia, al punto de que
la distancia entre las provincias extremas supera la brecha urbano-rural. Por ello, la expansión
del servicio debe analizarse junto con la distribución de sus beneficios.

Esta investigación aborda ese problema mediante un enfoque de analítica de datos aplicado a
fuentes oficiales. Integra datos del INEC y del Banco Mundial en un sistema reproducible que
caracteriza la brecha digital en cuatro dimensiones: su evolución histórica (pasado), su estado
actual y su desagregación social y territorial (presente), su relación estadística con los
factores socioeconómicos (dimensión explicativa) y su proyección futura (dimensión
prospectiva). Los resultados pueden explorarse mediante una interfaz de programación de
aplicaciones (API) y un tablero interactivo. Esta decisión de diseño es consistente con el
contexto institucional del trabajo de titulación en la Universidad Laica Eloy Alfaro de Manabí
(ULEAM): en la colección de Ingeniería en Sistemas de su repositorio institucional predominan
los trabajos orientados a resolver un problema concreto mediante un artefacto tecnológico, por
lo que aquí el tablero se asume como instrumento de apoyo a la argumentación empírica y no como
un fin autónomo (Universidad Laica Eloy Alfaro de Manabí, s. f.).

El presente trabajo se organiza en cinco capítulos. El Capítulo I introduce el tema y plantea el
problema, la pregunta de investigación, los objetivos, la justificación, la hipótesis y la
delimitación. El Capítulo II desarrolla el marco teórico. El Capítulo III expone la propuesta:
el diseño metodológico de la investigación, la arquitectura del sistema de analítica construido,
sus etapas de desarrollo y su validación funcional. El Capítulo IV presenta, analiza y discute
los resultados según los cuatro objetivos específicos. El Capítulo V expone las conclusiones
ancladas al cumplimiento de cada objetivo, las limitaciones y las recomendaciones.

## 1.2 Planteamiento y formulación del problema

**Nivel macro (contexto global).** La brecha digital se ha consolidado como un determinante del
desarrollo y un amplificador de las desigualdades socioeconómicas preexistentes (Hilbert,
2011). Desde los primeros estudios comparativos entre países (Chinn & Fairlie, 2007; Norris,
2001) hasta la evidencia comparativa más reciente (Cruz-Jesus et al., 2016; Močnik & Širec, 2010), la literatura converge en que el ingreso, la educación, la infraestructura y el área de residencia se asocian de forma sistemática con el acceso a las TIC, y en que esta desigualdad no se corrige automáticamente
por la sola expansión de la infraestructura (§2.1, §2.2).

**Nivel meso (América Latina y el Caribe).** La CEPAL (2025b) reporta que la región mantiene
brechas de acceso por ingreso y por área geográfica superiores a los 30 puntos porcentuales,
además de un rezago sostenido en habilidades digitales —Ecuador figura entre los países con
menor penetración de habilidades básicas de la región (24 %, frente a un promedio regional de
45 %)—, lo que sitúa el caso ecuatoriano dentro de un problema estructural compartido (§2.1.2).

**Nivel micro (Ecuador).** El acceso está distribuido de forma desigual entre áreas geográficas,
niveles de ingreso y grupos étnicos. En 2025, mientras el 76,6 % de los hogares urbanos disponía
de acceso a internet, en el área rural la cifra descendía al 58,7 %, una diferencia de 17,9
puntos porcentuales (INEC, 2025b). Simultáneamente persisten factores socioeconómicos —una
incidencia de pobreza por ingresos del 21,4 % en diciembre de 2025 (INEC, 2025a) y una tasa de
desempleo del 2,6 % que convive con niveles altos de subempleo— que limitarían la capacidad de
los hogares para adquirir dispositivos y contratar servicios. A esto se suma una dimensión
territorial poco explorada: la desagregación por provincia (§4.2.5) revela que la diferencia
entre la provincia con mayor y menor acceso alcanza decenas de puntos porcentuales, muy por
encima del promedio urbano-rural nacional, lo que sugiere que la geografía por sí sola no explica
el fenómeno y que deben intervenir factores socioeconómicos locales —hipótesis que este estudio
contrasta de manera directa (§1.5, §4.3)—.

**El problema concreto de información.** Los datos necesarios para estudiar esta relación se
encuentran dispersos en múltiples fuentes institucionales (INEC y Banco Mundial), en formatos
heterogéneos que no facilitan su integración ni la correlación entre las variables sociales y la
disponibilidad tecnológica. El INEC publica indicadores TIC, de empleo y de pobreza en tabulados
separados y con periodicidades distintas, mientras que el Banco Mundial ofrece series comparables
internacionalmente pero con rezagos de uno a dos años; ningún producto oficial disponible une
ambas fuentes en un dataset analítico único. Esto dificulta responder, con evidencia integrada,
en qué medida los factores socioeconómicos se asocian con el acceso tecnológico en el país, y
explica por qué los antecedentes nacionales (§2.1.3) suelen limitarse a un año, una fuente o un
sector específico.

**Pregunta central.** ¿Cómo se relacionan los factores socioeconómicos con el acceso a
recursos tecnológicos en el Ecuador durante el período de estudio?

**Preguntas directrices.**

- ¿Cómo ha evolucionado históricamente el acceso a recursos tecnológicos y la brecha digital
  urbano-rural en el Ecuador?
- ¿Cuál es el estado actual de la brecha digital según área, quintil de ingreso, sexo y etnia, y
  cómo se posiciona el Ecuador frente a la región?
- ¿Qué relación estadística existe entre los factores socioeconómicos (PIB per cápita, pobreza, gasto en educación, ingreso y educación del jefe del hogar) y el acceso a internet?
- ¿En qué medida las brechas por ingreso y por área se asocian con diferencias en las características observadas de los hogares y cuánto persiste al igualarlas? *(Profundización de los objetivos 2 y 3, §4.5.3.)*
- ¿Cómo evolucionarían los indicadores de acceso tecnológico y cuándo podría cerrarse la brecha
  urbano-rural si las tendencias actuales continúan?

## 1.3 Objetivos

### Objetivo general

Analizar la relación entre los factores socioeconómicos y el acceso a recursos tecnológicos en
el Ecuador, mediante técnicas de analítica de datos aplicadas a fuentes oficiales del INEC y del
Banco Mundial, con el fin de caracterizar la brecha digital en sus dimensiones histórica, actual
y prospectiva.

### Objetivos específicos

1. **Caracterizar** la evolución histórica del acceso a recursos tecnológicos en el Ecuador,
   identificando tendencias, ritmos de crecimiento y la trayectoria de la brecha digital
   urbano-rural. *(Dimensión: pasado.)*
2. **Diagnosticar** el estado actual de la brecha digital y su asociación con los factores
   socioeconómicos, desagregando el acceso tecnológico por área, quintil de ingreso, sexo y
   etnia, y contrastando la posición del Ecuador frente a la región. *(Dimensión: presente.)*
3. **Determinar** la relación estadística entre los factores socioeconómicos —aproximados por el PIB per cápita, la pobreza extrema, el gasto en educación, la urbanización y el desempleo en el plano agregado, y por el ingreso, la instrucción del jefe y el área a nivel de hogar— y el acceso a internet, mediante análisis de correlación, un modelo de regresión múltiple y un modelo de hogar. *(Dimensión: relación/explicativa.)*
4. **Proyectar** la evolución futura de los principales indicadores de acceso tecnológico y
   estimar el horizonte de cierre de la brecha urbano-rural bajo distintos escenarios.
   *(Dimensión: futuro.)*

## 1.4 Justificación

- **Teórica.** Aporta evidencia local a la discusión sobre los determinantes socioeconómicos de
  la brecha digital (§2.1, §2.2). A diferencia de los antecedentes nacionales —transversales,
  dispersos entre fuentes o acotados a un sector (§2.1.3)—, integra la trayectoria histórica, el
  diagnóstico actual, la relación estadística y la proyección en un mismo marco analítico.
- **Práctica.** Integra en un único sistema reproducible datos hasta hoy dispersos entre el INEC
  y el Banco Mundial, y ofrece un instrumento analítico (API REST y tablero interactivo)
  reutilizable para actualizar el diagnóstico cuando se publiquen nuevos datos.
- **Social.** Identifica qué grupos están más excluidos digitalmente —por área, quintil de
  ingreso, sexo, etnia y provincia—, un insumo directo para focalizar políticas públicas de
  conectividad e inclusión digital frente a los ejes de la Agenda de Transformación Digital del
  Ecuador 2022-2025 (§2.3).
- **Metodológica.** Demuestra la aplicación de técnicas de analítica de datos (integración de
  fuentes, tendencias, correlación, regresión múltiple con diagnóstico de multicolinealidad y
  modelos de proyección validados por *backtesting*) sobre datos secundarios oficiales, con un
  proceso íntegramente documentado y reproducible (§3.1).

## 1.5 Hipótesis

Esta hipótesis se deriva del marco teórico (§2.2.2): si el ingreso, la educación y la pobreza
son los determinantes del acceso tecnológico identificados de forma convergente por la
literatura internacional (Chinn & Fairlie, 2007; Cruz-Jesus et al., 2016), regional (CEPAL, 2018,
2025) y nacional (Botello-Peñaloza, 2015), entonces una asociación análoga debería observarse
en la serie agregada del Ecuador durante el período de estudio.

- **Hipótesis de investigación (Hi).** Los factores socioeconómicos se asocian significativamente
  con el acceso a recursos tecnológicos en el Ecuador; en particular, mayores niveles de PIB per
  cápita y de gasto público en educación, y menores niveles de pobreza, se asocian con un mayor
  acceso a internet.
- **Hipótesis nula (H0).** No existe asociación estadísticamente significativa entre los factores
  socioeconómicos y el acceso a recursos tecnológicos.

## 1.6 Alcance y delimitación

El estudio se delimita a datos secundarios oficiales de acceso público: las series de tecnología,
empleo y pobreza del INEC (ENEMDU y su módulo TIC) y los indicadores del Banco Mundial. La
cobertura abarca 2000–2025 en las series del Banco Mundial, 2014–2025 en las TIC del INEC —sin
observación en 2021 por el quiebre metodológico de la pandemia— y 2007–2025 en las de pobreza. El
diagnóstico desagregado por quintil, sexo, etnia, instrucción y provincia se realiza sobre la ola
más reciente (julio de 2025) y el componente de nivel micro sobre las cuatro olas del módulo TIC.

El alcance conceptual se concentra en el **primer nivel** de la brecha digital —acceso material
de hogares y uso de personas (§2.2.1)—, por ser el directamente medible con las fuentes
disponibles; no se miden habilidades ni resultados del uso, ni la calidad o asequibilidad del
servicio. El diseño es no experimental, por lo que los resultados describen asociaciones y no
efectos causales. El producto tecnológico se delimita a un artefacto de investigación
reproducible y no a una plataforma institucional en producción.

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
metodología y la propuesta, y el Capítulo IV para interpretar los resultados. El marco de
política pública (§2.3), finalmente, no es un añadido protocolario: fija el estándar normativo
(acceso universal) frente al cual se evalúa, en las conclusiones, si la trayectoria observada en
Ecuador se aproxima o se aleja de ese estándar.

## 2.1 Antecedentes / Estado del arte

### 2.1.1 Antecedentes internacionales

Norris (2001) distinguió brechas digitales globales, sociales y democráticas, y situó la
desigualdad tecnológica en un contexto económico y político. Chinn y Fairlie (2007), al
comparar países, identificaron el ingreso, la educación y la infraestructura como factores
asociados con el acceso a computadoras e internet. Estudios posteriores mostraron que estas asociaciones también varían entre regiones y entre grupos educativos dentro de los países (Cruz-Jesus et al., 2016; Vicente & López, 2011); Močnik y Širec (2010) hallaron que la infraestructura TIC y las capacidades de la población ejercieron el mayor efecto positivo sobre el uso de internet, seguidas de la distribución del ingreso. Este conjunto de trabajos orienta la selección de variables del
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
ámbito educativo, Muñoz Olvera et al. (2024) analizaron, mediante un diseño mixto aplicado en
360 instituciones de educación secundaria ecuatorianas, el acceso y uso de recursos tecnológicos,
y documentaron diferencias significativas entre instituciones públicas y privadas y entre zonas
urbanas y rurales, junto con vacíos en la capacitación docente; sus hallazgos son consistentes
con la brecha urbano-rural que este estudio cuantifica a escala nacional y provincial (§4.2). En
el ámbito del gobierno electrónico, Veintimilla Rojas (2025) examinó la relación entre el índice
de desarrollo del gobierno electrónico y la brecha tecnológica en el Ecuador con una década de
datos oficiales, y concluyó que la exclusión tecnológica es más pronunciada en las zonas rurales.
Ambos estudios, sin embargo, se concentran en un sector sin integrar el conjunto amplio de
factores socioeconómicos que aquí se contrasta con el acceso a las TIC de manera agregada y
longitudinal. Un antecedente comparable es el de Cervantes Díaz y Morales Caluña (2026), que analiza el módulo TIC de la ENEMDU 2025 con análisis de correspondencias múltiples y cifras de acceso iguales a las aquí reportadas, sin incluir el ingreso, la etnia ni la provincia; y Katz et al. (2024) estudian para el Ecuador el impacto de la conectividad en hogares liderados por mujeres y en pueblos indígenas o afrodescendientes. En conjunto, los antecedentes nacionales coinciden en el diagnóstico, pero se basan
mayoritariamente en un solo año, una sola fuente, un abordaje cualitativo o un sector específico.

Desde la perspectiva institucional en la que se inscribe esta investigación, conviene añadir que
la propia ULEAM publica en su repositorio una colección de Ingeniería en Sistemas con 174
trabajos en la que predominan desarrollos aplicados (Universidad Laica Eloy Alfaro de Manabí,
s. f.). Ese patrón delimita el alcance de la presente tesis: el aporte tecnológico no se evalúa
por la cantidad de pantallas del sistema, sino por la capacidad del artefacto para sustentar,
con trazabilidad y evidencia reproducible, el análisis del problema de investigación.

**Síntesis del vacío.** La literatura revisada establece sólidamente *qué* factores se asocian
con la brecha digital (ingreso, educación, área, etnia, infraestructura) y que la brecha es
expresión de desigualdades estructurales. Sin embargo, para el caso ecuatoriano persisten cuatro
vacíos: (1) los estudios suelen ser transversales y no integran la trayectoria histórica con la
situación actual y su proyección; (2) la información socioeconómica y tecnológica permanece
dispersa entre el INEC y el Banco Mundial, en formatos heterogéneos que dificultan su
correlación; (3) la desagregación territorial fina rara vez se explota; y (4) los estudios
disponibles suelen enfocarse en un solo sector. El presente estudio aborda estos vacíos
integrando fuentes oficiales en un sistema reproducible y analizando la brecha digital en sus
dimensiones histórica, actual, explicativa y prospectiva.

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
desigualdades de acceso tienden a prolongarse en desigualdades de uso y de aprovechamiento.

La evidencia de la ingeniería de telecomunicaciones respalda esta lectura escalonada y añade
un argumento cuantitativo pertinente para el presente estudio. De La Hoz-Rosales et al. (2019), con datos de panel de 145 países, encontraron que el uso individual de las TIC se asocia positivamente con el desarrollo humano independientemente del nivel de desarrollo del país, mientras que el uso comercial pierde significancia al considerar solo los países desarrollados; su hallazgo justifica tratar el uso, y no solo el acceso, como variable con consecuencias sobre el desarrollo. En la misma dirección, el estudio de caso de Núñez-Bernal et al. (2022) en la comunidad rural de Tulú (Coclé, Panamá) documentó escolaridad baja, ingresos cercanos a 80 dólares mensuales para más de la mitad de los residentes y ausencia de acceso a internet, y concluyó que la alfabetización digital y el desarrollo humano son necesidades apremiantes; las zonas rurales amazónicas y de la sierra central (§4.2.5) comparten con ese caso condiciones de dispersión poblacional y baja densidad de infraestructura. Una línea reciente extiende el problema a la inteligencia artificial (IA): Gmyrek et al. (2024) concluyen que casi la mitad de los puestos que podrían beneficiarse de la IA generativa en América Latina están limitados por la falta de uso de tecnologías digitales, y los indicadores recientes ubican al Ecuador por debajo de Colombia y Perú (Microsoft AI Economy Institute, 2026; Soto et al., 2025), lo que hace del acceso una condición previa de una eventual brecha de IA.

La presente investigación se centra en el **primer nivel** (acceso de hogares y uso de
personas), por ser el directamente medible con los datos oficiales disponibles, sin desconocer
que el cierre del acceso no garantiza el cierre de las brechas de habilidades y resultados —una
advertencia recurrente en Norris (2001) y van Dijk (2020) que se retoma en la discusión (§4.6)—.
Conviene además evitar una lectura puramente geográfica del primer nivel: Vicente y López (2011)
mostraron que, junto con la ubicación urbana o rural, los factores institucionales e ingreso
explican una parte sustancial de la brecha regional, por lo que en el Capítulo IV la brecha
territorial ecuatoriana (§4.2.5) se interpreta siempre en conjunto con el ingreso y la pobreza, y
no como un efecto autónomo de la ruralidad.

### 2.2.2 Factores socioeconómicos determinantes del acceso a las TIC

La literatura converge en un conjunto de determinantes socioeconómicos del acceso tecnológico,
que en este estudio constituyen las variables independientes:

- **Ingreso y nivel de desarrollo económico.** El ingreso per cápita es el determinante
  individual de mayor peso en la explicación de la brecha digital entre países (Chinn & Fairlie, 2007) y entre hogares (Botello-Peñaloza, 2015), pues condiciona la capacidad de adquirir dispositivos y contratar servicios, aunque la infraestructura y las capacidades de la población también pesan (Močnik & Širec, 2010). Se aproxima mediante el PIB
  per cápita.
- **Pobreza.** Como cara inversa del ingreso, mayores niveles de pobreza restringen el acceso;
  la CEPAL (2018) documenta que la población sin conexión se concentra en los quintiles más
  bajos. A diferencia del PIB per cápita, que capta el nivel agregado de desarrollo económico, la
  incidencia de pobreza por ingresos capta directamente la proporción de hogares que no alcanza
  el umbral de consumo básico, por lo que ambas variables se incluyen de forma complementaria —no
  sustituta— en el modelo explicativo del Capítulo IV (§4.3.2).
- **Educación y capital humano.** La escolaridad y la alfabetización se asocian positivamente
  con el uso de internet, tanto por la capacidad de uso como por la valoración de su utilidad
  (Botello-Peñaloza, 2015; Chinn & Fairlie, 2007); las brechas educativas persisten incluso en países digitalmente avanzados (Cruz-Jesus et al., 2016).
- **Empleo.** La inserción laboral condiciona el ingreso disponible y la necesidad funcional
  de conectividad; su efecto es menos directo y se incluye como variable de contexto. Un empleo
  formal, además, suele demandar competencias y usos digitales que refuerzan la apropiación de
  las TIC más allá de la simple disponibilidad de ingreso, por lo que la tasa de empleo adecuado
  se incorpora en la matriz de correlaciones (§4.3.1) como variable de contexto.
- **Urbanización e infraestructura.** La concentración urbana abarata el despliegue de
  infraestructura y, por tanto, se asocia con mayor acceso, lo que explica la persistente brecha
  urbano-rural (CEPAL, 2018; Norris, 2001), si bien esta asociación no es puramente geográfica:
  factores institucionales y el ingreso regional también contribuyen a explicarla (Vicente &
  López, 2011).

El determinante de urbanización merece precisarse con evidencia de ingeniería, porque es el que
conecta la desigualdad socioeconómica con una restricción técnica concreta. Chiaraviglio et al.
(2016) examinaron si las redes de quinta generación estaban en condiciones de atender zonas
rurales y de bajos ingresos, y concluyeron que los modelos de despliegue vigentes —diseñados
para densidades urbanas— no resultan sostenibles en territorios de población dispersa y baja
capacidad de pago. En un trabajo posterior, Chiaraviglio et al. (2017) cuantificaron la
viabilidad económica de llevar esas redes a dichas zonas y mostraron que su rentabilidad depende
de reducir el costo por usuario mediante arquitecturas alternativas y esquemas de financiamiento
público o compartido. Ambos trabajos sostienen un punto central de esta tesis: la brecha
urbano-rural no es un residuo que la difusión tecnológica corrija por sí sola, sino el resultado
previsible de una estructura de costos que castiga la baja densidad, de modo que su cierre
requiere intervención deliberada —el argumento que la proyección del Capítulo IV (§4.4.4) y las
recomendaciones del Capítulo V retoman con datos ecuatorianos.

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

La elección del método de pronóstico merece fundamento propio, porque las series de este estudio
son anuales y cortas: once observaciones en los indicadores TIC del INEC, hasta veintiséis en los
del Banco Mundial y diecinueve en las de pobreza (§3.1.3). Bajo esas condiciones, el **suavizado
exponencial doble de Holt** es el método central del componente prospectivo, pues modela nivel y
tendencia sin requerir un componente estacional —ausente en datos anuales— ni la cantidad de
observaciones que exige la identificación de un modelo autorregresivo (Holt, 1957/2004; Hyndman &
Athanasopoulos, 2021). La literatura de ingeniería confirma tanto su aptitud como sus condiciones
de uso. Li (2013) comparó el suavizado de Holt con el de Brown sobre series de facturación de
transporte de carga y halló que el primero produce menor error cuando la serie presenta tendencia
sostenida, precisamente el rasgo de las series de adopción TIC. Saputra et al. (2016) mostraron
que el desempeño de Holt depende de manera crítica de la calibración de sus parámetros de
suavizado y propusieron optimizarlos por sección dorada en lugar de fijarlos arbitrariamente;
Hani'Ah et al. (2021) replicaron esa estrategia para una variante con estacionalidad sobre series
de venta de vehículos. Ambos trabajos justifican la decisión operativa de §3.1.5 de estimar los parámetros a partir de los datos en lugar de imponerlos. Por último, Chamsukhee (2020) comparó suavizado exponencial, ARIMA y redes LSTM sobre un año de registros mensuales de una biblioteca universitaria y reportó el menor error para la red LSTM (MSE de 0,127 frente a 0,150 del suavizado exponencial) en una serie estacional; ese resultado no respalda ni contradice el uso de Holt sobre series anuales sin estacionalidad, cuya justificación descansa en Hyndman y Athanasopoulos (2021) y en el *backtesting* de §4.4.2.

Ese mismo cuerpo de literatura ofrece el puente hacia los resultados del Capítulo IV, donde el
objeto pronosticado es específicamente el acceso a telecomunicaciones. Nalawade y Pawar (2015)
aplicaron modelos ARIMA a series de telecomunicaciones y documentaron su utilidad para extrapolar
demanda agregada, pero también la sensibilidad de la identificación del orden (p, d, q) a la
longitud de la serie; de ahí que en §3.1.5 el orden se seleccione entre un conjunto acotado de
candidatos aptos para series cortas y por criterio de información de Akaike. Krizanovic Cik et al.
(2016) compararon distintos modelos de predicción de la adopción de servicios de banda ancha y
concluyeron que ninguno domina en todos los indicadores, por lo que recomiendan validar
empíricamente la elección caso por caso —el fundamento del *backtesting* por serie de §4.4.2—.
Liborio et al. (2020) estimaron el consumo de internet en Brasil mediante ecuaciones estructurales
y confirmaron, en un contexto latinoamericano comparable, el peso de las condiciones
socioeconómicas sobre la demanda de conectividad. Finalmente, la revisión de Ferreira et al.
(2023) sobre pronóstico de tráfico de red subraya que la comparación honesta entre métodos exige
una partición de evaluación común y métricas de error explícitas, criterio que este estudio adopta
al reportar el MAE y el MAPE de todos los métodos sobre la misma ventana de validación (§4.4.2).

### 2.2.4 Indicadores y su medición

La validez de los resultados depende de la definición operativa precisa de cada indicador
(Hilbert, 2011). Los principales son: **hogares con acceso a internet** (porcentaje de hogares
con conexión, INEC ENEMDU-TIC); **personas que usan internet** (porcentaje de la población que
usó internet en los últimos doce meses); **analfabetismo digital** (porcentaje de personas que
no utilizan teléfono celular activado, computadora ni internet); **uso de internet a nivel
país** (indicador IT.NET.USER.ZS del Banco Mundial, basado en datos de la ITU); **pobreza por
ingresos** (incidencia según la línea nacional del INEC); y los factores de contexto del Banco
Mundial (PIB per cápita, gasto público en educación, urbanización, suscripciones móviles y de
banda ancha). La operacionalización completa se resume en la Tabla 1 del Capítulo III.

La calidad de estos indicadores depende del diseño muestral que los produce. Los del INEC
provienen de la ENEMDU, un muestreo probabilístico, estratificado y por conglomerados cuyos
resultados se expanden mediante factores de expansión calculados por el propio instituto
(§3.1.3); ignorar esos factores al agregar microdatos produce estimaciones sesgadas, un riesgo
documentado en el diccionario de variables a propósito de la serie provincial empleada en
§4.2.5. Los del Banco Mundial provienen de registros administrativos y encuestas armonizadas
internacionalmente (ITU y UNESCO), lo que permite la comparación entre países pero introduce
rezagos de publicación de hasta dos años frente a la fuente nacional —limitación que se hace
explícita cada vez que se contrastan cifras de ambas fuentes en el Capítulo IV.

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
estudio (§5.3) se dirijan a la extensión de infraestructura en las zonas menos conectadas y no
únicamente a la sensibilización ciudadana.

En el plano de la planificación de mediano plazo, el MINTEL (2022) formuló la *Agenda de
Transformación Digital del Ecuador 2022–2025* (Acuerdo MINTEL-MINTEL-2022-0022), que organiza la política pública sectorial en
siete ejes. Dos se conectan de forma directa con las variables de este estudio. El primero,
**infraestructura digital**, se propone ampliar el acceso a redes de banda ancha de alta
capacidad de manera asequible, con énfasis explícito en las zonas rurales —el mismo primer nivel
de brecha que aquí se mide como acceso de hogares y personas (§2.2.1, §4.1, §4.2)—. El segundo,
**cultura e inclusión digital**, busca incorporar competencias digitales en el sistema educativo
formal y reducir la brecha de género en TIC, es decir, el segundo nivel de brecha que van Dijk
(2020) y Hargittai (2002) sitúan como la siguiente frontera una vez ampliado el acceso material.
Este marco es pertinente porque convierte el cierre de la brecha digital en un objetivo explícito
y medible del Estado ecuatoriano y porque ofrece el horizonte normativo frente al cual se
formulan las recomendaciones de este estudio (§5.3): en la medida en que los hallazgos del
Capítulo IV muestren qué provincias, quintiles o grupos étnicos concentran el rezago, permiten
priorizar la ejecución territorial de esos dos ejes.

# Capítulo III — Propuesta

La propuesta de este trabajo de titulación tiene dos componentes que no pueden separarse. El
primero es el **diseño metodológico** con el que se produce la evidencia: enfoque, diseño, fuentes,
operacionalización y técnicas de análisis (§3.1). El segundo es el **artefacto tecnológico** que
materializa ese diseño y lo hace reproducible: un sistema de analítica formado por una API y un
tablero, del que se describen su propósito (§3.2), su arquitectura (§3.3), sus etapas de desarrollo
(§3.4) y su validación funcional (§3.5). Esa doble estructura responde a la modalidad de proyecto
integrador, en la que la investigación no termina en el análisis estadístico. El artefacto no
sustituye a las fuentes oficiales ni a los resultados del Capítulo IV; lo que aporta es encadenar
descarga, limpieza, análisis, predicción y visualización en un solo flujo, de modo que cada cifra
citada en la tesis pueda rastrearse hasta una fuente, un script, un *endpoint* y una vista.

## 3.1 Diseño metodológico de la investigación

### 3.1.1 Enfoque, tipo y alcance

El enfoque es **cuantitativo**: el estudio mide variables numéricas —indicadores socioeconómicos y
tecnológicos— y analiza sus relaciones mediante técnicas estadísticas, siguiendo el marco teórico
(§2.2.3). Se descartó un enfoque cualitativo o mixto porque las cuatro preguntas directrices
(§1.2) —evolución, estado actual, relación estadística y proyección— piden medir magnitudes,
direcciones y significancia, no interpretar percepciones.

El alcance es **descriptivo**, **correlacional**, **explicativo** y **prospectivo** a la vez,
porque cada objetivo específico exige un nivel distinto de análisis. El componente descriptivo
caracteriza la evolución y el estado de la brecha digital y atiende al OE1 y a parte del OE2; el
correlacional mide la asociación entre los factores socioeconómicos y el acceso a las TIC y, junto
con el explicativo —el modelo de regresión múltiple—, responde al OE3; el prospectivo, basado en
las proyecciones, corresponde al OE4.

### 3.1.2 Diseño y fuentes de datos

El diseño es **no experimental** y **longitudinal**. No experimental porque no se manipula ninguna
variable: se observan datos secundarios ya producidos por las fuentes oficiales. Longitudinal
porque trabaja con series temporales —Banco Mundial 2000–2025, INEC TIC 2014–2025 e INEC de empleo
y pobreza 2007–2025— a las que se añade un corte transversal con las desagregaciones del año más
reciente, julio de 2025. Esa combinación no es redundante, sino que reparte el trabajo entre los
objetivos: la serie longitudinal permite caracterizar tendencias y proyectar (OE1 y OE4), mientras
que el corte transversal más reciente permite desagregar la brecha con el mayor detalle disponible
—quintil, sexo, etnia y provincia— en un único momento comparable (OE2). A ello se suma un
**componente de nivel micro**: los microdatos de hogar de las cuatro olas del módulo ENEMDU-TIC
(2022–2025), con los que se modela la probabilidad de acceso a internet de cada hogar (§3.1.5, OE3)
y se examina la estabilidad temporal de sus determinantes.

Las series disponibles para el componente prospectivo son anuales y de longitud desigual: once
observaciones en los indicadores TIC del INEC (2014–2025, sin dato en 2021 por el quiebre
metodológico de la pandemia), hasta veintiséis en los indicadores del Banco Mundial y diecinueve
en las series de pobreza del INEC. Esta característica —series cortas, anuales, con tendencia y
sin estacionalidad— es la que determina la elección metodológica del módulo de pronóstico
(§2.2.3, §3.1.5).

### 3.1.3 Población, muestra y operacionalización

La unidad de análisis son los indicadores agregados oficiales del Ecuador. La fuente primaria
del nivel micro es la ENEMDU del INEC, encuesta probabilística, estratificada y por
conglomerados en dos etapas, en la que cada hogar recibe un factor de expansión (`fexp`) —el
inverso de su probabilidad de selección, ajustado por no respuesta y proyección poblacional—. Al
trabajar con tabulados oficiales y microdatos secundarios no se aplica muestreo propio: se asume
el diseño muestral del INEC. El módulo TIC de julio de 2025 —fuente del corte transversal de
diagnóstico y de la desagregación provincial— comprende 8.607 hogares encuestados.

Este estudio **consume** los tabulados ya expandidos por el INEC para las cifras nacionales
(§4.1–§4.2) y, para la desagregación provincial (§4.2.5), reagrega los microdatos aplicando el
propio `fexp` publicado —nunca un conteo simple de encuestados—. Omitir el factor de expansión
habría subestimado sistemáticamente a las provincias con sectores rurales sobre-muestreados por
razones de precisión estadística, un error que se detectó y corrigió durante la construcción de
`data/processed/inec_tic_provincias.csv`.

Para cada provincia y año se calculó la proporción del peso de expansión que concentra su sector censal más pesado (campos `ciudad` y `conglomerado`) y se definió como **inestable** toda estimación en la que un solo sector supere el 40 % de ese peso, porque entonces el valor ponderado depende de unos pocos hogares (script `data/scripts/concentracion_peso_provincial.py`). De las 96 estimaciones provincia-año de 2022 a 2025, cuatro superan el umbral (Morona Santiago 2023, 44,9 %; Napo 2024, 60,2 %; Pastaza 2024, 69,7 %; Pastaza 2025, 61,6 %), y la mayor concentración restante es de 32,6 %. Las estimaciones inestables se publican, pero se excluyen al determinar las provincias extremas y la brecha territorial; el tamaño de la submuestra (*n*) se informa sin usarlo como criterio de exclusión.

Para el componente de aprendizaje automático (§3.1.5) se construyó un dataset consolidado con
las cuatro olas del módulo TIC (julio de 2022 a 2025), uniendo la base de hogares con la de
personas para derivar las características del jefe de hogar y la composición del hogar. El
resultado son 34 766 hogares con información completa (más del 99 % de cada muestra), cada uno
con su factor de expansión. La agregación ponderada reproduce las cifras oficiales del INEC
—71,4 % de hogares con internet en 2025 frente al 71,3 % del tabulado oficial—, lo que valida la
construcción (script `data/scripts/build_ml_dataset.py`).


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

### 3.1.4 Recolección y procesamiento de los datos

Los datos se obtuvieron mediante scripts automatizados que consumen la API REST del Banco
Mundial y rastrean el portal web del INEC, dado que este último no ofrece una API pública
equivalente. En total se descargaron 46 archivos —19 del Banco Mundial, 17 del módulo TIC del
INEC (2017–2025, con 2021 ausente) y 10 de los módulos socioeconómicos—, de los que se
extrajeron cerca de 384 archivos individuales tras descomprimir los paquetes ZIP. Cada descarga
genera un log en formato JSON con la fecha, la URL exacta, el tamaño y el *hash* MD5 del
archivo, lo que permite verificar de forma independiente que se obtuvieron exactamente los
mismos datos (`data/metadata/PROCESO_RECOLECCION.md`).

Los archivos crudos presentaron problemas típicos de fuentes administrativas heterogéneas:
codificación mixta, separadores de campo y decimal no estándar, encabezados repartidos en varias
filas y formato ancho en lugar de largo. Se resolvieron con scripts dedicados que homologan la
codificación, reconstruyen un encabezado único y reestructuran los tabulados a formato largo
(*tidy data*; Wickham, 2014). El resultado son cinco datasets analíticos consolidados en
`data/processed/` que suman 8.400 registros sin valores nulos, validados contrastando una muestra
de cifras contra las publicaciones oficiales (`data/metadata/PROCESO_LIMPIEZA.md`).

### 3.1.5 Técnicas de análisis

- **Descriptivo y de tendencias.** Tasa de crecimiento anual compuesta,
  `CAGR = (valor_final / valor_inicial)^(1/n) - 1`; variación absoluta por período; y regresión
  lineal simple del valor sobre el tiempo, de la que se reportan la pendiente (velocidad de
  cambio anual), el coeficiente de determinación R² y el valor *p*.
- **Correlacional.** Coeficiente de Pearson (asociación lineal) y de Spearman (asociación
  monótona, robusta a valores atípicos), calculados por pares de variables y consolidados en una
  matriz de correlaciones con su significancia asociada.
- **Explicativo.** Regresión lineal múltiple por mínimos cuadrados ordinarios (OLS,
  `statsmodels`), con la especificación
  `Uso de internet (% población) = β₀ + β₁·PIB per cápita + β₂·Pobreza + β₃·Gasto en educación`,
  estimada sobre los años con dato simultáneo; se reporta el coeficiente, el error estándar, el
  valor *p* y el factor de inflación de la varianza (VIF) de cada predictor, además de la
  significancia global del modelo.
- **Prospectivo.** El método central es el **suavizado exponencial doble de Holt**
  (`statsmodels.tsa.holtwinters.Holt`, parámetros estimados minimizando el error de predicción a un paso), por su
  adecuación a series anuales cortas con tendencia y sin estacionalidad (§2.2.3). Se acompaña de
  dos contrastes independientes: la **regresión lineal simple (OLS)** sobre el tiempo, con
  intervalos de predicción al 80 % y al 95 % calculados con la fórmula de Draper y Smith (1998)
  —que además proveen los escenarios optimista y pesimista—, y un modelo **ARIMA** cuyo orden
  se elige por criterio de información de Akaike entre los candidatos (1,1,1), (0,1,1), (1,1,0)
  y (0,2,1), seleccionados por su aptitud para series anuales cortas con tendencia. Una **media
  móvil de ventana 3** se calcula únicamente como verificación de cordura del servicio de
  pronóstico —es un referente mínimo contra el cual comparar, no un contraste metodológico—.
  Los cuatro métodos se validan mediante *backtesting* con retención de los dos últimos años
  observados: se reentrena cada modelo sin ellos, se proyectan y se comparan contra el valor real
  mediante el error absoluto medio (MAE) y el error porcentual absoluto medio (MAPE). El
  `metodo_recomendado` por serie es el de menor MAPE. Sobre él se construyen tres escenarios
  —tendencial, optimista y pesimista— con horizonte acotado entre 1 y 15 años, y para la brecha
  urbano-rural se estima el año en que la tendencia lineal cruzaría cero. Detalle completo en
  `data/metadata/METODOLOGIA_PREDICCION.md`.
- **Predictivo a nivel de hogar.** Regresión logística con predictores numéricos estandarizados
  (Hosmer et al., 2013) y bosque aleatorio de 300 árboles (Breiman, 2001), entrenados sobre el
  dataset de microdatos descrito en §3.1.3 para predecir el acceso a internet del hogar (`vi20`)
  a partir de características exclusivamente socioeconómicas —se excluye deliberadamente el
  equipamiento tecnológico para evitar fuga de información—. Partición 75 % entrenamiento /
  25 % prueba, estratificada, con semilla fija y ponderada por el factor de expansión; se
  reportan AUC, exactitud, precisión, sensibilidad y F1, los coeficientes estandarizados con sus
  *odds ratios* y las importancias de variables. El modelo se reentrena por ola anual.
- **Tipológico territorial.** Agrupamiento K-means (MacQueen, 1967; k-means++, 10 arranques,
  semilla fija) de las 24 provincias sobre cuatro rasgos estandarizados de su perfil de brecha
  digital; el número de grupos se selecciona maximizando el coeficiente de silueta (Rousseeuw,
  1987) en el rango k = 2–5.
- **Descomposición no lineal de la brecha.** Descomposición de Fairlie (2005), extensión de la de
  Blinder (1973) y Oaxaca (1973) a resultados binarios, del acceso a internet del hogar: urbano
  frente a rural y quintil 5 frente a quintil 1 de ingreso per cápita, por ola 2022–2025 y
  agrupado. Logit ponderado por el factor de expansión con ingreso (log), instrucción, edad, sexo,
  ocupación, seguro, tamaño del hogar, menores, estudiantes y tenencia de vivienda (sin área ni
  provincia); coeficientes agrupados, 1 000 ordenamientos aleatorios de las variables e intervalos
  del 95 % por *bootstrap* de 1 000 réplicas por conglomerados (ciudad + conglomerado). Sensibilidad
  con otros ordenamientos, sin provincias-año inestables y con coeficientes por grupo, validada con
  Oaxaca-Blinder lineal. Aplicaciones previas a la brecha digital incluyen Fairlie (2004), sobre la brecha racial en Estados Unidos, y Galperin y Arcidiacono (2021), sobre la brecha de género en América Latina. Describe asociaciones, no efectos causales.
- **Contraste externo de proyecciones.** La proyección propia del PIB per cápita se contrasta
  con el *World Economic Outlook* del FMI (abril de 2026) y las proyecciones de uso y acceso a
  internet con las metas de conectividad universal al 2030 de la UIT y la ONU (umbral del 95 %),
  distinguiendo entre contraste de plausibilidad (pronóstico contra pronóstico) y valoración normativa
  (pronóstico contra meta).

### 3.1.6 Consideraciones éticas y de reproducibilidad

Los datos son oficiales, de acceso libre y con licencia CC BY 4.0; se respeta la atribución. No
se recolectó información directa de personas, por lo que no aplica consentimiento informado ni
existen riesgos de identificación individual: todas las cifras son agregados estadísticos ya
publicados o reagregados a partir de microdatos anonimizados por el propio INEC. Las
comparaciones que involucran el período 2020–2021 se interpretan con cautela por el quiebre
metodológico de la ENEMDU, y la pobreza del INEC (línea nacional) no se compara directamente con
la del Banco Mundial (umbral internacional), sino como perspectivas complementarias. La
asociación estadística no se interpreta como causalidad. Todo el proceso es ejecutable de nuevo a
partir de los scripts versionados en `data/scripts/` y los logs en `data/logs/`.

## 3.2 Descripción de la propuesta

La propuesta es un **sistema de analítica de datos sobre la brecha digital del Ecuador**,
compuesto por dos aplicaciones integradas: una **API REST** que ejecuta la lógica de análisis y
predicción sobre los datos oficiales procesados, y un **tablero web interactivo** que consume esa
API y presenta los resultados en visualizaciones consultables. El sistema resuelve el problema
de información planteado en §1.2: la dispersión de los datos del INEC y del Banco Mundial en
fuentes y formatos heterogéneos que impiden su correlación directa. Frente a ese problema, el
producto ofrece un punto único donde las series históricas, las desagregaciones sociales y
territoriales, las correlaciones socioeconómicas y las proyecciones se calculan a partir de un
mismo conjunto de datos validado y se exponen de forma trazable.

El sistema se diseñó para tres perfiles de usuario: investigadores que necesitan verificar o
extender el diagnóstico, estudiantes que quieran reutilizar el *pipeline* de datos, y tomadores de
decisión que requieren un panorama focalizado de la brecha. Cada
objetivo específico tiene una representación operativa: la evolución histórica (OE1) en la vista
de tendencias; el diagnóstico actual (OE2), en las vistas de brechas y provincias; la relación
socioeconómica (OE3), en la de correlaciones; y la proyección (OE4), en la de proyecciones. A
estas se suma una vista **Modelo IA** que profundiza los objetivos OE2 y OE3 mediante aprendizaje
automático: un modelo predictivo del acceso a nivel de hogar y una tipología territorial obtenida
por agrupamiento, visualizada como mapa coroplético (§4.5). El alcance se delimita
deliberadamente a las siete vistas necesarias para sostener esos objetivos, en línea con el
carácter instrumental del artefacto discutido en §2.1.3.

### 3.2.1 Simulador de hogar de la página Modelo IA

La página *Modelo IA* incluye un simulador que devuelve la probabilidad predicha de acceso a
internet de un hogar hipotético según la regresión logística de la ola 2025 (8 526 hogares, 37
predictores, AUC = 0,795), y la compara con la línea base nacional (71,4 %). Se alimenta de los
*endpoints* `GET /api/ml/simulador/config` y `POST /api/ml/simular`. La regresión de cada ola se
entrena una sola vez y se guarda en caché; las entradas numéricas se recortan al rango observado;
los perfiles predefinidos se derivan de los datos (mediana y moda ponderadas), se descartan si el
grupo tiene menos de 30 hogares y excluyen las provincias inestables (§3.1.3); y la interfaz
advierte que el resultado es asociativo y no causal. Es una herramienta ilustrativa, sujeta al
desempeño moderado del modelo, y no un instrumento de decisión sobre hogares individuales.

## 3.3 Arquitectura de la propuesta

La Figura 1 resume la arquitectura como una sola cadena que va del dato oficial a la vista del
tablero, y se lee de izquierda a derecha en cinco bloques: el *pipeline* de datos de §3.1.4, que
descarga, limpia y consolida las series en `data/processed/`; el núcleo de pronóstico, donde Holt
opera como método central y la regresión lineal (OLS) y ARIMA se ajustan en paralelo sobre la misma
serie como contrastes (§3.1.5); la validación por *backtesting*, que retiene los dos últimos años
observados, calcula el MAE y el MAPE de cada método y devuelve el recomendado por serie —de aquí
sale la Tabla 10—; la construcción de la proyección, los escenarios y la estimación del cierre de la
brecha, con su contraste contra el FMI y la meta de la UIT; y la exposición de todo ello en la API
REST y en las siete vistas del tablero. Lo que el diagrama hace explícito es que ningún bloque puede
producir una cifra que no provenga del anterior: cuando el Capítulo IV reporta una proyección, la
Figura 1 indica por qué método se calculó, con qué validación se eligió y en qué vista puede volver
a consultarse.


> **Figura 1.** *Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero.*

![Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero](figuras/figura1_propuesta.png)

*Nota.* MAE = error absoluto medio; MAPE = error porcentual absoluto medio; OLS = mínimos cuadrados ordinarios; FMI = Fondo Monetario Internacional; UIT = Unión Internacional de Telecomunicaciones. La media móvil de ventana 3 aparece en el segundo bloque como verificación de cordura y no como contraste metodológico (§3.1.5). Las Figuras 2 y 3 de este documento son salidas analíticas del sistema —proyección y curva ROC— y no sustituyen a este diagrama de arquitectura. Elaboración propia.

## 3.4 Etapas de desarrollo de la propuesta

El producto se construyó siguiendo un **modelo iterativo e incremental con construcción de
prototipos** (Pressman & Maxim, 2015), adecuado para un proyecto en el que los requisitos
analíticos se precisan a medida que se exploran los datos: cada dimensión del análisis se
implementó como un incremento funcional —primero en el servicio de análisis, luego expuesto por
la API y finalmente visualizado en el tablero— y se refinó tras probarlo con datos reales. Sobre
esa lógica incremental, la arquitectura adopta el patrón de **Clean Architecture** (Martin,
2017), que separa la lógica de negocio de los detalles de framework y de almacenamiento, de modo
que las reglas de análisis no dependen del framework web ni del formato CSV y pueden probarse de
forma aislada.

1. **Recolección e ingesta, procesamiento y limpieza.** Scripts automatizados descargan y
   homologan los datos, y los reestructuran a formato largo hasta producir los cinco conjuntos
   analíticos consolidados (§3.1.4).
2. **Diseño de la arquitectura.** Se definieron las cuatro capas del *backend* —dominio, casos de
   uso, infraestructura y presentación— con dependencias que apuntan siempre hacia la capa más
   interna (Martin, 2017).
3. **Implementación de los servicios de análisis.** Tres casos de uso concentran la lógica de
   negocio: el servicio de análisis (correlaciones, brechas por área, quintil y etnia, tendencias
   históricas, perfil de la brecha y comparación regional); el servicio de pronóstico
   (proyecciones con Holt, regresión lineal y ARIMA, *backtesting*, cierre de la brecha,
   regresión múltiple explicativa y contraste externo); y el servicio de aprendizaje automático
   (modelo de acceso por regresión logística y bosque aleatorio, evolución anual de los
   determinantes y agrupamiento provincial por K-means).
4. **Exposición mediante la API REST.** La capa de presentación publica los resultados en
   *endpoints* organizados por dominio funcional, en formato JSON y con documentación automática.
5. **Construcción del tablero.** El *frontend* consume la API mediante una única capa de acceso y
   presenta los resultados en siete vistas, incluidos los mapas coropléticos provinciales. Cada
   vista se corresponde con un objetivo específico del estudio o con su profundización mediante
   aprendizaje automático.

La decisión de no emplear una base de datos relacional responde al volumen reducido de los datos
procesados, que se cargan una sola vez en memoria al iniciar el servidor; de escalar el sistema,
la arquitectura por capas permitiría migrar a un gestor relacional modificando únicamente la capa
de infraestructura, sin alterar la lógica de análisis (Martin, 2017).

## 3.5 Validación funcional de la propuesta

Al no tratarse de un despliegue en producción con usuarios finales, la propuesta se evaluó
mediante **experimentos de funcionalidad** en tres niveles. Primero, la **verificación funcional
automatizada**: la suite de pruebas del *backend* ejercita cada método público de los servicios
de análisis y de predicción y cada *endpoint* de la API de extremo a extremo, usando los datos
reales de `data/processed/` con las mismas dependencias que ensambla el punto de entrada del
sistema. Esas pruebas, sin embargo, no fijan las cifras de MAE y MAPE de la Tabla 10, que el servicio
de pronóstico recalcula en cada ejecución: comprueban que los servicios corran sobre los datos
reales y que sus salidas sean consistentes, y la coincidencia con el Capítulo IV se verificó
consultando los *endpoints*. Segundo, la **verificación de integración y compilación**: se generó el
*build* de producción del *frontend* para comprobar que la interfaz compila sin errores y consume
correctamente los *endpoints*. Tercero, la **evidencia de funcionamiento**: se verificaron las
siete vistas en ejecución, donde el explorador de correlaciones reproduce *r* = 0,927 para el PIB
per cápita frente al uso de internet, el modelo explicativo reporta R² = 0,862 y el modelo
predictivo del acceso del hogar, un AUC de 0,795.

La aplicación todavía carece de autenticación, gestión multiusuario y actualización automática
programada, límites coherentes con su naturaleza de artefacto de investigación reproducible, que
se retoman en §5.2 y §5.3.

# Capítulo IV — Análisis y presentación de resultados

El presente capítulo expone los resultados del análisis de los factores socioeconómicos y
su relación con el acceso a recursos tecnológicos en el Ecuador. La presentación sigue el
orden de los objetivos específicos: la evolución histórica del acceso (§4.1), el
diagnóstico de la brecha digital actual y su desagregación territorial y social (§4.2), la
relación estadística entre los factores socioeconómicos y el acceso a internet con el
contraste de la hipótesis (§4.3) y la proyección de los indicadores con su validación y la
estimación del horizonte de cierre de la brecha (§4.4). Una sección adicional profundiza estos
resultados mediante técnicas de aprendizaje automático (§4.5) y el capítulo cierra con la
discusión de los hallazgos a la luz del marco teórico (§4.6). Todas las cifras provienen de los
tabulados y microdatos del INEC (2025b) y de los indicadores del Banco Mundial (2026),
procesados por el sistema desarrollado para este estudio; los cálculos derivados son de
elaboración propia y reproducibles con los scripts versionados del repositorio.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

**Fuente de datos:** `GET /api/analisis/tendencias`; `inec_tic_series.csv`,
`banco_mundial_indicadores.csv`.

### 4.1.1 Tendencia del acceso a internet

El acceso a internet en el Ecuador registró un crecimiento sostenido durante 2014–2025. La
proporción de hogares con acceso pasó de 32,4 % en 2014 a 71,3 % en 2025, un incremento de 38,9
puntos porcentuales (en adelante, pp) equivalente a una tasa de crecimiento anual compuesta
(CAGR) de 7,4 %. El ajuste de una regresión lineal sobre el tiempo arroja una pendiente de
3,80 pp por año con un coeficiente de determinación elevado (R² = 0,96; *p* < 0,001), es decir,
una tendencia creciente fuerte y estadísticamente significativa. De forma paralela, el porcentaje
de personas que utilizan internet creció de 45,6 % a 80,1 % en el mismo período (CAGR = 5,3 %;
pendiente = 3,06 pp/año; R² = 0,96; *p* < 0,001).

Este crecimiento es coherente con la serie del Banco Mundial, según la cual el porcentaje de
individuos que usan internet en el Ecuador aumentó de 1,5 % en 2000 a 77,2 % en 2024
(CAGR = 18,0 %), lo que confirma que la masificación del acceso es un fenómeno estructural de las
últimas dos décadas y no un repunte coyuntural.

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
salto reciente cuya persistencia no puede asumirse (este punto se retoma en §4.4.4).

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

El acceso de los hogares a internet, el equipamiento y la tenencia de teléfono inteligente
aumentan de Q1 a Q5. El uso individual de internet presenta una pequeña variación entre los
quintiles intermedios, aunque Q5 supera a Q1. En el acceso a internet de los hogares, el
quintil más pobre (Q1) registró 50,8 % frente al 84,3 %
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
densidad de infraestructura de conectividad fuera de los centros urbanos y con la estructura
de costos que Chiaraviglio et al. (2016, 2017) documentan para el despliegue rural.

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

Al reunir las desagregaciones se observa que la educación marca una de las mayores diferencias:
tiene internet el 38,0 % de los hogares cuyo jefe no tiene instrucción, frente al 88,5 % de
aquellos cuyo jefe cuenta con educación superior (50,5 pp de distancia), y en el uso individual
la diferencia llega a 61,3 pp (29,7 % frente a 91,0 %). Los menores niveles de acceso se
concentran en hogares rurales, del quintil de ingreso más bajo, con autoidentificación indígena y
bajo nivel de instrucción; estas características pueden coincidir en un mismo hogar, por lo que
una medida basada en un solo indicador dejaría fuera parte del problema.

### 4.2.5 Dimensión provincial de la brecha

El análisis territorial por provincia —construido a partir de la re-agregación de los
microdatos ENEMDU-TIC con factor de expansión— revela una desigualdad espacial considerable
que la lectura nacional o urbano-rural no captura. En 2025, el acceso a internet de los
hogares osciló entre 86,3 % en Azuay (la provincia mejor conectada), seguida de Pichincha
(84,7 %), y 55,4 % en Napo, la de menor acceso entre las provincias con estimación estable, lo que arroja una **brecha territorial de 30,9 pp** entre la provincia más y la menos conectada (ver Tabla 4). Pastaza registra un valor aún menor (20,3 %), pero su estimación es inestable: un solo sector censal concentra el 61,6 % del peso de expansión provincial, por encima del umbral de 40 % (§3.1.3); incluida, la brecha puntual sería de 66,0 pp, cifra que no se adopta. Las provincias amazónicas concentran los valores más bajos (Napo 55,4 %; Morona Santiago 61,8 %; Orellana 62,8 %; y Pastaza, de estimación inestable).

A ello se suma una marcada desigualdad **interna** urbano-rural en varias provincias. Pastaza
presenta la brecha intraprovincial más extrema (área urbana 71,9 % frente a rural 15,6 %; 56,3 pp, cifra afectada por la misma inestabilidad), seguida de Chimborazo (39,2 pp) y Morona Santiago (37,6 pp). Esto indica que, en buena
parte del país, el rezago se concentra en las zonas rurales de provincias amazónicas y de la
sierra central.

> **Tabla 4.** *Acceso a internet en el hogar por provincia (2025): provincias extremas.*

| Provincia | Total (%) | Urbana (%) | Rural (%) | Brecha U-R (pp) |
|---|---|---|---|---|
| Azuay | 86,3 | 91,0 | 79,5 | 11,5 |
| Pichincha | 84,7 | 85,7 | 76,5 | 9,2 |
| Sucumbíos | 79,8 | 87,1 | 69,8 | 17,3 |
| … | | | | |
| Napo | 55,4 | 76,3 | 48,5 | 27,8 |
| Morona Santiago | 61,8 | 90,5 | 52,8 | 37,6 |

| Pastaza (estimación inestable) | 20,3 | 71,9 | 15,6 | 56,3 |
| **Promedio nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC, 2025b). U-R = urbano-rural; pp = puntos porcentuales. Las estimaciones
provinciales se basan en submuestras de menor tamaño (de 94 a 1 276 hogares por
provincia, y menos en el corte rural), por lo que deben interpretarse con mayor margen de
error que las cifras nacionales. En Pastaza, siete hogares rurales de un mismo sector censal, ninguno con internet, concentran el 67,2 % del peso rural y el 61,6 % del peso provincial: sin ponderar, el 62,0 % de los hogares rurales muestreados tiene acceso, y sin ese sector la estimación provincial sería de 52,8 %. Por eso Pastaza se excluye de la brecha de 30,9 pp (Azuay–Napo), que incluyéndola sería de 66,0 pp.

Hay un dato que matiza el optimismo de la mejora nacional. Entre 2022 y 2025 el promedio nacional subió de 60,4 % a 71,3 %. La brecha entre las provincias extremas con estimación estable fue de 56,5 pp en 2022 (Pichincha y Pastaza; ese año ninguna estimación supera el umbral), de 42,9 pp en 2023, de 46,2 pp en 2024 y de 30,9 pp en 2025. Como las provincias extremas cambian de un año a otro y las estimaciones amazónicas fluctúan mucho (Napo: 29,4 %, 33,0 %, 20,4 % —inestable— y 55,4 %), la serie no permite afirmar que la brecha territorial se haya ampliado ni reducido.  Dado el tamaño de las
submuestras provinciales, estas diferencias no prueban por sí solas un cambio estadísticamente
significativo. El crecimiento agregado puede coexistir con rezagos territoriales persistentes. El criterio de inestabilidad es necesario pero no suficiente: Pastaza en 2022 (23,1 %) y en 2023 (52,0 %) apuntan en direcciones opuestas sin que ningún sector supere el umbral.

### 4.2.6 Validación de las estimaciones provinciales con el Censo 2022

Las estimaciones provinciales son una reagregación propia sobre submuestras pequeñas, por lo que se
contrastaron con el Censo de Población y Vivienda 2022 (INEC, 2023). Según su tabulado, el 60,89 %
de los 5 188 827 hogares disponía de internet fijo (68,80 % urbano y 47,08 % rural), cifra cercana
al 60,4 % de la ENEMDU-TIC de julio de 2022. Por provincia, las estimaciones de 2022 difieren del
censo en promedio 7,71 pp (EAM; sesgo medio de −2,91 pp) y correlacionan con él en *r* = 0,715
(*n* = 24); sin Pastaza, Napo y Morona Santiago, el EAM es 6,24 pp y *r* = 0,787 (*n* = 21). En las
cuatro estimaciones provincia-año marcadas como inestables (§3.1.3), el nivel censal está más cerca
de la estimación sin el sector dominante (distancia media de 6,1 pp) que de la publicada (27,4 pp);
por ejemplo, Pastaza en 2025: censo 53,7 %, sin el sector dominante 52,8 %, publicada 20,3 %
(Tabla 5 y Figura 2).

> **Tabla 5.** *Estimaciones provincia-año marcadas como inestables frente al nivel del Censo 2022
> (hogares con internet, %).*

| Provincia | Año | ENEMDU-TIC | Sin sector dominante | Censo 2022 |
|---|---|---|---|---|
| Pastaza | 2024 | 19,8 | 65,4 | 53,7 |
| Pastaza | 2025 | 20,3 | 52,8 | 53,7 |
| Napo | 2024 | 20,4 | 51,4 | 47,3 |
| Morona Santiago | 2023 | 28,2 | 51,2 | 43,6 |

*Nota.* Elaboración propia a partir de INEC (2025b) e INEC (2023). El censo registra internet fijo
en el hogar; la encuesta, acceso a internet del hogar.

> **Figura 2.** *Validación de las estimaciones provinciales con el Censo 2022: (a) nivel
> provincial en 2022; (b) trayectoria 2022–2025 de Pastaza, Napo y Morona Santiago.* *Nota.
> Elaboración propia a partir de INEC (2025b) e INEC (2023).*

![Figura 2. Validación de las estimaciones provinciales con el Censo 2022](figuras/figura_validacion_censo.png)

La comparación es de plausibilidad de nivel y no una validación estricta: el censo se levantó entre
noviembre de 2022 y 2023 y la encuesta en julio; el censo mide internet fijo y la encuesta, acceso
del hogar (los hogares solo con conexión móvil podrían estar subregistrados en el censo); y el
criterio de inestabilidad no explica todas las estimaciones bajas, pues Pastaza (23,1 %) y Napo
(29,4 %) en 2022 también quedan muy por debajo del censo (53,7 % y 47,3 %) sin haber sido marcadas.
En el plano local, el censo registra 47,37 % en Manabí (la encuesta de 2022 estimó 46,7 %); Manta
alcanza 64,95 % (66,56 % urbano y 33,12 % rural) y Portoviejo 58,21 % (62,08 % urbano y 46,09 %
rural), por encima del promedio provincial, lo que indica una heterogeneidad cantonal que la
encuesta no permite estimar.

### 4.2.7 Posición regional frente a los vecinos andinos

Con los indicadores armonizados de la CEPAL (2025a), que aplican una misma definición de hogar con
acceso a internet sobre el Banco de Encuestas de Hogares (BADEHOG), la Tabla 6 compara la brecha
urbano-rural y la brecha por quintil en el último año común sin quiebres de serie. Los valores del
Ecuador coinciden con la serie del INEC empleada en este estudio (40,4 % urbano y 14,6 % rural en
2014), lo que verifica la consistencia de los datos.

> **Tabla 6.** *Hogares con acceso a internet por zona y por quintil de ingreso: Ecuador y países
> de referencia (último año común disponible).*

| País | Año | Urbano (%) | Rural (%) | Brecha urbano-rural (pp) | Q1 (%) | Q5 (%) | Brecha Q5–Q1 (pp) |
|---|---|---|---|---|---|---|---|
| Ecuador | 2022 | 70,1 | 38,0 | 32,1 | 28,1 | 93,1 | 65,0 |
| Colombia | 2022 | 67,2 | 32,2 | 35,0 | 36,2 | 82,2 | 46,0 |
| Perú | 2022 | 64,6 | 20,1 | 44,5 | 24,8 | 79,2 | 54,4 |
| Bolivia | 2021 | 71,1 | 25,0 | 46,1 | 35,0 | 70,7 | 35,7 |
| Chile | 2022 | 95,6 | 85,6 | 10,0 | 93,5 | 98,0 | 4,5 |
| América Latina y el Caribe | 2022 | 76,7 | 39,3 | 37,4 | 51,3 | 85,5 | 34,1 |

*Nota.* Elaboración propia a partir de CEPAL (2025a), indicadores 4891 y 4052 (Observatorio de
Desarrollo Digital sobre la base de BADEHOG; actualización de mayo de 2025). Bolivia: 2021 es el
último año disponible. Perú presenta un quiebre de serie en 2023 (total de hogares de 55,2 % a
89,6 %; área rural de 20,1 % a 76,8 %), por lo que se excluye ese año.

La brecha urbano-rural del Ecuador en 2022 (32,1 pp) fue menor que la de Colombia (35,0 pp), Perú
(44,5 pp) y Bolivia (46,1 pp en 2021) y que la del agregado regional (37,4 pp), y mucho mayor que la
de Chile (10,0 pp). Con un nivel urbano similar al colombiano, la menor brecha se asocia sobre todo
con una mayor conectividad rural (38,0 %). La brecha por quintil del Ecuador (65,0 pp) es la mayor
del conjunto, pero debe leerse con cautela: la misma fuente da 45,2 pp para 2023 y la formación de
los quintiles puede diferir entre países y respecto de la Tabla 2. Estas comparaciones son
asociativas: la CEPAL armoniza definiciones, pero las encuestas nacionales difieren en diseño,
cuestionario, período de referencia y criterio de zona urbana, y los años no coinciden del todo.


## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de hipótesis)

**Fuente de datos:** `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`,
`/analisis/regresion-multiple`.

### 4.3.1 Análisis de correlación

Se calcularon los coeficientes de correlación de Pearson y Spearman entre el uso de internet
(porcentaje de la población, Banco Mundial) y los principales factores socioeconómicos de
contexto, para el período 2000–2024; cada coeficiente usa los años con dato simultáneo del par, por lo que *n* difiere y se informa en la Tabla 7. El uso de internet presenta una
correlación positiva muy fuerte y significativa con el PIB per cápita (*r* = 0,93;
*p* < 0,001) y con el grado de urbanización (*r* = 0,85; *p* < 0,001), y una correlación
negativa fuerte y significativa con la pobreza extrema (*r* = −0,71; *p* < 0,001). En
cambio, la relación con el gasto público en educación (*r* = 0,21; *p* = 0,42) y con el
desempleo (*r* = −0,18; *p* = 0,39) no resultó estadísticamente significativa.

> **Tabla 7.** *Correlación entre el uso de internet y factores socioeconómicos (2000–2024).*

| Factor (variable X) | *n* | *r* (Pearson) | *p* | Interpretación |
|---|---|---|---|---|
| PIB per cápita | 25 | 0,93 | <0,001 | Positiva muy fuerte |
| Población urbana (%) | 25 | 0,85 | <0,001 | Positiva muy fuerte |
| Pobreza < $2,15/día (%) | 23 | −0,71 | <0,001 | Negativa fuerte |
| Gasto en educación (% PIB) | 17 | 0,21 | 0,417 | No significativa |
| Desempleo (%) | 25 | −0,18 | 0,389 | No significativa |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La variable dependiente es el
porcentaje de individuos que usan internet (IT.NET.USER.ZS).

### 4.3.2 Modelo de regresión múltiple

Para examinar la asociación conjunta de los factores socioeconómicos se ajustó un modelo de
regresión lineal múltiple por mínimos cuadrados ordinarios (OLS), con el uso de internet como
variable dependiente y el PIB per cápita, la pobreza extrema y el gasto público en educación
como variables explicativas (n = 17 años: 2000 y 2009–2024). El modelo es globalmente significativo
y tiene R² = 0,86 (R² ajustado = 0,83; *p* del modelo < 0,001). Esto indica que el modelo
ajusta el 86 % de la variación observada del uso de internet en los 17 años analizados; no
establece cuánto de esa variación fue causado por los predictores (Tabla 8).

A nivel de coeficientes individuales, el PIB per cápita resultó positivo y significativo
(+0,014 pp de uso de internet por cada dólar adicional de PIB per cápita; *p* = 0,012). El
gasto en educación resultó significativo pero con signo negativo (*p* = 0,017), un resultado
contraintuitivo respecto a la hipótesis. La pobreza, pese a su fuerte correlación bivariada,
no resultó significativa dentro del modelo (*p* = 0,37).

> **Tabla 8.** *Coeficientes del modelo de regresión múltiple (variable dependiente: uso de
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
—anunciado en §3.1.5— muestra una limitación importante del modelo: la pobreza presenta un VIF de
18,23, muy por encima del umbral de 10 que señala multicolinealidad severa, y el PIB per cápita
un VIF de 8,46, en la zona de alerta; solo el gasto en educación (VIF = 5,58) se mantiene en un
nivel moderado. La pobreza comparte tanta información con el resto de predictores —de forma
destacada con el PIB per cápita— que su
varianza estimada se infla y su coeficiente pierde precisión y significancia, pese a su fuerte
asociación bivariada (§4.3.1). Por ello, el signo negativo del gasto en educación y la pérdida de
significancia de la pobreza deben interpretarse con cautela y no como evidencia de una relación
causal inversa: son consistentes con la multicolinealidad y con las limitaciones de una serie
temporal corta (17 observaciones anuales). Dado que en el análisis bivariado el gasto en
educación no muestra asociación significativa, su coeficiente negativo en el modelo multivariado
probablemente refleja un artefacto estadístico antes que un efecto sustantivo. Al controlar la tendencia temporal, su signo se invierte (+4,44; *p* = 0,050; Tabla 9).

**Robustez frente a la tendencia común.** El PIB per cápita correlaciona con el año con *r* = 0,94
y el uso de internet con *r* = 0,99 en los 17 años del modelo; una regresión en niveles entre series
con tendencia puede ser espuria (Granger & Newbold, 1974; Wooldridge, 2025). Al añadir el año como
regresor, el coeficiente del PIB per cápita pasa de 0,0136 (*p* = 0,012) a −0,0002 (*p* = 0,883;
R² = 0,991). El año 2000 es muy influyente (distancia de Cook = 30,19; apalancamiento = 0,964): sin
él, la pobreza cambia de signo (+2,94; *p* = 0,161). En primeras diferencias (*n* = 15) ningún
coeficiente es significativo, y las correlaciones de las variaciones anuales con la del uso de
internet son −0,44 (*p* = 0,032) para el PIB per cápita y +0,55 y +0,75 para pobreza y desempleo,
efecto de la pandemia de 2020 (Tabla 9).

> **Tabla 9.** *Robustez del modelo de regresión múltiple: coeficientes (valor *p*) según
> especificación.*

| Especificación | *n* | PIB per cápita | Pobreza | Gasto en educación | Año | R² |
|---|---|---|---|---|---|---|
| Niveles (Tabla 8) | 17 | 0,0136 (0,012) | −1,197 (0,366) | −14,866 (0,017) | — | 0,862 |
| Con tendencia lineal | 17 | −0,0002 (0,883) | 0,954 (0,025) | 4,439 (0,050) | 3,975 (<0,001) | 0,991 |
| Sin el año 2000 | 16 | 0,0186 (0,001) | 2,937 (0,161) | −13,700 (0,011) | — | 0,858 |
| Primeras diferencias | 15 | −0,0022 (0,449) | 0,789 (0,235) | 3,012 (0,191) | — | 0,578 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026); la muestra de 17 años es 2000 y
2009–2024.


### 4.3.3 Contraste de la hipótesis

Sobre la base de los resultados anteriores se contrasta la hipótesis planteada en §1.5. En niveles,
el modelo de regresión múltiple es globalmente significativo (*p* < 0,001) y las correlaciones con
el PIB per cápita y con la pobreza son fuertes (*p* < 0,001), por lo que **H0 se rechaza únicamente
en niveles**. Ese rechazo no resiste las pruebas de robustez: con tendencia el PIB per cápita deja
de ser significativo y en primeras diferencias ningún predictor lo es, de modo que la asociación
agregada es compatible con una tendencia común y no se distingue de ella. El contraste agregado se
considera, por ello, exploratorio y la evidencia se apoya en los resultados de hogar (§4.5).

El respaldo a la hipótesis de investigación (Hi) es parcial y débil. En niveles se observa una
asociación en el sentido esperado con el PIB per cápita y, en el análisis bivariado, con la
pobreza; en cambio, no se sostiene el componente del gasto público en educación, cuya relación no
es significativa en términos bivariados y presenta un signo inesperado en el modelo multivariado.
Por tratarse de un diseño no experimental sobre datos secundarios, estas asociaciones no autorizan
a inferir causalidad: describen una covariación histórica, no un mecanismo causal demostrado.

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha`,
`/api/prediccion/validacion-externa`.

### 4.4.1 Método central y contrastes

El componente prospectivo se construyó sobre el **suavizado exponencial doble de Holt** como método
central, por las razones expuestas en §2.2.3 y §3.1.5: las series son anuales, cortas y con
tendencia pero sin estacionalidad, condiciones en las que un modelo de nivel y tendencia estimado a partir de los datos resulta más estable que alternativas de mayor complejidad paramétrica (Hyndman & Athanasopoulos, 2021; Li, 2013). Para no depender de un único método se añadieron **dos contrastes
independientes**, especificados en §3.1.5: la **regresión lineal simple (OLS)**, cuya pendiente es
directamente la velocidad de cambio anual y cuyos intervalos de predicción generan los escenarios
optimista y pesimista (§4.4.3), y un modelo **ARIMA** en el que el orden seleccionado por criterio
de información de Akaike fue (0,2,1) en las cinco series; como los candidatos tienen órdenes de diferenciación distintos, sus AIC no son comparables (Hyndman & Athanasopoulos, 2021), y con *d* fijado por la prueba KPSS el ARIMA para los hogares proyecta 90,8 % en 2030 (frente a 94,5 %); al declarar 2021 como dato faltante, 89,8 %. Las Tablas 10 y 11 conservan la especificación original. La **media móvil de ventana 3** opera como verificación de cordura y no como contraste:
su error es, en efecto, el mayor en todas las series evaluadas (§4.4.2).

De ahí en adelante el capítulo distingue dos planos. Holt es el método **central** en el plano
metodológico: el que la literatura respalda para esta clase de series y el que el sistema ajusta
sobre todas ellas, de modo que siempre hay una trayectoria de referencia comparable. El método
**recomendado** es otra cosa: el que, serie por serie, obtuvo el menor MAPE en el *backtesting* de
§4.4.2, y el que alimenta el escenario tendencial de §4.4.3. Que en varias series el recomendado no
sea Holt no contradice el papel central de este último; muestra que la elección se resolvió con
evidencia empírica y no por supuesto.

### 4.4.2 Validación por backtesting

Los cuatro métodos se validaron sobre la misma ventana de evaluación mediante *backtesting* con
retención de los dos últimos años observados: cada modelo se reentrenó sin ellos, se proyectaron
esos dos años y las predicciones se compararon contra el valor real mediante el error absoluto
medio (MAE) y el error porcentual absoluto medio (MAPE). Esta partición común entre métodos es
la condición que Ferreira et al. (2023) señalan como indispensable para una comparación honesta
de pronósticos, y la validación empírica por serie recoge la recomendación de Krizanovic Cik
et al. (2016) de no asumir que un modelo domine en todos los indicadores. La Tabla 10 reporta el
resultado completo.

> **Tabla 10.** *Error de validación retrospectiva (hold-out de los dos últimos años) por método
> y serie.*

| Serie (n) | Holt | OLS | ARIMA | Media móvil | Recomendado |
|---|---|---|---|---|---|
| Hogares con internet, INEC (11) | 0,86 / 1,21 | 1,36 / 1,94 | 0,52 / 0,76 | 10,05 / 14,51 | ARIMA |
| Personas usan internet, INEC (11) | 0,43 / 0,55 | 0,23 / 0,29 | 0,87 / 1,11 | 7,62 / 9,65 | OLS |
| Teléfono inteligente, INEC (11) | 5,03 / 8,56 | 8,89 / 15,17 | 1,62 / 2,75 | 5,40 / 9,21 | ARIMA |
| Uso de internet, Banco Mundial (25) | 0,69 / 0,90 | 2,50 / 3,35 | 0,70 / 0,91 | 5,09 / 6,71 | Holt |
| Pobreza nacional, INEC (19) | 2,97 / 12,43 | 3,02 / 11,11 | 3,08 / 13,08 | 3,31 / 14,56 | OLS |

*Nota.* Elaboración propia; cifras obtenidas del servicio de pronóstico del sistema
(`GET /api/prediccion/{serie}`, campo `validacion`) sobre los datos de `data/processed/`. Cada
celda reporta MAE / MAPE; *n* es el número de observaciones anuales de la serie. El MAE se expresa
en las unidades de cada serie y el MAPE en porcentaje. El método recomendado es el de menor MAPE;
el orden ARIMA seleccionado por criterio de información de Akaike fue (0,2,1) en las cinco series.
La media móvil de ventana 3 se reporta como verificación de cordura y no como contraste
metodológico.

Tres lecturas se desprenden de la Tabla 10. Primera, **ningún método domina**: ARIMA obtiene el
menor MAPE en las dos series TIC de mayor crecimiento reciente, la regresión lineal en la serie
de uso individual de internet y en la de pobreza, y Holt en la serie larga del Banco Mundial, lo
que, en esta ventana de dos años, favorece seleccionar el método por serie; no establece cuál
será superior en periodos futuros. Segunda, **Holt es el método más estable del conjunto**:
nunca registra el error más alto y su MAPE se mantiene por debajo del 1,3 % en las tres series de
acceso a internet.
Tercera, **la media móvil sirve como referencia mínima**: su MAPE supera al del método
recomendado en las cinco series, pero la diferencia varía mucho, desde 14,56 % frente a 11,11 %
en pobreza hasta 9,65 % frente a 0,29 % en uso individual de internet. Como la media móvil de
ventana 3 no extrapola la tendencia, esta comparación ayuda a contextualizar los errores; por sí
sola no demuestra la capacidad de generalización de los otros métodos.

Los errores de la serie de pobreza nacional son de otro orden de magnitud (MAPE entre 11 % y 15 %
en los cuatro métodos). En esta ventana, ninguno predijo bien la incidencia de pobreza, cuya
trayectoria presenta oscilaciones que una extrapolación simple puede omitir. Dos años de
evaluación no permiten atribuir el error exclusivamente a esa característica de la serie. Por
esa razón las proyecciones de
pobreza se usan solo como contexto y no como base de escenarios.

### 4.4.3 Proyección de los indicadores y escenarios

Sobre el método recomendado por serie se proyectaron los principales indicadores de acceso
hacia el año 2030, con el horizonte de cinco años dentro del límite de quince establecido en
§3.1.5. La Tabla 11 presenta, para cada indicador, el valor proyectado por los tres métodos
—lo que permite valorar la sensibilidad del resultado a la elección del modelo— y los tres
escenarios derivados.

> **Tabla 11.** *Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y
> escenarios.*

| Indicador | 2025 | Holt | OLS | ARIMA | Pesim. | Tendenc. | Optim. |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet (%) | 71,3 | 90,8 | 89,0 | 94,5 | 83,5 | 94,5 | 94,5 |
| Personas que usan internet (%) | 80,1 | 97,5 | 95,4 | 97,4 | 90,5 | 95,4 | 100,0 |
| Personas con teléfono inteligente (%) | 59,3 | 82,3 | 83,9 | 68,6 | 68,6 | 68,6 | 93,5 |

*Nota.* Elaboración propia a partir de `GET /api/prediccion/{serie}` con horizonte de cinco años.
La columna 2025 es el valor observado; Holt, OLS y ARIMA son las proyecciones de cada método al
año 2030, y las tres últimas, los escenarios para ese mismo año. El escenario tendencial
corresponde al método recomendado por *backtesting* (Tabla 10); el optimista y el pesimista, a los
límites del intervalo de predicción al 80 % de la regresión lineal, expandidos cuando es necesario
para contener la proyección del método recomendado, de modo que no constituyen una distribución
probabilística calibrada. Los porcentajes se interpretan dentro del rango 0–100 %.

El contraste entre métodos es informativo por sí mismo. En las dos series de acceso a internet las
tres proyecciones convergen en un rango estrecho —entre 89,0 % y 94,5 % para los hogares, y entre
95,4 % y 97,5 % para las personas—, lo que indica que la conclusión sustantiva (el acceso
continuaría creciendo y se aproximaría a la universalización hacia el final de la década) no
depende de la elección del modelo. Esa convergencia también explica por qué, en el acceso de los
hogares, el escenario tendencial y el optimista aparecen con el mismo valor en la Tabla 11: el
tendencial sigue a ARIMA, el método recomendado para esa serie (94,45 %), y el optimista toma el
límite superior del intervalo de predicción al 80 % de la regresión lineal (94,48 %), que apenas lo
supera; ambos se redondean a 94,5 %. La coincidencia es un efecto del redondeo, no una banda de
incertidumbre nula. En la tenencia de teléfono inteligente, en cambio, la dispersión es amplia
(68,6 % según ARIMA frente a 83,9 % según OLS), porque la serie muestra una desaceleración reciente
que ARIMA recoge y la recta global no; aquí la lectura prudente es el intervalo entre escenarios
(68,6 % a 93,5 %) y no una cifra puntual. El analfabetismo digital sigue un patrón distinto: tiende a la práctica erradicación
hacia finales de la década, pero su error de validación es muy elevado porque la serie se aproxima a
cero —donde el error porcentual se vuelve inestable—, de modo que se interpreta de forma cualitativa
y no como una cifra puntual.

> **Figura 3.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota.
> Elaboración propia.*

![Figura 3. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

### 4.4.4 Horizonte de cierre de la brecha urbano-rural

Para estimar el horizonte de cierre de la brecha urbano-rural se ajustó una regresión lineal
sobre la serie temporal de la brecha (área urbana menos rural) y se proyectó el año en que
alcanzaría cero. En el acceso a internet de los hogares, la pendiente estimada es de
−0,45 pp por año, lo que situaría el cierre teórico de la brecha hacia el año 2081. Sin
embargo, este ajuste tiene un poder explicativo muy bajo y no significativo (R² = 0,15;
*p* = 0,236), reflejo de la trayectoria irregular descrita en §4.1.2. De hecho, la
proyección lineal de la brecha para 2030 (22,8 pp) es superior a la brecha observada en 2025
(17,9 pp), precisamente porque el modelo se ajusta sobre toda la serie histórica —de
brechas mayores— y no captura el descenso reciente.

El mismo ejercicio aplicado a la brecha en el *uso* de internet por personas muestra con más fuerza
por qué hace falta esta cautela: el ajuste lineal sobre esa serie tiene un poder explicativo
prácticamente nulo (pendiente = −0,05 pp/año; R² = 0,003; *p* = 0,867) y el año teórico de cierre
que arroja la extrapolación, 2482, carece de todo significado sustantivo. Por eso el sistema
desarrollado para este estudio reporta como "no confiable" cualquier año de cierre estimado más allá
de aproximadamente medio siglo, en lugar de mostrarlo como una fecha puntual; así se evita que una
cifra matemáticamente válida pero sin poder predictivo se lea como un pronóstico.

De ambos ejercicios se desprende la misma conclusión prudente: al ritmo histórico promedio **la
brecha urbano-rural no se cerraría en el horizonte cercano**, y la lectura correcta no es "la brecha
se cerrará el año X", sino que con los datos y el método disponibles no puede estimarse de forma
confiable cuándo se cerraría ninguna de las dos brechas si solo se extrapola la tendencia pasada. El
mínimo alcanzado en 2025 es alentador, pero no basta como evidencia de una convergencia sostenida:
el cierre efectivo dependerá de intervenciones dirigidas a las zonas rurales y a las provincias más
rezagadas identificadas en §4.2.5 —conclusión convergente con la restricción de costos del
despliegue rural que documentan Chiaraviglio et al. (2016, 2017)—.

### 4.4.5 Contraste externo de las proyecciones

Para valorar la plausibilidad de las proyecciones propias, estas se contrastaron con dos
referencias externas independientes. La primera es un contraste contra un **pronóstico
institucional**: la proyección del PIB per cápita generada por el sistema se comparó con la del
*World Economic Outlook* de abril de 2026 del Fondo Monetario Internacional (FMI, 2026). Ambas trayectorias
resultan consistentes: la diferencia absoluta promedio en 2025–2030 es de 5,97 %, con una
divergencia que crece gradualmente desde −2,09 % en 2025 hasta −9,09 % en 2030 (ver Tabla 12). La
proyección propia es sistemáticamente más conservadora —lo esperable, dado que el método
extrapola la serie histórica observada sin incorporar los supuestos de política económica que el
FMI sí modela—, pero se mantiene en el mismo orden de magnitud y dirección, lo que respalda que
esta comparación sirve como comprobación contextual de plausibilidad, pero no valida la
exactitud futura de ninguna de las dos trayectorias.

> **Tabla 12.** *Proyección propia del PIB per cápita frente al World Economic Outlook del
> FMI (USD corrientes).*

| Año | Sistema | FMI WEO (abr. 2026) | Diferencia (%) |
|---|---|---|---|
| 2025 | 7 048,1 | 7 198,6 | −2,09 |
| 2026 | 7 221,5 | 7 574,9 | −4,66 |
| 2027 | 7 394,9 | 7 839,4 | −5,67 |
| 2028 | 7 568,3 | 8 102,7 | −6,60 |
| 2029 | 7 741,7 | 8 389,9 | −7,73 |
| 2030 | 7 915,1 | 8 706,5 | −9,09 |

*Nota.* Elaboración propia a partir de FMI (2026). La proyección propia corresponde al método
recomendado por *backtesting* para esa serie y parte del último dato observado del Banco Mundial
(2024); la del FMI incorpora estimaciones y supuestos de política propios.

La segunda referencia es un contraste contra una **meta normativa**: las metas de conectividad
universal y significativa al año 2030 de la Unión Internacional de Telecomunicaciones y la
Oficina del Enviado para la Tecnología del Secretario General de las Naciones Unidas, que
consideran la meta "cumplida o casi cumplida" a partir del 95 % (International Telecommunication Union & Office of the
Secretary-General's Envoy on Technology, 2022). El contraste arroja un resultado dual: en el
**uso individual de internet**, el escenario tendencial (96,1 % en 2030, serie del Banco Mundial)
alcanzaría el umbral numérico en 2030. La comparación es orientativa: el indicador del Banco
Mundial se refiere a la población general y la meta a personas de 15 años o más, por lo que no
permite declarar cumplida la meta. En el **acceso de los hogares**, el escenario tendencial
(94,45 %) quedaría ligeramente por debajo y se alcanzaría hacia 2031, y el escenario pesimista lo
situaría más lejos (83,47 %). Los dos contrastes tienen naturaleza distinta y no deben confundirse:
la comparación con el FMI contextualiza una extrapolación frente a otro pronóstico, sin validar
su exactitud; la meta de la UIT ofrece un referente normativo del ritmo, es decir, a dónde debería llegar el
país. Que el primero resulte favorable y el segundo solo parcialmente refuerza la conclusión de
§4.4.4: la trayectoria inercial es buena, pero no basta, y menos en la dimensión del hogar, donde
pesa la brecha territorial y rural documentada en §4.2.

## 4.5 Profundización mediante aprendizaje automático

**Fuente de datos:** `/api/ml/modelo-acceso`, `/api/ml/evolucion-determinantes`,
`/api/ml/clustering-provincias`; `ml_hogares_tic.csv`.

### 4.5.1 Modelo predictivo del acceso a internet a nivel de hogar (profundización del OE3)

El análisis de §4.3 estableció la asociación entre factores socioeconómicos y acceso a internet
sobre series agregadas anuales (n = 17 años), un diseño limitado por el reducido número de
observaciones y por la multicolinealidad entre agregados nacionales. Para superar esas
limitaciones, esta sección desciende al nivel del **hogar individual**: se entrenaron una
**regresión logística** (interpretable) y un **bosque aleatorio** (capaz de capturar relaciones
no lineales) que predicen si un hogar tiene acceso a internet a partir del área de residencia,
la provincia, la tenencia de la vivienda, el tamaño y la composición del hogar y las
características del jefe de hogar, sobre los microdatos de la ola de julio de 2025 (8 526
hogares, el 99,1 % de la muestra) ponderados por el factor de expansión. Se **excluyó
deliberadamente el equipamiento tecnológico** como predictor, pues forma parte del mismo
constructo que la variable objetivo. La evaluación se realizó sobre una partición de prueba del
25 % (2 132 hogares), estratificada y nunca vista durante el entrenamiento.

Ambos modelos alcanzan un desempeño moderado y prácticamente equivalente: un área bajo la curva ROC (AUC) de 0,795 la regresión logística y de 0,798 el bosque aleatorio, con una exactitud ponderada de 78,8 % y 78,5 % respectivamente (ver Tabla 13). La exactitud debe leerse frente a la tasa sin información (72,3 %): la mejora es de unos 6 pp, y la especificidad es baja (0,44 y 0,39), de modo que el modelo identifica a menos de la mitad de los hogares sin acceso. El hallazgo es que **la condición socioeconómica del hogar contiene información que permite anticipar su acceso con una discriminación moderada**, evidencia descriptiva coherente con la hipótesis de §4.3.3, no una prueba independiente. Con validación cruzada agrupada por sector (5 pliegues), el AUC medio de 2025 fue 0,811. El bosque no mejoró de forma apreciable la
discriminación en esta partición; esta similitud de desempeño no permite
deducir la forma funcional de la relación.

> **Tabla 13.** *Desempeño de los modelos de clasificación sobre la partición de prueba
> (2 132 hogares, ola de julio de 2025; métricas ponderadas por factor de expansión).*

| Métrica | Regresión logística | Bosque aleatorio |
|---|---|---|
| AUC (ROC) | 0,795 | 0,798 |
| Exactitud | 0,788 | 0,785 |
| Tasa sin información | 0,723 | 0,723 |
| Precisión | 0,810 | 0,800 |
| Sensibilidad | 0,923 | 0,937 |
| Especificidad | 0,436 | 0,391 |
| Exactitud balanceada | 0,680 | 0,664 |
| F1 | 0,863 | 0,863 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b). AUC = área bajo la curva; ROC = curva característica operativa del receptor; F1 = media armónica de precisión y sensibilidad. Partición 75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo; semilla fija para reproducibilidad. La sensibilidad elevada y la menor especificidad reflejan que la clase mayoritaria es tener acceso (71,4 % ponderado en 2025; 72,3 % en la partición de prueba).

> **Figura 4.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 4. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

Los coeficientes estandarizados de la regresión logística y las importancias del bosque
aleatorio son convergentes en la identificación de los determinantes (ver Tabla 14). Las mayores asociaciones positivas corresponden al tamaño del hogar, al nivel de instrucción del jefe de hogar (respecto a «Ninguno»), a la presencia de algún miembro que asiste a clases y al ingreso per cápita. El número de menores de 18 años presenta la mayor asociación negativa manteniendo constante el tamaño del hogar (el coeficiente del tamaño es condicional al número de menores): a igual
número de miembros, los hogares con más niños tienen menor probabilidad de estar conectados. En
el bosque aleatorio, el ingreso per cápita es la variable individual más importante (22,8 % de la importancia total), seguida del tamaño del hogar (16,3 %) y de la edad del jefe (14,5 %); esa importancia por impureza favorece a las variables continuas (Strobl et al., 2007).

> **Tabla 14.** *Principales determinantes del acceso a internet del hogar según ambos
> modelos (ola de julio de 2025).*

| Variable | β (logística, estandarizado) | Odds ratio | Importancia del bosque aleatorio |
|---|---|---|---|
| Número de miembros del hogar | +1,17 | 3,22 | 0,163 |
| Instrucción del jefe: superior | +0,73 | 2,07 | 0,024 |
| Instrucción del jefe: media/bachillerato | +0,65 | 1,91 | 0,027 |
| Número de menores de 18 años | −0,84 | 0,43 | 0,066 |
| Algún miembro asiste a clases | +0,60 | 1,83 | 0,054 |
| Ingreso per cápita (log) | +0,52 | 1,68 | 0,228 |
| Instrucción del jefe: básica | +0,39 | 1,47 | 0,028 |
| Jefe afiliado a seguro social | +0,29 | 1,34 | 0,051 |
| Edad del jefe de hogar | −0,27 | 0,77 | 0,145 |

*Nota.* Elaboración propia. Los coeficientes de la regresión logística están estandarizados (comparables entre sí); el odds ratio indica cuántas veces aumenta (>1) o disminuye (<1) la probabilidad relativa de acceso por cada desviación estándar de la variable (o frente a la categoría de referencia). La importancia del bosque aleatorio es la reducción media de impureza (las 37 variables del modelo suman 1). Las categorías de instrucción se comparan contra «Ninguno» (sin instrucción); la regresión logística está penalizada (L2) y no tiene errores estándar; las variables de provincia se incluyen como control y se omiten de la tabla.

Estos resultados son consistentes a nivel micro con los determinantes que el análisis agregado (§4.3) y la
literatura (Botello-Peñaloza, 2015; Chinn & Fairlie, 2007) identifican —ingreso, educación y
composición del hogar— y añaden matices que el análisis agregado no podía revelar: la asociación positiva de tener miembros estudiando, la penalización asociada a la dependencia infantil y la asociación negativa de la edad del jefe de hogar, que apunta a una brecha generacional. Al reentrenar el modelo por ola anual, la jerarquía se mantiene estable y el AUC medio en 30 particiones por ola no es monótono (0,844; 0,818; 0,840; 0,819 entre 2022 y 2025; con una sola partición, 0,834 a 0,795), por lo que no se usa para sostener una menor estratificación; el cociente Q5/Q1 sí baja de 2,01 a 1,66. Las probabilidades predichas para tres perfiles de hogar en la partición de prueba (53 %, 86 % y 91 %) difieren de las tasas observadas (48,7 %, 84,2 % y 86,9 %) entre 2 y 4 pp: la calibración es aproximada. Por tratarse de datos observacionales de corte transversal,
estos coeficientes describen asociaciones y no efectos causales.

### 4.5.2 Perfiles territoriales de la brecha digital (profundización del OE2)

El agrupamiento K-means de las 24 provincias utilizó acceso total y rural a internet, brecha
urbano-rural interna y cambio entre 2022 y 2025. La selección por coeficiente de silueta produjo
tres grupos (k = 3; silueta = 0,35). Diez provincias conforman el perfil de **conectividad alta**
(78,0 % de acceso promedio y 6,9 pp de brecha interna); trece integran el perfil de
**conectividad media con rezago rural** (64,8 % y 24,0 pp); y Pastaza forma por sí sola un tercer grupo (20,3 % de acceso y 56,3 pp de brecha), pero ese perfil descansa en una estimación inestable (§4.2.5) y desaparece al repetir el agrupamiento sin ella (k = 2; silueta = 0,42). Esta clasificación sugiere focalizar la intervención rural y mejorar la medición en Pastaza, sin interpretar la agrupación como una
explicación causal (INEC, 2025b). Por tratarse de 24 unidades y un coeficiente de silueta
moderado, la tipología es exploratoria.

### 4.5.3 Descomposición de la brecha: características de los hogares frente a factores no observados

Para valorar cuánto de la brecha se asocia con las características de los hogares y cuánto
permanece sin explicar, se aplicó la descomposición de Fairlie (2005) (§3.1.5; Tabla 15). Entre los
quintiles extremos de ingreso, las características observadas explican casi toda la brecha (36,7 de
37,3 pp; 98 %; IC 95 %: 95–102 %), sobre todo por el ingreso (26,4 pp), que define los quintiles, y por
la educación del jefe (6,0 pp). Entre áreas, en cambio, solo el 60 % de la brecha agrupada (15,0 de
24,9 pp; IC 95 %: 54–67 %) se asocia con diferencias en ingreso (6,7 pp), educación (3,8 pp) y
composición del hogar (4,4 pp), y quedan 9,9 pp sin explicar (IC 95 %: 7,4–12,4 pp), de 15,4 pp en
2022 a 6,1 pp en 2025. Ese residuo reúne oferta territorial, infraestructura, precios, diferencias
de coeficientes y factores no observados; no es discriminación ni efecto causal, y los datos no
permiten repartirlo entre esas explicaciones. Es sensible a la especificación: entre 35 % y 52 % de la
brecha agrupada según los coeficientes empleados; excluir las provincias-año inestables lo deja
en 37 %, y la descomposición lineal de Oaxaca-Blinder arroja 54 % explicado.

> **Tabla 15.** *Descomposición de Fairlie de la brecha de acceso a internet del hogar (pp).*

| Contraste | Muestra | Brecha | Explicada [IC 95 %] | No explicada [IC 95 %] |
|---|---|---|---|---|
| Urbano frente a rural | 2025 | 17,7 | 11,6 [6,8; 17,7] | 6,1 [1,1; 10,6] |
| Urbano frente a rural | Agrupado | 24,9 | 15,0 [12,9; 17,4] | 9,9 [7,4; 12,4] |
| Quintil 5 frente a quintil 1 | 2025 | 33,4 | 32,4 [21,5; 45,6] | 1,0 [−1,1; 3,4] |
| Quintil 5 frente a quintil 1 | Agrupado | 37,3 | 36,7 [31,6; 41,9] | 0,6 [−0,7; 1,9] |

*Nota.* Elaboración propia a partir de INEC (2025b). Coeficientes logit agrupados, 1 000
ordenamientos aleatorios e IC percentil por *bootstrap* de 1 000 réplicas por conglomerados.
Detalle por ola, grupos de variables y sensibilidad en la Tabla 19 y la Figura 10 del texto completo.

## 4.6 Discusión de los resultados

Esta sección interpreta los resultados anteriores a la luz del marco teórico y los antecedentes
del Capítulo II, siguiendo el orden de los objetivos específicos. El argumento general es que los
hallazgos del caso ecuatoriano son compatibles, con matices, con el modelo teórico según el cual la brecha digital está estrechamente asociada a desigualdades socioeconómicas estructurales; la descomposición de §4.5.3 añade que la brecha entre quintiles es casi por completo una diferencia de características de los hogares, mientras que alrededor del 40 % de la brecha urbano-rural persiste entre hogares comparables.

**Sobre la evolución histórica (OE1).** El crecimiento sostenido y estadísticamente robusto del
acceso, acompañado de una reducción de la brecha urbano-rural que no constituye una tendencia
lineal significativa (§4.1), es coherente con la advertencia central de Norris (2001) y van Dijk
(2020): la expansión del acceso no se traduce automáticamente en la desaparición de las
desigualdades. Que el acceso agregado crezca con R² = 0,96 mientras la brecha territorial sigue
una trayectoria irregular (R² = 0,15) ilustra la tesis de que las brechas se desplazan y
recomponen antes que cerrarse de manera mecánica. El salto de adopción de 2020 coincide, además,
con lo señalado por Montalbán Román (2025) sobre el efecto catalizador de la pandemia, que
aceleró la incorporación digital sobre una estructura de desigualdad preexistente.

**Sobre el diagnóstico actual (OE2).** Las brechas por quintil de ingreso, área y etnia son del mismo orden que los patrones que la CEPAL (2018, 2025b) documenta para la región (sin coincidir en magnitud: años, indicadores y definiciones difieren) y con el marco de Hilbert (2011); sus cifras nacionales coinciden con las de Cervantes Díaz y Morales Caluña (2026), que usan el mismo módulo. El perfil del excluido digital de §4.2.4 —rural, del quintil más
pobre, indígena y con bajo nivel de instrucción— es coherente con el hallazgo de Botello-Peñaloza (2015) para los hogares ecuatorianos de 2013, lo que sugiere que, pese al fuerte
aumento del acceso en una década, la *estructura* de la exclusión se ha mantenido estable; y la
preeminencia del nivel educativo refuerza el papel del capital humano que Chinn y Fairlie (2007)
sitúan entre los principales determinantes. La dimensión provincial (§4.2.5) amplía la literatura
previa, que rara vez desciende a este nivel de desagregación para el Ecuador: la brecha de 30,9 pp entre Azuay y Napo (provincias extremas con estimación estable en 2025) y la volatilidad de las estimaciones amazónicas muestran que el crecimiento agregado puede coexistir con rezagos territoriales persistentes. La tipología territorial (§4.5.2)
dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no se reduce a la
dicotomía urbano-rural: el rasgo que separa a los dos grupos mayoritarios no es su nivel de acceso
urbano —alto en ambos— sino la integración o el abandono de sus zonas rurales internas, lo que
desplaza el foco de la política desde el promedio provincial hacia la brecha *dentro* de cada
provincia. El Censo 2022 respalda la plausibilidad del criterio de inestabilidad (§4.2.6), y el acceso, por sí solo, no mide la inclusión digital plena.

**Sobre la relación socioeconómica (OE3).** El contraste de hipótesis (§4.3) respalda parcialmente el modelo de determinantes: en niveles coincide con Chinn y Fairlie (2007) y Botello-Peñaloza (2015), pero la asociación no resiste el control de la tendencia (*p* del PIB per cápita = 0,883) ni las primeras diferencias, por lo que se apoya sobre todo en la evidencia de hogar (§4.5). Además, dos resultados exigen lectura cuidadosa: la pobreza pierde significancia en el modelo
multivariado y el gasto en educación presenta un signo contrario al esperado. La
multicolinealidad y la serie corta limitan la interpretación de ambos coeficientes, sin
demostrar cuál de esos factores produjo el resultado. El modelo a nivel de hogar (§4.5.1)
aporta evidencia complementaria: con variables socioeconómicas alcanza un AUC cercano a
0,80 sobre 8 526 hogares. Esta capacidad de discriminación no equivale a un nuevo contraste
de la hipótesis estadística sobre series agregadas. Los predictores destacados coinciden en
parte con los estudiados por Botello-Peñaloza (2015), pero no prueban que sus efectos hayan
permanecido estables desde 2013. La regresión logística y el bosque aleatorio obtienen AUC
similares; ello no descarta relaciones no lineales. El AUC medio por ola en 30 particiones no desciende de forma monótona. La descomposición de Fairlie (§4.5.3) precisa el sentido de la asociación: la brecha entre quintiles es en términos estadísticos una brecha de características de los hogares (en parte mecánica, porque el ingreso define los quintiles), y en la brecha urbano-rural 9,9 pp (IC 95 %: 7,4–12,4) permanecen sin explicar; ello es compatible con un papel de la oferta territorial —en línea con Vicente y López (2011) y con las brechas por área que documenta la CEPAL (2025b)—, pero no lo demuestra. En el contexto regional, la brecha urbano-rural del Ecuador (32,1 pp en 2022) es menor que la de Colombia, Perú y Bolivia con indicadores armonizados (CEPAL, 2025a; §4.2.7), lo que sugiere que el residuo urbano-rural (alrededor del 40 %) no se presenta en un país con una de las brechas más amplias de la subregión; no permite, sin embargo, atribuirlo a la oferta ni comparar el residuo con el de los vecinos, pues Fairlie se estimó solo para el Ecuador. Los hallazgos de Cruz-Jesus et al. (2016) y Liborio
et al. (2020) ofrecen contexto comparativo, sin sustituir esa comprobación longitudinal.

**Sobre las proyecciones (OE4).** Las proyecciones (§4.4) sugieren que, de mantenerse las
tendencias, el uso de internet superaría el 95 % y el acceso de los hogares se ubicaría entre 89,0 % y 94,5 % hacia 2030 según el método (94,5 % en el escenario tendencial); la convergencia entre los tres métodos (Tabla 11) refuerza su robustez, pero
deben leerse como extrapolaciones condicionales y no como pronósticos deterministas. El hallazgo
más relevante para la política es que el horizonte de cierre de la brecha urbano-rural es lejano
e incierto. Este resultado dialoga con van Dijk (2020) y la CEPAL (2018, 2025b), que insisten en
que cerrar la brecha requiere intervención deliberada —infraestructura, asequibilidad y
habilidades—, y con la evidencia de ingeniería de Chiaraviglio et al. (2016, 2017), que explica
por qué: el costo por usuario del despliegue en territorios de baja densidad no se amortiza con
los modelos de negocio habituales. En el plano metodológico, que ningún método domine en todas
las series (§4.4.2) confirma la observación de Krizanovic Cik et al. (2016) y justifica haber
reportado los tres pronósticos en lugar de uno solo. El contraste externo (§4.4.5) sitúa las
extrapolaciones en contexto: la proyección propia del PIB per cápita tiene la misma dirección
que la del FMI, pero la distancia creciente impide tomar esa coincidencia como validación de
exactitud. El indicador general de uso individual del Banco Mundial superaría el umbral
numérico del 95 % en 2030 y el acceso de los hogares quedaría por debajo; la primera
comparación es orientativa porque la meta de la UIT se refiere a personas de 15 años o más.
La diferencia entre ambos indicadores no identifica por sí sola la tecnología de conexión ni
la causa territorial.

# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El objetivo de caracterizar la evolución
histórica se cumplió: el acceso creció de manera sostenida y estadísticamente significativa
durante 2014–2025 —de 32,4 % a 71,3 % en los hogares y de 45,6 % a 80,1 % en las personas, con
pendientes de 3,80 y 3,06 pp por año y R² = 0,96 en ambos casos—. La brecha urbano-rural alcanzó
en 2025 su mínimo del período (17,9 pp en hogares; 16,8 pp en personas), pero su trayectoria fue
irregular y su reducción no constituye una tendencia lineal robusta (R² = 0,15; *p* = 0,236). Se
concluye que el país ha avanzado decididamente en el primer nivel de la brecha digital, sin que
ello implique todavía una convergencia territorial consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** El objetivo de diagnosticar y desagregar la
brecha actual se cumplió sobre la ola de julio de 2025. La brecha permanece fuertemente
estructurada por condiciones socioeconómicas: el acceso aumenta con el quintil de ingreso
(33,5 pp entre Q1 y Q5), es menor en el área rural (17,9 pp) y en la población indígena (28,9 pp
respecto a la mestiza), y su eje de mayor desigualdad es el nivel educativo (hasta 61,3 pp); la
desagregación por sexo, en cambio, muestra una brecha reducida y de sentido variable. El perfil
del excluido digital corresponde a quienes acumulan desventajas y se reproduce territorialmente:
la brecha entre Azuay y Napo, extremas con estimación estable, alcanza 30,9 pp en 2025; incluir a Pastaza la elevaría a 66,0 pp, pero esa estimación descansa en un solo sector censal (§4.2.5), y las submuestras provinciales exigen cautela; el Censo 2022 (§4.2.6) respalda que las estimaciones marcadas como inestables están lejos del nivel censal. Según la descomposición de Fairlie (§4.5.3), la brecha entre quintiles se asocia casi por completo (98 %) con características de los hogares, en parte de forma mecánica, mientras que cerca del 40 % de la brecha urbano-rural (9,9 pp) permanece sin explicar, lo que es compatible con factores de oferta territorial sin demostrarlos. La
tipología territorial identifica dos perfiles provinciales consolidados, diez provincias de conectividad alta y trece de conectividad media cuyo problema característico es el rezago de sus zonas rurales internas, y un caso atípico, Pastaza, cuyo perfil depende de una estimación inestable. Se concluye que el crecimiento agregado
convive con desigualdades estructurales persistentes y que la política pública enfrenta dos problemas territoriales establecidos y un caso por medir mejor, no un continuo homogéneo.

**C3 (cumplimiento del OE3 — relación socioeconómica).** El objetivo de determinar la relación
estadística se cumplió con un resultado matizado: **H0 se rechaza solo en niveles**. El uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita (*r* = 0,93) y
negativa con la pobreza (*r* = −0,71), y el modelo de regresión múltiple es globalmente
significativo (R² = 0,86; *p* < 0,001). El respaldo a la hipótesis de investigación es, no
obstante, parcial en el plano agregado: se observa una asociación positiva con el PIB per cápita,
mientras que la pobreza pierde significancia en el modelo multivariado y el gasto en educación
presenta un signo contrario al esperado. Con una tendencia lineal añadida el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras diferencias ningún predictor lo es; la multicolinealidad, la brevedad de la serie y la influencia del año 2000 limitan la interpretación. El modelo a nivel de hogar aporta evidencia
complementaria: con variables socioeconómicas, los
clasificadores anticipan el acceso de un hogar con un AUC cercano a 0,80 (ganancia modesta, unos 6 pp, sobre la clase mayoritaria) y los signos de tamaño del hogar, menores, ingreso e instrucción se mantienen en las cuatro olas analizadas. Se concluye que los factores
socioeconómicos —de manera destacada el ingreso y la educación— se asocian de forma significativa
con el acceso tecnológico, con mayor solidez en la evidencia de hogar que en la serie agregada, sin que ello autorice a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** El objetivo de proyectar y estimar el horizonte de cierre
se cumplió con un procedimiento evaluado retrospectivamente: Holt como método central, regresión lineal y ARIMA como
contrastes, y selección por serie según el menor MAPE en una validación retrospectiva de dos años
(§4.4.2). De mantenerse las tendencias, los indicadores de acceso continuarían creciendo hacia
2030 —uso de internet en torno al 95 % y acceso de los hogares entre 89,0 % y 94,5 % según el método (94,5 % en el escenario tendencial, sensible a la diferenciación del ARIMA)—. Como contraste externo, la
trayectoria propia del PIB per cápita mantiene la dirección del pronóstico del FMI, con una
diferencia absoluta promedio de 5,97 % que aumenta hacia 2030; esta comparación no valida su
exactitud. Frente a las metas de la UIT y la ONU, la serie del Banco Mundial superaría el umbral
numérico del 95 % en 2030, pero su población de referencia difiere de la meta para personas de
15 años o más; el acceso de los hogares quedaría por debajo. Además, el horizonte de cierre de la
brecha urbano-rural es lejano e incierto, pues la tendencia de reducción no es significativa. Se
concluye que la brecha territorial no se cerraría por la sola continuación de la tendencia y que
su cierre depende de intervenciones deliberadas de política pública.

**Conclusión general y tecnológica.** El ingreso, la pobreza, la educación, el área de residencia, la pertenencia étnica y la provincia se asocian con diferencias en el acceso tecnológico en Ecuador, con mayor solidez en los datos de hogar que en la serie agregada, y el aumento del acceso durante la última década no ha eliminado esas
diferencias, por lo que los resultados respaldan políticas dirigidas a los grupos y territorios
con menor conectividad. En el plano del proyecto integrador, la propuesta del Capítulo III
cumplió su función instrumental: su API y sus siete vistas permiten consultar los resultados
centrales de la tesis y contrastar las cifras presentadas con las series procesadas; las pruebas
automatizadas acreditan que los servicios funcionan sobre los datos reales y la coincidencia con el
Capítulo IV se verificó consultando los *endpoints* (§3.5).

## 5.2 Limitaciones del estudio

La serie TIC tiene once observaciones anuales y un vacío en 2021; el período pandémico puede
alterar la tendencia y aumentar la incertidumbre de las proyecciones. Las estimaciones provinciales, en especial las rurales, proceden de submuestras pequeñas y, en cuatro de 96 estimaciones provincia-año, un solo sector censal concentra más del 40 % del peso de expansión. Aun sin marca, las provincias con submuestras pequeñas siguen siendo ruidosas; por ejemplo, Napo en 2025 se estima con n = 131 hogares y Morona Santiago con n = 94. El INEC está migrando el marco muestral de la ENEMDU del censo de 2010 al de 2022, lo que podría afectar la comparabilidad futura de la serie, (Sánchez Pazmiño, 2026); la comparación con el Censo 2022 es de plausibilidad de nivel (difieren el momento y la definición, internet fijo frente a acceso del hogar). La regresión múltiple usa
17 años y presenta multicolinealidad; además, las series con tendencia común pueden producir correlaciones espurias (Granger & Newbold, 1974): con tendencia o en primeras diferencias la asociación del PIB per cápita no se sostiene, y el año 2000 es muy influyente. Los valores *p* no se corrigieron por el diseño muestral ni por la autocorrelación; la regresión logística (penalizada, sin errores estándar) describe asociaciones, y los intervalos de Fairlie provienen de un *bootstrap* por conglomerados que no respeta los estratos.

En el componente prospectivo, la validación retrospectiva se apoya en una ventana de solo dos
años, de modo que las diferencias de MAPE entre métodos próximos (Tabla 10) no deben leerse como
una jerarquía definitiva; el orden ARIMA se selecciona por AIC entre candidatos con distinta diferenciación, cuyos AIC no son comparables, y Holt y ARIMA tratan 2020 y 2022 como años consecutivos (sensibilidad en §4.4.1); y los escenarios optimista y pesimista derivan del intervalo de predicción
lineal, por lo que no constituyen una distribución probabilística calibrada alrededor del método
recomendado. Los métodos empleados extrapolan la tendencia histórica y no incorporan choques
externos ni cambios de política.

El estudio es observacional: las asociaciones no prueban causalidad. La descomposición de Fairlie (§4.5.3) es asociacional y sensible a la especificación. El clasificador de hogares
tiene discriminación moderada (AUC cercano a 0,80, especificidad de 0,44) y la tipología de 24 provincias es
exploratoria (silueta = 0,35). Los indicadores del INEC y del Banco Mundial difieren en
definición y calendario. El análisis se centra en acceso y uso, sin medir habilidades ni
resultados digitales (Hargittai, 2002; van Dijk, 2020), y —conforme advierten Núñez-Bernal et al.
(2022)— la disponibilidad declarada puede sobreestimar el uso efectivo. Finalmente, el tablero es
un producto de investigación: carece de autenticación, gestión multiusuario y actualización
programada, y todavía no cuenta con evaluación de adopción institucional.

## 5.3 Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en los
grupos y territorios más excluidos: zonas rurales, hogares del quintil de ingresos más bajo,
población indígena y, de forma prioritaria, las provincias amazónicas y de la sierra central con
mayor rezago (Napo y Morona Santiago, con estimaciones estables; Pastaza requiere antes una estimación mejor medida). Dado que el nivel educativo es el principal eje
de desigualdad, las políticas de conectividad deben acompañarse de programas de alfabetización y
competencias digitales, abordando no solo el primer nivel de la brecha sino también el segundo.
La tipología territorial de §4.5.2 permite traducir esta recomendación en una **estrategia de
focalización diferenciada por perfil**, sintetizada en la Tabla 16; la descomposición de §4.5.3 sugiere distinguir medidas sobre la demanda (ingreso, educación) de medidas sobre la oferta rural, hipótesis compatible con los datos que requiere datos de cobertura de red para evaluarse, en el marco de la Política Pública de Transformación Digital 2025–2030 (MINTEL, 2025).

> **Tabla 16.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.5.2).*

| Perfil territorial | n | Diagnóstico dominante | Prioridad de intervención |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural integrados (brecha U-R ≈ 7 pp) | Universalizar acceso y reforzar habilidades, calidad y asequibilidad. |
| Conectividad media / rezago rural | 13 | Área rural rezagada (brecha U-R ≈ 24 pp) | Extender banda ancha y subsidiar hogares rurales de bajo ingreso; priorizar Napo y Morona Santiago. |
| Perfil atípico (estimación inestable) | 1 | Estimación inestable; acceso bajo y brecha U-R de 56 pp no concluyentes | Mejorar la medición antes de intervenir; incluirla en la focalización amazónica. |

*Nota.* Elaboración propia a partir de los perfiles de §4.5.2. U-R = urbano-rural; Pastaza integra el perfil atípico, que depende de una estimación inestable.

**A la academia.** Extender el modelado a nivel de hogar hacia diseños longitudinales de panel
que permitan aproximarse a relaciones causales; incorporar las dimensiones de habilidades y de
resultados del uso, no capturadas por los indicadores de acceso; y refinar la tipología territorial con más rasgos (calidad y asequibilidad del servicio) y unidades de menor escala, usando los tabulados cantonales del Censo 2022 (INEC, 2023), datos de oferta (Estacio Corozo, 2026) y estimación en áreas pequeñas (Fúquene-Patiño, 2025). Ningún estudio revisado mide el uso de IA según ingreso o educación de los hogares en los países andinos; los datos de acceso de esta tesis pueden servir de base para ese diseño.

**Técnicas y del sistema.** Mantener actualizado el *pipeline* de integración de datos a medida
que el INEC y el Banco Mundial publiquen nuevas mediciones; ampliar la validación retrospectiva a
ventanas de más de dos años y a una búsqueda más amplia de órdenes ARIMA cuando las series
acumulen observaciones, reevaluando periódicamente el método recomendado; y reentrenar los
modelos de aprendizaje automático con cada nueva ola de la ENEMDU-TIC, monitoreando su capacidad
discriminativa como indicador indirecto de la desestratificación del acceso.

**Al producto tecnológico.** Preparar una versión desplegable del tablero con documentación de
uso, control de versiones de datos, actualización programada de fuentes y pruebas de calidad más
amplias, y mantener actualizado el diagrama de arquitectura (Figura 1) como pieza viva de
documentación del sistema. Esto permitiría que pase de artefacto académico reproducible a
herramienta institucional de consulta y apoyo a decisiones.

# Referencias

Banco Mundial. (2024). *Economía digital para América Latina y el Caribe: Diagnóstico de país, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. https://data.worldbank.org/indicator

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Cervantes Díaz, D. J., & Morales Caluña, E. R. (2026). Digital inequality in Ecuador: A multivariate analysis of ICT access and use using multiple correspondence analysis (MCA) and ENEMDU 2025 data. *Frontiers in Sociology, 11*, Artículo 1770327. https://doi.org/10.3389/fsoc.2026.1770327

Chamsukhee, V. (2020). Time series forecasting of e-databases subscription Mahidol University Library with exponential smoothing, LSTM, and ARIMA models. En *2020 5th International Conference on Information Technology (InCIT)* (pp. 202–207). IEEE. https://doi.org/10.1109/InCIT50588.2020.9310785

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., & Wu, J. (2016). 5G in rural and low-income areas: Are we ready? En *2016 ITU Kaleidoscope: ICTs for a Sustainable World (ITU WT)* (pp. 1–8). IEEE. https://doi.org/10.1109/ITU-WT.2016.7805720

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., Bagula, A., & Wu, J. (2017). Bringing 5G into rural and low-income areas: Is it feasible? *IEEE Communications Standards Magazine, 1*(3), 50–57. https://doi.org/10.1109/MCOMSTD.2017.1700023

Chinn, M. D., & Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Comisión Económica para América Latina y el Caribe. (2018). *Estado de la banda ancha en América Latina y el Caribe 2017* (LC/TS.2018/11). Naciones Unidas. https://www.cepal.org/es/publicaciones/43365-estado-la-banda-ancha-america-latina-caribe-2017

Comisión Económica para América Latina y el Caribe. (2025a). *Hogares con acceso a Internet (banda ancha fija y/o móvil), por zona geográfica y por quintil de ingreso* [Indicadores 4891 y 4052] [Conjunto de datos]. CEPALSTAT. https://statistics.cepal.org/portal/cepalstat/

Comisión Económica para América Latina y el Caribe. (2025b). *Superar las trampas del desarrollo de América Latina y el Caribe en la era digital: El potencial transformador de las tecnologías digitales y la inteligencia artificial* (LC/CMSI.9/3/Rev.1). Naciones Unidas. https://www.cepal.org/es/publicaciones/80841-superar-trampas-desarrollo-america-latina-caribe-la-era-digital-potencial

Constitución de la República del Ecuador. (2008). Registro Oficial 449 de 20 de octubre de 2008. https://www.asambleanacional.gob.ec/sites/default/files/constituciondelarepublicadelecuador-incluyereformas-consultapopular7demayo.pdf

Cruz-Jesus, F., Vicente, M. R., Bacao, F., & Oliveira, T. (2016). The education-related digital divide: An analysis for the EU-28. *Computers in Human Behavior, 56*, 72–82. https://doi.org/10.1016/j.chb.2015.11.027

De La Hoz-Rosales, B., Camacho Ballesta, J. A., Tamayo-Torres, I., & Buelvas-Ferreira, K. (2019). Effects of information and communication technology usage by individuals, businesses, and government on human development: An international analysis. *IEEE Access, 7*, 129225–129243. https://doi.org/10.1109/ACCESS.2019.2939404

Draper, N. R., & Smith, H. (1998). *Applied regression analysis* (3.ª ed.). Wiley. https://doi.org/10.1002/9781118625590

Estacio Corozo, K. L. (2026). Crecimiento y concentración territorial del internet fijo en Ecuador: Comparación provincial 2024-2025. *Revista InGenio, 9*(2), 96–106. https://doi.org/10.18779/ingenio.v9i2.1292

Fairlie, R. W. (2004). Race and the digital divide. *Contributions in Economic Analysis & Policy, 3*(1), 1–38. https://doi.org/10.2202/1538-0645.1263

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Ferreira, G. O., Ravazzi, C., Dabbene, F., Calafiore, G. C., & Fiore, M. (2023). Forecasting network traffic: A survey and tutorial with open-source comparative evaluation. *IEEE Access, 11*, 6018–6044. https://doi.org/10.1109/ACCESS.2023.3236261

Fondo Monetario Internacional. (2026). *World Economic Outlook database: Abril de 2026* [Conjunto de datos]. https://data.imf.org/Datasets/WEO

Fúquene-Patiño, J. (2025). *Fully Bayesian spectral clustering and benchmarking with uncertainty quantification for small area estimation* [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2512.15643

Galperin, H., & Arcidiacono, M. (2021). Employment and the gender digital divide in Latin America: A decomposition analysis. *Telecommunications Policy, 45*(7), Artículo 102166. https://doi.org/10.1016/j.telpol.2021.102166

Gmyrek, P., Winkler, H., & Garganta, S. (2024). *Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America* (ILO Working Paper 121). International Labour Office; The World Bank. https://doi.org/10.54394/TFZY7681

Granger, C. W. J., & Newbold, P. (1974). Spurious regressions in econometrics. *Journal of Econometrics, 2*(2), 111–120. https://doi.org/10.1016/0304-4076(74)90034-7

Gujarati, D. N., & Porter, D. C. (2009). *Basic econometrics* (5.ª ed.). McGraw-Hill. https://search.worldcat.org/title/Basic-econometrics/oclc/610776961

Hani'Ah, M., Putri, I. K., & Ririd, A. R. T. H. (2021). Parameter optimization of Holt–Winters exponential smoothing using golden section method for predicting Indonesian car sales. En *2021 International Conference on Electrical and Information Technology (IEIT)* (pp. 21–26). IEEE. https://doi.org/10.1109/IEIT53149.2021.9587379

Hargittai, E. (2002). Second-level digital divide: Differences in people's online skills. *First Monday, 7*(4). https://doi.org/10.5210/fm.v7i4.942

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Holt, C. C. (2004). Forecasting seasonals and trends by exponentially weighted moving averages. *International Journal of Forecasting, 20*(1), 5–10. https://doi.org/10.1016/j.ijforecast.2003.09.015 (Obra original publicada en 1957)

Hosmer, D. W., Lemeshow, S., & Sturdivant, R. X. (2013). *Applied logistic regression* (3.ª ed.). Wiley. https://doi.org/10.1002/9781118548387

Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3.ª ed.). OTexts. https://otexts.com/fpp3/

Instituto Nacional de Estadística y Censos. (2023). *Censo de Población y Vivienda 2022: Uso de las Tecnologías de la Información y Comunicación* [Tabulado]. https://www.censoecuador.gob.ec/resultados-censo/

Instituto Nacional de Estadística y Censos. (2025a). *Pobreza por ingresos: Resultados diciembre 2025* [Conjunto de datos]. https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Conjunto de datos]. https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

International Telecommunication Union. (2023). *Measuring digital development: Facts and figures 2023*. https://www.itu.int/itu-d/reports/statistics/facts-figures-2023/

International Telecommunication Union. (2025). *Measuring digital development: Facts and figures 2025*. https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/

International Telecommunication Union & Office of the Secretary-General's Envoy on Technology. (2022). *Achieving universal and meaningful digital connectivity: Setting a baseline and targets for 2030*. https://www.itu.int/itu-d/meetings/statistics/wp-content/uploads/sites/8/2022/04/UniversalMeaningfulDigitalConnectivityTargets2030_BackgroundPaper.pdf

James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). *An introduction to statistical learning: With applications in R* (2.ª ed.). Springer. https://doi.org/10.1007/978-1-0716-1418-1

Katz, R., Valencia, R., Callorda, F., Puig Gabarró, P., García Zaballos, A., Iglesias Rodríguez, E., & Dalio, M. (2024). *Impacto de la conectividad digital en hogares liderados por mujeres, individuos de pueblos indígenas o afrodescendientes en Ecuador* (Monografía IDB-MG-01177). Banco Interamericano de Desarrollo. https://doi.org/10.18235/0012873

Krizanovic Cik, V., Zagar, D., & Kordic, K. (2016). Comparison of models for prediction and forecast of broadband services adoption. En *2016 39th International Conference on Telecommunications and Signal Processing (TSP)* (pp. 33–39). IEEE. https://doi.org/10.1109/TSP.2016.7760824

Ley Orgánica de Telecomunicaciones. (2015). Registro Oficial Suplemento No. 439 de 18 de febrero de 2015. https://www.telecomunicaciones.gob.ec/wp-content/uploads/downloads/2016/05/Ley-Org%C3%A1nica-de-Telecomunicaciones.pdf

Li, X. (2013). Comparison and analysis between Holt exponential smoothing and Brown exponential smoothing used for freight turnover forecasts. En *2013 Third International Conference on Intelligent System Design and Engineering Applications* (pp. 453–456). IEEE. https://doi.org/10.1109/ISDEA.2012.112

Liborio, M. P., Ekel, P. Y., De Mello Lyrio, R., Bernardes, P., Soares, G. L., & Machado-Coelho, T. M. (2020). Structural equation modeling applied to internet consumption forecast in Brazil. *IEEE Access, 8*, 161816–161824. https://doi.org/10.1109/ACCESS.2020.3016286

MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. En L. M. Le Cam & J. Neyman (Eds.), *Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability* (Vol. 1, pp. 281–297). University of California Press. https://projecteuclid.org/euclid.bsmsp/1200512992

Martin, R. C. (2017). *Clean architecture: A craftsman's guide to software structure and design*. Prentice Hall. https://www.pearson.com/en-us/subject-catalog/p/Martin-Clean-Architecture-A-Craftsman-s-Guide-to-Software-Structure-and-Design/P200000009528

Microsoft AI Economy Institute. (2026). *Global AI adoption in 2025: A widening digital divide* [Informe]. Microsoft. https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2022). *Agenda de Transformación Digital del Ecuador 2022–2025*. https://dnpse.gobiernoelectronico.gob.ec/tipologias/observatorio/wp-content/uploads/2022/09/Agenda-transformacion-digital-2022-2025.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2025). *Política Pública de Transformación Digital 2025-2030* (Acuerdo Ministerial Nro. MINTEL-MINTEL-2025-0005). Registro Oficial, Suplemento N.º 15, 8 de abril de 2025. https://strapi.lexis.com.ec/uploads/SRO_15_20250408_54e3378d79.pdf

Močnik, D., & Širec, K. (2010). The determinants of Internet use controlling for income level: Cross-country empirical evidence. *Information Economics and Policy, 22*(3), 243–256. https://doi.org/10.1016/j.infoecopol.2010.01.002

Montalbán Román, E. O. (2025). *La brecha digital y su impacto en la desigualdad social* [Ensayo académico, Universidad Laica Eloy Alfaro de Manabí]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/8611

Muñoz Olvera, E. Y., Jácome Bastidas, E. G., & Medina Espinoza, G. J. (2024). Análisis de la brecha digital y el acceso a recursos tecnológicos en las instituciones de educación secundaria en Ecuador. *Ciencia Latina Revista Científica Multidisciplinar, 8*(2), 6698–6719. https://doi.org/10.37811/cl_rcm.v8i2.11086

Nalawade, N. S., & Pawar, M. M. (2015). Forecasting telecommunications data with autoregressive integrated moving average models. En *2015 2nd International Conference on Recent Advances in Engineering & Computational Sciences (RAECS)* (pp. 1–6). IEEE. https://doi.org/10.1109/RAECS.2015.7453427

Norris, P. (2001). *Digital divide: Civic engagement, information poverty, and the Internet worldwide*. Cambridge University Press. https://doi.org/10.1017/CBO9781139164887

Núñez-Bernal, Y., Camargo-Henríquez, I., Isaza-Gonzalez, J., & Castillo, J. (2022). Availability and use of ICTs in rural areas in Panamá: Tulú case study. En *2022 8th International Engineering, Sciences and Technology Conference (IESTEC)* (pp. 273–278). IEEE. https://doi.org/10.1109/IESTEC54539.2022.00048

Oaxaca, R. (1973). Male-female wage differentials in urban labor markets. *International Economic Review, 14*(3), 693–709. https://doi.org/10.2307/2525981

Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8.ª ed.). McGraw-Hill Education. https://glencoe.mheducation.com/sites/0078022126/information_center_view0/table_of_contents.html

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Sánchez Pazmiño, D. (2026, 9 de octubre). *Apagón estadístico: ¿qué está pasando en el INEC en 2026?* El Quantificador. https://elquantificador.org/post/economia/2026-10-09-apagon-estadistico-inec/

Saputra, N. D., Aziz, A., & Harjito, B. (2016). Parameter optimization of Brown's and Holt's double exponential smoothing using golden section method for predicting Indonesian Crude Oil Price (ICP). En *2016 3rd International Conference on Information Technology, Computer, and Electrical Engineering (ICITACEE)* (pp. 356–360). IEEE. https://doi.org/10.1109/ICITACEE.2016.7892471

Scheerder, A., van Deursen, A. J. A. M., & van Dijk, J. A. G. M. (2017). Determinants of Internet skills, uses and outcomes. A systematic review of the second- and third-level digital divide. *Telematics and Informatics, 34*(8), 1607–1624. https://doi.org/10.1016/j.tele.2017.07.007

Soto, Á., Durán, R., Moreno, A., Adasme, S., Rovira, S., Jordán, V., & Poveda, L. (Coords.). (2025). *Índice Latinoamericano de Inteligencia Artificial (ILIA) 2025* (Documentos de Proyectos LC/TS.2025/68). Comisión Económica para América Latina y el Caribe; Centro Nacional de Inteligencia Artificial. https://indicelatam.cl/wp-content/uploads/2025/10/Documento_ILIA_2025.pdf

Strobl, C., Boulesteix, A.-L., Zeileis, A., & Hothorn, T. (2007). Bias in random forest variable importance measures: Illustrations, sources and a solution. *BMC Bioinformatics, 8*, Artículo 25. https://doi.org/10.1186/1471-2105-8-25

Universidad Laica Eloy Alfaro de Manabí. (s. f.). *Ingeniería en Sistemas* [Colección del repositorio institucional]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/17

van Dijk, J. A. G. M. (2020). *The digital divide*. Polity Press. https://search.worldcat.org/title/The-digital-divide/oclc/1105751497

Veintimilla Rojas, C. M. (2025). *Análisis del gobierno electrónico y la brecha tecnológica en el Ecuador* [Tesis de grado, Universidad Técnica Particular de Loja]. Repositorio Institucional UTPL. https://dspace.utpl.edu.ec/handle/29.500.19856/73447

Vicente, M. R., & López, A. J. (2011). Assessing the regional digital divide across the European Union-27. *Telecommunications Policy, 35*(3), 220–237. https://doi.org/10.1016/j.telpol.2010.12.013

Wickham, H. (2014). Tidy data. *Journal of Statistical Software, 59*(10), 1–23. https://doi.org/10.18637/jss.v059.i10

Wooldridge, J. M. (2025). *Introductory econometrics: A modern approach* (8.ª ed.). Cengage Learning.
