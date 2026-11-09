# Documento consolidado de tesis

> **Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador
> **Autores:** Luis Emilio Figueroa Arteaga · Carlos Chile Silva · **Institución:** ULEAM
> **Generado:** 2026-11-09 — consolidación automática de los capítulos en `tesis/`.
> Para editar, modifique el archivo de capítulo correspondiente y vuelva a ejecutar `consolidar.py`.

---



---

<!-- origen: 00-portada-preliminares.md -->

# Páginas preliminares

## Portada

<div align="center">

**UNIVERSIDAD LAICA ELOY ALFARO DE MANABÍ**

FACULTAD CIENCIAS DE LA VIDA Y TECNOLOGÍAS
CARRERA DE INGENIERÍA EN SOFTWARE

---

**ANALÍTICA DE DATOS SOBRE FACTORES SOCIOECONÓMICOS Y SU IMPACTO EN EL ACCESO A RECURSOS TECNOLÓGICOS EN EL ECUADOR**

Trabajo de Integración Curricular — Proyecto Integrador
previo a la obtención del título de Ingeniero en Software

**Autores:**
Luis Emilio Figueroa Arteaga
Carlos Chile Silva

**Tutor:** Ing. Jorge Sergio Herrera Tapia

Manta — Ecuador
2026

</div>

---

## Certificación del director de trabajo de titulación

En calidad de docente tutor(a) de la Facultad de Ciencias de la Vida y Tecnologías de la
Universidad Laica "Eloy Alfaro" de Manabí, CERTIFICO: haber dirigido y revisado el trabajo de
titulación bajo la autoría de los estudiantes **Luis Emilio Figueroa Arteaga** y **Carlos Chile
Silva**, legalmente matriculados en la carrera de Software, período académico 2025-2026, bajo la
opción de titulación de Proyecto Integrador, cuyo tema es "*Analítica de datos sobre factores
socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador*". La presente
investigación ha sido desarrollada en apego a los requisitos académicos exigidos por el
Reglamento de Régimen Académico, reuniendo los méritos suficientes para ser sometida a la
evaluación del tribunal de titulación.

Manta, ____ de ____________ de 2026.

Lo certifico,

Ing. Jorge Sergio Herrera Tapia — Docente tutor

## Tribunal de sustentación

Trabajo de titulación modalidad Proyecto Integrador, previo a la obtención del título de
**Ingeniero en Software**. Tribunal examinador que declara APROBADO el trabajo:

- Presidente del tribunal: ____________________
- Miembro del tribunal: ____________________
- Miembro del tribunal: ____________________

Manta, ____ de ____________ de 2026.

## Declaración expresa de autoría

Nosotros, **Luis Emilio Figueroa Arteaga** (C.I.: __________) y **Carlos Chile Silva**
(C.I.: __________), estudiantes de la Universidad Laica "Eloy Alfaro" de Manabí, Facultad de
Ciencias de la Vida y Tecnologías, carrera de Software, libre y voluntariamente declaramos que
el trabajo de titulación "*Analítica de datos sobre factores socioeconómicos y su impacto en el
acceso a recursos tecnológicos en el Ecuador*" es de nuestra exclusiva responsabilidad, excepto
aquellas partes que se encuentran debidamente citadas.

## Dedicatoria

*(Texto de dedicatoria a incorporar por los autores.)*

## Agradecimiento

*(Texto de agradecimiento a incorporar por los autores.)*

## Índice general

> [Se genera automáticamente al compilar el documento final.]

## Índice de tablas

> El número de página se asigna al consolidar el documento final.

- Tabla 1. Métricas de tendencia de los principales indicadores TIC y de contexto (§4.1).
- Tabla 2. Acceso tecnológico por quintil de ingreso (§4.2.1).
- Tabla 3. Acceso tecnológico por autoidentificación étnica (§4.2.3).
- Tabla 4. Acceso a internet en el hogar por provincia: provincias extremas (§4.2.5).
- Tabla 5. Estimaciones provinciales de la ENEMDU-TIC frente al Censo 2022 (§4.2.6).
- Tabla 7. Correlación entre el uso de internet y factores socioeconómicos (§4.3.1).
- Tabla 8. Coeficientes del modelo de regresión múltiple (§4.3.2).
- Tabla 9. Robustez del modelo de regresión múltiple del uso de internet (§4.3.2).
- Tabla 10. Error de validación retrospectiva por método y serie (§4.4.2).
- Tabla 11. Proyección al año 2030: contraste entre métodos y escenarios (§4.4.3).
- Tabla 12. Proyección propia del PIB per cápita frente al World Economic Outlook del FMI (§4.4.5).
- Tabla 13. Desempeño de los modelos de clasificación sobre la partición de prueba (§4.5.1).
- Tabla 14. Principales determinantes del acceso a internet del hogar según ambos modelos (§4.5.2).
- Tabla 15. Probabilidad de acceso a internet predicha por el modelo para perfiles de hogar contrastantes (§4.5.2).
- Tabla 16. Perfiles territoriales de brecha digital identificados por K-means (§4.6).
- Tabla 17. Costo de una suscripción de IA como proporción del ingreso per cápita por quintil (§4.7).
- Tabla 18. Posición del Ecuador frente a sus vecinos andinos en difusión y preparación para la IA (§4.7).
- Tabla 19. Descomposición de Fairlie de la brecha de acceso a internet del hogar, 2022–2025 (§4.8).
- Tabla 20. Estrategia de focalización de política según el perfil territorial (§5.3).

## Índice de figuras

> El número de página se asigna al consolidar el documento final.

- Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado (§3.10).
- Figura 2. Evolución del acceso y uso de internet con la brecha urbano-rural (§4.1).
- Figura 3. Brecha digital por provincia y comparación regional (§4.2).
- Figura 4. Validación de las estimaciones provinciales con el Censo 2022 (§4.2.6).
- Figura 5. Uso de internet: contraste entre los métodos de pronóstico y su error de validación (§4.4.2).
- Figura 6. Proyección del acceso a internet al 2030 con banda de escenarios (§4.4.3).
- Figura 7. Curva ROC del modelo de acceso a internet del hogar (§4.5).
- Figura 8. Determinantes socioeconómicos del acceso a internet del hogar según ambos modelos (§4.5).
- Figura 9. Mapa de los perfiles territoriales de brecha digital identificados por K-means (§4.6).
- Figura 10. Descomposición de la brecha de acceso a internet del hogar por grupo de variables (§4.8).

---

## Lista de abreviaturas y siglas

| Sigla | Significado |
|-------|-------------|
| API | Interfaz de Programación de Aplicaciones (*Application Programming Interface*) |
| AUC | Área Bajo la Curva ROC (*Area Under the Curve*) |
| BM | Banco Mundial |
| CAGR | Tasa de Crecimiento Anual Compuesta (*Compound Annual Growth Rate*) |
| CEPAL | Comisión Económica para América Latina y el Caribe |
| ENEMDU | Encuesta Nacional de Empleo, Desempleo y Subempleo |
| FMI | Fondo Monetario Internacional |
| IC | Intervalo de Confianza |
| INEC | Instituto Nacional de Estadística y Censos |
| MAE | Error Absoluto Medio (*Mean Absolute Error*) |
| MAPE | Error Porcentual Absoluto Medio (*Mean Absolute Percentage Error*) |
| ML | Aprendizaje Automático (*Machine Learning*) |
| OE | Objetivo Específico |
| OLS | Mínimos Cuadrados Ordinarios (*Ordinary Least Squares*) |
| OR | Razón de momios (*Odds Ratio*) |
| PIB | Producto Interno Bruto |
| pp | Puntos porcentuales |
| Q1 / Q5 | Primer / quinto quintil de ingreso (más pobre / más rico) |
| R² | Coeficiente de determinación |
| RF | Bosque Aleatorio (*Random Forest*) |
| ROC | Característica Operativa del Receptor (*Receiver Operating Characteristic*) |
| TIC | Tecnologías de la Información y la Comunicación |
| UIT | Unión Internacional de Telecomunicaciones |
| VIF | Factor de Inflación de la Varianza (*Variance Inflation Factor*) |
| WCAG | Pautas de Accesibilidad para el Contenido Web (*Web Content Accessibility Guidelines*) |

---

## Resumen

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

---

## Abstract

The digital divide is associated with socioeconomic inequalities, but in Ecuador the data needed to
study it are scattered across heterogeneous official sources. This work analyzed the relationship
between socioeconomic factors and access to technological resources using data analytics applied to
INEC and World Bank sources. A quantitative approach with descriptive, correlational, and
prospective scope and a non-experimental longitudinal design (2000–2025) was adopted, integrating
secondary data into a reproducible system and applying trend analysis, regression, forecasts
validated through backtesting, supervised classification on 34,766 households from the 2022–2025
ENEMDU-ICT microdata, K-means grouping of provinces (two consolidated profiles and one outlier),
and a Fairlie decomposition. Household internet access grew from 32.4 % (2014) to 71.3 % (2025),
with gaps of 17.9 percentage points between urban and rural areas, 33.5 between income quintiles,
and 30.9 between the extreme provinces with a stable estimate, whose level is plausible against the
2022 Census. The aggregate association of internet use with GDP per capita (r = 0.93) allows
rejecting the null hypothesis only in levels: it does not hold after controlling for a trend or in
first differences. At the household level, socioeconomic variables discriminate access with an AUC
close to 0.80. The decomposition indicates that the gap between the extreme quintiles is almost
entirely associated (98 %) with observed household characteristics, partly mechanically, whereas
about 40 % of the urban-rural gap (9.9 points; 95 % CI: 7.4–12.4) remains unexplained, which is
compatible with, but does not demonstrate, territorial supply factors. Projections place household
access in 2030 between 89.0 % and 94.5 %, below the ITU 95 % threshold, and the urban-rural gap would
not close through the mere continuation of the trend. The results describe associations, not causal
effects.

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie decomposition,
Ecuador.


---

<!-- origen: 01-capitulo1-introduccion-problema.md -->

# Capítulo I — Introducción y planteamiento del problema

## 1.1 Introducción

La transformación digital ha situado a las tecnologías de la información y la comunicación
(TIC) en el centro del desarrollo socioeconómico contemporáneo. El acceso a internet dejó de
ser un servicio accesorio para convertirse en una condición de participación plena en la
educación, el trabajo, los servicios financieros y la vida pública. En este escenario, la
desigualdad en el acceso, el uso y la apropiación de las TIC —conocida como brecha digital—
se ha consolidado como un determinante del desarrollo y un amplificador de las desigualdades
socioeconómicas preexistentes (Hilbert, 2011; Norris, 2001). Lejos de cerrarse de manera
automática con la expansión de la conectividad, la brecha digital tiende a reproducir, en el
plano tecnológico, las divisiones de ingreso, educación y territorio (van Dijk, 2020). La
evidencia internacional es convergente en este punto: desde los estudios pioneros que
comparaban países (Norris, 2001; Chinn & Fairlie, 2007) hasta los análisis comparativos más
recientes (Močnik & Širec, 2010; Vicente & López, 2011; Cruz-Jesus et al., 2016), el ingreso,
la educación, la infraestructura y la ubicación geográfica aparecen de forma recurrente entre los
determinantes más relevantes, lo que sugiere que la brecha digital no es un fenómeno tecnológico
autónomo, sino un fenómeno estrechamente asociado a desigualdades socioeconómicas ya existentes.

América Latina y el Caribe no escapan a este patrón. La Comisión Económica para América
Latina y el Caribe (CEPAL, 2025b) documenta que, pese al crecimiento sostenido del acceso en la
región, persisten brechas de acceso por ingreso y por área geográfica superiores a los 30
puntos porcentuales, además de un rezago marcado en habilidades digitales —Ecuador figura
entre los países de la región con menor penetración de habilidades básicas—. Este marco
regional es relevante porque sitúa el caso ecuatoriano dentro de un problema estructural
compartido, y no como una particularidad aislada del país.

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

El presente trabajo se organiza en cinco capítulos. El Capítulo I introduce el tema y plantea el
problema, la pregunta de investigación, los objetivos, la justificación, la hipótesis, la
delimitación y las variables del estudio. El Capítulo II desarrolla el marco teórico, revisando
los antecedentes internacionales, regionales y nacionales, las bases teóricas y el marco legal y
de política pública. El Capítulo III expone la propuesta: el diseño metodológico de la
investigación y, sobre él, el sistema de analítica construido —su descripción, su arquitectura,
sus recursos, sus etapas de desarrollo y su validación funcional—. El Capítulo IV presenta y
analiza los resultados organizados según los cuatro objetivos específicos —complementados con un
modelo predictivo a nivel de hogar, una tipología territorial, una validación de las estimaciones
provinciales con el Censo 2022, un análisis de escenarios de asequibilidad de la inteligencia
artificial y una descomposición de la brecha— y los discute a la luz del marco teórico. El Capítulo V expone las conclusiones ancladas al cumplimiento de cada
objetivo, las limitaciones del estudio, las recomendaciones y las líneas de investigación futura.
Finalmente se incluyen las referencias bibliográficas y los anexos que documentan las fuentes, el
procesamiento de datos y la arquitectura del sistema desarrollado.

## 1.2 Planteamiento y formulación del problema

### 1.2.1 Planteamiento del problema (análisis macro, meso y micro)


**Nivel macro (contexto global).** La brecha digital —entendida como la desigualdad en el acceso, uso y
apropiación de las TIC— se ha consolidado como un determinante del desarrollo y un
amplificador de las desigualdades socioeconómicas preexistentes (Hilbert, 2011). Desde los
primeros estudios comparativos entre países (Norris, 2001; Chinn & Fairlie, 2007) hasta la
evidencia comparativa más reciente (Močnik & Širec, 2010; Cruz-Jesus et al., 2016), la
literatura converge en que el ingreso, la educación, la infraestructura y el área de residencia
se asocian de forma sistemática con el acceso a las TIC, y que esta desigualdad tecnológica no se corrige
automáticamente por la sola expansión de la infraestructura (§2.1, §2.2).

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


---

<!-- origen: 02-capitulo2-marco-teorico.md -->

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

El estudio sistemático de la brecha digital se consolidó a inicios de la década de 2000.
Norris (2001), en un análisis comparativo de 179 países, distinguió tres dimensiones de la
desigualdad asociada a internet: una *brecha global* entre sociedades industrializadas y en
desarrollo, una *brecha social* entre ricos y pobres dentro de cada país, y una *brecha
democrática* entre quienes usan o no los recursos en línea para participar en la vida
pública. Esta tipología resultó decisiva porque trasladó el problema desde una lectura
puramente tecnológica hacia una lectura socioeconómica y política, y porque anticipó que la
mera expansión de la conectividad no eliminaría por sí sola las desigualdades.

Esa intuición fue formalizada por van Dijk (2020), cuya *Teoría de los Recursos y la
Apropiación* (Resources and Appropriation Theory) modela el acceso como un proceso secuencial
de cuatro fases —motivación, acceso material o físico, habilidades digitales y uso—, en el
que las desigualdades de recursos personales y posicionales se traducen en desigualdades de
apropiación tecnológica. De aquí proviene la distinción, hoy estándar, entre niveles de
brecha: el *primer nivel* (acceso material a dispositivos y conexión), el *segundo nivel*
(habilidades y usos diferenciados) y un *tercer nivel* (resultados o beneficios derivados del
uso). Hargittai (2002) aportó evidencia empírica temprana del segundo nivel al demostrar,
mediante tareas de búsqueda asignadas a una muestra de usuarios, que entre quienes ya tienen
acceso persisten diferencias sustanciales de habilidad asociadas a la edad y a la
experiencia; es decir, igualar el acceso no iguala la capacidad de aprovecharlo.

En el plano de los determinantes cuantitativos, el estudio de referencia es el de Chinn y
Fairlie (2007), quienes analizaron un panel de 161 países (1999–2001) para identificar los
factores que explican las disparidades en la penetración de computadoras e internet.
Encontraron que la brecha digital global se explica *principalmente —aunque no
exclusivamente— por las diferencias de ingreso per cápita*, seguidas por el capital humano
(escolaridad y alfabetización), la infraestructura de telecomunicaciones y la calidad
regulatoria. Su conclusión de política —que la inversión pública en capital humano e
infraestructura puede mitigar la brecha— es directamente pertinente para el caso ecuatoriano
y orienta la selección de variables explicativas de la presente investigación (PIB per
cápita, pobreza, educación, urbanización). Hilbert (2011), por su parte, sistematizó las
múltiples definiciones de brecha digital y subrayó la importancia de definir con precisión
qué se mide antes de proponer políticas; este estudio retoma esa advertencia al operacionalizar
cada indicador (§2.2.4). Finalmente, la Unión Internacional de Telecomunicaciones (ITU, 2023)
provee el marco de medición y las cifras globales que permiten comparar la posición de cada
país; su edición de 2025 informa que el 74 % de la población mundial usa internet, con una
cobertura de uso de 85 % en las áreas urbanas frente a 58 % en las rurales (ITU, 2025).

Estudios posteriores refinaron esta línea explicativa con muestras más amplias y técnicas
complementarias, trazando una progresión metodológica pertinente para el diseño del presente
estudio. Močnik y Širec (2010), mediante análisis factorial y regresión sobre datos de varios países,
examinaron los determinantes del uso de internet controlando por el nivel de ingreso y
encontraron que la infraestructura TIC y las capacidades de la población ejercieron el mayor
efecto positivo, seguidas de la distribución del ingreso, la inversión y el comercio
internacional, con efectos que difieren según el grupo de ingreso; el hallazgo complementa la
evidencia de Chinn y Fairlie (2007), al mostrar que, además del ingreso, la infraestructura y
las capacidades de la población condicionan el uso de internet. En un nivel
de análisis más fino, Vicente y López (2011) evaluaron la brecha digital entre las regiones de
los 27 países de la Unión Europea y encontraron que, si bien la brecha regional refleja en buena
medida la desigualdad de ingreso, la diferencia urbano-rural resultó menos determinante de lo
asumido habitualmente, mientras que factores institucionales y culturales explicaban una parte
relevante de la varianza; este resultado matiza la lectura simplificada de "más ciudad, más
acceso" y anticipa la necesidad de examinar la brecha territorial ecuatoriana sin asumir
automáticamente que la ruralidad lo explica todo (§4.2.5). Por su parte, Cruz-Jesus et al. (2016) analizaron las brechas digitales entre los Estados
miembros de la Unión Europea (UE-28) y dentro de ellos según el nivel educativo de la población,
y concluyeron que incluso los países digitalmente más avanzados presentan brechas internas que
las cifras agregadas tienden a ocultar; ello reafirma la pertinencia de la educación como
variable explicativa (§2.2.2) y justifica examinar la brecha territorial ecuatoriana de forma
desagregada, en lugar de limitarse a comparaciones agregadas, como se hace en el Capítulo IV. En
conjunto, estos tres estudios ilustran un desplazamiento metodológico —de la comparación
transversal entre países hacia el examen de las desigualdades dentro de los países y, de este,
hacia la desagregación subnacional— que el presente trabajo también sigue al combinar el
análisis histórico agregado (§4.1), la desagregación por quintil, etnia y provincia (§4.2) y la
modelación explicativa (§4.3).

### 2.1.2 Antecedentes regionales (América Latina y el Caribe)

En América Latina, la Comisión Económica para América Latina y el Caribe (CEPAL) ha
documentado de forma sostenida que la brecha digital es una expresión de las desigualdades
socioeconómicas estructurales de la región. En su informe sobre el estado de la banda ancha,
la CEPAL (2018) reportó que persisten diferencias marcadas en el acceso a internet según la
ubicación geográfica y el nivel de ingreso: en el país con mayor brecha urbano-rural la
diferencia de penetración alcanzaba 40 puntos porcentuales, con un promedio regional de
27 puntos, mientras que las brechas entre el quintil más rico y el más pobre llegaban hasta
20 puntos porcentuales en algunos países. Informes posteriores (CEPAL, 2025b) ratifican que,
pese al crecimiento del acceso, la región mantiene rezagos de calidad —la velocidad de la
banda ancha móvil se ubica por debajo del promedio mundial— y de habilidades digitales,
donde Ecuador figura entre los países de la región con menor penetración de habilidades
básicas (24 %, frente a un promedio regional de 45 % y a Corea con 81 %); además, las
brechas de acceso por nivel de ingreso y por área geográfica superan los 30 puntos
porcentuales, en parte porque los costos elevados de conexión limitan en particular el
acceso de los hogares de menores ingresos y de las zonas más remotas. Esta literatura
regional es relevante porque ofrece un patrón de comparación —brechas por área e ingreso—
frente al cual contrastar los hallazgos ecuatorianos (§4.2) y porque enmarca el rezago del
Ecuador respecto a sus pares (§4.2.7).

Dos elementos de este diagnóstico regional orientan directamente el diseño del presente estudio.
Primero, la CEPAL insiste en que la brecha de *calidad* (velocidad y estabilidad de la conexión) y
la brecha de *habilidades* pueden persistir incluso cuando la brecha de *acceso* se cierra; por
ello, aunque los datos disponibles para Ecuador permiten medir con precisión el primer nivel
(acceso, §2.2.1), los hallazgos de este estudio deben leerse como una condición necesaria, pero no
suficiente, para el cierre pleno de la brecha digital, un matiz que se retoma explícitamente en las
limitaciones del estudio (§5.2). Segundo, el hecho de que la propia CEPAL sitúe a Ecuador
por debajo del promedio regional en habilidades digitales, pese a que —como se muestra en el
Capítulo IV— el acceso a internet ha crecido de forma sostenida, sugiere que el país podría estar
transitando más rápido por el primer nivel de brecha que por el segundo; esta hipótesis de
desacople entre acceso y habilidades no puede contrastarse con los datos aquí disponibles, pero se
identifica como línea de investigación futura en las recomendaciones.

