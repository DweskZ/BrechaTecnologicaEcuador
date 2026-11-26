# Capítulo I — Introducción y planteamiento del problema

## 1.1 Introducción

El acceso a internet facilita la participación en la educación, el trabajo, los servicios y
la vida pública. Sin embargo, su expansión no garantiza que todos los hogares dispongan de las
mismas oportunidades. Esta desigualdad motiva la pregunta central de la investigación: cómo se
relacionan las condiciones socioeconómicas con el acceso a recursos tecnológicos en el Ecuador.
Los antecedentes y las explicaciones de esa relación se desarrollan en el capítulo II.

En América Latina y el Caribe también persisten diferencias de acceso por ingreso y territorio
(Comisión Económica para América Latina y el Caribe [CEPAL], 2025b). En este contexto, el caso
ecuatoriano forma parte de un problema regional y requiere un diagnóstico que permita observar
sus desigualdades internas.

En el Ecuador, el acceso a recursos tecnológicos ha crecido de forma sostenida pero desigual.
Para 2025, el 71,3 % de los hogares disponía de acceso a internet y el 80,1 % de las personas
lo utilizaba (Instituto Nacional de Estadística y Censos [INEC], 2025b), cifras que representan máximos históricos frente al 45,6 % de uso de
internet registrado apenas una década antes, en 2014. Sin embargo, ese promedio nacional convive
con desigualdades pronunciadas: en el mismo año, el acceso de los hogares urbanos (76,6 %)
superaba en casi 18 puntos porcentuales al de los hogares rurales (58,7 %), y persisten
distancias considerables según el nivel de ingreso, la pertenencia étnica y la provincia de
residencia —esta última desagregación revela diferencias que, entre la provincia mejor y peor
conectada, superan ampliamente el promedio urbano-rural nacional—. La brecha digital
ecuatoriana es, por tanto, tan real como su avance: el país ha logrado ampliar el acceso de
forma notable en una década, pero ese avance agregado convive con una geografía de la
desigualdad que una cifra nacional, por sí sola, no permite ver.

El estudio de esta desigualdad enfrenta, además, un obstáculo de información. Los datos
necesarios para analizar la relación entre las condiciones socioeconómicas y el acceso
tecnológico se encuentran dispersos en múltiples fuentes institucionales —principalmente el
Instituto Nacional de Estadística y Censos (INEC) y el Banco Mundial—, en formatos
heterogéneos que dificultan su integración y la correlación efectiva entre variables sociales y
tecnológicas. El INEC publica sus indicadores de tecnología, empleo y pobreza en tabulados
independientes, con periodicidades distintas entre sí, mientras que el Banco Mundial ofrece
series comparables internacionalmente pero con uno o dos años de rezago frente a la fuente
nacional. Esta fragmentación impide responder, con evidencia integrada, en qué medida los
factores socioeconómicos se asocian con el acceso a las TIC en el país, y explica por qué buena
parte de la literatura ecuatoriana disponible se limita a un año, una fuente o un sector
específico (§2.1.3), sin ofrecer una mirada longitudinal e integrada de la brecha digital.

El presente trabajo aborda ese vacío mediante un enfoque de analítica de datos aplicado a
fuentes oficiales. Su objetivo general es analizar la relación entre los factores
socioeconómicos y el acceso a recursos tecnológicos en el Ecuador, integrando datos del INEC
y del Banco Mundial en un sistema reproducible que permite caracterizar la brecha digital en
cuatro dimensiones: su evolución histórica (pasado), su estado actual y su desagregación social
y territorial (presente), su relación estadística con los factores socioeconómicos (dimensión
explicativa) y su proyección futura (dimensión prospectiva). De este modo, el estudio no solo
describe la brecha, sino que la explica y la proyecta, ofreciendo además un instrumento
analítico —una interfaz de programación de aplicaciones (API) y un tablero interactivo con siete
páginas de visualización— para su exploración por parte de investigadores, estudiantes y
tomadores de decisión. Esta decisión de diseño es consistente con el contexto institucional del
trabajo de titulación en la Universidad Laica Eloy Alfaro de Manabí (ULEAM): en la colección
de Ingeniería en Sistemas del repositorio institucional predominan los trabajos orientados a
resolver un problema concreto mediante un artefacto tecnológico, incluidos los presentados bajo
la modalidad de proyecto integrador, por lo que en esta investigación el dashboard se asume
como un instrumento de apoyo a la argumentación empírica y no como un fin autónomo en sí mismo
(Universidad Laica "Eloy Alfaro" de Manabí, s. f.).

