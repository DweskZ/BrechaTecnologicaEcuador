# Capítulo I — El problema

## 1.1 Planteamiento del problema (análisis macro, meso y micro)


**Nivel macro (contexto global).** La brecha digital —entendida como la desigualdad en el acceso, uso y
apropiación de las TIC— se ha consolidado como un determinante del desarrollo y un
amplificador de las desigualdades socioeconómicas preexistentes (Hilbert, 2011). Desde los
primeros estudios comparativos entre países (Norris, 2001; Chinn & Fairlie, 2007) hasta la
evidencia más reciente de panel (Mocnik & Sirec, 2010; Cruz-Jesus et al., 2016), la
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

### Diagrama causa-efecto del problema

Las causas del problema central —*la influencia no cuantificada de los factores socioeconómicos
sobre el acceso desigual a recursos tecnológicos en el Ecuador, agravada por la dispersión de la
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

> **Figura.** *Diagrama causa-efecto de la problemática central.* Nota. Elaboración propia.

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

> **Trazabilidad:** cada objetivo específico se responde uno a uno en el Capítulo IV
> (OE1→§4.1, OE2→§4.2, OE3→§4.3, OE4→§4.4) y se cierra en una conclusión (C1–C4).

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

### Impactos esperados

- **Impacto tecnológico.** La entrega de un sistema de analítica reproducible (API REST y
  *dashboard*) que integra fuentes oficiales hasta hoy dispersas y automatiza el cálculo de
  brechas, correlaciones y proyecciones, disponible como base para futuras extensiones (§5.1).
- **Impacto social.** La identificación focalizada de los grupos y territorios más excluidos
  digitalmente —por área, quintil de ingreso, sexo, etnia y provincia—, insumo para orientar
  con mayor equidad las políticas de conectividad e inclusión digital (§1.4, §4.2).
- **Impacto económico.** Una base de evidencia para priorizar la inversión pública en
  conectividad hacia las zonas de mayor rezago, donde el retorno social de ampliar el acceso es
  mayor, evitando la dispersión de recursos que supone un diagnóstico solo nacional.

## 1.5 Hipótesis

> Aplica por tratarse de un estudio cuantitativo de alcance correlacional-explicativo.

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