Una línea reciente de la literatura regional extiende el problema del acceso hacia la inteligencia
artificial (IA) generativa. Gmyrek et al. (2024) estimaron la exposición del empleo a la IA
generativa en América Latina y ajustaron el potencial de complementariedad según el uso de
computador en el trabajo; concluyeron que casi la mitad de los puestos que podrían beneficiarse
de la IA se ven limitados por la falta de uso de tecnologías digitales, un efecto más marcado en
los países más pobres, de modo que la brecha digital opera como un cuello de botella para los
beneficios potenciales de la IA. En la misma dirección, los indicadores recientes de difusión y
de preparación para la IA ubican al Ecuador por debajo de sus vecinos andinos (Microsoft AI
Economy Institute, 2026; Soto et al., 2025), resultado que se examina en §4.7. Ninguno de estos
trabajos mide el uso de IA según el ingreso o la educación de los hogares, un vacío que los datos
de acceso de esta tesis permiten acotar pero no cubrir.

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
contrasta con el acceso a las TIC de manera agregada y longitudinal. Un antecedente directamente comparable es el de Cervantes Díaz y Morales Caluña (2026), quienes
analizaron el acceso y el uso de las TIC en el Ecuador con la misma fuente que emplea esta tesis
—el módulo TIC de la ENEMDU 2025— mediante estadística descriptiva, pruebas de asociación y
análisis de correspondencias múltiples; sus cifras de acceso de los hogares (71,3 % a nivel
nacional, 76,6 % en el área urbana y 58,7 % en la rural) coinciden con las aquí reportadas. Su
análisis de correspondencias no incluye el ingreso, que los autores reconocen como limitación, ni
la autoidentificación étnica ni la provincia, y no descompone la brecha, de modo que la presente
tesis lo complementa con modelos a nivel de hogar (§4.5) y con la descomposición de §4.8. Por su
parte, Katz et al. (2024) estudiaron para el Ecuador el impacto de la conectividad digital en los
hogares liderados por mujeres y en las personas de pueblos indígenas o afrodescendientes, y
reportaron que las tecnologías digitales elevan los ingresos de esos grupos, aunque su impacto de
largo plazo difiere del observado en otros grupos; ello respalda la inclusión de la
autoidentificación étnica en el diagnóstico de §4.2.3. En conjunto, los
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
asocian con la brecha digital (ingreso, educación, área, etnia, infraestructura) y *que* la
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
desigualdades de acceso tienden a prolongarse en desigualdades de uso y de aprovechamiento.

La evidencia de la ingeniería de telecomunicaciones respalda esta lectura escalonada y añade un
argumento cuantitativo pertinente para el presente estudio. De La Hoz-Rosales et al. (2019), con datos de panel de 145 países, encontraron que el uso
individual de las TIC se asocia positivamente con el desarrollo humano independientemente del
nivel de desarrollo del país, mientras que el uso comercial pierde significancia al considerar
solo los países desarrollados y el uso gubernamental resulta significativo en estos últimos; su
hallazgo justifica tratar el uso, y no solo el acceso, como una variable con consecuencias sobre
el desarrollo humano, aunque no permite afirmar que los beneficios sean mayores en los países de
menor ingreso. En la misma dirección, el estudio de caso de Núñez-Bernal et al. (2022) en la
comunidad rural de Tulú (provincia de Coclé, Panamá), basado en cartografía, entrevistas y grupos
de discusión, documentó escolaridad baja, ingresos cercanos a 80 dólares mensuales para más de la
mitad de los residentes y ausencia de acceso a internet, y concluyó que la alfabetización digital
y el desarrollo humano constituyen necesidades apremiantes. El caso ilustra que, en contextos
rurales dispersos, las restricciones de infraestructura, ingreso y capacidades se combinan, lo que
resulta pertinente para las zonas rurales amazónicas y de la sierra central del Ecuador (§4.2.5),
que comparten condiciones de dispersión poblacional y baja densidad de infraestructura.

La presente investigación se centra en el **primer nivel** (acceso de hogares y uso de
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
  Fairlie, 2007) y entre hogares (Botello-Peñaloza, 2015), pues condiciona la capacidad de
  adquirir dispositivos y contratar servicios, aunque la infraestructura TIC y las capacidades de
  la población también ejercen un efecto relevante (Močnik & Širec, 2010). Se aproxima mediante
  el PIB per cápita.
- **Pobreza.** Como cara inversa del ingreso, mayores niveles de pobreza restringen el acceso;
  la CEPAL (2018) documenta que la población sin conexión se concentra en los quintiles más
  bajos. A diferencia del PIB per cápita, que capta el nivel agregado de desarrollo económico, la
  incidencia de pobreza por ingresos capta directamente la proporción de hogares que no alcanza
  el umbral de consumo básico, por lo que ambas variables se incluyen de forma complementaria —no
  sustituta— en el modelo explicativo del Capítulo IV (§4.3.2): la primera aproxima la capacidad
  agregada del país y la segunda, la vulnerabilidad de sus hogares más pobres.
- **Educación y capital humano.** La escolaridad y la alfabetización se asocian positivamente
  con el uso de internet, tanto por la capacidad de uso como por la valoración de su utilidad
  (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015); las brechas educativas persisten
  incluso en países digitalmente avanzados (Cruz-Jesus et al., 2016).
- **Empleo.** La inserción laboral condiciona el ingreso disponible y la necesidad funcional
  de conectividad; su efecto es menos directo y se incluye como variable de contexto. Un empleo
  formal, además, suele demandar competencias y usos digitales (correo electrónico, banca en
  línea, plataformas de trabajo remoto) que refuerzan la apropiación de las TIC más allá de la
  simple disponibilidad de ingreso, por lo que la tasa de empleo adecuado se incorpora en la
  matriz de correlaciones (§4.3.1) como variable de contexto, sin tratarla como determinante
  principal.
- **Urbanización.** La concentración urbana abarata el despliegue de infraestructura y, por
  tanto, se asocia con mayor acceso, lo que explica la persistente brecha urbano-rural
  (Norris, 2001; CEPAL, 2018), si bien esta asociación no es puramente geográfica: factores
  institucionales y el ingreso regional también contribuyen a explicarla (Vicente & López, 2011).

El determinante de urbanización merece precisarse con evidencia de ingeniería, porque es el que
conecta la desigualdad socioeconómica con una restricción técnica concreta. Chiaraviglio et al.
(2016) examinaron si las redes de quinta generación estaban en condiciones de atender zonas
rurales y de bajos ingresos, y concluyeron que los modelos de despliegue vigentes —diseñados para
densidades urbanas— no resultan sostenibles en territorios de población dispersa y baja capacidad
de pago. En un trabajo posterior, Chiaraviglio et al. (2017) cuantificaron la viabilidad económica
de llevar esas redes a dichas zonas y mostraron que su rentabilidad depende de reducir el costo
por usuario mediante arquitecturas alternativas y esquemas de financiamiento público o compartido.
Ambos trabajos sostienen un punto central de esta tesis: la brecha urbano-rural no es un residuo
que la difusión tecnológica corrija por sí sola, sino el resultado previsible de una estructura de
costos que castiga la baja densidad, de modo que su cierre requiere intervención deliberada —el
argumento que la proyección del Capítulo IV (§4.4.4) y las recomendaciones del Capítulo V retoman
con datos ecuatorianos.

La hipótesis de la presente investigación (§1.5) se deriva directamente de este marco: si el
ingreso, la pobreza y la educación determinan el acceso a nivel internacional y de hogares,
debería observarse una asociación análoga en la serie agregada del Ecuador.

### 2.2.3 Analítica de datos aplicada a datos socioeconómicos

El estudio adopta un enfoque de **analítica de datos**, entendido como el proceso de integrar,
procesar y modelar datos para extraer conocimiento accionable. Se emplean seis familias de
técnicas, cada una con respaldo metodológico:

- **Análisis de tendencias** sobre series temporales: tasa de crecimiento anual compuesta
  (CAGR) y regresión lineal sobre el tiempo (pendiente y coeficiente de determinación R²) para
  caracterizar la evolución histórica (Hyndman & Athanasopoulos, 2021).
- **Análisis de correlación** mediante los coeficientes de Pearson y Spearman, para medir la
  fuerza y el sentido de la asociación entre variables sin asumir causalidad.
- **Regresión lineal múltiple** por mínimos cuadrados ordinarios (OLS), para estimar la asociación
  conjunta de varios factores sobre el acceso a internet y contrastar la hipótesis (Draper &
  Smith, 1998).
- **Modelos de proyección**: suavizado exponencial doble de Holt como método central, con la
  regresión lineal (con intervalos de predicción) y ARIMA como contrastes, adecuados para series
  cortas con tendencia y validados por backtesting (Holt, 1957/2004; Hyndman & Athanasopoulos, 2021).
- **Aprendizaje automático (machine learning)** sobre microdatos y unidades territoriales:
  clasificación supervisada y agrupamiento no supervisado, que se detallan a continuación por
  constituir la aportación metodológica diferencial del estudio.
- **Descomposición de brechas** de Blinder-Oaxaca, en su extensión no lineal de Fairlie (2005),
  para separar la parte de la diferencia de acceso entre dos grupos que se asocia con diferencias
  en las características observadas de sus hogares de la parte que persiste al igualarlas.

Estas técnicas permiten abordar las cuatro dimensiones del estudio —pasado, presente,
relación y futuro— de manera coherente con los objetivos específicos.

La elección del método de pronóstico merece fundamento propio, porque las series de este estudio
son anuales y cortas: once observaciones en los indicadores TIC del INEC, hasta veintiséis en los
del Banco Mundial y diecinueve en las de pobreza (§3.3). Bajo esas condiciones, el **suavizado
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
de venta de vehículos. Ambos trabajos justifican la decisión operativa de §3.6.3 de estimar los
parámetros a partir de los datos (minimizando el error de predicción a un paso) en lugar de imponerlos. Por último, Chamsukhee (2020)
comparó suavizado exponencial, ARIMA y redes de memoria larga y corta plazo sobre los registros
mensuales de acceso a las bases de datos de una biblioteca universitaria durante un año y reportó
el menor error cuadrático medio para la red LSTM (0,127), frente a 0,150 del suavizado
exponencial, en una serie con patrones estacionales; ese resultado corresponde a otro dominio y a
una serie estacional, por lo que no respalda ni contradice el uso de Holt sobre series anuales
sin estacionalidad, cuya justificación descansa en Hyndman y Athanasopoulos (2021) y en la
validación por *backtesting* de §4.4.2.

Ese mismo cuerpo de literatura ofrece el puente hacia los resultados del Capítulo IV, donde el
objeto pronosticado es específicamente el acceso a telecomunicaciones. Nalawade y Pawar (2015)
aplicaron modelos ARIMA a series de telecomunicaciones y documentaron su utilidad para extrapolar
demanda agregada, pero también la sensibilidad de la identificación del orden (p, d, q) a la
longitud de la serie; de ahí que en §3.6.3 el orden se seleccione entre un conjunto acotado de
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

Dentro de la quinta familia, el **aprendizaje supervisado** aborda el problema de predecir una
variable de respuesta a partir de un conjunto de predictores, aprendiendo la relación desde los
datos y evaluándola sobre observaciones no vistas durante el entrenamiento (James et al., 2021).
Para respuestas binarias —como tener o no acceso a internet en el hogar— el modelo de referencia
es la **regresión logística**, que estima la probabilidad del evento mediante una función
logística de una combinación lineal de los predictores; sus coeficientes, expresables como
*odds ratios*, describen la dirección y magnitud de la asociación de cada variable, lo que la hace
especialmente apta para estudios explicativos (Hosmer et al., 2013). Es, además, la técnica que
Botello-Peñaloza (2015) empleó sobre los microdatos ecuatorianos de 2013, lo que permite una
comparación directa con los antecedentes (§2.1.3). Como contrapunto no lineal se emplea el
**bosque aleatorio** (*Random Forest*), un método de ensamble que agrega las predicciones de
múltiples árboles de decisión entrenados sobre remuestreos de los datos y subconjuntos
aleatorios de variables, capaz de capturar interacciones y no linealidades sin especificarlas a
priori, y que provee una medida de la importancia relativa de cada predictor (Breiman, 2001);
esa importancia, calculada por reducción de impureza, tiende a favorecer a las variables
continuas o con muchas categorías (Strobl et al., 2007), por lo que se interpreta junto con los
coeficientes de la regresión logística.
El uso conjunto de ambos modelos tiene una lógica precisa: si el método flexible no supera de
forma material al lineal, puede concluirse que la relación subyacente es esencialmente aditiva
y monótona (James et al., 2021). La evaluación honesta de estos modelos exige separar una
partición de prueba nunca vista durante el entrenamiento y reportar métricas independientes del
umbral de clasificación, como el área bajo la curva ROC (AUC), junto con la exactitud, la
precisión, la sensibilidad, la especificidad y la medida F1, interpretadas frente a la tasa sin
información de la clase mayoritaria (James et al., 2021).

La **descomposición de brechas** responde a una pregunta distinta de la predicción: cuánto de la
diferencia en una tasa entre dos grupos corresponde a que sus miembros difieren en características
observadas (componente explicado) y cuánto persiste cuando esas características se igualan
(componente no explicado). La descomposición de Blinder (1973) y Oaxaca (1973), formulada para
resultados continuos, fue extendida por Fairlie (2005) a resultados binarios mediante modelos
logit o probit, lo que la hace aplicable a la tenencia de acceso a internet. Fairlie (2004) la
empleó para estudiar la brecha digital entre grupos raciales en Estados Unidos y encontró que la
educación, el ingreso y la ocupación explican una parte importante de las diferencias en la
tenencia de computador y de internet en el hogar; Galperin y Arcidiacono (2021) aplicaron una
descomposición análoga a la brecha de género en el uso de internet en América Latina y
hallaron que las diferencias de empleo constituyen el mayor contribuyente individual. En esta
tesis la técnica se emplea en §4.8 para contrastar dos brechas, la de ingreso (quintil 5 frente a
quintil 1) y la urbano-rural. El componente no explicado reúne factores no observados, oferta,
precios y diferencias de coeficientes, por lo que no identifica efectos causales (Fairlie, 2005).

El **aprendizaje no supervisado**, por su parte, no predice una respuesta sino que descubre
estructura en los datos. El algoritmo **K-means** (MacQueen, 1967) particiona las observaciones
en *k* grupos minimizando la distancia de cada observación al centroide de su grupo, y es la
técnica estándar para construir tipologías a partir de múltiples rasgos cuantitativos —aquí,
perfiles provinciales de brecha digital—. Dado que *k* debe fijarse de antemano, su elección se
valida con el **coeficiente de silueta** (Rousseeuw, 1987), que mide, para cada observación, si
está más cerca de su propio grupo que del grupo vecino más próximo; el promedio de silueta
permite comparar particiones alternativas y elegir la de mejor calidad. Ambas familias de
algoritmos se implementan con la biblioteca *scikit-learn* (Pedregosa et al., 2011), estándar
de facto del aprendizaje automático en Python. La aplicación de estas técnicas en el Capítulo IV
(§4.5 y §4.6) no sustituye al análisis estadístico clásico, sino que lo complementa: desciende
del agregado nacional al hogar individual (donde la muestra es tres órdenes de magnitud mayor y
la multicolinealidad agregada se disuelve) y del ranking provincial unidimensional a una
tipología multidimensional accionable para la política pública.

El uso responsable de estas técnicas exige reconocer sus supuestos y límites. La regresión por
mínimos cuadrados ordinarios asume linealidad en los parámetros, independencia y homoscedasticidad
de los residuos, y ausencia de multicolinealidad severa entre las variables explicativas (Draper &
Smith, 1998; Gujarati & Porter, 2009); dado que el ingreso, la pobreza y la educación tienden a
moverse juntos en una serie nacional agregada, el Capítulo IV reporta el factor de inflación de la
varianza (VIF) de cada predictor para verificar que los coeficientes estimados sean interpretables
individualmente (§4.3.2). Un segundo límite, propio de series con un número reducido de
observaciones anuales como las que aquí se emplean (INEC: 9–12 puntos; Banco Mundial: hasta 26
puntos), es la menor potencia estadística para detectar efectos pequeños y la mayor sensibilidad de
los coeficientes a observaciones atípicas; por ello, los resultados se acompañan siempre del tamaño
muestral (*n*), el valor *p* y, cuando corresponde, el intervalo de confianza, y se evita generalizar
más allá del período observado. Finalmente, y de manera transversal a todo el capítulo de
resultados, una correlación o un coeficiente de regresión estadísticamente significativo **no
implica causalidad**; en series temporales con tendencia, además, la regresión en niveles puede
arrojar asociaciones aparentemente significativas sin relación sustantiva (regresión espuria;
Granger & Newbold, 1974), por lo que §4.3 complementa el análisis en niveles con una
especificación que controla la tendencia y con primeras diferencias (Wooldridge, 2025). La
ausencia de un diseño experimental o cuasi-experimental impide descartar
variables omitidas o relaciones inversas (por ejemplo, que un mayor uso de internet incremente a su
vez el ingreso), por lo que el texto emplea sistemáticamente expresiones como "se asocia con" o
"coincide con" en lugar de relaciones causales (Draper & Smith, 1998).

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
fuente— se detalla en el diccionario de variables (Anexo A) y se resume en el Capítulo III.

La calidad de estos indicadores depende, a su vez, de la calidad del diseño muestral que los
produce. Los indicadores del INEC provienen de la Encuesta Nacional de Empleo, Desempleo y
Subempleo (ENEMDU), un muestreo probabilístico, estratificado y por conglomerados con cobertura
nacional urbana y rural, cuyos resultados se expanden a la población total mediante factores de
expansión calculados por el propio instituto (§3.3); ignorar estos factores —o, peor, agregar los
microdatos sin ellos— produce estimaciones sesgadas, un riesgo que se documenta explícitamente en
el diccionario de variables (Anexo A) a propósito de la reconstrucción de la serie provincial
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

El instrumento legal de mayor jerarquía en el sector es la Ley Orgánica de Telecomunicaciones
(2015), publicada en el Registro Oficial Suplemento N.º 439 del 18 de febrero de 2015, cuyo
artículo 1 establece que su objeto es "desarrollar[...] el régimen general de telecomunicaciones
y del espectro radioeléctrico como sectores estratégicos del Estado", bajo los principios y
derechos constitucionalmente establecidos. De manera directamente pertinente para el fenómeno
estudiado, la ley y su marco de aplicación imponen a los prestadores de servicios obligaciones de
**acceso universal y servicio universal**, y establecen que el otorgamiento y la renovación de los
títulos habilitantes deben considerar "las necesidades de desarrollo sostenido del sector y del
Estado y el acceso universal a las tecnologías de la información y comunicación". Estas
disposiciones convierten el cierre de la brecha digital —en particular su primer nivel, de acceso
material (§2.2.1)— en una obligación normativa y no solo en un resultado esperado del mercado, lo
que es especialmente relevante frente a la persistente brecha urbano-rural documentada en el
Capítulo IV (§4.2.5): la ley provee el fundamento jurídico para que las recomendaciones de este
estudio (Capítulo de conclusiones) se dirijan a la extensión de infraestructura en las zonas menos
conectadas y no únicamente a la sensibilización ciudadana.

En el plano de la planificación de mediano plazo, el MINTEL (2022) formuló la *Agenda de
Transformación Digital del Ecuador 2022-2025* (Acuerdo N.º MINTEL-MINTEL-2022-0022), que organiza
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
frente al cual se formulan las recomendaciones de este estudio (Capítulo de conclusiones): en la
medida en que los hallazgos del Capítulo IV muestren qué provincias, quintiles o grupos étnicos
concentran el rezago de acceso o de habilidades, dichos hallazgos permiten priorizar la ejecución
territorial de los ejes 1 y 2 de la Agenda.

El marco de política ha sido, además, actualizado: el Acuerdo Ministerial MINTEL-MINTEL-2025-0005
expidió la *Política Pública de Transformación Digital 2025-2030* (MINTEL, 2025), publicada en el
Registro Oficial, Suplemento N.º 15, de 8 de abril de 2025, que deroga el acuerdo de la política
de transformación digital 2022-2025 (MINTEL-MINTEL-2022-0031). Esa política actualiza o sustituye
el marco de política vigente cuando se formularon los objetivos de este estudio; por ello, la
Agenda 2022-2025 se cita como antecedente de la planificación sectorial, y la identificación de
los territorios y grupos rezagados del Capítulo IV se propone como insumo para la focalización de
cualquiera de sus instrumentos.

## 2.4 Conclusiones del marco teórico y metodología de desarrollo preliminar