La relevancia de este trabajo es, a la vez, teórica, práctica y social. En lo teórico, permite
contrastar si los determinantes de la brecha digital identificados por la literatura
internacional y regional se sostienen en la trayectoria histórica ecuatoriana (§1.5). En lo
práctico, entrega un sistema reproducible y un instrumento analítico reutilizable, en lugar de
un diagnóstico estático que queda desactualizado apenas se publican nuevos datos. En lo social,
identifica con precisión qué grupos —por área, quintil de ingreso, sexo, etnia y provincia—
están más excluidos digitalmente, un insumo directo para la Agenda de Transformación Digital
del Ecuador 2022-2025 (§2.3), cuyos ejes de infraestructura y de inclusión digital dependen de
un diagnóstico focalizado para asignar recursos con eficacia.

El presente trabajo se organiza en cinco capítulos. El primero introduce el tema y plantea el
problema, la pregunta de investigación, los objetivos, la justificación, la hipótesis y la
delimitación del estudio. El segundo desarrolla el marco teórico. El tercero presenta la
propuesta, que comprende el diseño metodológico de la investigación, la arquitectura del
sistema de analítica construido, sus etapas de desarrollo y su validación funcional. El cuarto
aborda la presentación, el análisis y la discusión de los resultados en función de los cuatro
objetivos específicos. Finalmente, el quinto expone las conclusiones vinculadas al cumplimiento
de cada objetivo, así como las limitaciones y recomendaciones.

## 1.2 Planteamiento y formulación del problema

### 1.2.1 Planteamiento del problema (análisis macro, meso y micro)


**Nivel macro (contexto global).** La expansión de internet abre oportunidades educativas,
laborales y de participación, pero su distribución desigual puede ampliar desventajas previas.
Por ello, el problema requiere examinar el acceso junto con las condiciones económicas y
territoriales de la población; el capítulo II desarrolla la evidencia que fundamenta esta
relación (§2.1, §2.2).

**Nivel meso (América Latina y el Caribe).** América Latina no es ajena a este patrón. La CEPAL (2025b) reporta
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
evidencia integrada, en qué medida los factores socioeconómicos se asocian con el acceso
tecnológico en el país, y explica por qué los antecedentes nacionales revisados (§2.1.3)
suelen limitarse a un año, una fuente o un sector específico en lugar de una mirada
longitudinal e integrada.

### 1.2.2 Formulación del problema

**Pregunta central:**
¿Cómo se relacionan los factores socioeconómicos con el acceso a recursos tecnológicos
en el Ecuador durante el período de estudio?

**Sub-preguntas (preguntas directrices):**
- ¿Cómo ha evolucionado históricamente el acceso a recursos tecnológicos y la brecha
  digital urbano-rural en el Ecuador?
- ¿Cuál es el estado actual de la brecha digital según área, quintil de ingreso, sexo y
  etnia, y cómo se posiciona el Ecuador frente a la región?
- ¿Qué relación estadística existe entre los factores socioeconómicos (PIB per cápita,
  pobreza, gasto en educación, ingreso y educación del jefe del hogar) y el acceso a internet?
- ¿En qué medida las brechas de acceso por ingreso y por área se asocian con diferencias en las
  características observadas de los hogares, y cuánto de ellas persiste una vez igualadas esas
  características? *(Profundización de los objetivos 2 y 3, §4.8.)*
- ¿Cómo evolucionarían los indicadores de acceso tecnológico y cuándo podría cerrarse la
  brecha urbano-rural si las tendencias actuales continúan?

### 1.2.3 Diagrama causa-efecto del problema

Las causas propuestas del problema central —*la relación insuficientemente caracterizada entre
factores socioeconómicos y acceso desigual a recursos tecnológicos en el Ecuador, agravada por la dispersión de la
información*— y sus efectos se sintetizan en el siguiente esquema causa-efecto (Ishikawa):

