# Capítulo I — El problema

> Extensión orientativa: 5–8 páginas.

## 1.1 Planteamiento del problema

> Describir el problema real, de lo general a lo específico, aterrizando en el contexto
> ecuatoriano (lugar, población, período). Incluir cifras que dimensionen el problema.

**De lo general:** La brecha digital —entendida como la desigualdad en el acceso, uso y
apropiación de las TIC— se ha consolidado como un determinante del desarrollo y un
amplificador de las desigualdades socioeconómicas preexistentes (Hilbert, 2011).

**Al contexto nacional:** En el Ecuador, el acceso a recursos tecnológicos está
distribuido de forma desigual entre áreas geográficas, niveles de ingreso y grupos
étnicos. [INSERTAR DATO: contraste urbano vs. rural en acceso a internet, último año
disponible, según INEC — `inec_tic_porcentajes_2025.csv`.] Simultáneamente, persisten
factores socioeconómicos como la pobreza por ingresos —[INSERTAR DATO: incidencia de
pobreza nacional, dic-2025, según INEC, ver `inec_pobreza.csv`]— que limitarían la
capacidad de los hogares para adquirir dispositivos y contratar servicios de conectividad.

**El problema concreto de información:** Los datos necesarios para estudiar esta relación
se encuentran dispersos en múltiples fuentes institucionales (INEC y Banco Mundial), en
formatos heterogéneos que no facilitan su integración ni la correlación efectiva entre
las variables sociales y la disponibilidad tecnológica. Esto dificulta responder, con
evidencia integrada, en qué medida los factores socioeconómicos condicionan el acceso
tecnológico en el país.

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

> **Trazabilidad:** cada objetivo específico se responde uno a uno en el Capítulo IV
> (OE1→§4.1, OE2→§4.2, OE3→§4.3, OE4→§4.4) y se cierra en una conclusión (C1–C4).

## 1.4 Justificación

- **Teórica:** Aporta evidencia local a la discusión sobre los determinantes
  socioeconómicos de la brecha digital, contrastando el caso ecuatoriano con el marco
  conceptual internacional.
- **Práctica:** Integra en un único sistema reproducible datos hasta hoy dispersos, y
  ofrece un instrumento analítico (API + dashboard) para explorar la brecha digital.
- **Social:** Identifica qué grupos poblacionales están más excluidos digitalmente,
  insumo para el diseño de políticas públicas de conectividad e inclusión digital.
- **Metodológica:** Demuestra la aplicación de técnicas de analítica de datos (integración
  de fuentes, correlación, regresión, modelos de proyección) sobre datos secundarios
  oficiales, con un proceso documentado y reproducible.

## 1.5 Hipótesis

> Aplica por tratarse de un estudio cuantitativo de alcance correlacional-explicativo.

- **Hipótesis de investigación (Hi):** Los factores socioeconómicos se asocian
  significativamente con el acceso a recursos tecnológicos en el Ecuador; en particular,
  mayores niveles de PIB per cápita y de gasto público en educación, y menores niveles de
  pobreza, se asocian con un mayor acceso a internet.
- **Hipótesis nula (H0):** No existe asociación estadísticamente significativa entre los
  factores socioeconómicos y el acceso a recursos tecnológicos.

> El contraste se realiza en §4.3 mediante la matriz de correlaciones y el modelo de
> regresión múltiple OLS (significancia *p* < 0,05). Nota: la asociación estadística no
> implica causalidad.

## 1.6 Delimitación

- **Temporal:** Banco Mundial 2000–2025; INEC TIC 2014–2025 (sin dato 2021); INEC
  empleo y pobreza 2007–2025/2026. [Ajustar al rango final efectivamente analizado.]
- **Espacial:** Ecuador (nacional, con desagregación urbano/rural y por provincia donde
  los microdatos lo permiten).
- **De contenido:** acceso y uso de TIC y su relación con factores socioeconómicos
  (pobreza, empleo, ingreso, educación) y de contexto (PIB, urbanización). Se excluyen
  aspectos de calidad de servicio, ciberseguridad y consumo de contenidos.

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