La revisión precedente permite establecer cuatro conclusiones que orientan el resto de la
investigación. Primera, la brecha digital no es un fenómeno estrictamente tecnológico, sino la
expresión, en el plano digital, de desigualdades socioeconómicas estructurales —de ingreso,
educación, territorio y etnia— (Norris, 2001; Hilbert, 2011; van Dijk, 2020), lo que justifica
que el estudio la explique a partir de factores socioeconómicos y no solo de infraestructura.
Segunda, entre esos factores el ingreso aparece de forma convergente como el determinante de
mayor peso (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015), junto con la infraestructura y las
capacidades de la población (Močnik & Širec, 2010), seguido de la educación y del área de
residencia, lo que fundamenta la selección de variables del modelo
explicativo (§2.2.2, §4.3). Tercera, la ampliación del acceso no clausura por sí sola la brecha:
las desigualdades se desplazan hacia el segundo y el tercer nivel —habilidades y resultados—
(Scheerder et al., 2017; van Dijk, 2020), por lo que los hallazgos de acceso de este estudio se
leen como condición necesaria pero no suficiente. Cuarta, para el caso ecuatoriano subsiste un
vacío de integración —fuentes dispersas, ausencia de una mirada longitudinal y de desagregación
territorial fina (§2.1.3)— que la propuesta tecnológica de esta tesis busca reducir.

De esta última conclusión se deriva el **entorno tecnológico y la metodología de desarrollo
preliminar** que se aplicará en la propuesta (§3.8–§3.12). Dado que el problema es de
*integración y análisis reproducible de datos* —y no de gestión transaccional—, el entorno
adecuado es un sistema de analítica compuesto por un servicio de procesamiento y análisis
estadístico y una interfaz de visualización, antes que una aplicación con base de datos
transaccional. Como metodología de desarrollo preliminar se prevé un enfoque **iterativo e
incremental con prototipos** (Pressman & Maxim, 2015), en el que cada dimensión analítica se
construye y valida por separado, sobre una arquitectura por capas que independice la lógica de
análisis de los detalles de framework y almacenamiento (Martin, 2017). Esta previsión se concreta
y justifica en el Capítulo III (§3.8–§3.12).

---

> **Cierre de coherencia:** las bases teóricas de §2.2 definen las variables y técnicas que
> operacionaliza el Capítulo III y que producen los resultados del Capítulo IV; los
> antecedentes de §2.1 son el referente con el que se contrastan dichos resultados en la
> discusión (§4.9); y las conclusiones de §2.4 anticipan la propuesta tecnológica del
> Capítulo III.


---

<!-- origen: 03-capitulo3-propuesta.md -->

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


---

<!-- origen: 04-capitulo4-resultados.md -->

# Capítulo IV — Análisis y presentación de resultados

El presente capítulo expone los resultados del análisis de los factores socioeconómicos y
su relación con el acceso a recursos tecnológicos en el Ecuador. La presentación sigue el
orden de los objetivos específicos: la evolución histórica del acceso (§4.1), el
diagnóstico de la brecha digital actual y su desagregación territorial y social, que incluye la
validación de las estimaciones provinciales con el Censo 2022 (§4.2), la
relación estadística entre los factores socioeconómicos y el acceso a internet con el
contraste de la hipótesis y sus pruebas de robustez (§4.3) y la proyección de los indicadores con
la estimación del horizonte de cierre de la brecha y su validación contra referencias externas
(§4.4). Cuatro secciones adicionales profundizan o amplían estos resultados: un modelo predictivo
del acceso a internet a nivel de hogar, entrenado sobre los microdatos de la encuesta (§4.5,
profundización del OE3); una tipología de perfiles territoriales de brecha digital construida por
agrupamiento no supervisado de las provincias (§4.6, profundización del OE2); un análisis
prospectivo de escenarios de asequibilidad de la inteligencia artificial (§4.7), que no responde a
ningún objetivo específico; y una descomposición de Fairlie de la brecha de acceso (§4.8), que
contribuye a los objetivos 2 y 3 al separar la parte de la brecha asociada con las características
de los hogares de la parte que estas no explican. Todas las cifras provienen de los tabulados y
microdatos del INEC (2025a, 2025b), del Censo de Población y Vivienda 2022 (INEC, 2023) y de los
indicadores del Banco Mundial (2026) y de la CEPAL (2025a), procesados por el sistema desarrollado para este estudio; los
cálculos derivados (tasas de crecimiento, correlaciones, regresiones, proyecciones, modelos de
aprendizaje automático y descomposiciones) son de elaboración propia.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

**Fuente de datos:** `GET /api/analisis/tendencias`; `inec_tic_series.csv`,
`banco_mundial_indicadores.csv`.

### 4.1.1 Tendencia del acceso a internet

El acceso a internet en el Ecuador registró un crecimiento sostenido durante el período
2014–2025. La proporción de hogares con acceso a internet pasó de 32,4 % en 2014 a 71,3 %
en 2025, un incremento de 38,9 puntos porcentuales (en adelante, pp) que equivale a una
tasa de crecimiento anual compuesta (CAGR) de 7,4 % (ver Tabla 1). El ajuste de una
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
salto reciente cuya persistencia no puede asumirse (este punto se retoma en §4.4.4).

### 4.1.3 Otros indicadores TIC y de contexto

El resto de indicadores tecnológicos confirma la trayectoria expansiva, con ritmos
desiguales (ver Tabla 1). La tenencia de teléfono inteligente fue el indicador más dinámico
del lado de las personas: creció de 13,3 % en 2014 a 59,3 % en 2025 (CAGR = 14,6 %; R² =
0,91), con su mayor salto anual en 2016. El analfabetismo digital —porcentaje de personas
que no utilizan teléfono celular, computadora ni internet— se redujo de 14,4 % a 2,1 % en el
período (CAGR = −16,1 %; R² = 0,86; *p* < 0,001), lo que evidencia una incorporación masiva
de la población al uso básico de las TIC. En el plano de la infraestructura, las
suscripciones a telefonía móvil pasaron de 3,8 a 101,6 por cada 100 habitantes entre 2000 y
2024, y las suscripciones a banda ancha fija de 0,02 a 17,2 por cada 100 habitantes.

Respecto al año de mayor cambio, el uso de internet por personas registró su mayor
incremento anual en 2020 (+11,5 pp), coincidente con el confinamiento por la COVID-19 y el
traslado forzado de actividades educativas y laborales al entorno digital. Este patrón —un
salto de adopción asociado a la pandemia— se observa de manera transversal en varios
indicadores y debe considerarse al interpretar las proyecciones (§4.4).

> **Tabla 1.** *Métricas de tendencia de los principales indicadores TIC (2014–2025) y de
> contexto (Banco Mundial, 2000–2024).*

| Indicador | Inicio | Fin | Cambio (pp) | CAGR (%) | Pendiente (pp/año) | R² | *p* |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet (%) | 32,4 (2014) | 71,3 (2025) | +38,9 | 7,4 | 3,80 | 0,96 | <0,001 |
| Personas que usan internet (%) | 45,6 (2014) | 80,1 (2025) | +34,5 | 5,3 | 3,06 | 0,96 | <0,001 |
| Personas con teléfono inteligente (%) | 13,3 (2014) | 59,3 (2025) | +46,0 | 14,6 | 3,92 | 0,91 | <0,001 |
| Personas con celular activado (%) | 53,9 (2014) | 61,9 (2025) | +8,0 | 1,3 | 0,60 | 0,66 | 0,002 |
| Analfabetismo digital (%) | 14,4 (2014) | 2,1 (2025) | −12,3 | −16,1 | −0,85 | 0,86 | <0,001 |
| Suscripciones móviles (por 100 hab.) | 3,8 (2000) | 101,6 (2024) | +97,8 | 14,7 | 3,75 | 0,66 | <0,001 |
| Banda ancha fija (por 100 hab.) | 0,02 (2001) | 17,2 (2024) | +17,2 | 34,1 | 0,84 | 0,95 | <0,001 |

*Nota.* Elaboración propia a partir de INEC (2025b) y Banco Mundial (2026). La pendiente y el
R² provienen de una regresión lineal sobre el tiempo. La serie TIC del INEC no dispone de
dato para 2021.

> **Figura 2.** *Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la
> brecha urbano-rural.* *Nota. Elaboración propia a partir de INEC (2025b).*

![Figura 2. Evolución del acceso y uso de internet en Ecuador, 2014-2025, con la brecha urbano-rural](figuras/figura1_tendencia.png)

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

*Nota.* Elaboración propia a partir de INEC (2025b).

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

La combinación de las desagregaciones anteriores permite caracterizar al grupo con mayor
exclusión digital. El eje de desigualdad más pronunciado es el nivel de instrucción: en el
acceso a internet de los hogares, la diferencia entre hogares cuyo jefe no tiene instrucción
(38,0 %) y aquellos con educación superior (88,5 %) alcanza 50,5 pp; en el uso individual de
internet la brecha educativa llega a 61,3 pp (29,7 % sin instrucción frente a 91,0 % con
educación superior). De este modo, el perfil del excluido digital en el Ecuador corresponde
a personas y hogares que **acumulan desventajas**: residentes en áreas rurales,
pertenecientes al quintil de ingresos más bajo, de autoidentificación indígena y con bajo
nivel de instrucción. La exclusión digital no aparece, por tanto, como un fenómeno aislado, sino
estrechamente asociada a desigualdades socioeconómicas estructurales preexistentes.

### 4.2.5 Dimensión provincial de la brecha

El análisis territorial por provincia —construido a partir de la re-agregación de los
microdatos ENEMDU-TIC con factor de expansión— revela una desigualdad espacial considerable
que la lectura nacional o urbano-rural no captura. En 2025, el acceso a internet de los hogares osciló entre 86,3 % en Azuay (la provincia mejor conectada), seguida de Pichincha (84,7 %), y 55,4 % en Napo, la de menor acceso entre las provincias con estimación estable, lo que arroja una **brecha territorial de 30,9 pp** entre la provincia más y la menos conectada (ver Tabla 4). Pastaza registra un valor aún menor (20,3 %), pero su estimación es inestable según el criterio definido en §3.4: un solo sector censal concentra el 61,6 % del peso de expansión provincial, por encima del umbral de 40 %. Una estimación puntual que incluyera a Pastaza arrojaría una brecha de 66,0 pp, cifra que no se adopta porque descansa en esa estimación. Las provincias amazónicas concentran los valores más bajos (Napo 55,4 %; Morona Santiago 61,8 %; Orellana 62,8 %; y Pastaza, 20,3 %, de estimación inestable).

A la desigualdad entre provincias se suma una marcada desigualdad **interna** urbano-rural en
varias de ellas. Pastaza presenta la brecha intraprovincial más extrema (área urbana 71,9 % frente a rural 15,6 %; 56,3 pp, cifra afectada por la misma inestabilidad), seguida de Chimborazo (39,2 pp) y Morona Santiago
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
| Pastaza (estimación inestable) | 20,3 | 71,9 | 15,6 | 56,3 |
| **Promedio nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC,
2025). El ranking completo de las 24 provincias se presenta en el Anexo F. Las estimaciones
provinciales se basan en submuestras de menor tamaño (de 94 a 1 276 hogares por
provincia en 2025, y menos en el corte rural), por lo que deben interpretarse con mayor margen de error que las cifras nacionales. Una estimación provincial se considera inestable cuando un solo sector censal concentra más del 40 % del peso de expansión de la provincia (§3.4). En Pastaza, siete hogares rurales de un mismo sector censal, ninguno con internet, concentran el 67,2 % del peso rural y el 61,6 % del peso provincial: sin ponderar, el 62,0 % de los hogares rurales muestreados tiene acceso, y al excluir ese sector la estimación provincial sería de 52,8 % en lugar de 20,3 %. Por ello Pastaza se excluye de la brecha territorial de 30,9 pp (Azuay–Napo), cuyo valor incluyéndola sería de 66,0 pp.

Hay un dato que matiza el optimismo de la mejora nacional. Entre 2022 y 2025 el promedio nacional subió de 60,4 % a 71,3 %. La brecha entre las provincias extremas con estimación estable fue de 56,5 pp en 2022 (Pichincha, 79,6 %, y Pastaza, 23,1 %; ninguna estimación de ese año supera el umbral), de 42,9 pp en 2023 (Pichincha y Napo), de 46,2 pp en 2024 (Pichincha y Morona Santiago) y de 30,9 pp en 2025 (Azuay y Napo). Como las provincias extremas cambian de un año a otro y las estimaciones amazónicas fluctúan mucho (Napo pasó de 29,4 % en 2022 a 33,0 %, 20,4 % —estimación inestable— y 55,4 % en 2025), la serie no permite afirmar que la brecha territorial se haya ampliado ni que se haya reducido. Dado el tamaño de las submuestras provinciales, estas diferencias no prueban por sí solas un cambio estadísticamente significativo. El crecimiento agregado puede coexistir con rezagos territoriales persistentes. Debe advertirse además que el criterio de inestabilidad es necesario pero no suficiente para detectar estimaciones poco fiables: Pastaza en 2022 (23,1 %) y en 2023 (52,0 %) apuntan en direcciones opuestas sin que ningún sector supere el umbral (el mayor valor no marcado es 32,6 %), y la serie de provincias extremas (56,5 pp en 2022 frente a 30,9 pp en 2025) depende de la cifra de 2022. La sección siguiente contrasta estas estimaciones con el Censo 2022.

### 4.2.6 Validación de las estimaciones provinciales con el Censo 2022

**Fuente de datos:** `data/processed/validacion_censo_encuesta.csv`;
`data/processed/censo_2022_tic_provincia.csv` y `censo_2022_tic_canton.csv`; Censo de Población y
Vivienda 2022 (INEC, 2023).

Las estimaciones provinciales de §4.2.5 son una reagregación propia de los microdatos y descansan
en submuestras pequeñas, por lo que conviene contrastarlas con una fuente independiente. El Censo
de Población y Vivienda 2022 (INEC, 2023) ofrece un conteo completo de hogares por provincia y por
cantón. Según su tabulado, el 60,89 % de los 5 188 827 hogares del país disponía de internet fijo
(68,80 % en el área urbana y 47,08 % en la rural), cifra cercana al 60,4 % que estima la
ENEMDU-TIC de julio de 2022 para el total nacional.

Por provincia, las estimaciones de 2022 difieren del nivel censal en promedio 7,71 pp (error
absoluto medio, EAM; sesgo medio de −2,91 pp, es decir, la encuesta queda en promedio algo por
debajo del censo) y su correlación con él es *r* = 0,715 (*n* = 24). Al excluir Pastaza, Napo y
Morona Santiago, las tres provincias amazónicas con estimaciones de mayor inestabilidad, el EAM
baja a 6,24 pp y la correlación sube a *r* = 0,787 (*n* = 21). La mayor diferencia corresponde a
Pastaza (23,1 % en la encuesta frente a 53,7 % en el censo; −30,6 pp).

En las cuatro estimaciones provincia-año marcadas como inestables en §3.4 (Pastaza 2024 y 2025,
Napo 2024 y Morona Santiago 2023; Tabla 5), el nivel censal está mucho más cerca de la estimación
calculada sin el sector censal dominante (distancia media de 6,1 pp) que de la estimación publicada
(27,4 pp). El caso más claro es Pastaza en 2025: el censo registra 53,7 %, la estimación sin el
sector dominante es 52,8 % y la estimación publicada, 20,3 %. Este resultado respalda la decisión
de tratar esas estimaciones como inestables y de no basar en ellas la brecha territorial (§4.2.5).

> **Tabla 5.** *Estimaciones de la ENEMDU-TIC para Pastaza, Napo y Morona Santiago (2022–2025)
> frente al nivel del Censo 2022 (hogares con internet, %).*

| Provincia | Año | ENEMDU-TIC (%) | Sin sector dominante (%) | Censo 2022 (%) | Estimación inestable |
|---|---|---|---|---|---|
| Pastaza | 2022 | 23,1 | 31,2 | 53,7 | No |
| Pastaza | 2023 | 52,0 | 37,5 | 53,7 | No |
| Pastaza | 2024 | 19,8 | 65,4 | 53,7 | Sí |
| Pastaza | 2025 | 20,3 | 52,8 | 53,7 | Sí |
| Napo | 2022 | 29,4 | 42,9 | 47,3 | No |
| Napo | 2023 | 33,0 | 43,1 | 47,3 | No |
| Napo | 2024 | 20,4 | 51,4 | 47,3 | Sí |
| Napo | 2025 | 55,4 | 54,4 | 47,3 | No |
| Morona Santiago | 2022 | 49,2 | 45,5 | 43,6 | No |
| Morona Santiago | 2023 | 28,2 | 51,2 | 43,6 | Sí |
| Morona Santiago | 2024 | 34,6 | 44,3 | 43,6 | No |
| Morona Santiago | 2025 | 61,8 | 59,5 | 43,6 | No |

*Nota.* Elaboración propia a partir de INEC (2025b) e INEC (2023). «Sin sector dominante» es la
estimación provincial tras excluir el sector censal de mayor peso de expansión (§3.4). El censo
registra internet fijo en el hogar (Sí/[Sí + No]); la encuesta, acceso a internet del hogar.

> **Figura 4.** *Validación de las estimaciones provinciales de la ENEMDU-TIC con el Censo 2022:
> (a) nivel provincial en 2022; (b) trayectoria 2022–2025 de Pastaza, Napo y Morona Santiago frente
> al nivel censal.* *Nota. Elaboración propia a partir de INEC (2025b) e INEC (2023).*

![Figura 4. Validación de las estimaciones provinciales con el Censo 2022](figuras/figura_validacion_censo.png)

Esta comparación es una verificación de plausibilidad de nivel y no una validación estricta, por
cuatro razones. Primero, los momentos de referencia no coinciden: el censo se levantó entre
noviembre de 2022 y 2023 y la encuesta en julio, y el acceso creció entre ambos momentos (el
promedio nacional de la ENEMDU-TIC pasó de 60,4 % en 2022 a 71,3 % en 2025); ello es coherente con
el sesgo medio negativo, aunque no lo demuestra. Segundo, el censo mide internet fijo y la encuesta
mide acceso a internet del hogar, que puede incluir conexión móvil; esa diferencia de definición
actuaría en sentido contrario al sesgo observado y puede subestimar el acceso censal de los hogares
con conexión solo móvil. Tercero, el criterio de inestabilidad no explica todas las estimaciones
bajas: Pastaza (23,1 %) y Napo (29,4 %) en 2022 también quedan muy por debajo del nivel censal
(53,7 % y 47,3 %) sin haber sido marcadas, porque ningún sector supera el umbral de 40 % (25,9 % y
31,5 %); el criterio es, por tanto, necesario pero no suficiente, y el ruido de las submuestras
provinciales afecta también a estimaciones no marcadas. Cuarto, que el nivel censal se acerque al
valor sin el sector dominante no demuestra que este sea el valor verdadero, solo que es más
plausible que el publicado.

En el plano local, el censo registra que el 47,37 % de los hogares de Manabí disponía de internet
fijo (la ENEMDU-TIC de 2022 estimó 46,7 % para la provincia, una diferencia de −0,6 pp, entre las
menores del país). Por cantones, Manta alcanzó 64,95 % (66,56 % en su área urbana y 33,12 % en la
rural, esta última sobre 3 901 hogares) y Portoviejo 58,21 % (62,08 % urbana y 46,09 % rural),
ambos por encima del promedio provincial. La distancia entre el nivel de la provincia y el de sus
dos principales ciudades indica que el promedio de Manabí oculta una heterogeneidad cantonal que
la encuesta no permite estimar con sus tamaños muestrales, y que los datos censales de nivel
cantonal constituyen un insumo apropiado para focalizar medidas de conectividad en el territorio.

### 4.2.7 Posición regional del Ecuador

En la comparación regional con datos del Banco Mundial (2026) correspondientes a 2024, el Ecuador se ubica en una
posición rezagada en uso de internet: con 77,2 % de individuos usuarios, ocupa el último
lugar entre los seis referentes considerados, por detrás de Chile (95,6 %), Perú (82,0 %),
el promedio de América Latina y el Caribe (81,4 % en la consulta de los WDI utilizada en este estudio), Bolivia (79,7 %) y Colombia (79,4 %).
La posición mejora en banda ancha fija, donde el país se ubica tercero (17,2 suscripciones
por 100 habitantes), por encima de Colombia, Bolivia y Perú. Esta comparación sugiere que,
pese al avance interno, el Ecuador no ha cerrado su distancia respecto a los países líderes
de la región en el acceso individual a internet. Las cifras regionales provienen de los
indicadores de desarrollo mundial (Banco Mundial, 2026), cuya consulta posterior puede actualizar
el promedio regional; en cualquier caso, la posición del Ecuador no depende de esa revisión.

> **Figura 3.** *Brecha digital por provincia y comparación regional (2024–2025).* *Nota.
> Elaboración propia a partir de INEC (2025b) y Banco Mundial (2026).*

![Figura 3. Brecha digital por provincia y comparación regional](figuras/figura2_brechas.png)

**Brecha urbano-rural y por quintil frente a los vecinos andinos.** Las cifras del Banco Mundial
describen el uso individual y no permiten comparar la desigualdad *interna* de cada país. Para
ello se emplearon los indicadores armonizados de la CEPAL (2025a), que aplican una misma
definición de hogar con acceso a internet fijo o móvil sobre el Banco de Encuestas de Hogares
(BADEHOG) y la desagregan por zona y por quintil de ingreso. La Tabla 6 reúne, para cada país, el
último año común sin quiebres de serie. Los valores del Ecuador coinciden con los de la serie del
INEC empleada en este estudio (por ejemplo, 40,4 % urbano y 14,6 % rural en 2014), lo que
constituye una verificación de consistencia de los datos.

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
Desarrollo Digital sobre la base de BADEHOG; última actualización de los indicadores: mayo de
2025). Las brechas se calculan como diferencia de porcentajes. Para Bolivia, 2021 es el último año
disponible. Perú presenta un quiebre de serie en 2023 (el total de hogares pasa de 55,2 % a
89,6 % y el área rural de 20,1 % a 76,8 %), por lo que se excluye ese año. Datos y procedimiento en
`data/processed/cepal_brecha_andina.csv` y `data/scripts/cepal_brecha_andina.py`.