```
        CAUSAS                                              EFECTOS
────────────────────────────────┐              ┌────────────────────────────────
 Socioeconómicas                 │              │ Exclusión digital de los
  · pobreza e ingreso desigual   │              │  grupos más vulnerables
  · bajo nivel educativo         │              │
 Territoriales                   │              │ Reproducción de la desigualdad
  · dispersión rural / amazónica │──►  PROBLEMA │  socioeconómica en el plano digital
  · baja densidad de infraestr.  │    CENTRAL   │
 De información                   │──►          │ Diagnóstico fragmentado que
  · datos dispersos INEC / BM    │              │  dificulta focalizar la política
  · formatos heterogéneos        │              │  pública de conectividad
 Institucionales/mercado         │              │ Persistencia de la brecha
  · cierre no automático de la   │              │  urbano-rural y territorial
    brecha por el mercado        │              │
────────────────────────────────┘              └────────────────────────────────
```

> **Esquema.** *Diagrama causa-efecto de la problemática central.* Nota. Elaboración propia.

## 1.3 Objetivos

### Objetivo general

Analizar la relación entre los factores socioeconómicos y el acceso a recursos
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
3. **Determinar** la relación estadística entre los factores socioeconómicos —aproximados, en
   el plano agregado, por el PIB per cápita, la pobreza extrema, el gasto público en educación,
   la urbanización y el desempleo y, a nivel de hogar, por el ingreso, la instrucción del jefe y
   el área de residencia— y el acceso a internet, mediante análisis de correlación, un modelo de
   regresión múltiple y un modelo a nivel de hogar. *(Dimensión: relación/explicativa.)*
4. **Proyectar** la evolución futura de los principales indicadores de acceso tecnológico
   y estimar el horizonte de cierre de la brecha urbano-rural bajo distintos escenarios.
   *(Dimensión: futuro.)*

> **Trazabilidad:** cada objetivo específico se responde uno a uno en el Capítulo IV
> (OE1→§4.1, OE2→§4.2, OE3→§4.3, OE4→§4.4) y se cierra en una conclusión (C1–C4). Las
> secciones §4.5 (modelo de hogar) y §4.6 (tipología territorial) profundizan los objetivos 3 y 2,
> respectivamente; §4.8 (descomposición de Fairlie) contribuye a los objetivos 2 y 3; y §4.7
> (asequibilidad de la IA) es prospectiva y no responde a ningún objetivo específico.

## 1.4 Justificación

La investigación se justifica, en primer lugar, por la necesidad de comprender cómo se
relacionan las condiciones socioeconómicas con el acceso a internet en el Ecuador. Los
antecedentes nacionales revisados suelen limitarse a un corte temporal, una fuente o un sector
(§2.1.3). Por ello, integrar la evolución histórica, el diagnóstico actual, el análisis
estadístico y las proyecciones permite examinar si los factores señalados por la literatura
internacional también aparecen en el caso ecuatoriano (§2.1, §2.2). Este aporte es teórico:
amplía la evidencia local sin atribuir causalidad a asociaciones observacionales.

Asimismo, la integración de datos del INEC y del Banco Mundial responde a una necesidad
práctica. Sus indicadores se publican por separado y con distintas periodicidades, lo que
dificulta comparar dimensiones sociales y tecnológicas. El sistema reproducible, compuesto por
una API y un tablero interactivo, facilita actualizar y explorar el diagnóstico cuando se
disponga de nuevos datos. De este modo, investigadores, estudiantes y responsables públicos
pueden consultar resultados y revisar los procedimientos que los sustentan.

En el plano social, la desagregación por área, quintil de ingreso, sexo, etnia y provincia
permite reconocer a los grupos y territorios con menor acceso. Esta evidencia puede orientar
la priorización de acciones de conectividad e inclusión digital relacionadas con la Agenda de
Transformación Digital del Ecuador 2022-2025 (§2.3); sin embargo, los resultados por sí solos
no determinan la eficacia de una intervención concreta.