En 2022, la brecha urbano-rural de hogares conectados del Ecuador (32,1 pp) fue menor que la de
Colombia (35,0 pp) y la de Perú (44,5 pp) y, con 2021 como último dato disponible, que la de
Bolivia (46,1 pp); también fue inferior a la del agregado de América Latina y el Caribe (37,4 pp),
aunque muy superior a la de Chile (10,0 pp). El nivel urbano del Ecuador (70,1 %) es similar al de
Colombia y Bolivia, por lo que la menor brecha se asocia sobre todo con una mayor conectividad rural
(38,0 %, frente a 32,2 % en Colombia, 25,0 % en Bolivia y 20,1 % en Perú). La brecha por quintil
muestra un panorama distinto: la diferencia entre el quintil superior y el inferior del Ecuador
(65,0 pp) es la mayor del conjunto, pero esta cifra debe leerse con cautela: en la misma fuente
la serie ecuatoriana por quintil es más volátil que la de zona (45,2 pp en 2023, con 38,5 % en Q1
y 83,7 % en Q5), y la forma de ordenar a los hogares en quintiles puede diferir entre países y
respecto de la tabulación propia de la Tabla 2, que corresponde además a 2025. Estas comparaciones son asociativas y descriptivas: la CEPAL armoniza las
definiciones, pero las encuestas nacionales difieren en diseño muestral, cuestionario, período de
referencia y criterio de zona urbana, y los años de levantamiento no coinciden plenamente
(Bolivia corresponde a 2021), de modo que las diferencias de pocos puntos porcentuales,
como la del Ecuador frente a Colombia, no deberían interpretarse como una ventaja establecida.

### 4.2.8 Uso de internet por tipo de servicio o actividad

El diagnóstico se completa con la finalidad declarada del uso de internet, que aproxima la
dimensión de aprovechamiento de la tecnología —el *segundo nivel* de la brecha digital
(van Dijk, 2020)— más allá del acceso material. Según el tabulado ENEMDU-TIC de julio de
2025, entre la población de 5 años y más que utilizó internet, la primera opción de uso
declarada se concentra en las comunicaciones y redes sociales (76,8 %), seguida de las
actividades de entretenimiento (13,0 %); en conjunto, casi nueve de cada diez usuarios
emplean internet principalmente con fines comunicativos o recreativos. Los usos con mayor
potencial de generación de capacidades —la educación y el aprendizaje (6,9 %), el trabajo
(1,9 %) y la obtención de información (1,1 %)— apenas alcanzan, sumados, una décima parte de
las respuestas.

La evolución reciente refuerza esta lectura. Entre julio de 2022 y julio de 2025, la
participación de la educación y el aprendizaje como primera razón de uso se redujo de 12,3 %
a 6,9 %, descenso coherente con el retorno a la presencialidad educativa tras la pandemia de
COVID-19, mientras que el entretenimiento aumentó de 9,2 % a 13,0 % y las comunicaciones se
mantuvieron por encima del 73 %. Este patrón indica que la expansión del acceso documentada
en §4.1 y §4.2 no se ha traducido, en la misma medida, en usos orientados a la formación o
a la productividad: el cierre de la brecha de acceso material coexiste con una brecha de
aprovechamiento, lo que confirma para el caso ecuatoriano la advertencia teórica de que el
acceso es condición necesaria pero no suficiente (Scheerder et al., 2017; van Dijk, 2020).
Este indicador registra únicamente la primera opción de uso declarada por el informante, de modo que
no excluye usos secundarios educativos o laborales; aun así, la distribución ilustra bien la
jerarquía de usos predominante.

## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de hipótesis)

**Fuente de datos:** `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`,
`/analisis/regresion-multiple`.

### 4.3.1 Análisis de correlación

Se calcularon los coeficientes de correlación de Pearson y Spearman entre el uso de internet
(porcentaje de la población, Banco Mundial) y los principales factores socioeconómicos de
contexto, para el período 2000–2024; cada coeficiente se calcula sobre los años con dato
simultáneo de ambas series, por lo que el número de observaciones (*n*) difiere entre pares y se
informa en la Tabla 7. El uso de internet presenta una
correlación positiva muy fuerte y significativa con el PIB per cápita (*r* = 0,93;
*p* < 0,001) y con el grado de urbanización (*r* = 0,85; *p* < 0,001), y una correlación
negativa fuerte y significativa con la pobreza extrema (*r* = −0,71; *p* < 0,001). En
cambio, la relación con el gasto público en educación (*r* = 0,21; *p* = 0,42) y con el
desempleo (*r* = −0,18; *p* = 0,39) no resultó estadísticamente significativa. Estas correlaciones se calculan en niveles, entre series anuales que crecen o decrecen a lo largo del tiempo; §4.3.2 examina su robustez frente a la tendencia común.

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
como variables explicativas (n = 17 años: 2000 y 2009–2024, los años con dato simultáneo de las cuatro series). El modelo es globalmente significativo
y tiene R² = 0,86 (R² ajustado = 0,83; *p* del modelo < 0,001). Esto indica que el
modelo ajusta el 86 % de la variación observada del uso de internet en los 17 años
analizados; no establece cuánto de esa variación fue causado por los predictores (Tabla 8).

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
—anunciado en la metodología (§2.2.3, §3.6.3)— muestra una limitación importante del modelo: la
pobreza presenta un VIF de 18,23, muy por encima del umbral de 10 que señala multicolinealidad
severa, y el PIB per cápita un VIF de 8,46, en la zona de alerta; solo el gasto en educación
(VIF = 5,58) se mantiene en un nivel moderado. La pobreza comparte tanta información con el resto
de predictores —entre ellos el PIB per cápita— que su varianza
estimada se infla y su coeficiente pierde precisión y significancia, pese a su fuerte asociación
bivariada (§4.3.1). Por ello, el signo negativo del gasto en educación y la pérdida de
significancia de la pobreza dentro del modelo deben
interpretarse con cautela y no como evidencia de una relación causal inversa. Estos resultados
son consistentes con la presencia de multicolinealidad —los factores socioeconómicos están
fuertemente correlacionados entre sí (por ejemplo, pobreza y urbanización presentan
*r* = −0,96)— y con las limitaciones de una serie temporal corta (17 observaciones anuales).
En el análisis bivariado, el gasto en educación no muestra asociación significativa con el uso
de internet (§4.3.1), por lo que su coeficiente negativo en el modelo multivariado
puede reflejar inestabilidad de la estimación y no debe leerse como un efecto sustantivo: cuando se controla la tendencia
temporal, su signo se invierte (+4,44; *p* = 0,050; Tabla 9), lo que confirma que el coeficiente
negativo en niveles es inestable y no refleja un efecto sustantivo.

**Robustez frente a la tendencia común y a observaciones influyentes.** El uso de internet, el PIB
per cápita y la pobreza son series con tendencia: el PIB per cápita correlaciona con el año con
*r* = 0,94 (2000–2024), y el uso de internet con el año con *r* = 0,99 en los 17 años del modelo. Una
regresión en niveles entre series con tendencia puede arrojar asociaciones significativas aunque no
haya relación sustantiva (regresión espuria; Granger & Newbold, 1974), por lo que se estimaron
cuatro especificaciones adicionales (Tabla 9). Al añadir el año como regresor de tendencia, el
coeficiente del PIB per cápita pasa de 0,0136 (*p* = 0,012) a −0,0002 (*p* = 0,883) y el ajuste
sube a R² = 0,991, de modo que la asociación en niveles no se distingue de una tendencia común. El
año 2000 es una observación muy influyente: su distancia de Cook es 30,19 (umbral orientativo
4/*n* = 0,24) y su apalancamiento 0,964 (umbral 2*k*/*n* = 0,47); al excluirlo, el coeficiente de la
pobreza cambia de signo (+2,94; *p* = 0,161), el del PIB per cápita sigue siendo significativo
(0,0186; *p* = 0,001) y el del gasto en educación mantiene su signo negativo (−13,70; *p* = 0,011).
En primeras diferencias entre años consecutivos (*n* = 15 en el modelo múltiple), ningún
coeficiente es significativo y el PIB per cápita presenta incluso signo negativo; las
correlaciones simples de las variaciones anuales con la variación del uso de internet son *r* = −0,44
(*p* = 0,032; *n* = 24) para el PIB per cápita, −0,28 (*p* = 0,192; *n* = 24) para la urbanización,
+0,55 (*p* = 0,009; *n* = 21) para la pobreza, +0,28 (*p* = 0,311; *n* = 15) para el gasto en
educación y +0,75 (*p* < 0,001; *n* = 24) para el desempleo. Las variaciones anuales de pobreza y
desempleo coinciden en signo positivo con las del uso de internet porque en 2020 el uso de internet
saltó (+11,5 pp) mientras la pandemia elevaba ambos indicadores, un episodio que domina estas
correlaciones.

> **Tabla 9.** *Robustez del modelo de regresión múltiple del uso de internet (Banco Mundial):
> coeficientes (valor *p*) según especificación.*

| Especificación | *n* | PIB per cápita | Pobreza < $2,15/día | Gasto en educación | Tendencia (año) | R² |
|---|---|---|---|---|---|---|
| Niveles (Tabla 8) | 17 | 0,0136 (0,012) | −1,197 (0,366) | −14,866 (0,017) | — | 0,862 |
| Niveles con tendencia lineal | 17 | −0,0002 (0,883) | 0,954 (0,025) | 4,439 (0,050) | 3,975 (<0,001) | 0,991 |
| Niveles sin el año 2000 | 16 | 0,0186 (0,001) | 2,937 (0,161) | −13,700 (0,011) | — | 0,858 |
| Primeras diferencias | 15 | −0,0022 (0,449) | 0,789 (0,235) | 3,012 (0,191) | — | 0,578 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026); script
`data/scripts/revision_reestimaciones.py`. La muestra de 17 años comprende 2000 y 2009–2024. En
primeras diferencias solo intervienen pares de años consecutivos; el *p* del modelo en diferencias
es 0,020. Valores *p* sin corrección por el diseño de las series (autocorrelación).

### 4.3.3 Contraste de la hipótesis

Sobre la base de los resultados anteriores se contrasta la hipótesis planteada en §1.5. La
hipótesis nula (H0) sostiene que no existe asociación estadísticamente significativa entre
los factores socioeconómicos y el acceso a recursos tecnológicos. En la especificación en niveles
el modelo de regresión múltiple es globalmente significativo (*p* < 0,001) y las correlaciones con
el PIB per cápita y con la pobreza son fuertes y significativas (*p* < 0,001), por lo que **H0 se
rechaza únicamente en niveles**. Ese rechazo, sin embargo, no resiste las pruebas de §4.3.2: con
una tendencia lineal añadida el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras
diferencias ningún predictor lo es, de modo que la asociación en niveles es compatible con, pero no
se distingue de, una tendencia común de series que crecen en el tiempo. Por ello el contraste
agregado se considera exploratorio y la evidencia de la hipótesis se apoya, sobre todo, en los
resultados de corte transversal a nivel de hogar (§4.5 y §4.8), que no dependen de una tendencia
temporal.

En consecuencia, el respaldo a la hipótesis de investigación (Hi) en el plano agregado es parcial y
débil. En niveles se observa que mayores niveles de PIB per cápita se asocian con mayor acceso y,
en el análisis bivariado, que menores niveles de pobreza se asocian con mayor acceso; en cambio, el
componente referido al gasto público en educación no se sostiene, pues su relación bivariada no es
significativa y presenta un signo inesperado en el modelo multivariado. Conviene reiterar que, por
tratarse de un diseño no experimental sobre datos secundarios, estas asociaciones no autorizan a
inferir causalidad: describen una covariación histórica, no un mecanismo causal demostrado.

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha`.

### 4.4.1 Método central y contrastes

El componente prospectivo se construyó sobre el **suavizado exponencial doble de Holt** como
método central, por las razones metodológicas expuestas en §2.2.3 y §3.6.3: las series
disponibles son anuales, cortas y con tendencia pero sin estacionalidad —once observaciones en los
indicadores TIC del INEC, hasta veintiséis en los del Banco Mundial y diecinueve en las de
pobreza—, condiciones en las que un modelo de nivel y tendencia con parámetros estimados a partir de los
datos (minimizando el error de predicción a un paso) resulta más estable que alternativas de mayor
complejidad paramétrica (Hyndman & Athanasopoulos, 2021; Li, 2013).

Para no depender de un único método se incorporaron **dos contrastes independientes**. El primero
es la **regresión lineal simple (OLS)** del indicador sobre el tiempo, que cumple una doble
función: provee una extrapolación interpretable —su pendiente es directamente la velocidad de
cambio anual— y, mediante los intervalos de predicción al 80 % y al 95 % de Draper y Smith (1998),
aporta la cuantificación de incertidumbre con la que se construyen los escenarios optimista y
pesimista (§4.4.3). El segundo es un modelo **ARIMA** cuyo orden se selecciona por criterio de
información de Akaike entre los candidatos (1,1,1), (0,1,1), (1,1,0) y (0,2,1); en las cinco
series analizadas el orden seleccionado fue (0,2,1) —segunda diferencia con un término de media
móvil—, resultado que debe leerse con la salvedad que se expone más adelante sobre la
comparabilidad del AIC, y el carácter acotado del conjunto de
candidatos responde a la advertencia de Nalawade y Pawar (2015) sobre la sensibilidad de la
identificación del orden en series breves. Finalmente, una **media móvil de ventana 3** se calcula
como verificación de cordura del servicio de pronóstico: por construcción no puede extrapolar una
tendencia, de modo que opera como referente mínimo y no como contraste metodológico.

Dos modelos habituales en la comparación de pronósticos —SARIMA y Prophet— no se incorporaron por
adecuación a los datos: SARIMA modela estacionalidad, ausente en una serie anual, y Prophet está
diseñado para series largas y de alta frecuencia, condiciones que la serie disponible no cumple.
Esta acotación se retoma en las limitaciones del componente prospectivo (§5.2).

**Sensibilidad del orden ARIMA y del hueco de 2021.** Los candidatos incluyen órdenes con *d* = 1
y con *d* = 2, cuyos valores del AIC no son comparables entre sí (Hyndman & Athanasopoulos, 2021),
de modo que la selección de (0,2,1) en las cinco series es un resultado de ese criterio y no
evidencia de que las series requieran dos diferenciaciones. Se repitió el ajuste fijando *d* con la
prueba KPSS (*d* = 1 en hogares, personas y uso del Banco Mundial; *d* = 2 en teléfono inteligente;
*d* = 0 en pobreza) y comparando el AIC solo entre modelos con el mismo *d*. Para el acceso de los
hogares, el ARIMA resultante, (0,1,0), proyecta 90,8 % en 2030 frente a 94,5 % del ARIMA (0,2,1)
(MAPE de validación de 1,21 % frente a 0,76 %); para las personas, 97,5 % frente a 97,4 % (MAPE de
0,55 % frente a 1,11 %); para el uso del Banco Mundial, 96,1 % frente a 96,6 %; para el teléfono
inteligente, 67,3 % frente a 68,6 % (MAPE de 10,07 % frente a 2,75 %); y para la pobreza, 25,7 %
frente a 17,1 %. Además, Holt y ARIMA tratan 2020 y 2022 como años consecutivos por la ausencia
de 2021 en la serie TIC. Al declarar 2021 como dato faltante en el ARIMA (0,2,1), o al interpolarlo
linealmente antes de ajustar Holt, el acceso de los hogares proyectado a 2030 es de 89,8 % y de
89,4 % (frente a 94,5 % y 90,8 % de la especificación original), y el de las personas, de 95,2 % y
de 95,8 % (frente a 97,4 % y 97,5 %). En conjunto, las proyecciones de acceso se mantienen en un
rango de 89 % a 94,5 % para los hogares y de 95,2 % a 97,5 % para las personas; la cifra
tendencial de 94,5 % para los hogares es la más alta de ese conjunto y depende de la elección de
*d* = 2. Las Tablas 10 y 11 conservan la especificación original del servicio de pronóstico, y esta
sensibilidad se declara también como limitación (§5.2).

Antes de pasar a los resultados hace falta distinguir dos planos que el capítulo utiliza en
adelante. Holt es el método **central** en el plano metodológico: es el que la literatura respalda
para esta clase de series y el que el sistema ajusta sobre todas ellas, de modo que siempre existe
una trayectoria de referencia comparable. El método **recomendado** es otra cosa: es el que, serie
por serie, obtuvo el menor MAPE en el *backtesting* de §4.4.2, y es el que alimenta el escenario
tendencial de §4.4.3. Que en varias series el recomendado no sea Holt no contradice el papel
central de este último; muestra que la elección se resolvió con evidencia empírica y no por
supuesto.

### 4.4.2 Validación por backtesting

Los cuatro métodos se validaron sobre la misma ventana de evaluación mediante *backtesting* con
retención de los dos últimos años observados: cada modelo se reentrenó sin ellos, se proyectaron
esos dos años y las predicciones se compararon contra el valor real mediante el error absoluto
medio (MAE) y el error porcentual absoluto medio (MAPE). Esta partición común entre métodos es la
condición que Ferreira et al. (2023) señalan como indispensable para una comparación honesta de
pronósticos, y la validación empírica por serie recoge la recomendación de Krizanovic Cik et al.
(2016) de no asumir que un modelo domine en todos los indicadores. La Tabla 10 reporta el resultado
completo y la Figura 5 contrasta las trayectorias que cada método proyecta sobre una misma serie.

> **Tabla 10.** *Error de validación retrospectiva (hold-out de los dos últimos años) por método y serie.*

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
el orden ARIMA seleccionado por criterio de información de Akaike fue (0,2,1) en las cinco series (véase la salvedad sobre la comparabilidad del AIC en §4.4.1).
La media móvil de ventana 3 se reporta como verificación de cordura y no como contraste
metodológico.

> **Figura 5.** *Uso de internet: contraste entre los métodos de pronóstico y su error de validación.* *Nota. Elaboración propia a partir de `GET /api/prediccion/personas_internet`.*

![Figura 5. Uso de internet: contraste entre los métodos de pronóstico](figuras/figura_comparacion_modelos.png)

Tres lecturas se desprenden de la Tabla 10. Primera, **ningún método domina**: ARIMA obtiene el
menor MAPE en las dos series TIC de mayor crecimiento reciente (hogares con internet y teléfono
inteligente), la regresión lineal en la serie de uso individual de internet y en la de pobreza, y
Holt en la serie larga del Banco Mundial. En esta ventana de dos años, el resultado favorece
seleccionar el método por serie; no establece cuál será superior en periodos futuros. Segunda,
**Holt es el método más estable del conjunto**: nunca registra el error más alto y su MAPE se mantiene por
debajo del 1,3 % en las tres series de acceso a internet; la excepción es la serie de teléfono
inteligente, donde el salto reciente del indicador favorece a ARIMA. Tercera, **la media móvil
sirve como referencia mínima**: su MAPE supera al del método recomendado en las cinco series,
pero la diferencia varía mucho, desde 14,56 % frente a 11,11 % en pobreza hasta 9,65 % frente a
0,29 % en uso individual de internet. Como la media móvil de ventana 3 no extrapola la tendencia,
esta comparación ayuda a contextualizar los errores; por sí sola no demuestra la capacidad de
generalización de los otros métodos.

Los errores de la serie de pobreza nacional son de otro orden de magnitud (MAPE entre 11 % y 15 %
en los cuatro métodos). En esta ventana, ninguno predijo bien la incidencia de pobreza, cuya
trayectoria presenta oscilaciones que una extrapolación simple puede omitir. Dos años de
evaluación no permiten atribuir el error exclusivamente a esa característica de la serie. Por
esa razón las
proyecciones de pobreza se usan solo como contexto y no como base de escenarios.

### 4.4.3 Proyección de los principales indicadores y escenarios

Sobre el método recomendado por serie (Tabla 10) se proyectaron los principales indicadores de
acceso hacia el año 2030, con un horizonte de cinco años dentro del límite de quince establecido
en §3.6.3. La Tabla 11 presenta, para cada indicador, el valor proyectado por los tres métodos
—lo que permite valorar la sensibilidad del resultado a la elección del modelo— y los tres
escenarios derivados.

> **Tabla 11.** *Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y escenarios.*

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
depende de la elección del modelo. Esa convergencia también explica por qué, en el acceso de
los hogares, el escenario tendencial y el optimista aparecen con el mismo valor en la Tabla 11: el
tendencial sigue a ARIMA, el método recomendado para esa serie (94,45 %), y el optimista toma el
límite superior del intervalo de predicción al 80 % de la regresión lineal (94,48 %), que apenas lo
supera; ambos se redondean a 94,5 %. La coincidencia es un efecto del redondeo, no una banda de
incertidumbre nula. En la tenencia de teléfono inteligente, en cambio, la dispersión es amplia
(68,6 % según ARIMA frente a 83,9 % según OLS), porque la serie muestra una desaceleración reciente
que ARIMA recoge y la recta global no; aquí la lectura prudente es el intervalo entre escenarios
(68,6 % a 93,5 %) y no una cifra puntual.

El analfabetismo digital sigue un patrón distinto: tiende a la práctica erradicación hacia finales
de la década, con una proyección lineal cercana a 0 % en 2030. Su error de validación, sin embargo,
es muy elevado (MAPE > 100 %), porque la serie se aproxima a cero y ahí el error porcentual se
vuelve inestable. Por eso esa proyección se interpreta de forma cualitativa —una tendencia hacia la
reducción casi total— y no como una cifra puntual.

> **Figura 6.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota. Elaboración propia.*

![Figura 6. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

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

El mismo ejercicio aplicado a la brecha urbano-rural en el *uso* de internet por personas muestra
con más fuerza por qué hace falta esta cautela. El ajuste lineal sobre esa serie tiene un poder
explicativo prácticamente nulo (pendiente = −0,05 pp/año; R² = 0,003; *p* = 0,867) y el año teórico
de cierre que arroja la extrapolación, 2482, carece de todo significado sustantivo: solo confirma
que la tendencia histórica es, en este caso, indistinguible de una ausencia de tendencia. Por eso
el sistema desarrollado para este estudio reporta como "no confiable" cualquier año de cierre
estimado más allá de aproximadamente medio siglo, en lugar de mostrarlo como una fecha puntual; así
se evita que una cifra matemáticamente válida pero sin poder predictivo se lea como un pronóstico.

De ambos ejercicios se desprende la misma conclusión prudente: al ritmo histórico promedio **la
brecha urbano-rural no se cerraría en el horizonte cercano**, y la lectura correcta no es "la
brecha se cerrará el año X", sino que con los datos y el método disponibles no puede estimarse de
forma confiable cuándo se cerraría ninguna de las dos brechas, ni la de los hogares ni la de las
personas, si solo se extrapola la tendencia pasada. El mínimo alcanzado en 2025 es alentador, pero
no basta como evidencia de una convergencia sostenida: el cierre efectivo dependerá de
intervenciones de política pública dirigidas específicamente a las zonas rurales y a las provincias
más rezagadas identificadas en §4.2.5, antes que de la sola continuación de la tendencia.

### 4.4.5 Contraste externo de las proyecciones

**Fuente de datos:** `/api/prediccion/validacion-externa`; `fmi_weo_ecuador.csv` (FMI,
2026); metas de conectividad de la UIT y la ONU (ITU & Office of the Secretary-General's
Envoy on Technology, 2022).

Para valorar la plausibilidad de las proyecciones propias, estas se contrastaron con dos
referencias externas independientes. La primera es un contraste contra un **pronóstico
institucional**: la proyección del PIB per cápita generada por el sistema (método ARIMA,
seleccionado por backtesting) se comparó con la del *World Economic Outlook* de abril de
2026 del Fondo Monetario Internacional, que constituye el pronóstico macroeconómico de
referencia a nivel internacional. Ambas trayectorias resultan consistentes: la diferencia
absoluta promedio en el período 2025–2030 es de 5,97 %, con una divergencia que crece
gradualmente desde −2,09 % en 2025 hasta −9,09 % en 2030 (ver Tabla 12). La proyección propia
es sistemáticamente más conservadora que la del FMI —lo esperable, dado que el método de
ARIMA extrapola la serie histórica observada sin incorporar los supuestos de política
económica que el FMI sí modela—, pero se mantiene en el mismo orden de magnitud y con la
misma dirección. Esta concordancia es una comprobación contextual de plausibilidad, no una
validación de exactitud: el pronóstico del FMI tampoco es un resultado observado y la
diferencia entre ambos aumenta con el horizonte.

> **Tabla 12.** *Proyección propia del PIB per cápita frente al World Economic Outlook del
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
umbral numérico del 95 % precisamente en 2030. La comparación es orientativa: el indicador
del Banco Mundial se refiere a la población general y la meta a personas de 15 años o más,
por lo que no permite declarar cumplida la meta. En el **acceso de los hogares**, el escenario tendencial
(94,45 % en 2030) quedaría ligeramente por debajo del umbral, que se alcanzaría hacia 2031, y el
escenario pesimista lo situaría más lejos (83,47 % en 2030). Los dos contrastes tienen naturaleza
distinta: la comparación con el FMI contextualiza una extrapolación frente a otro pronóstico,
mientras que la meta de la UIT ofrece un referente normativo del ritmo, es decir,
a dónde debería llegar el país. Que el primero resulte favorable y el segundo solo parcialmente
refuerza la conclusión de §4.4.4: la trayectoria inercial es buena, pero no basta, y menos en la
dimensión del hogar, donde pesa la brecha territorial y rural documentada en §4.2.

## 4.5 Modelo predictivo del acceso a internet a nivel de hogar (profundización del OE3)

**Fuente de datos:** `/api/ml/modelo-acceso`, `/api/ml/evolucion-determinantes`;
`ml_hogares_tic.csv` (construido desde los microdatos ENEMDU-TIC 2022–2025);
`data/scripts/revision_reestimaciones.py`.

El análisis de §4.3 estableció la asociación entre factores socioeconómicos y acceso a
internet sobre series agregadas anuales (n = 17 años), un diseño informativo pero limitado
por el reducido número de observaciones, por la multicolinealidad entre agregados
nacionales y por la tendencia común de las series (§4.3.2). Para superar esas limitaciones, esta
sección desciende al nivel del **hogar individual**: se entrenaron modelos de clasificación
supervisada que predicen si un hogar tiene acceso a internet (variable `vi20` de la ENEMDU-TIC) a
partir de sus características socioeconómicas, usando los microdatos de la ola de julio de 2025
(8 526 hogares con información completa, el 99,1 % de la muestra) ponderados por el factor de
expansión.

### 4.5.1 Especificación y desempeño de los modelos

Se entrenaron dos modelos complementarios: una **regresión logística** (interpretable: sus
coeficientes describen la dirección y magnitud de la asociación de cada variable; es una
regresión penalizada, L2 con C = 1, y no produce errores estándar) y un **bosque
aleatorio** (*Random Forest*; capaz de capturar relaciones no lineales e interacciones). Los
predictores comprenden el área de residencia, la provincia, la tenencia de la vivienda, el
tamaño y la composición del hogar (número de miembros, menores de edad, asistencia de algún
miembro a clases) y las características del jefe de hogar (sexo, edad, nivel de instrucción,
ocupación, afiliación a la seguridad social e ingreso per cápita del hogar, en logaritmo). La
categoría de referencia de la instrucción es «Ninguno» (jefe sin instrucción). De forma
deliberada se **excluyó el equipamiento tecnológico del hogar** (computadora,
teléfono inteligente, televisor inteligente) como predictor, pues forma parte del mismo
constructo que la variable objetivo —el acceso a recursos tecnológicos— y su inclusión
habría inflado artificialmente el desempeño (fuga de información). Los modelos se evaluaron
sobre una partición de prueba del 25 % (2 132 hogares), estratificada y nunca vista durante
el entrenamiento.

Ambos modelos alcanzan un desempeño moderado y prácticamente equivalente: un área bajo
la curva ROC (AUC) de 0,795 la regresión logística y de 0,798 el bosque aleatorio, con una
exactitud ponderada de 78,8 % y 78,5 % respectivamente (ver Tabla 13). La exactitud debe leerse
frente a la tasa sin información: como el 72,3 % de los hogares de la partición de prueba (ponderado)
tiene acceso, predecir siempre «con acceso» acertaría esa proporción, de modo que los modelos
mejoran la exactitud en unos 6 pp. Además, la sensibilidad es alta (0,92–0,94) pero la
especificidad es baja (0,44 en la regresión logística y 0,39 en el bosque): el modelo identifica
correctamente a menos de la mitad de los hogares sin acceso, y la exactitud balanceada es de 0,68
y 0,66. El hallazgo de esta sección es, por tanto, que **la condición socioeconómica del hogar
contiene información que permite anticipar su acceso a internet con una discriminación moderada**
(AUC cercano a 0,80), pero no que el modelo sirva por sí solo para detectar a los hogares excluidos
con el umbral de 0,5; para fines de focalización habría que ajustar el umbral. Estos resultados son
evidencia descriptiva coherente con la hipótesis de §4.3.3, no una prueba independiente de H0. El
bosque aleatorio no mejora de forma apreciable la discriminación en esta partición de prueba, pero
esa similitud no permite deducir que la relación sea aditiva o monótona. La partición aleatoria
no separa los hogares por sector censal; con una validación cruzada de cinco pliegues agrupada por
sector (1 288 sectores) el AUC medio de la regresión logística en 2025 fue de 0,811 (entre 0,787 y
0,854 por pliegue) y la exactitud de 77,3 %, de modo que la capacidad discriminativa no depende de
que hogares de un mismo sector aparezcan en el entrenamiento y en la prueba.

> **Tabla 13.** *Desempeño de los modelos de clasificación sobre la partición de prueba
> (2 132 hogares, ola de julio de 2025; métricas ponderadas por factor de expansión).*

| Métrica | Regresión logística | Random Forest |
|---|---|---|
| AUC (ROC) | 0,795 | 0,798 |
| Exactitud | 0,788 | 0,785 |
| Tasa sin información (clase mayoritaria) | 0,723 | 0,723 |
| Precisión | 0,810 | 0,800 |
| Sensibilidad | 0,923 | 0,937 |
| Especificidad | 0,436 | 0,391 |
| Exactitud balanceada | 0,680 | 0,664 |
| F1 | 0,863 | 0,863 |
| Puntaje de Brier | 0,154 | 0,152 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b). Partición
75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo; semilla fija para
reproducibilidad. La sensibilidad elevada y la menor especificidad reflejan que la clase
mayoritaria es tener acceso (71,4 % ponderado en toda la muestra de 2025 y 72,3 % en la
partición de prueba): los modelos aciertan más al identificar hogares conectados que hogares
excluidos. Umbral de clasificación de 0,5. El puntaje de Brier de un predictor constante con la
proporción de acceso del entrenamiento es de 0,201.

La curva característica operativa del receptor (ROC) de ambos modelos (Figura 7) se sitúa
claramente por encima de la diagonal de azar en todo el rango, confirmando visualmente la
capacidad discriminativa reportada en la Tabla 13 y la práctica equivalencia entre la regresión
logística y el bosque aleatorio.

> **Figura 7.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 7. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

### 4.5.2 Determinantes del acceso a nivel de hogar

Los coeficientes estandarizados de la regresión logística —cuyas magnitudes son comparables
entre variables— y las importancias del bosque aleatorio son convergentes en la
identificación de los determinantes (ver Tabla 14). En la regresión logística, las mayores
asociaciones positivas corresponden al tamaño del hogar (β = 1,17; *odds ratio* [OR] = 3,22), al
nivel de instrucción superior del jefe de hogar (β = 0,73; OR = 2,07 respecto a un jefe sin
instrucción), medio (β = 0,65; OR = 1,91) y básico (β = 0,39; OR = 1,47), a la presencia de algún
miembro que asiste a clases (β = 0,60; OR = 1,83) y al ingreso per cápita del hogar (β = 0,52;
OR = 1,68). El número de menores de 18 años presenta la mayor asociación negativa (β = −0,84;
OR = 0,43), manteniendo constante el tamaño del hogar: a igual número de miembros, los hogares con
más niños —típicamente de mayor dependencia económica— tienen menor probabilidad de estar
conectados. El coeficiente del tamaño del hogar es condicional al número de menores y no
contradice, por tanto, el perfil de exclusión: un hogar más grande con igual número de niños
tiene más adultos y más fuentes potenciales de ingreso y de uso. En el bosque aleatorio, el
ingreso per cápita es la variable individual más importante (22,8 % de la importancia total),
seguida del tamaño del hogar (16,3 %) y de la edad del jefe (14,5 %); esta importancia por
reducción de impureza tiende a favorecer a las variables continuas o con muchas categorías (Strobl
et al., 2007), por lo que se interpreta junto con los coeficientes de la regresión logística y no
se calculó la importancia por permutación.

> **Tabla 14.** *Principales determinantes del acceso a internet del hogar según ambos
> modelos (ola de julio de 2025).*

| Variable | β (logística, estandarizado) | Odds ratio | Importancia RF |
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

*Nota.* Elaboración propia. Los coeficientes de la regresión logística (penalizada, L2) están
estandarizados (comparables entre sí); el odds ratio indica cuántas veces aumenta (>1) o
disminuye (<1) la probabilidad relativa de acceso por cada desviación estándar de la variable (o
frente a la categoría de referencia). La importancia del Random Forest es la reducción media de
impureza (las 37 variables del modelo suman 1). Las categorías de instrucción se comparan
contra «Ninguno» (sin instrucción; la categoría «Alfabetización», con 14 hogares en 2025, se
mantiene como variable propia y se omite de la tabla); las variables de provincia se incluyen
como control y se omiten de la tabla.

Estos resultados son consistentes, a nivel micro, con los tres determinantes que el análisis agregado
(§4.3) y la literatura (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) identifican: el
**ingreso**, la **educación** y la **composición del hogar**, y añaden matices que el
análisis agregado no podía revelar: la asociación positiva de tener miembros estudiando
—coherente con la demanda educativa de conectividad—, la penalización asociada a la
dependencia infantil y la asociación negativa de la edad del jefe de hogar, que apunta a una
brecha generacional. Por tratarse de datos observacionales de corte transversal, estos
coeficientes describen asociaciones y no efectos causales.

Para traducir estos coeficientes a una magnitud interpretable, la Tabla 15 reporta la
**probabilidad de acceso a internet que el modelo predice** para tres perfiles de hogar
contrastantes, definidos sobre los microdatos de 2025 y evaluados en la partición de prueba. El
gradiente es pronunciado: un hogar rural cuyo jefe tiene instrucción baja (ninguna, alfabetización
o básica) y se ubica en el primer cuartil de ingreso per cápita tiene una probabilidad predicha de
acceso cercana al 53 %, frente a un 86 % de un hogar urbano de instrucción media e ingreso
intermedio (cuartiles 2 y 3) y a un 91 % de un hogar urbano con jefe de instrucción superior e
ingreso alto (cuartil 4). Que la probabilidad predicha aumente en unos 38 pp entre el primer y el
tercer perfil ilustra, en términos concretos, cómo la acumulación de ventajas socioeconómicas
—área, educación e ingreso— se asocia con el acceso. Las probabilidades predichas se aproximan a las
tasas observadas en cada grupo, con diferencias de 2 a 4 pp en la regresión logística, que
sobrestima levemente el acceso en los tres perfiles. Por deciles de probabilidad predicha, la
diferencia absoluta media entre la probabilidad predicha y la tasa observada es de 3,5 pp (máxima
de 6,7 pp en el segundo decil) y el puntaje de Brier es de 0,154 frente a 0,201 de un predictor
constante; esto indica una calibración aproximada, suficiente para ordenar y para dimensionar
grupos, pero no una calibración fina.

> **Tabla 15.** *Probabilidad de acceso a internet predicha por el modelo para perfiles de
> hogar contrastantes (partición de prueba, ola de julio de 2025).*

| Perfil de hogar | Acceso observado (%) | P. predicha logística (%) | P. predicha RF (%) | n (prueba) |
|---|---|---|---|---|
| Rural · jefe instrucción baja · ingreso bajo (C1) | 48,7 | 52,8 | 53,0 | 192 |
| Urbano · jefe instrucción media · ingreso intermedio (C2–C3) | 84,2 | 86,3 | 85,4 | 278 |
| Urbano · jefe instrucción superior · ingreso alto (C4) | 86,9 | 91,3 | 87,9 | 268 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b), ponderados por el
factor de expansión y calculados sobre la partición de prueba (script
`data/scripts/revision_reestimaciones.py`). La probabilidad predicha es el promedio ponderado de la
probabilidad que cada modelo asigna a los hogares que cumplen el perfil; «ingreso bajo, intermedio
y alto» corresponde al primer cuartil (C1), a los cuartiles segundo y tercero (C2–C3) y al cuarto
cuartil (C4) del ingreso per cápita de los hogares de 2025 (USD 140 y USD 435 en los cortes de
C1 y C4). En la muestra completa de 2025 los perfiles reúnen 702, 1 152 y 1 044 hogares, con
accesos observados de 49,9 %, 87,3 % y 90,6 %.

> **Figura 8.** *Determinantes socioeconómicos del acceso a internet del hogar según la
> regresión logística y el Random Forest (2025).* (Página *Modelo IA* del sistema; ver Anexo
> G.) *Nota. Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 8. Determinantes socioeconómicos del acceso a internet del hogar según ambos modelos](figuras/figura5_modelo_ml.png)

### 4.5.3 Evolución de los determinantes (2022–2025)

Para examinar la estabilidad temporal de los determinantes, la regresión logística se
reentrenó de forma independiente para cada ola anual disponible (2022, 2023, 2024 y 2025;
entre 8 525 y 8 860 hogares por ola). Dos hallazgos destacan. Primero, la **capacidad
predictiva no disminuye de forma monótona**. Con la partición única empleada en §4.5.1 (semilla
42), el AUC pasa de 0,834 en 2022 a 0,829 (2023), 0,818 (2024) y 0,795 (2025), pero esa secuencia
depende de la partición elegida. Con 30 particiones estratificadas por ola, el AUC medio es de
0,844 en 2022 (intervalo percentil de las particiones: 0,824–0,862), 0,818 en 2023
(0,793–0,842), 0,840 en 2024 (0,821–0,863) y 0,819 en 2025 (0,781–0,850); los intervalos se
solapan y la serie no es monótona, de modo que estos datos no sostienen que el poder de
discriminación de las variables socioeconómicas se reduzca de forma sistemática a medida que el
acceso se masifica (del 60,4 % de los hogares en 2022 al 71,3 % en 2025). Esos intervalos miden la
variabilidad por partición y no la incertidumbre muestral de la encuesta. Segundo, la
**jerarquía de los determinantes se mantiene estable**: el tamaño del hogar (β entre 1,17 y
1,30), el número de menores (β entre −0,80 y −0,99), el ingreso per cápita (β entre 0,52 y 0,74)
y la instrucción del jefe respecto a «Ninguno» (superior, β entre 0,72 y 0,92; media, entre 0,48
y 0,78; básica, entre 0,28 y 0,54) conservan su signo y orden de magnitud en las cuatro olas, lo
que respalda la robustez de los hallazgos de §4.5.2 frente al año concreto de medición.

La evolución descriptiva de la brecha por quintil ofrece una señal más directa de menor
estratificación que el AUC: la razón de acceso entre el quintil más rico (Q5) y el más pobre (Q1)
descendió de 2,01 en 2022 a 1,66 en 2025, pues el quintil más pobre ganó 11,5 puntos
porcentuales de acceso en el período (de 39,3 % a 50,8 %) frente a 5,1 del más rico (de 79,2 % a
84,3 %). Es esta razón, y no la evolución del AUC, la que sustenta la lectura de que, aunque la
desigualdad persiste (§4.2.1), el peso de la condición socioeconómica en el acceso puede atenuarse
a medida que la conectividad se generaliza.

## 4.6 Perfiles territoriales de la brecha digital (profundización del OE2)

**Fuente de datos:** `/api/ml/clustering-provincias`; `inec_tic_provincias.csv`.

El análisis provincial de §4.2.5 ordenó las provincias en un ranking unidimensional. Esta
sección lo complementa con una **tipología multidimensional**: se agruparon las 24 provincias
mediante el algoritmo K-means (aprendizaje no supervisado) sobre cuatro rasgos estandarizados
de su perfil de brecha digital en 2025: el acceso total a internet del hogar, el acceso en el
área rural, la brecha interna urbano-rural y la variación del acceso total entre 2022 y 2025.
El número de grupos se seleccionó maximizando el coeficiente de silueta —una medida de la
calidad del agrupamiento— en el rango de 2 a 5, resultando óptimo k = 3 (silueta = 0,35). Cabe advertir que el agrupamiento emplea la estimación de 2025 de Pastaza, marcada como inestable según el criterio de §3.4; su efecto se evalúa más adelante.

El agrupamiento revela dos perfiles territoriales consolidados y un tercer grupo que depende de una estimación inestable (ver Tabla 16):

- **Conectividad alta** (10 provincias: Azuay, Cañar, Carchi, El Oro, Manabí, Pichincha,
  Tungurahua, Zamora Chinchipe, Sucumbíos y Santo Domingo de los Tsáchilas): acceso promedio
  de 78,0 %, con un área rural relativamente integrada (73,5 %) y, en consecuencia, una
  brecha urbano-rural interna reducida (6,9 pp). Es además el grupo que más avanzó en el
  período (+18,7 pp desde 2022).
- **Conectividad media con rezago rural** (13 provincias: Bolívar, Cotopaxi, Chimborazo,
  Esmeraldas, Guayas, Imbabura, Loja, Los Ríos, Morona Santiago, Napo, Galápagos, Orellana y
  Santa Elena): acceso promedio de 64,8 %, pero con un área rural claramente rezagada
  (52,6 %) y una brecha interna de 24,0 pp, más de tres veces la del primer grupo. Su avance
  (+15,6 pp) fue algo menor.
- **Perfil atípico por estimación inestable** (1 provincia: Pastaza): el algoritmo la aísla en un grupo propio por una estimación de 2025 con acceso de 20,3 %, área rural de 15,6 %, brecha interna de 56,3 pp y variación **negativa** (−2,8 pp desde 2022). Estos valores descansan en un solo sector censal, de siete hogares, que concentra el 61,6 % del peso de expansión provincial (§4.2.5); sin ese sector, la estimación provincial sería de 52,8 %. Guayas también registra una baja menor (−0,8 pp), pero pertenece al perfil intermedio por sus otros indicadores.

> **Tabla 16.** *Perfiles territoriales de brecha digital identificados por K-means
> (promedios por grupo, 2025).*

| Perfil | Provincias | Acceso total (%) | Acceso rural (%) | Brecha U-R (pp) | Variación 2022–2025 (pp) |
|---|---|---|---|---|---|
| Conectividad alta | 10 | 78,0 | 73,5 | 6,9 | +18,7 |
| Conectividad media / rezago rural | 13 | 64,8 | 52,6 | 24,0 | +15,6 |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | 20,3 | 15,6 | 56,3 | −2,8 |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC,
2025). K-means sobre rasgos estandarizados (k-means++, 10 inicializaciones); k = 3
seleccionado por coeficiente de silueta (0,35) frente a k = 2 (0,34), k = 4 (0,32) y k = 5
(0,33). Se excluyen las zonas no delimitadas. Pastaza se agrupa con una estimación marcada como inestable (§3.4); véase la verificación de sensibilidad en el texto.

Para valorar la dependencia del tercer grupo respecto de la estimación inestable, se repitió el agrupamiento sin Pastaza como verificación de sensibilidad, sin modificar los resultados reportados en la Tabla 16. Con 23 provincias, el criterio de silueta selecciona k = 2 (silueta = 0,42) y los dos grupos resultantes reproducen exactamente la composición de los perfiles de conectividad alta (10 provincias) y media (13 provincias). El tercer perfil existe, por tanto, únicamente por la estimación inestable de Pastaza y no constituye evidencia independiente de un rezago crítico; la provincia requiere una estimación mejor medida, por ejemplo con una submuestra mayor o con la consolidación de varios años. 

Dos implicaciones se desprenden de la tipología consolidada. La primera es que **la brecha relevante
dentro de la mayoría del territorio es la urbano-rural interna**: 13 de las 24 provincias
—incluida Guayas, la más poblada del país— pertenecen al perfil intermedio, cuyo problema característico no es el acceso urbano sino el
rezago de sus zonas rurales. La segunda es que la política pública no enfrenta un continuo homogéneo sino **dos problemas establecidos**: mantener y universalizar en el primer grupo y cerrar la brecha rural interna en el segundo; en Pastaza, en cambio, la decisión de intervenir debe esperar a una estimación mejor medida, pues su perfil propio no se sostiene al excluir el sector que concentra su peso. Esta tipología, visualizada como mapa
coroplético en la página *Modelo IA* del sistema, ofrece un criterio de focalización
directamente accionable que el promedio nacional oculta.

> **Figura 9.** *Mapa de los perfiles territoriales de brecha digital identificados por
> K-means (2025).* *Nota. Elaboración propia a partir de la re-agregación de microdatos
> ENEMDU-TIC (INEC, 2025b); límites provinciales de geoBoundaries.*

![Figura 9. Mapa de los perfiles territoriales de brecha digital identificados por K-means](figuras/figura6_clusters.png)

## 4.7 La brecha emergente: la asequibilidad del acceso a la inteligencia artificial

Los resultados anteriores caracterizaron la brecha digital ecuatoriana en su dimensión de
acceso a internet y equipamiento. No obstante, la evolución tecnológica reciente introduce una
nueva pregunta sobre desigualdad: quién puede usar las herramientas de inteligencia artificial
(IA) generativa y bajo qué condiciones. En el marco de los niveles de la brecha digital (van
Dijk, 2020), el precio de las funciones de pago puede ser una barrera material. También existen
modalidades gratuitas, por lo que el precio de una suscripción no mide el acceso total a la IA.

Para dimensionar esta barrera se realizó un análisis de asequibilidad por escenarios. A
diferencia de las secciones previas, este análisis no mide el uso observado de IA —variable no
disponible en la ENEMDU—, sino la carga económica que representaría su adopción. Se utilizó el
ingreso per cápita mensual real de los hogares (microdatos ENEMDU-TIC de julio de 2025,
n = 8 526 hogares, ponderado por el factor de expansión) y se contrastó con el costo de una
suscripción mensual a un servicio de IA generativa en dos escenarios de precio: 20 USD,
correspondiente al plan individual de referencia ChatGPT Plus (OpenAI, 2026), y 5 USD, como
escenario hipotético de plan reducido. La meta del 2 % de la Comisión de Banda Ancha corresponde
al precio de un servicio de banda ancha de nivel básico como proporción del ingreso nacional bruto
per cápita; no define la asequibilidad de una suscripción de IA según el ingreso de cada quintil
(Broadband Commission for Sustainable Development, 2018).

> **Tabla 17.** *Costo de una suscripción de IA como proporción del ingreso per cápita mensual,
> por quintil de ingreso (Ecuador, 2025).*

| Quintil de ingreso | Ingreso per cápita (USD/mes) | IA a 20 USD/mes (% del ingreso) | IA a 5 USD/mes (% del ingreso) |
|---|---|---|---|
| Q1 (más pobre) | 68,3 | 29,3 | 7,3 |
| Q2 | 131,0 | 15,3 | 3,8 |
| Q3 | 192,6 | 10,4 | 2,6 |
| Q4 | 291,7 | 6,9 | 1,7 |
| Q5 (más rico) | 683,5 | 2,9 | 0,7 |

*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC de julio de 2025 (ingreso per
cápita ponderado por el factor de expansión). Los precios de la IA constituyen supuestos de
escenario, no valores observados.

El ejercicio muestra una diferencia de carga relativa cercana a diez a uno: para el quintil más pobre,
una suscripción de 20 USD mensuales equivale al 29,3 % de su ingreso per cápita, frente al
2,9 % del quintil más rico. En el escenario de 5 USD, las proporciones serían 7,3 % y 0,7 %,
respectivamente. Estos cocientes comparan un precio individual con el ingreso per cápita medio
de cada quintil; no permiten afirmar qué proporción de hogares podría pagar el servicio ni
establecer un umbral oficial de asequibilidad para la IA.

El modelo de §4.5 identifica asociaciones entre ingreso, educación, residencia y acceso a
internet. Es plausible que esas condiciones influyan también en la contratación de servicios
de IA de pago, pero la ENEMDU no pregunta por uso ni gasto en IA. Estos datos no permiten
identificar hogares con ambas formas de exclusión ni cuantificar una eventual doble exclusión.

**Posición del Ecuador frente a sus vecinos andinos.** La literatura reciente permite situar el
caso ecuatoriano, con la advertencia de que ninguna de sus fuentes es una encuesta de hogares. El
informe de difusión de la IA del *AI Economy Institute* de Microsoft (Microsoft AI Economy
Institute, 2026) se basa en telemetría agregada y anónima de la propia empresa, ajustada por la
cuota de mercado de sistemas operativos y dispositivos, la penetración de internet y la población;
no mide a los hogares ni permite distinguir ingreso o educación. Según ese informe, la proporción
de la población que usó IA generativa en el segundo semestre de 2025 fue de 22,0 % en Colombia,
17,7 % en Ecuador, 14,7 % en Perú y 11,6 % en Bolivia. El Índice Latinoamericano de Inteligencia
Artificial (ILIA) 2025 (Soto et al., 2025), elaborado por la CEPAL y el Centro Nacional de
Inteligencia Artificial (CENIA) para 19 países, asigna al Ecuador 40,68 puntos y el décimo lugar,
por debajo de Colombia (55,84; cuarto lugar) y de Perú (51,93; séptimo lugar) y por encima de
Bolivia (26,06; decimoctavo lugar) (Tabla 18). El comunicado de presentación de la edición 2026
(Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe,
2026) informa que el Ecuador subió a 51,8 puntos (noveno lugar), frente a 56,8 de Colombia y 52,7
de Perú; esta cifra proviene del comunicado y no se contrastó con el documento oficial de esa
edición.

> **Tabla 18.** *Posición del Ecuador frente a sus vecinos andinos en difusión y preparación para la
> inteligencia artificial.*

| País | Población que usó IA generativa, 2.º semestre de 2025 (%) | ILIA 2025: puntaje (posición entre 19 países) |
|---|---|---|
| Colombia | 22,0 | 55,84 (4.º) |
| Ecuador | 17,7 | 40,68 (10.º) |
| Perú | 14,7 | 51,93 (7.º) |
| Bolivia | 11,6 | 26,06 (18.º) |

*Nota.* Elaboración propia a partir de Microsoft AI Economy Institute (2026) y Soto et al. (2025).
La primera columna se basa en telemetría de Microsoft, no en una encuesta de hogares; el ILIA es un
índice compuesto de factores habilitantes, investigación y adopción.

**La brecha de acceso como condición previa de una brecha de IA.** Las dos fuentes sitúan al Ecuador
en una posición intermedia entre sus vecinos y por debajo de Colombia, pero no explican por qué. Lo
que los datos de esta tesis aportan es la condición previa: un hogar sin conexión no puede utilizar
servicios de IA generativa en línea, de modo que las brechas de acceso documentadas en §4.2 —33,5 pp
entre quintiles, 28,9 pp entre la población indígena y la mestiza y 17,9 pp entre el área urbana y
la rural— acotan desde el inicio quién puede usar la IA. Gmyrek et al. (2024) llegan a una
conclusión análoga con datos laborales de América Latina, incluido el Ecuador: casi la mitad de los
puestos que podrían beneficiarse de la complementariedad con la IA generativa se ven limitados por
la falta de uso de tecnologías digitales, un efecto más marcado en los países más pobres, de modo
que la brecha digital funciona como un cuello de botella para los beneficios potenciales de la IA.
Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide el uso de IA según
el ingreso o la educación de los hogares en los países andinos, lo que impide verificar
empíricamente esa doble exclusión; los datos de acceso aquí presentados pueden servir de base para
ese diseño (§5.4).

Este análisis es prospectivo y de escenario, y no responde a ninguno de los objetivos específicos
del estudio: proyecta sus hallazgos hacia una desigualdad emergente. Sus resultados dependen de
supuestos de precio que pueden variar —la tendencia a la baja de los costos podría atenuar la
brecha— y comparan el costo de una suscripción individual con el ingreso per cápita del hogar.
La distribución del ingreso permite mostrar cuánto pesaría esa suscripción bajo los supuestos
elegidos; la existencia y magnitud de una brecha de uso de IA quedan como preguntas empíricas
abiertas. Por su carácter exploratorio,
esta proyección no se incorpora a la discusión por objetivos de §4.9 y se retoma entre las líneas
de investigación futura (§5.4).

## 4.8 Descomposición de la brecha: características de los hogares frente a factores no observados

**Fuente de datos:** `ml_hogares_tic.csv`; `descomposicion_fairlie.csv`; `descomposicion_fairlie_contribuciones.csv`.

Los modelos de §4.5 muestran que el ingreso, la educación y otras características del hogar se asocian con el acceso a internet, pero no responden cuánto de la *diferencia* de acceso entre dos grupos corresponde a que sus hogares son distintos en esas características y cuánto persiste una vez que se las iguala. Esta sección aborda esa pregunta con una descomposición no lineal de Fairlie (2005), extensión de la descomposición de Blinder (1973) y Oaxaca (1973) a resultados binarios. La brecha entre un grupo de mayor acceso (A) y uno de referencia (B) se separa en una parte **explicada**, atribuible a diferencias en las características observadas, y una parte **no explicada**, que agrupa la oferta territorial, la infraestructura, los precios, las diferencias en los coeficientes y los factores no observados. Se comparan dos contrastes: urbano frente a rural y quintil 5 frente a quintil 1 de ingreso per cápita, en cada ola 2022–2025 y en la muestra agrupada con efectos fijos de año (n = 34 766 hogares). El procedimiento se describe en §3.6.3.

Los resultados responden a la pregunta de si la brecha se debe principalmente a las características socioeconómicas de los hogares o a algo que estas no explican, y la respuesta depende del contraste (Tabla 19). Entre quintiles extremos de ingreso, las características observadas dan cuenta de casi toda la brecha: en la muestra agrupada, 36,7 pp de 37,3 pp (98 %; IC 95 %: 95–102 %), y el componente no explicado no se distingue de cero en ninguna ola, salvo un valor pequeño en 2022 (2,9 pp). Este resultado es en buena medida mecánico, porque el ingreso per cápita es la variable que define los quintiles: el grupo de ingreso aporta 26,4 pp (71 % de la brecha agrupada), la educación del jefe 6,0 pp (16 %) y las variables laborales 4,7 pp (12 %). El contraste urbano-rural, en cambio, deja un componente no explicado material y significativo: en la muestra agrupada, 15,0 pp de 24,9 pp (60 %; IC 95 %: 54–67 %) se asocian con diferencias en las características de los hogares, y 9,9 pp (IC 95 %: 7,4–12,4 pp) permanecen sin explicar. Esa parte residual es mayor en 2022 (15,4 pp) y menor en 2025 (6,1 pp; IC 95 %: 1,1–10,6 pp), en línea con el cierre de la brecha urbano-rural documentado en §4.1.2, aunque los intervalos de las olas individuales se solapan y no permiten afirmar que la reducción sea estadísticamente distinta entre años.

> **Tabla 19.** *Descomposición de Fairlie de la brecha de acceso a internet del hogar (puntos
> porcentuales y porcentaje de la brecha), 2022–2025.*

| Contraste | Muestra | Brecha total (pp) | Explicada (pp) [IC 95 %] | Explicada (% de la brecha) [IC 95 %] | No explicada (pp) [IC 95 %] |
|---|---|---|---|---|---|
| Urbano frente a rural | 2022 | 32,0 | 16,6 [13,7; 19,9] | 52 [43; 63] | 15,4 [10,8; 20,2] |
| Urbano frente a rural | 2023 | 25,0 | 15,5 [11,6; 20,0] | 62 [52; 74] | 9,5 [5,7; 13,4] |
| Urbano frente a rural | 2024 | 25,2 | 15,9 [11,9; 21,2] | 63 [54; 81] | 9,2 [3,6; 13,6] |
| Urbano frente a rural | 2025 | 17,7 | 11,6 [6,8; 17,7] | 66 [51; 90] | 6,1 [1,1; 10,6] |
| Urbano frente a rural | Agrupado | 24,9 | 15,0 [12,9; 17,4] | 60 [54; 67] | 9,9 [7,4; 12,4] |
| Quintil 5 frente a quintil 1 | 2022 | 39,9 | 36,9 [30,8; 43,9] | 93 [88; 98] | 2,9 [0,8; 4,7] |
| Quintil 5 frente a quintil 1 | 2023 | 35,8 | 36,0 [27,0; 47,9] | 101 [93; 107] | −0,2 [−2,4; 2,4] |
| Quintil 5 frente a quintil 1 | 2024 | 40,3 | 42,0 [31,0; 53,2] | 104 [100; 109] | −1,7 [−3,1; 0,1] |
| Quintil 5 frente a quintil 1 | 2025 | 33,4 | 32,4 [21,5; 45,6] | 97 [90; 104] | 1,0 [−1,1; 3,4] |
| Quintil 5 frente a quintil 1 | Agrupado | 37,3 | 36,7 [31,6; 41,9] | 98 [95; 102] | 0,6 [−0,7; 1,9] |
*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b), ponderados por el factor de expansión. Descomposición no lineal de Fairlie (2005) con coeficientes logit agrupados (con indicador de grupo en el contraste urbano-rural y sin él en el de quintiles; véase el texto), promedio de 1 000 ordenamientos aleatorios de las variables. Intervalos de confianza percentil del 95 % por *bootstrap* de 1 000 réplicas por conglomerados (sector = ciudad + conglomerado). El quintil se construye por año con el ingreso per cápita del hogar ponderado; el acceso resultante en julio de 2025 (Q1 = 50,8 %; Q5 = 84,3 %) coincide con las cifras publicadas por el INEC (Tabla 2). Variables explicativas: logaritmo del ingreso per cápita, nivel de instrucción, edad (y su cuadrado), sexo, ocupación y afiliación a seguro del jefe, tamaño del hogar, número de menores, presencia de estudiantes y tenencia de la vivienda; no se incluyen el área ni la provincia.

> **Figura 10.** *Descomposición de la brecha de acceso a internet del hogar: contribución de cada grupo de variables y componente no explicado, por contraste y año.* *Nota. Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).*

![Figura 10. Descomposición de la brecha de acceso a internet del hogar por grupo de variables](figuras/figura_fairlie.png)

Dentro del contraste urbano-rural, la parte explicada de la muestra agrupada se reparte entre el ingreso (6,7 pp; 27 % de la brecha), la educación del jefe (3,8 pp; 15 %) y las variables demográficas del hogar (4,4 pp; 18 %), mientras que las variables laborales (0,6 pp) y la tenencia de la vivienda (−0,7 pp) contribuyen poco (Figura 10). Es decir, el rezago de los hogares rurales se asocia con menores ingresos y menor educación del jefe, pero también con una composición distinta del hogar, y no con una sola característica. La contribución demográfica suma contribuciones de signo opuesto (por ejemplo, número de menores y tamaño del hogar), que se compensan en parte, por lo que conviene leerla como un conjunto y no por variable.

El componente no explicado no debe interpretarse como discriminación ni como efecto causal del territorio. Reúne todo lo que las variables incluidas no capturan: disponibilidad y calidad de la oferta de conectividad (cobertura de redes, infraestructura), precios y competencia entre proveedores, factores no medidos del hogar (por ejemplo, habilidades digitales o preferencias) y diferencias en cómo las mismas características se asocian con el acceso en cada grupo. Con los datos disponibles no es posible repartir ese residuo entre esas explicaciones; lo que la descomposición muestra es que, en el contraste urbano-rural, una parte considerable de la brecha persiste entre hogares con características observadas comparables, lo que es compatible con un papel de la oferta territorial, pero no lo demuestra. Esta lectura es coherente con la tipología de §4.6, que muestra un rezago rural interno en 13 de las 24 provincias.

Se evaluó la sensibilidad de estos resultados en tres frentes (estimaciones puntuales de la muestra agrupada; detalle por ola en `descomposicion_fairlie.csv`). Primero, el reparto entre grupos depende del orden de sustitución de las variables, no así la parte explicada total: con órdenes de grupos aleatorio, fijo e inverso, el ingreso aporta entre 7,4 y 7,8 pp en el contraste urbano-rural y entre 28,1 y 32,5 pp entre quintiles, y el resto de los grupos varía en magnitud pero no en signo. Segundo, al excluir las cuatro estimaciones provincia-año marcadas como inestables en §3.4 (554 hogares), la parte explicada del contraste urbano-rural pasa de 60 % a 63 % y la del contraste entre quintiles de 98 % a 97 %. Tercero, la elección de los coeficientes importa más: con los coeficientes del grupo de referencia (B) la parte explicada urbano-rural es de 64 % y la de quintiles de 97 %, y con los del grupo de mayor acceso (A) baja a 48 % y 66 %, respectivamente, porque las características se asocian de forma distinta con el acceso en cada grupo; en el contraste entre quintiles, la especificación con indicador de grupo, casi colineal con el ingreso por construcción, reduce la parte explicada a 90 %, y por ello no se adopta como principal. Como validación, la descomposición lineal de Oaxaca-Blinder (modelo de probabilidad lineal) con la misma especificación arroja una parte explicada de 54 % en el contraste urbano-rural y de 98 % entre quintiles, de modo que coincide en dirección y magnitud con la versión no lineal. En conjunto, la conclusión cualitativa —parte explicada predominante entre quintiles y un residuo no despreciable entre áreas— se mantiene en todas las especificaciones, aunque la magnitud exacta del residuo urbano-rural, entre 35 % y 52 % de la brecha agrupada según los coeficientes empleados, depende de la especificación.

## 4.9 Discusión de los resultados

Esta sección interpreta los resultados anteriores —y la propuesta tecnológica del Capítulo III— a
la luz del marco teórico y los antecedentes del Capítulo II. La discusión se organiza por objetivo
específico, y las limitaciones que condicionan cada lectura se recogen en §5.2. El argumento
general que recorre el capítulo es que los hallazgos empíricos del caso ecuatoriano son
compatibles, con matices, con el modelo teórico según el cual la brecha digital está estrechamente
asociada a desigualdades socioeconómicas estructurales. La descomposición de §4.8 introduce un
matiz central: la brecha de acceso entre grupos de ingreso es, en términos estadísticos, casi por
completo una diferencia en las características de los hogares, mientras que alrededor del 40 % de
la brecha urbano-rural persiste entre hogares con características observadas comparables.

### 4.9.1 Sobre la evolución histórica (OE1)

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

### 4.9.2 Sobre el diagnóstico actual (OE2)

El diagnóstico de 2025 muestra que la brecha digital ecuatoriana se asocia con desigualdades
socioeconómicas, en línea con el marco de Hilbert (2011) y la evidencia regional de la CEPAL
(2018, 2025). Las brechas por quintil de ingreso (33,5 pp en acceso de hogares), por área
(17,9 pp) y por etnia (28,9 pp entre población indígena y mestiza) son del mismo orden que los
patrones que la CEPAL documenta para la región, pero no coinciden con ellos en magnitud: la CEPAL
(2018) reportaba brechas por quintil de hasta 20 pp en algunos países y brechas urbano-rurales de
27 pp en promedio, y la CEPAL (2025b) brechas por ingreso y por área superiores a 30 pp. La brecha
urbano-rural ecuatoriana de 2025 es menor que el promedio regional de 2018, y la brecha por
quintil es mayor que la de 20 pp de aquella edición; esas diferencias reflejan años, indicadores y
definiciones distintos y no permiten una comparación directa. El perfil del excluido
digital identificado en §4.2.4 —rural, del quintil más pobre, indígena y con bajo nivel de
instrucción— es coherente con el hallazgo de Botello-Peñaloza (2015) para los
hogares ecuatorianos de 2013, lo que sugiere que, pese al fuerte aumento del acceso en una
década, la *estructura* de la exclusión se ha mantenido, aunque ambos estudios usan indicadores
y unidades de análisis distintos. La preeminencia del nivel
educativo como eje de mayor desigualdad (hasta 61,3 pp en el uso individual) refuerza el papel
del capital humano que Chinn y Fairlie (2007) sitúan entre los principales determinantes.

Tres fuentes adicionales matizan la fiabilidad y el alcance de este diagnóstico. Las cifras
nacionales de acceso de 2025 coinciden con las de Cervantes Díaz y Morales Caluña (2026), que
emplean el mismo módulo de la encuesta; es una confirmación de consistencia de la fuente y no una
validación independiente, y su análisis no incorpora el ingreso, la etnia ni la provincia, ejes
en los que esta tesis aporta. En el plano provincial, el Censo 2022 (§4.2.6) respalda la
plausibilidad del criterio de inestabilidad, aunque no lo valida por completo. Por último, Estacio
Corozo (2026) documenta, con registros administrativos de suscripciones de internet fijo, que las
24 provincias crecieron entre junio de 2024 y junio de 2025 y que Guayas y Pichincha concentran
más de la mitad del total provincial: es evidencia convergente de desigualdad territorial en la
oferta, aunque mide suscripciones y no el acceso de los hogares.

La dimensión provincial (§4.2.5) amplía la literatura previa, que rara vez desciende a este
nivel de desagregación para el Ecuador: la brecha territorial de 30,9 pp entre Azuay y Napo, las provincias extremas con estimación estable en 2025, y la volatilidad de las estimaciones de las provincias amazónicas (§4.2.5) matizan el optimismo de la mejora nacional y muestran que el crecimiento agregado puede coexistir con rezagos territoriales persistentes. La tipología territorial obtenida por aprendizaje no supervisado (§4.6) precisa
este diagnóstico: las 24 provincias no forman un continuo homogéneo sino dos perfiles consolidados —conectividad alta con área rural integrada y conectividad media con rezago rural marcado— y un caso atípico, Pastaza, cuyo perfil de rezago depende de una estimación inestable y desaparece al excluirla (§4.6).
Este hallazgo dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no
se reduce a la dicotomía urbano-rural: en efecto, el rasgo que separa a los dos grupos
mayoritarios no es su nivel de acceso urbano —relativamente alto en ambos— sino la integración
o el abandono de sus zonas rurales internas, lo que desplaza el foco de la política desde el
promedio provincial hacia la brecha *dentro* de cada provincia. Finalmente, la posición
rezagada del Ecuador frente a la región (§4.2.7) es consistente con la brecha global descrita
por Norris (2001) y con el diagnóstico del Banco Mundial (2024).

### 4.9.3 Sobre la relación socioeconómica (OE3)

El contraste de hipótesis (§4.3) ofrece un respaldo parcial al modelo teórico de determinantes. En
niveles, la fuerte correlación del uso de internet con el PIB per cápita (*r* = 0,93) y con la
pobreza (*r* = −0,71), y la significancia global del modelo de regresión (R² = 0,86), son
coherentes con Chinn y Fairlie (2007) —para quienes el ingreso es el determinante principal— y con
Botello-Peñaloza (2015). Esa asociación, sin embargo, no resiste el control de la tendencia (el
*p* del PIB per cápita pasa a 0,883) ni las primeras diferencias (§4.3.2), de modo que es
compatible con una tendencia común de series que crecen en el tiempo y no se distingue de ella. El
peso del argumento recae, por ello, en la evidencia transversal a nivel de hogar (§4.5 y §4.8). En
el plano agregado, dos resultados exigen además una lectura cuidadosa. Primero, la pérdida de significancia de la pobreza en el modelo multivariado, pese
a su fuerte correlación bivariada, se explica por la elevada multicolinealidad entre los
predictores (por ejemplo, pobreza y urbanización con *r* = −0,96), un problema metodológico
conocido en este tipo de modelos. Segundo, el signo negativo y significativo del gasto en
educación contradice la expectativa teórica; antes que interpretarlo como un efecto sustantivo
—lo que carecería de respaldo teórico—, se interpreta como un resultado inestable derivado
de la multicolinealidad y de la serie corta, máxime cuando el análisis bivariado no halla
asociación significativa y su signo se invierte al controlar la tendencia (Tabla 9). Reportar este
resultado, en lugar de omitirlo, evita ajustar la hipótesis a los datos y es coherente con la
advertencia, recurrente en la literatura, de no confundir asociación con causalidad.

El modelo predictivo a nivel de hogar (§4.5) aporta una perspectiva complementaria a la
serie agregada: trabaja con 8 526 hogares de la ola de 2025 (y 34 766 en el conjunto
2022–2025), aunque sus predictores también pueden estar correlacionados. Un AUC cercano a
0,80 indica capacidad de discriminación en la partición de prueba con variables
socioeconómicas; no constituye por sí mismo una prueba independiente de la hipótesis
estadística sobre la serie agregada. Ingreso, instrucción del jefe de hogar y composición
figuran entre los predictores destacados, en línea con los factores estudiados por
Botello-Peñaloza (2015) en microdatos de 2013 y por Chinn y Fairlie (2007) entre países.
Esa coincidencia no demuestra estabilidad de los efectos durante una década. La regresión
logística y el bosque aleatorio obtienen AUC similares (0,795 y 0,797); esa similitud tampoco
permite descartar interacciones o relaciones no lineales. Finalmente, el AUC
medio en 30 particiones por ola (0,844; 0,818; 0,840 y 0,819) no muestra una caída monótona entre
2022 y 2025, por lo que la evolución del AUC no se usa para sostener una menor estratificación del
acceso; la señal descriptiva disponible es el estrechamiento de la razón Q5/Q1 (de 2,01 a 1,66).

La descomposición de Fairlie (§4.8) precisa qué significa que los factores socioeconómicos se
asocien con el acceso. Entre los quintiles extremos de ingreso, las características observadas de
los hogares dan cuenta de casi toda la diferencia (98 % de 37,3 pp; IC 95 %: 95–102 %); este
resultado es en buena medida mecánico, porque el ingreso define los quintiles y aporta por sí solo
26,4 pp (71 %), pero la educación del jefe (6,0 pp) y las variables laborales (4,7 pp; 12 %)
también contribuyen. La brecha por ingreso es, por tanto, en términos estadísticos, una brecha de
características de los hogares. Entre áreas, en cambio, solo el 60 % de la brecha agrupada se
asocia con diferencias de esas características (15,0 de 24,9 pp) y 9,9 pp (IC 95 %: 7,4–12,4 pp),
alrededor del 40 %, permanecen sin explicar (entre 35 % y 52 % según los coeficientes empleados).
Ello es compatible con un papel de la oferta territorial y de la infraestructura —en línea con la
advertencia de Vicente y López (2011) de que la brecha regional no se reduce a la ruralidad ni al
ingreso, y con las brechas por área superiores a 30 pp que documenta la CEPAL (2025b)—, pero no lo
demuestra: el residuo reúne también precios, factores no observados y diferencias de coeficientes,
y sin datos de cobertura de red (por ejemplo, de la ARCOTEL a nivel de sector censal) no puede
repartirse. Las implicaciones de política son por ello condicionales: las medidas sobre la demanda
(ingreso, educación) se asocian con la brecha entre quintiles, y las medidas sobre la oferta en
las zonas rurales serían pertinentes para la parte urbano-rural no explicada, cuya contribución
relativa requiere información adicional.

En el contexto regional, la brecha urbano-rural del Ecuador en 2022 (32,1 pp) resulta menor que la de
Colombia, Perú y Bolivia con indicadores armonizados por la CEPAL (2025a), según la Tabla 6. Ello sugiere
que el componente urbano-rural no explicado (alrededor del 40 %) se presenta en un país cuya
brecha urbano-rural no destaca entre las más amplias de la subregión, pero no permite atribuirlo a la oferta ni
saber si los vecinos presentan un residuo menor o mayor, porque la descomposición de Fairlie solo se
estimó para el Ecuador y las encuestas nacionales difieren en diseño y definición de zona.

### 4.9.4 Sobre las proyecciones (OE4)

Las proyecciones (§4.4) sugieren que, de mantenerse las tendencias, el uso de internet
superaría el 95 % y el acceso de los hogares se ubicaría entre 89,0 % y 94,5 % hacia 2030, según
el método (94,5 % en el escenario tendencial, que depende de la elección de la segunda
diferencia; §4.4.1). Estos escenarios son
plausibles a la luz de la trayectoria histórica y de la experiencia regional, pero deben
leerse como extrapolaciones condicionales, no como pronósticos deterministas. El hallazgo más
relevante para la política es que el horizonte de cierre de la brecha urbano-rural es lejano e
incierto (estimación hacia 2081, no significativa): la brecha no se cerraría por la mera
continuación de la tendencia. Este resultado dialoga directamente con van Dijk (2020) y la
CEPAL (2018, 2025b), que insisten en que cerrar la brecha requiere intervención deliberada
—infraestructura, asequibilidad y habilidades— y no la sola difusión espontánea de la
tecnología. El aporte del componente prospectivo es traducir esa observación teórica en una
implicación de política verificable con los datos del país.

El contraste externo (§4.4.5) sitúa las extrapolaciones en dos contextos. La proyección
propia del PIB per cápita tiene la misma dirección que la del FMI, con una diferencia absoluta
promedio de 5,97 % en 2025–2030; la distancia creciente impide tratar esa coincidencia como
validación predictiva. Frente a las metas de conectividad de la UIT y la ONU, el indicador
general de uso individual del Banco Mundial superaría el 95 % en 2030, mientras que el acceso
de los hogares quedaría en 94,45 % y alcanzaría ese umbral hacia 2031. La comparación del uso
individual es orientativa porque la meta se refiere a personas de 15 años o más. Además, la
diferencia entre uso individual y acceso del hogar no identifica por sí sola la tecnología de
conexión ni su causa territorial; ambas requieren datos adicionales.

### 4.9.5 Sobre el producto tecnológico del proyecto integrador

El sistema de analítica desarrollado cumple una función metodológica y aplicada: integra
fuentes oficiales dispersas, automatiza los cálculos principales y presenta los resultados en
un dashboard reproducible. Esto es coherente con la modalidad de proyecto integrador, en la que
la memoria escrita debe evidenciar no solo el diagnóstico del problema, sino también una
propuesta tecnológica vinculada con la formación profesional. En este caso, el producto no
pretende reemplazar los tabulados oficiales del INEC ni los indicadores del Banco Mundial; su
aporte consiste en articularlos en un flujo común de descarga, limpieza, análisis, predicción y
visualización. El efecto práctico de ese flujo, en términos de la discusión anterior, es que
ninguna cifra de este capítulo queda sin respaldo verificable: la cadena de trazabilidad descrita
en §3.10 permite rehacer cualquiera de ellas y comprobar si coincide.

La principal fortaleza del producto es su reproducibilidad. Frente a una problemática cuyos
datos suelen estar dispersos en portales, archivos ZIP, hojas de cálculo y formatos
heterogéneos, la API y el dashboard permiten consultar los hallazgos sin repetir manualmente el
proceso de integración. El tablero incluye, además, un simulador de hogar sobre la regresión logística (página *Modelo IA*),
que devuelve la probabilidad predicha de acceso de un hogar hipotético; es una herramienta
ilustrativa de las asociaciones del modelo, sujeta a su desempeño moderado (AUC cercano a 0,80), y
no un instrumento de decisión sobre hogares individuales. Su límite, en cambio, es que se trata de una herramienta analítica de
apoyo a la investigación y no de una plataforma institucional en producción; por ello no
incluye autenticación, gestión multiusuario ni actualización automática programada. Esta
delimitación es adecuada para el alcance del estudio, pero marca una línea clara para trabajos
futuros orientados a despliegue institucional.

---

> **Verificación de trazabilidad:** cada §4.x responde a su objetivo específico (OE1–OE4)
> y alimenta su conclusión (C1–C4); §4.2.6 contrasta las estimaciones provinciales del OE2 con el
> Censo 2022; §4.3 incluye las pruebas de robustez del contraste de hipótesis; §4.5 profundiza el
> OE3 a nivel de microdato; §4.6 profundiza la dimensión territorial del OE2; §4.7 constituye una
> proyección prospectiva complementaria, ajena a los objetivos específicos; y §4.8 (descomposición
> de Fairlie) contribuye a los OE2 y OE3 y se discute en §4.9.3. Toda cifra que aparezca en el
> resumen, en la discusión de §4.9 o en las conclusiones del Capítulo V debe aparecer primero en
> §4.1–§4.8, con su fuente.

> El resultado tecnológico del proyecto integrador —el sistema de analítica que produce,
> integra y visualiza los datos presentados en este capítulo— se elabora y valida como
> propuesta en el Capítulo III (§3.8–§3.12), donde se documenta su descripción, los
> recursos empleados, las etapas de desarrollo y su validación funcional (Anexo G).


---

<!-- origen: 05-capitulo5-conclusiones.md -->

# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El objetivo de caracterizar la evolución
histórica del acceso y la trayectoria de la brecha urbano-rural se cumplió sobre las series
2014–2025. El acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso de internet por
personas, de 45,6 % a 80,1 %, con pendientes de 3,80 y 3,06 pp por año y R² = 0,96 en ambos casos;
la tenencia de teléfono inteligente y la reducción del analfabetismo digital figuran entre los
indicadores más dinámicos del período. La brecha urbano-rural alcanzó en 2025 su mínimo
(17,9 pp en hogares y 16,8 pp en personas), pero su trayectoria fue irregular y su reducción no
constituye una tendencia lineal robusta (R² = 0,15; *p* = 0,236). Se concluye que el país avanzó
decididamente en el primer nivel de la brecha digital, sin que eso suponga todavía una
convergencia territorial consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** El objetivo de diagnosticar y desagregar la
brecha actual se cumplió sobre la ola de julio de 2025. La brecha sigue fuertemente asociada a
condiciones socioeconómicas: el acceso aumenta con el quintil de ingreso (33,5 pp entre Q1 y
Q5), es menor en el área rural (17,9 pp) y en la población indígena (28,9 pp respecto a la
mestiza), y su eje de mayor desigualdad es el nivel educativo, con hasta 61,3 pp. La desagregación
por sexo se comporta distinto del resto: la brecha es reducida y de sentido variable, favorable a
los hogares de jefatura masculina en el acceso del hogar (5,4 pp) pero favorable a las mujeres en
el uso individual de internet. El perfil del excluido digital corresponde a quienes acumulan
desventajas —hogares rurales, del quintil más pobre, indígenas y con bajo nivel de instrucción—.

En el plano regional, el Ecuador queda rezagado frente a sus pares en uso de internet: con 77,2 %
ocupa el último lugar entre los seis referentes del Banco Mundial (2026) en 2024, aunque se ubica
tercero en suscripciones de banda ancha fija. En el plano territorial, la brecha entre la provincia
más conectada (Azuay) y la menos conectada con estimación estable (Napo) alcanza 30,9 pp en 2025;
una estimación puntual que incluye a Pastaza llega a 66,0 pp, pero descansa en un solo sector
censal que concentra el 61,6 % de su peso de expansión (§4.2.5), y las submuestras provinciales
exigen cautela. El contraste con el Censo 2022 (§4.2.6) respalda que las estimaciones marcadas como
inestables están lejos del nivel censal y cerca del valor sin el sector dominante, aunque el
criterio de inestabilidad no explica todas las estimaciones bajas. La tipología territorial
construida por aprendizaje no supervisado identifica dos perfiles provinciales consolidados: diez
provincias de conectividad alta con área rural integrada y trece de conectividad media, cuyo
problema característico es el rezago de sus zonas rurales internas; Pastaza queda aislada como caso
atípico, pero su perfil depende de una estimación inestable y desaparece al excluirla. Se concluye
que el crecimiento agregado del acceso convive con desigualdades estructurales persistentes y que
la política pública no enfrenta un continuo homogéneo, sino dos problemas territoriales
establecidos (la brecha rural interna y la universalización del acceso) y un caso, Pastaza, que
requiere una mejor medición. La descomposición de Fairlie (§4.8) añade que la brecha entre
quintiles de ingreso (37,3 pp en la muestra agrupada) se asocia casi por completo (98 %) con
diferencias en las características observadas de los hogares, en buena parte de forma mecánica
porque el ingreso define los quintiles, mientras que de la brecha urbano-rural agrupada (24,9 pp)
solo el 60 % se asocia con esas características y 9,9 pp (IC 95 %: 7,4–12,4 pp), alrededor del
40 %, permanecen sin explicar; ese residuo es compatible con un papel de la oferta territorial y de
la infraestructura, pero los datos no permiten demostrarlo.

**C3 (cumplimiento del OE3 — relación socioeconómica).** El objetivo de determinar la relación
estadística se cumplió con un resultado más matizado del esperado. En la especificación en
niveles, el uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita
(*r* = 0,93) y negativa con la pobreza extrema (< 2,15 USD/día; *r* = −0,71), y el modelo de
regresión múltiple es globalmente significativo (R² = 0,86; *p* < 0,001), con el PIB per cápita como
único predictor individual significativo en el sentido esperado; la pobreza pierde significancia en
el modelo multivariado, el gasto en educación presenta un signo contrario al esperado y el
desempleo no se asocia de forma significativa con el uso de internet. Por ello **H0 se rechaza
solo en niveles**: con una tendencia lineal añadida el PIB per cápita deja de ser significativo
(*p* = 0,883) y en primeras diferencias ningún predictor lo es, de modo que la asociación agregada
es compatible con una tendencia común y no se distingue de ella. El respaldo a la hipótesis de
investigación en el plano agregado es, por tanto, parcial y débil, y la multicolinealidad, la
brevedad de la serie y la influencia del año 2000 limitan la interpretación de los coeficientes. El
modelo de aprendizaje automático a nivel de hogar aporta evidencia complementaria de corte
transversal, que no depende de una tendencia temporal: con variables exclusivamente
socioeconómicas —ingreso per cápita, instrucción del jefe de hogar y composición del hogar— los
clasificadores anticipan el acceso a internet de un hogar con un AUC cercano a 0,80, aunque su
ganancia en exactitud sobre la clase mayoritaria es modesta (unos 6 pp) y su especificidad es baja
(0,44), y los signos de los coeficientes del tamaño del hogar, el número de menores, el ingreso y
la instrucción del jefe se mantienen en las cuatro olas analizadas (2022–2025). Se concluye que
los factores socioeconómicos —en particular el ingreso y la educación— se asocian con el acceso
tecnológico, con mayor solidez en la evidencia de hogar que en la serie agregada, sin que eso
autorice a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** El objetivo de proyectar la evolución del acceso y estimar
el horizonte de cierre de la brecha se cumplió con un procedimiento evaluado retrospectivamente: el suavizado
exponencial doble de Holt como método central, la regresión lineal (OLS) y ARIMA como contrastes
independientes, y selección del método por serie según el menor MAPE en una validación
retrospectiva de dos años (§4.4.2). De mantenerse las tendencias, los indicadores de acceso
continuarían creciendo hacia 2030: el uso de internet por encima del 95 % y el acceso de los
hogares entre 89,0 % y 94,5 % según el método (94,5 % en el escenario tendencial, que depende de
la segunda diferencia del ARIMA seleccionado; con la diferenciación fijada por KPSS o con el hueco
de 2021 declarado, el ARIMA proyecta entre 89,8 % y 90,8 %). Como contraste externo, la trayectoria
propia del PIB per cápita mantiene la dirección del pronóstico del FMI, con una diferencia
absoluta promedio de 5,97 % que aumenta hacia 2030; esta comparación entre pronósticos no valida
su exactitud. Frente a las metas de conectividad universal de la UIT y la ONU, la serie del Banco
Mundial superaría el umbral numérico del 95 % en 2030, pero su población de referencia difiere de la
meta para personas de 15 años o más; el acceso de los hogares quedaría por debajo en todos los
métodos. El horizonte de cierre de la brecha urbano-rural, en cambio, resulta lejano e incierto,
porque la tendencia de reducción no es significativa y su extrapolación sitúa el cierre teórico muy
lejos de cualquier horizonte de planificación. Se concluye que la brecha territorial no se cerraría
por la sola continuación de la tendencia y que su cierre depende de intervenciones deliberadas de
política pública.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos se asocian
con el acceso a recursos tecnológicos en el Ecuador: el ingreso, la pobreza, el nivel educativo, el
área de residencia, la pertenencia étnica y la ubicación provincial se asocian de forma
consistente con quién accede y quién queda excluido, con mayor solidez en los datos de hogar que en
la serie agregada, donde la asociación en niveles no se distingue de una tendencia común. La
descomposición de Fairlie matiza la lectura puramente socioeconómica: la brecha entre quintiles de
ingreso es, en términos estadísticos, casi por completo una brecha de características de los
hogares (en buena medida mecánica), mientras que alrededor del 40 % de la brecha urbano-rural
permanece entre hogares con características observadas comparables, lo que es compatible con un
papel de la oferta territorial y de la infraestructura pero no está demostrado. El acceso creció de
forma notable en la última década, pero las desigualdades de fondo persisten, de modo que cerrar la
brecha parece exigir políticas focalizadas —sobre las condiciones socioeconómicas de los hogares y,
para la brecha rural, sobre la oferta— en los grupos y territorios más rezagados, y no la confianza
en una difusión espontánea de la tecnología. El sistema de analítica desarrollado aporta a esa
tarea un instrumento reproducible: integra fuentes oficiales hasta hoy dispersas y cubre las cuatro
dimensiones del estudio —histórica, actual, explicativa y prospectiva—, con un componente de
aprendizaje automático que modela el acceso a escala de hogar y tipifica los perfiles territoriales
de la brecha.

**Conclusión tecnológica del proyecto integrador.** El producto cumple la finalidad aplicada de la
modalidad: convierte un problema de análisis de información dispersa en un sistema funcional
formado por un *backend*, los servicios estadísticos y un tablero interactivo. La API y las siete
vistas del *frontend* permiten reproducir los resultados centrales de la tesis, verificar las
cifras y comunicar la brecha digital con mayor claridad a un público académico o técnico, con el
alcance que §3.12 precisa: las pruebas automatizadas acreditan que los servicios funcionan sobre
los datos reales, mientras que la coincidencia con las cifras del Capítulo IV se comprobó
consultando los *endpoints*. Se concluye que el artefacto no acompaña al documento desde fuera: es
la implementación del método de integración, análisis y visualización de datos que la tesis
propone.

## 5.2 Limitaciones del estudio

Los hallazgos deben interpretarse considerando las siguientes limitaciones:

- **Series cortas.** La serie TIC del INEC dispone de once observaciones anuales (2014–2025);
  los coeficientes de tendencia y los modelos de proyección son sensibles a valores atípicos y
  a la longitud de la serie, lo que amplía la incertidumbre, especialmente en el módulo
  prospectivo.
- **Diseño del módulo prospectivo.** La validación retrospectiva de §4.4.2 se apoya en una ventana
  de solo dos años, por lo que las diferencias de MAPE entre métodos próximos no deben leerse como
  una jerarquía definitiva; el orden del modelo ARIMA se elige por AIC entre cuatro candidatos con órdenes de
  diferenciación distintos (*d* = 1 y *d* = 2), cuyos AIC no son comparables, y la elección final
  entre métodos descansa en el MAPE fuera de muestra (§4.4.1); y los escenarios optimista y pesimista derivan del intervalo
  de predicción de la regresión lineal, de modo que no constituyen una distribución probabilística
  calibrada alrededor del método recomendado. Los cuatro métodos extrapolan la tendencia histórica
  y ninguno incorpora choques externos ni cambios de política.
- **Vacío y quiebre metodológico 2020–2021.** No existe dato TIC para 2021 y el período
  pandémico introduce un quiebre que obliga a interpretar con cautela las comparaciones que lo
  atraviesan; Holt y ARIMA tratan 2020 y 2022 como años consecutivos, y las pruebas de sensibilidad
  de §4.4.1 (2021 como dato faltante o interpolado) reducen la proyección de acceso de los hogares
  a 2030 a entre 89,4 % y 89,8 %.
- **Multicolinealidad en el modelo explicativo.** La alta correlación entre los factores
  socioeconómicos limita la interpretación de los coeficientes individuales de la regresión
  múltiple, como se discutió en §4.9.3.
- **Naturaleza observacional y secundaria de los datos.** Tanto el análisis agregado como el
  modelo de nivel de hogar se basan en datos observacionales oficiales; describen asociaciones,
  no efectos causales, y se asume el diseño muestral del INEC.
- **Alcance de la descomposición de Fairlie.** La descomposición de la brecha (§4.8) es
  asociacional y sensible a la especificación: el componente no explicado reúne oferta
  territorial, infraestructura, precios, diferencias de coeficientes y factores no observados, y
  su magnitud cambia según los coeficientes y el ordenamiento empleados.
- **Inferencia sin corrección por el diseño muestral complejo.** Las estimaciones puntuales se
  ponderan con el factor de expansión de la ENEMDU, pero la regresión logística de sklearn no
  produce errores estándar, está penalizada (L2) y sus coeficientes se interpretan como
  asociaciones, no como efectos; las métricas del modelo (AUC, exactitud) son descriptivas. Los
  intervalos de la descomposición de Fairlie provienen de un *bootstrap* por conglomerados que no
  respeta los estratos de la encuesta ni modela la correlación de un mismo sector entre años, por
  lo que podrían ser algo estrechos. Una inferencia con el diseño muestral exigiría un modelo
  lineal generalizado binomial con pesos y errores agrupados (o un paquete de encuestas).
- **Series agregadas con tendencia y observaciones influyentes.** Las asociaciones del análisis
  agregado (§4.3) se calculan entre series anuales que comparten una tendencia común, lo que
  expone los coeficientes al riesgo de correlación espuria (Granger & Newbold, 1974); por ello se
  añadieron un modelo con tendencia y un modelo en primeras diferencias, en los que la asociación
  del PIB per cápita no se sostiene (§4.3.2). No se corrigió la autocorrelación de los residuos, no
  se aplicaron pruebas formales de raíz unitaria a las series explicativas y la regresión múltiple
  se estima con 17 observaciones anuales, en las que el año 2000 es muy influyente, lo que limita
  la potencia estadística y la robustez de la inferencia.
- **Alcance del modelo de aprendizaje automático.** El modelo de hogar es de corte transversal
  repetido (no sigue a los mismos hogares en el tiempo), su capacidad discriminativa es
  moderada (AUC ≈ 0,80), su exactitud supera a la tasa sin información en solo unos 6 pp y su
  especificidad es baja (0,44): detecta a menos de la mitad de los hogares sin acceso con el umbral
  de 0,5. La partición de prueba es aleatoria (la validación agrupada por sector, que se informó
  para 2025, arroja un AUC similar) y la calibración es solo aproximada (diferencia absoluta media
  de 3,5 pp por decil). La tipología provincial, por su parte, agrupa solo
  24 unidades con una calidad de agrupamiento moderada (silueta = 0,35), por lo que debe
  leerse como un instrumento descriptivo de focalización y no como una clasificación definitiva; además, el perfil de Pastaza depende de una estimación inestable y desaparece al excluirla.
- **Estimaciones provinciales con submuestras pequeñas.** Las cifras por provincia, en especial el corte rural, se basan en muestras reducidas y conllevan mayor margen de error; además, en cuatro de las 96 estimaciones provincia-año un solo sector censal concentra más del 40 % del peso de expansión (§3.4), por lo que se marcan como inestables. Aun sin marca, las provincias con submuestras pequeñas siguen siendo ruidosas; por ejemplo, Napo en 2025 se estima con n = 131 hogares y Morona Santiago con n = 94.
- **Transición del marco muestral de la ENEMDU.** El INEC está migrando el marco muestral de la
  ENEMDU del censo de 2010 al censo de 2022, lo que podría afectar la comparabilidad futura de la
  serie (Sánchez Pazmiño, 2026). Además, las estimaciones provinciales de esta tesis no
  son un dominio de diseño de la encuesta (§3.4) y sus totales de peso no se mantienen estables
  entre olas.
- **Validación externa limitada.** La comparación con el Censo 2022 (§4.2.6) es de plausibilidad de
  nivel: difieren el momento de referencia y la definición (internet fijo frente a acceso a
  internet del hogar), y el criterio de inestabilidad no explica todas las estimaciones provinciales
  bajas. Las fuentes sobre IA de §4.7 provienen de telemetría de una empresa y de un índice
  compuesto, no de una encuesta de hogares, y no permiten desagregar por ingreso o educación.
- **Diferencias conceptuales entre fuentes.** La pobreza por línea nacional del INEC no es
  directamente comparable con la pobreza internacional del Banco Mundial ($2,15/día), y los
  indicadores del Banco Mundial presentan un rezago de uno a dos años respecto a los del INEC;
  por ello se usan como perspectivas complementarias y no como una serie única.
- **Alcance limitado al primer nivel de la brecha.** El estudio mide acceso y uso (primer
  nivel), pero no las habilidades ni los resultados del uso (segundo y tercer nivel; Hargittai,
  2002; van Dijk, 2020), que requerirían instrumentos distintos.
- **Alcance del producto tecnológico.** El dashboard fue desarrollado como artefacto de
  investigación reproducible, no como sistema institucional en producción. Por ello, su
  evaluación se limita a la consistencia funcional y analítica de sus vistas, endpoints y datos,
  sin incluir pruebas de carga, seguridad o adopción por usuarios finales.

Estas limitaciones no invalidan los hallazgos, pero delimitan su alcance y fundamentan las
líneas de investigación futura propuestas en §5.4.

## 5.3 Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en
conectividad en los grupos y territorios identificados como más excluidos: las zonas rurales,
los hogares del quintil de ingresos más bajo, la población indígena y, de forma prioritaria,
las provincias amazónicas y de la sierra central con mayor rezago (en particular Napo y Morona Santiago, rezagadas con estimaciones estables, y las demás provincias amazónicas; Pastaza requiere antes una estimación mejor medida). Dado que el nivel educativo es el principal eje de desigualdad, las
políticas de conectividad deben acompañarse de programas de alfabetización y competencias
digitales, abordando así no solo el primer nivel de la brecha, sino también el segundo. La
tipología territorial de §4.6 permite traducir esta recomendación en una **estrategia de
focalización diferenciada por perfil**, que se sintetiza en la Tabla 20: no todas las provincias
enfrentan el mismo problema, por lo que el mismo presupuesto rinde más si se asigna según el
perfil de cada territorio. La descomposición de §4.8 sugiere además distinguir el tipo de
medida: las asociadas con la demanda (ingreso, educación del jefe, composición del hogar) se
vinculan con la brecha entre quintiles, mientras que las medidas sobre la oferta en las zonas
rurales serían pertinentes para la parte urbano-rural que las características de los hogares no
explican; esta lectura es una hipótesis compatible con los datos, no un resultado demostrado, y su
evaluación requiere datos de cobertura de red. Las recomendaciones se formulan frente a la
Política Pública de Transformación Digital 2025-2030 (MINTEL, 2025), y los tabulados cantonales
del Censo 2022 (INEC, 2023) permiten afinar la focalización por cantón.

> **Tabla 20.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. Dentro del grupo, priorizar las provincias amazónicas con estimación estable (Napo, Morona Santiago y Orellana). |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | Estimación de 2025 inestable (un sector concentra el 61,6 % del peso); el acceso bajo y la brecha U-R de 56 pp no son concluyentes | Mejorar la medición antes de intervenir (ampliar la submuestra o consolidar varios años) y, mientras tanto, incluirla en la focalización de las provincias amazónicas. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La focalización por
perfil responde a diferencias observadas entre grupos; su costo-eficiencia debe
evaluarse antes de aplicarla.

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

## 5.4 Líneas de investigación futura

- Modelado causal de los determinantes del acceso (más allá de la correlación), aprovechando
  microdatos longitudinales y técnicas de inferencia apropiadas.
- Análisis territorial de mayor resolución (cantonal y parroquial) y de sus brechas internas.
- Incorporación de la calidad del servicio (velocidad, asequibilidad) y de las habilidades y
  usos digitales, para abordar el segundo y tercer nivel de la brecha.
- Medición del acceso efectivo a las herramientas de inteligencia artificial generativa. El
  análisis de escenarios de §4.7 muestra que una suscripción hipotética de 20 USD mensuales
  equivaldría al 29,3 % del ingreso per cápita medio del quintil más pobre y al 2,9 % del más
  rico. La ENEMDU no permite medir uso de IA ni establecer si ese costo impide su adopción;
  futuras encuestas deberían incluir preguntas sobre uso, modalidad gratuita o de pago y gasto.
  Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide el uso de IA según
  el ingreso o la educación de los hogares en los países andinos; los datos de acceso de este
  trabajo pueden servir de base para ese diseño (Microsoft AI Economy Institute, 2026; Soto et al.,
  2025).
- Datos de oferta (cobertura de red por sector censal, precios, suscripciones de internet fijo de
  la ARCOTEL; Estacio Corozo, 2026) para repartir el residuo urbano-rural de la descomposición de
  Fairlie entre oferta, precios y factores no observados.
- Estimación en áreas pequeñas (modelos de Fay-Herriot o bayesianos; Fúquene-Patiño, 2025,
  preprint sin revisión por pares) para estabilizar las estimaciones provinciales y cantonales,
  junto con el uso de los tabulados cantonales del Censo 2022.
- Evaluación del impacto de las políticas públicas de conectividad sobre el cierre efectivo de
  las brechas identificadas.


---

<!-- origen: 06-referencias.md -->

# Referencias

Banco Mundial. (2024). *Economía digital para América Latina y el Caribe: Diagnóstico de país, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. https://data.worldbank.org/indicator

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Broadband Commission for Sustainable Development. (2018). *Advocacy target 2: Affordability* [Meta 2: asequibilidad]. International Telecommunication Union & UNESCO. https://www.broadbandcommission.org/advocacy-targets/2-affordability/

Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe. (2026, 20 de octubre). *ILIA 2026: 4ta edición revela que América Latina y el Caribe se juegan su futuro en IA en la colaboración regional para datos, talento y cómputo* [Comunicado de prensa]. CENIA. https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/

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

OpenAI. (2026). *ChatGPT pricing* [plan Plus, 20 USD al mes]. Recuperado el 24 de septiembre de 2026, de https://openai.com/chatgpt/pricing/

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., & Duchesnay, É. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830. https://jmlr.org/papers/v12/pedregosa11a.html

Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8.ª ed.). McGraw-Hill Education. https://glencoe.mheducation.com/sites/0078022126/information_center_view0/table_of_contents.html

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Runfola, D., Anderson, A., Baier, H., Crittenden, M., Dowker, E., Fuhrig, S., Goodman, S., Grimsley, G., Layko, R., Melville, G., Mulder, M., Oberman, R., Panganiban, J., Peck, A., Seitz, L., Shea, S., Slevin, H., Youngerman, R., & Hobbs, L. (2020). geoBoundaries: A global database of political administrative boundaries. *PLOS ONE, 15*(4), Article e0231866. https://doi.org/10.1371/journal.pone.0231866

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


---

<!-- origen: 07-anexos.md -->

# Anexos

- **Anexo A — Diccionario de variables.** Ver `data/metadata/diccionario_variables.md`.
- **Anexo B — Proceso de recolección de datos y logs de reproducibilidad.** Ver
  `data/metadata/PROCESO_RECOLECCION.md` y `data/logs/`.
- **Anexo C — Proceso de limpieza y transformación.** Ver `data/metadata/PROCESO_LIMPIEZA.md`.
- **Anexo D — Metodología de los módulos de proyección y de aprendizaje automático.** Ver
  `data/metadata/METODOLOGIA_PREDICCION.md` y `data/metadata/METODOLOGIA_ML.md`.
- **Anexo E — Arquitectura del sistema de analítica.** Ver `data/metadata/ARQUITECTURA.md`.
- **Anexo F — Tablas extensas de resultados.** Ver la Tabla F1 a continuación. Fuente
  reproducible: `data/processed/inec_tic_provincias.csv` y endpoint
  `GET /api/analisis/brecha-provincia`.
- **Anexo G — Capturas del dashboard.** Figuras de las 7 páginas analíticas del sistema en
  ejecución (`frontend`, backend en `http://127.0.0.1:8000`), capturadas el 2 y el 5 de julio
  de 2026. Estas capturas sustentan las Figuras 2 a 10 del Capítulo IV y muestran los mismos
  valores citados en el cuerpo del documento (p. ej. r = 0,927 en Correlaciones; R² = 0,862 en
  Proyecciones; AUC = 0,795 en Modelo IA).