Por último, el estudio tiene una justificación metodológica: documenta la integración de
fuentes oficiales, el análisis de tendencias y asociaciones, el diagnóstico de
multicolinealidad y la validación retrospectiva de los modelos de proyección (Capítulo III).
Esta trazabilidad permite reproducir el análisis y adaptar el procedimiento a otras
dimensiones de desigualdad, dentro de los límites de cobertura y comparabilidad de las
fuentes empleadas.

### Impactos esperados

- **Impacto tecnológico.** La entrega de un sistema de analítica reproducible (API REST y
  *dashboard*) que integra fuentes oficiales hasta hoy dispersas y automatiza el cálculo de
  brechas, correlaciones y proyecciones, disponible como base para futuras extensiones (§5.1).
- **Impacto social.** La identificación focalizada de los grupos y territorios más excluidos
  digitalmente —por área, quintil de ingreso, sexo, etnia y provincia—, insumo para orientar
  con mayor equidad las políticas de conectividad e inclusión digital (§1.4, §4.2).
- **Impacto económico.** Una base de evidencia para priorizar la inversión pública en
  conectividad hacia las zonas de mayor rezago, en lugar de un diagnóstico solo nacional que
  oculta la dispersión territorial; la estimación del retorno social de esa inversión queda fuera
  del alcance del estudio.

## 1.5 Hipótesis

> Aplica por tratarse de un estudio cuantitativo de alcance correlacional-explicativo.

Esta hipótesis se deriva directamente del marco teórico (§2.2.2): si el ingreso, la
educación y la pobreza son los determinantes del acceso tecnológico identificados de forma
convergente por la literatura internacional (Chinn & Fairlie, 2007; Cruz-Jesus et al., 2016),
regional (CEPAL, 2018, 2025b) y nacional (Botello-Peñaloza, 2015), entonces una asociación
análoga debería observarse también en la serie agregada del Ecuador durante el período de
estudio.

- **Hipótesis de investigación (Hi):** Los factores socioeconómicos se asocian
  significativamente con el acceso a recursos tecnológicos en el Ecuador; en particular,
  mayores niveles de PIB per cápita y de gasto público en educación, y menores niveles de
  pobreza, se asocian con un mayor acceso a internet.
- **Hipótesis nula (H0):** No existe asociación estadísticamente significativa entre los
  factores socioeconómicos y el acceso a recursos tecnológicos.

> El contraste se realiza en §4.3 mediante la matriz de correlaciones (Pearson y Spearman)
> y el modelo de regresión múltiple OLS que estima el efecto conjunto del PIB per cápita, la
> pobreza y el gasto en educación sobre el uso de internet (significancia *p* < 0,05; se
> reporta además el VIF de cada predictor, §2.2.3). Rechazar H0 respaldaría Hi, pero no
> demostraría causalidad: la asociación estadística no implica causalidad, y los hallazgos
> se interpretan siempre con esa cautela (§2.2.3, §3.7).

## 1.6 Delimitación

- **Temporal:** Banco Mundial 2000–2024/2025; INEC TIC 2014–2025 (sin dato 2021, por el
  cambio metodológico de la encuesta durante la pandemia de COVID-19); INEC empleo y
  pobreza 2007–2025/2026. El estudio no proyecta más allá de 2030 ni retrocede antes del
  año 2000, límites que corresponden al rango efectivamente cubierto por las fuentes
  oficiales disponibles.
- **Espacial:** Ecuador (nacional, con desagregación urbano/rural y por provincia donde
  los microdatos lo permiten). No se incluyen comparaciones con otros países más allá de
  las cifras de contexto regional ya publicadas por la CEPAL y el Banco Mundial (§2.1.2);
  el estudio no releva datos primarios en otros países.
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
  gasto público en educación, nivel de instrucción.
- **Variables dependientes (acceso a recursos tecnológicos):** hogares con acceso a
  internet, personas que usan internet, tenencia de celular y smartphone, analfabetismo
  digital, equipamiento tecnológico del hogar, suscripciones móviles y de banda ancha.
- **Variables de desagregación:** área (urbana/rural), quintil de ingreso, sexo, etnia,
  provincia.

> La operacionalización detallada (variable → dimensión → indicador → definición operativa)
> está en `data/metadata/diccionario_variables.md` y se resume en el Capítulo III.