---

## Anexo F — Acceso a internet en el hogar por provincia (2025)

> **Tabla F1.** *Ranking completo de las 24 provincias por acceso a internet en el hogar,
> con desagregación urbano-rural (julio de 2025).*

| # | Provincia | Total (%) | Urbana (%) | Rural (%) | Brecha U-R (pp) |
|---|---|---|---|---|---|
| 1 | Azuay | 86,3 | 91,0 | 79,5 | 11,5 |
| 2 | Pichincha | 84,7 | 85,7 | 76,5 | 9,2 |
| 3 | Sucumbíos | 79,8 | 87,1 | 69,8 | 17,3 |
| 4 | Manabí | 78,7 | 79,6 | 77,5 | 2,1 |
| 5 | Zamora Chinchipe | 78,7 | 81,2 | 75,5 | 5,7 |
| 6 | El Oro | 78,1 | 79,7 | 70,0 | 9,7 |
| 7 | Cañar | 76,6 | 77,1 | 76,2 | 0,9 |
| 8 | Tungurahua | 73,3 | 72,3 | 73,7 | −1,4 |
| 9 | Carchi | 73,3 | 80,4 | 66,5 | 13,9 |
| 10 | Loja | 71,0 | 78,8 | 53,5 | 25,2 |
| 11 | Santo Domingo de los Tsáchilas | 70,2 | 70,2 | 69,6 | 0,6 |
| 12 | Santa Elena | 69,6 | 70,8 | 57,0 | 13,8 |
| 13 | Guayas | 68,2 | 71,1 | 52,9 | 18,1 |
| 14 | Chimborazo | 67,3 | 86,6 | 47,4 | 39,2 |
| 15 | Imbabura | 66,8 | 78,9 | 48,5 | 30,4 |
| 16 | Galápagos | 66,1 | 72,9 | 60,3 | 12,6 |
| 17 | Bolívar | 64,2 | 83,5 | 51,2 | 32,3 |
| 18 | Cotopaxi | 63,7 | 79,3 | 54,9 | 24,4 |
| 19 | Los Ríos | 63,4 | 66,6 | 57,2 | 9,3 |
| 20 | Orellana | 62,8 | 73,5 | 44,2 | 29,4 |
| 21 | Esmeraldas | 62,6 | 67,0 | 55,2 | 11,9 |
| 22 | Morona Santiago | 61,8 | 90,5 | 52,8 | 37,6 |
| 23 | Napo | 55,4 | 76,3 | 48,5 | 27,8 |
| 24 | Pastaza (estimación inestable) | 20,3 | 71,9 | 15,6 | 56,3 |
| — | **Nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de los microdatos ENEMDU-TIC de julio
de 2025 (INEC, 2025b), aplicando el factor de expansión (`fexp`). La muestra del módulo
comprende 8.607 hogares. Las estimaciones del corte rural en provincias con submuestras
reducidas conllevan mayor margen de error. Se marca como inestable la estimación de Pastaza porque un solo sector censal concentra el 61,6 % de su peso de expansión (umbral: 40 %; §3.4).

---

## Anexo G — Capturas del dashboard en ejecución

> **Figura G1.** *Página Dashboard.* KPIs 2025-2026, evolución de indicadores TIC, brecha
> urbano-rural, quintil 1 vs quintil 5 y contexto regional.

![Anexo G1. Página Dashboard](figuras/anexo_g/dashboard.png)

> **Figura G2.** *Página Brechas.* Comparación urbano-rural, por quintil de ingreso y por
> etnia para los seis indicadores TIC principales.

![Anexo G2. Página Brechas](figuras/anexo_g/brechas.png)

> **Figura G3.** *Página Correlaciones.* Explorador interactivo de correlación de Pearson y
> Spearman entre pares de variables (PIB per cápita vs. uso de internet: r = 0,927; N = 25).

![Anexo G3. Página Correlaciones](figuras/anexo_g/correlaciones.png)

> **Figura G4.** *Página Tendencias.* Cruce de series temporales: pobreza vs. internet,
> empleo adecuado vs. internet, y pobreza por área geográfica (2007–2025).

![Anexo G4. Página Tendencias](figuras/anexo_g/tendencias.png)

> **Figura G5.** *Página Provincias.* Mapa coroplético del acceso a internet en el hogar por
> provincia (2025), ranking de las 24 provincias, KPIs de mayor/menor acceso y brecha
> territorial, y tabla de detalle urbano-rural por provincia.

![Anexo G5. Página Provincias](figuras/anexo_g/provincias.png)

> **Figura G6.** *Página Proyecciones.* Proyección al 2030 con banda de escenarios,
> metodología y validación por backtesting (MAE/MAPE), horizonte de cierre de la brecha
> urbano-rural, modelo explicativo de regresión múltiple (R² = 0,862) y validación externa
> contra el World Economic Outlook del FMI y las metas de conectividad 2030 de la UIT/ONU.

![Anexo G6. Página Proyecciones](figuras/anexo_g/proyecciones.png)

> **Figura G7.** *Página Modelo IA.* Modelo predictivo del acceso a internet del hogar
> (regresión logística y Random Forest sobre microdatos ENEMDU-TIC): métricas de desempeño
> (AUC, exactitud, precisión, sensibilidad, F1), determinantes e importancias de variables,
> matrices de confusión, evolución de los determinantes 2022–2025 y mapa de los perfiles
> territoriales identificados por K-means. El simulador de hogar se describe a continuación.

![Anexo G7. Página Modelo IA](figuras/anexo_g/modelo_ia.png)

*Simulador de hogar (página Modelo IA).* La misma página incluye un simulador que, para un hogar
hipotético, devuelve la probabilidad de acceso a internet según la regresión logística de la ola
2025 y la compara con la línea base nacional (71,4 %). Se alimenta de los *endpoints*
`GET /api/ml/simulador/config` y `POST /api/ml/simular`; recorta las entradas numéricas al rango
observado, ofrece perfiles predefinidos derivados de los datos (que omiten las provincias
inestables) y declara en la interfaz que el resultado es asociativo y no causal. Su diseño se
describe en §3.8.1. No se incluye captura propia del simulador en este anexo.

*Nota.* Elaboración propia. Capturas generadas con el sistema en ejecución (backend FastAPI
en `http://127.0.0.1:8000`, frontend React) el 2 y el 5 de julio de 2026; reproducibles
siguiendo las instrucciones de `README.md`.
