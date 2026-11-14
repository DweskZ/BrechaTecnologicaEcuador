# Documento consolidado de tesis

> **Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador
> **Autores:** Luis Emilio Figueroa Arteaga · Carlos Chile Silva · **Institución:** ULEAM
> **Generado:** 2026-11-14 — consolidación automática de los capítulos en `tesis/`.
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
Silva**, legalmente matriculados en la carrera de Ingeniería en Software, período académico 2025-2026, bajo la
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
Ciencias de la Vida y Tecnologías, carrera de Ingeniería en Software, libre y voluntariamente declaramos que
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

- Tabla 1. Operacionalización de variables (§3.5).
- Tabla 2. Requisitos funcionales y no funcionales del sistema (§3.8.2).
- Tabla 3. Métricas de tendencia de los principales indicadores TIC (2014–2025) y de contexto (2000–2024) (§4.1.3).
- Tabla 4. Acceso tecnológico por quintil de ingreso (§4.2.1).
- Tabla 5. Acceso tecnológico por autoidentificación étnica (§4.2.3).
- Tabla 6. Acceso a internet en el hogar por provincia: provincias extremas (§4.2.5).
- Tabla 7. Estimaciones de la ENEMDU-TIC para Pastaza, Napo y Morona Santiago (2022–2025) frente al nivel del Censo 2022 (§4.2.6).
- Tabla 8. Hogares con acceso a internet por zona y por quintil de ingreso: Ecuador y países de referencia, último año común disponible (§4.2.7).
- Tabla 9. Correlación (Pearson y Spearman) entre el uso de internet y factores socioeconómicos, 2000–2024 (§4.3.1).
- Tabla 10. Coeficientes del modelo de regresión múltiple del uso de internet (§4.3.2).
- Tabla 11. Robustez del modelo de regresión múltiple del uso de internet (Banco Mundial): coeficientes según especificación (§4.3.2).
- Tabla 12. Error de validación retrospectiva (hold-out de los dos últimos años) por método y serie (§4.4.2).
- Tabla 13. Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y escenarios (§4.4.3).
- Tabla 14. Proyección propia del PIB per cápita frente al World Economic Outlook del FMI, USD corrientes (§4.4.5).
- Tabla 15. Desempeño de los modelos de clasificación sobre la partición de prueba, ola de julio de 2025 (§4.5.1).
- Tabla 16. Principales determinantes del acceso a internet del hogar según ambos modelos, ola de julio de 2025 (§4.5.2).
- Tabla 17. Probabilidad de acceso a internet predicha por el modelo para perfiles de hogar contrastantes, ola de julio de 2025 (§4.5.2).
- Tabla 18. Perfiles territoriales de brecha digital identificados por K-means, promedios por grupo, 2025 (§4.6).
- Tabla 19. Posición del Ecuador frente a sus vecinos andinos en difusión y preparación para la inteligencia artificial (§4.7).
- Tabla 20. Descomposición de Fairlie de la brecha de acceso a internet del hogar (puntos porcentuales y porcentaje de la brecha), 2022–2025 (§4.8).
- Tabla 21. Estrategia de focalización de política sugerida según el perfil territorial identificado (§5.3).

## Índice de figuras

> El número de página se asigna al consolidar el documento final.

- Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero (§3.10).
- Figura 2. Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la brecha urbano-rural (§4.1.3).
- Figura 3. Validación de las estimaciones provinciales de la ENEMDU-TIC con el Censo 2022 (§4.2.6).
- Figura 4. Brecha digital por provincia y comparación regional, 2024–2025 (§4.2.7).
- Figura 5. Uso de internet: contraste entre los métodos de pronóstico y su error de validación (§4.4.2).
- Figura 6. Proyección del acceso a internet al 2030 con banda de escenarios (§4.4.3).
- Figura 7. Curva ROC del modelo de acceso a internet del hogar, 2025 (§4.5.1).
- Figura 8. Determinantes socioeconómicos del acceso a internet del hogar según la regresión logística y el Random Forest, 2025 (§4.5.2).
- Figura 9. Mapa de los perfiles territoriales de brecha digital identificados por K-means, 2025 (§4.6).
- Figura 10. Descomposición de la brecha de acceso a internet del hogar: contribución de cada grupo de variables y componente no explicado, por contraste y año (§4.8).

---

## Lista de abreviaturas y siglas

| Sigla | Significado |
|-------|-------------|
| AIC | Criterio de Información de Akaike (*Akaike Information Criterion*) |
| API | Interfaz de Programación de Aplicaciones (*Application Programming Interface*) |
| ARCOTEL | Agencia de Regulación y Control de las Telecomunicaciones |
| ARIMA | Modelo autorregresivo integrado de media móvil (*AutoRegressive Integrated Moving Average*) |
| AUC | Área Bajo la Curva ROC (*Area Under the Curve*) |
| BM | Banco Mundial |
| CAGR | Tasa de Crecimiento Anual Compuesta (*Compound Annual Growth Rate*) |
| CEPAL | Comisión Económica para América Latina y el Caribe |
| ENEMDU | Encuesta Nacional de Empleo, Desempleo y Subempleo |
| FMI | Fondo Monetario Internacional |
| H01, H02 | Hipótesis nulas del plano agregado y del plano de los hogares |
| Hi1, Hi2 | Hipótesis de investigación del plano agregado y del plano de los hogares |
| IA | Inteligencia Artificial |
| IC | Intervalo de Confianza |
| INEC | Instituto Nacional de Estadística y Censos |
| KPSS | Prueba de estacionariedad de Kwiatkowski, Phillips, Schmidt y Shin |
| MAE | Error Absoluto Medio (*Mean Absolute Error*) |
| MAPE | Error Porcentual Absoluto Medio (*Mean Absolute Percentage Error*) |
| MINTEL | Ministerio de Telecomunicaciones y de la Sociedad de la Información |
| ML | Aprendizaje Automático (*Machine Learning*) |
| OE | Objetivo Específico |
| OLS | Mínimos Cuadrados Ordinarios (*Ordinary Least Squares*) |
| ONU | Organización de las Naciones Unidas |
| OR | Razón de momios (*Odds Ratio*) |
| PIB | Producto Interno Bruto |
| pp | Puntos porcentuales |
| Q1 / Q5 | Primer / quinto quintil de ingreso (más pobre / más rico) |
| R² | Coeficiente de determinación |
| RF | Bosque Aleatorio (*Random Forest*) |
| ROC | Característica Operativa del Receptor (*Receiver Operating Characteristic*) |
| TIC | Tecnologías de la Información y la Comunicación |
| UIT | Unión Internacional de Telecomunicaciones |
| ULEAM | Universidad Laica Eloy Alfaro de Manabí |
| VIF | Factor de Inflación de la Varianza (*Variance Inflation Factor*) |
| WCAG | Pautas de Accesibilidad para el Contenido Web (*Web Content Accessibility Guidelines*) |


---

## Resumen

En el Ecuador, los datos para estudiar la brecha digital y sus factores socioeconómicos están
dispersos en fuentes oficiales. Se analizó la relación entre los factores socioeconómicos y el
acceso a recursos tecnológicos con datos del INEC y del Banco Mundial. Con un enfoque cuantitativo,
no experimental, descriptivo, correlacional y prospectivo, sobre series anuales (2000–2025) y cortes
transversales repetidos, se integraron datos secundarios en un sistema reproducible y se aplicaron
tendencias, regresión, proyecciones validadas por *backtesting*, clasificación supervisada sobre
34 766 hogares de la ENEMDU-TIC 2022–2025, agrupamiento de provincias (dos perfiles consolidados y un
caso atípico) y una descomposición de Fairlie. El acceso de los hogares a internet creció de 32,4 %
(2014) a 71,3 % (2025). En 2025 las brechas fueron de 17,9 puntos porcentuales entre áreas urbana y
rural y de 33,5 entre quintiles de ingreso; el rango observado entre provincias extremas con
estimación estable fue de 30,9. En el plano agregado, la hipótesis Hi1 solo se sostiene en niveles
(r = 0,93 con el PIB per cápita), no al controlar la tendencia. En los hogares, Hi2 recibe respaldo
descriptivo: ingreso e instrucción del jefe mantienen su signo en cuatro olas y el modelo discrimina
el acceso con un AUC cercano a 0,80. En la muestra agrupada 2022–2025, la brecha entre quintiles
extremos se asocia casi por completo (98 %) con características observadas, en parte mecánicamente,
mientras que cerca del 40 % de la brecha urbano-rural (9,9 de 24,9 puntos; IC 95 %: 7,4–12,4)
permanece sin explicar, compatible con factores de oferta territorial no demostrados. En 2030 el
acceso de los hogares se ubicaría entre 89,0 % y 94,5 %, bajo el umbral de la UIT (95 %), y no puede
estimarse el cierre de la brecha urbano-rural. Los resultados describen asociaciones, no efectos
causales.

**Palabras clave:** brecha digital, factores socioeconómicos, acceso a internet, descomposición de
Fairlie, Ecuador.

---

## Abstract

In Ecuador, the data needed to study the digital divide and its socioeconomic factors are scattered
across official sources. The relationship between socioeconomic factors and access to technological
resources was analyzed using INEC and World Bank data. With a quantitative, non-experimental,
descriptive, correlational, and prospective approach, based on annual series (2000–2025) and
repeated cross-sections, secondary data were integrated into a reproducible system, and trend
analysis, regression, forecasts validated through backtesting, supervised classification on 34,766
households from the 2022–2025 ENEMDU-ICT microdata, clustering of provinces (two consolidated
profiles and one outlier), and a Fairlie decomposition were applied. Household internet access grew
from 32.4 % (2014) to 71.3 % (2025). In 2025, the gaps were 17.9 percentage points between urban and
rural areas and 33.5 between income quintiles; the observed range between extreme provinces with a
stable estimate was 30.9. At the aggregate level, hypothesis Hi1 holds only in levels (r = 0.93 with
GDP per capita), not after controlling for the trend. Among households, Hi2 receives descriptive
support: income and the household head's education keep their sign across four waves, and the model
discriminates access with an AUC close to 0.80. In the pooled 2022–2025 sample, the gap between the
extreme quintiles is almost entirely associated (98 %) with observed characteristics, partly
mechanically, whereas about 40 % of the urban-rural gap (9.9 of 24.9 points; 95 % CI: 7.4–12.4)
remains unexplained, compatible with territorial supply factors that are not demonstrated. In 2030,
household access would stand between 89.0 % and 94.5 %, below the ITU threshold (95 %), and the
closure of the urban-rural gap cannot be estimated. The results describe associations, not causal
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


---

<!-- origen: 02-capitulo2-marco-teorico.md -->

# Capítulo II — Marco teórico

Este capítulo reúne la base conceptual del estudio. Primero revisa los antecedentes internacionales, regionales y nacionales sobre la relación entre los factores socioeconómicos y la brecha digital (§2.1). Luego expone las bases teóricas: niveles de brecha, determinantes, técnicas analíticas e indicadores (§2.2). Después sitúa el estudio en el marco legal y de política pública (§2.3) y cierra con las conclusiones que orientan el resto de la investigación (§2.4).

## 2.1 Antecedentes / Estado del arte

### 2.1.1 Antecedentes internacionales

El estudio sistemático de la brecha digital se consolidó a inicios de la década de 2000. Norris (2001) analizó el acceso y el uso de internet en 179 países y distinguió tres dimensiones: una *brecha global* entre sociedades industrializadas y en desarrollo, una *brecha social* entre ricos y pobres dentro de cada país y una *brecha democrática* entre quienes usan o no los recursos en línea para participar en la vida pública. Esa tipología trasladó el problema de una lectura puramente tecnológica a una lectura socioeconómica y política.

Los primeros análisis cuantitativos de los determinantes proceden de ese período. Chinn y Fairlie (2007) estimaron un panel de 161 países para 1999–2001, es decir, con datos de finales de la década de 1990 e inicios de la de 2000, antes de la difusión del teléfono inteligente y de la banda ancha móvil. Concluyeron que las diferencias de penetración de computadoras e internet se explican principalmente, aunque no de forma exclusiva, por el ingreso, y que la densidad telefónica y la calidad regulatoria ocupan los lugares siguientes. Sus datos describen otra etapa tecnológica y por eso no sirven para caracterizar la brecha actual. El estudio se conserva porque fija el marco explicativo (ingreso, infraestructura, instituciones) que las investigaciones posteriores, con encuestas de hogares más recientes (§2.1.2), contrastaron con resultados compatibles en la dirección de las asociaciones, aunque no siempre en el peso relativo de cada factor.

Otros estudios refinaron esa línea con técnicas complementarias. Močnik y Širec (2010), con análisis factorial y regresión sobre datos de varios países, encontraron que la infraestructura TIC y las capacidades de la población tuvieron el mayor efecto positivo sobre el uso de internet, seguidas de la distribución del ingreso, la inversión y el comercio internacional, con efectos que varían según el grupo de ingreso. Vicente y López (2011) estudiaron la brecha entre las regiones de la Unión Europea (UE-27): hallaron que refleja en parte la desigualdad de ingreso, que la política regional parece favorecer la adopción tecnológica y que la diferencia urbano-rural es menos importante de lo que suele afirmarse. Cruz-Jesus et al. (2016) analizaron las brechas dentro de los países de la UE-28 según el nivel educativo y mostraron que incluso los países más avanzados presentan desigualdades internas que las cifras agregadas ocultan.

Las cifras globales recientes confirman que la desigualdad territorial persiste. La Unión Internacional de Telecomunicaciones (UIT) informa que cerca de tres cuartas partes de la población mundial usan internet, con 85 % de uso en las áreas urbanas frente a 58 % en las rurales (International Telecommunication Union [ITU], 2025).

### 2.1.2 Antecedentes regionales (América Latina y el Caribe)

La Comisión Económica para América Latina y el Caribe (CEPAL) ha documentado que la brecha digital expresa desigualdades estructurales de la región. Sus informes ofrecen dos cortes que no son comparables entre sí, porque difieren en la fecha, en los países y en la definición del indicador. En el informe sobre el estado de la banda ancha de 2017, la CEPAL (2018) reportó que, en el país con mayor brecha urbano-rural, la diferencia de penetración de internet era de 40 puntos porcentuales (27 en promedio regional) y que la diferencia entre los hogares del quintil más rico y el más pobre llegaba hasta 20 puntos en algunos países. En su diagnóstico más reciente, la CEPAL (2025b) señala que dentro de los países de la región las brechas de acceso por ingreso y por ubicación geográfica superan en algunos casos los 30 puntos porcentuales, y que afectan sobre todo a los hogares de menores ingresos y a las zonas más remotas, donde la falta de infraestructura y los costos elevados limitan el servicio. El mismo informe sitúa al Ecuador en el valor más bajo de nueve países de la región en habilidades digitales básicas en 2023: 24 %, frente a un promedio de 45 % y a 81 % en la República de Corea.

Estas cifras establecen el patrón regional (brechas por área e ingreso) frente al cual se contrastan los hallazgos ecuatorianos en §4.2. También plantean que la brecha de calidad y la de habilidades pueden persistir cuando se cierra la de acceso. Como los datos disponibles miden con precisión solo el acceso, los resultados de esta tesis se leen como condición necesaria, pero no suficiente, para cerrar la brecha. Que el Ecuador esté por debajo del promedio en habilidades mientras su acceso crece sugiere un posible desacople entre ambas dimensiones, hipótesis que estos datos no permiten contrastar y que se deja como línea futura.

Desde 2019 varios estudios con encuestas de hogares examinan los determinantes en la región. Sunkel y Ullmann (2019) estimaron regresiones logísticas del uso de internet entre personas de 60 años o más en ocho países, entre ellos el Ecuador, y encontraron que la residencia urbana y el nivel educativo son los factores más sistemáticamente asociados al uso. Martínez-Domínguez y Mora-Rivera (2020), con la encuesta nacional de uso de TIC de México, identificaron los factores socioeconómicos y demográficos que influyen en la adopción de internet en la población rural; la probabilidad de uso fue mayor entre quienes poseen habilidades digitales, y los patrones de uso variaron según la edad, la educación y el tipo de empleo. Humpiri Mamani (2023), con datos de panel de la encuesta de hogares del Perú para 2016–2019, halló que el ingreso del hogar, los años de educación y la edad del jefe se asocian positivamente con el acceso, y la pobreza, negativamente. Liborio et al. (2020) encontraron, para el Brasil de 2002 a 2017, que el contexto económico incide de forma indirecta en el consumo de internet. Estos trabajos son compatibles, en microdatos recientes, con la dirección de las asociaciones que Chinn y Fairlie (2007) identificaron con datos de 1999–2001.

Una línea reciente extiende el problema hacia la inteligencia artificial (IA) generativa. Gmyrek et al. (2024) estimaron la exposición del empleo a la IA generativa en América Latina y ajustaron el potencial de complementariedad según el uso de tecnologías digitales; concluyeron que casi la mitad de los puestos que podrían beneficiarse de la IA se ven limitados por la falta de uso de tecnologías digitales, un efecto más marcado en los países más pobres. Los indicadores de difusión y de preparación para la IA ubican al Ecuador por debajo de sus vecinos andinos (Microsoft AI Economy Institute, 2026; Soto et al., 2025). Ninguno de estos trabajos mide el uso de IA según el ingreso o la educación de los hogares, y los datos de esta tesis permiten acotar ese vacío, no cubrirlo.

### 2.1.3 Antecedentes nacionales (Ecuador)

En el Ecuador la evidencia sobre los determinantes del acceso es menos abundante. Botello-Peñaloza (2015) estimó un modelo logit de la probabilidad de uso de internet de las personas mayores de 12 años con microdatos del INEC de 2013. El ingreso y el nivel educativo tuvieron la mayor influencia positiva, y se observaron brechas de género significativas y una desventaja rural atribuida a la falta de infraestructura. El modelo alcanzó un pseudo-R² de 0,43 y clasificó correctamente el 83 % de los casos; se trata de un ajuste de un modelo de probabilidad, no de varianza explicada.

Otros trabajos son más recientes y sectoriales. Montalbán Román (2025), en un ensayo académico de la ULEAM, sostiene que la brecha digital perpetúa la desigualdad educativa y económica y que la pandemia de COVID-19 actuó como catalizador del problema y como impulso para reducirlo. El Banco Mundial (2024) elaboró un diagnóstico de la economía digital del Ecuador que evalúa, entre otros pilares, la infraestructura y las habilidades digitales. Muñoz Olvera et al. (2024) analizaron, con un diseño mixto de corte transversal en 360 instituciones de educación secundaria, el acceso y uso de recursos tecnológicos: encontraron diferencias entre instituciones públicas y privadas y entre zonas urbanas y rurales. Veintimilla Rojas (2025), en una tesis de grado de la Universidad Técnica Particular de Loja, relacionó el índice de gobierno electrónico con la brecha tecnológica durante una década y concluyó que la exclusión es más pronunciada en las zonas rurales.

Dos estudios recientes se acercan más al objeto de esta tesis. Cervantes Díaz y Morales Caluña (2026) analizaron el acceso y el uso de las TIC con el módulo TIC de la ENEMDU 2025, mediante estadística descriptiva y análisis de correspondencias múltiples. Reportaron que el 71,3 % de los hogares tenía acceso y que la edad fue el determinante más fuerte del uso. Su estudio no incluye el ingreso, limitación que los autores reconocen, ni la autoidentificación étnica ni la provincia, y es transversal. Katz et al. (2024) estimaron, para el Ecuador, el efecto del uso de tecnologías digitales sobre los ingresos y el empleo de los hogares liderados por mujeres y de las personas indígenas o afrodescendientes, y hallaron que su impacto de largo plazo difiere del de otros grupos.

**Síntesis y vacíos.** La literatura asocia de forma consistente el ingreso, la educación, el área de residencia y la infraestructura con el acceso a las TIC. Sin embargo, el peso relativo de esos factores no es uniforme: Močnik y Širec (2010) hallan mayor efecto de la infraestructura y de las capacidades que del ingreso, y Vicente y López (2011) encuentran un efecto urbano-rural menor al supuesto. Esa tensión entre escalas y especificaciones justifica la descomposición de §4.8, que separa lo que se asocia con las características de los hogares de lo que persiste al igualarlas. Para el Ecuador, además, persisten cuatro vacíos: (1) los estudios suelen ser de un solo año y no integran la trayectoria histórica con la situación actual y su proyección; (2) la información socioeconómica y tecnológica está dispersa entre el INEC y el Banco Mundial, en formatos heterogéneos; (3) la desagregación territorial fina, por provincia y con factores de expansión, rara vez se explota; y (4) los estudios nacionales se concentran en un sector o en una sola fuente. La tesis responde a esos vacíos integrando fuentes oficiales en un sistema reproducible que analiza la brecha en sus dimensiones histórica, actual, explicativa y prospectiva.

## 2.2 Bases teóricas

### 2.2.1 Brecha digital: definiciones y niveles

La **brecha digital** se define aquí como la desigualdad en el acceso, el uso y la apropiación de las TIC entre grupos sociales y territorios (Hilbert, 2011; van Dijk, 2020). No es un concepto binario. van Dijk (2020) describe cuatro fases de acceso —motivación, acceso material, habilidades y uso— y trata los resultados del uso como su consecuencia. Esta tesis agrupa esas fases en tres niveles, en línea con la distinción entre acceso, habilidades y usos, y resultados que recogen van Deursen y Helsper (2015). El **primer nivel** es el acceso material a dispositivos y conexión. El **segundo nivel** abarca las habilidades y los usos diferenciados entre quienes ya tienen acceso; Hargittai (2002) evidenció, con tareas de búsqueda asignadas a usuarios de un condado de Estados Unidos, diferencias de habilidad asociadas a la edad y a la experiencia. El **tercer nivel** corresponde a los resultados efectivamente obtenidos: van Deursen y Helsper (2015) hallaron que las personas de mayor estatus social obtienen más resultados de internet sin necesariamente usarlo más. La revisión de Scheerder et al. (2017) indica que la investigación sobre habilidades, usos y resultados se ha concentrado en determinantes sociodemográficos y socioeconómicos. De La Hoz-Rosales et al. (2019), con un panel de 145 países, encontraron que el uso individual de las TIC se asocia positivamente con el desarrollo humano sea cual sea el nivel de desarrollo del país, lo que respalda considerar el uso y no solo el acceso.

Los indicadores de la tesis se ubican en esos niveles de la siguiente manera. Los hogares con internet corresponden al primer nivel. Las personas que usan internet son un indicador de uso que se emplea como aproximación, porque no distingue la intensidad, el tipo ni la calidad del uso. El analfabetismo digital, definido por el INEC como la ausencia simultánea de celular activado y de uso de computadora e internet en los últimos 12 meses en personas de 15 a 49 años (Ministerio de Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2025), aproxima la carencia de habilidades básicas. El tercer nivel no se mide.

En el título, «**recursos tecnológicos**» designa, para esta tesis, la disponibilidad de conexión a internet en el hogar y el uso de internet, celular y teléfono inteligente por las personas, medidos con los indicadores de la Tabla 1 (§3.5). Quedan fuera la calidad de la conexión, la tenencia de otros equipos y las habilidades más allá del indicador anterior. Por eso los hallazgos se refieren al primer nivel y no clausuran la discusión sobre los otros dos.

### 2.2.2 Factores socioeconómicos determinantes del acceso a las TIC

La literatura revisada permite definir las variables explicativas del estudio. En los estudios revisados el ingreso aparece de forma recurrente entre los determinantes principales, pero su peso relativo varía según la escala y la especificación de cada uno.

- **Ingreso y nivel de desarrollo económico.** Condiciona la capacidad de adquirir dispositivos y contratar servicios (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023). Močnik y Širec (2010) muestran que la infraestructura y las capacidades también pesan. Se aproxima con el PIB per cápita.
- **Pobreza.** Es la cara inversa del ingreso: se asocia negativamente con el acceso del hogar (Humpiri Mamani, 2023), y la CEPAL (2018) documenta brechas de hasta 20 puntos entre quintiles extremos en algunos países. El PIB per cápita capta el nivel agregado de desarrollo y la incidencia de pobreza, la proporción de personas bajo el umbral. Por eso ambos se incluyen de forma complementaria en el modelo de §4.3.2.
- **Educación y capital humano.** La escolaridad se asocia positivamente con el uso de internet (Botello-Peñaloza, 2015; Sunkel & Ullmann, 2019; Humpiri Mamani, 2023), y las brechas educativas persisten incluso en países digitalmente avanzados (Cruz-Jesus et al., 2016). El modelo agregado usa el gasto público en educación (% del PIB), que es un indicador contextual de la inversión en capital humano y no mide la escolaridad individual; esa limitación se reconoce al interpretarlo. La instrucción del jefe del hogar se incorpora en los modelos de hogar.
- **Empleo.** Galperin y Arcidiacono (2021) hallaron que las diferencias de empleo son el mayor contribuyente individual a la brecha de género en el uso de internet en cuatro países latinoamericanos. En el modelo agregado el desempleo funciona como variable de contexto, sin un respaldo teórico propio, y no se trata como determinante principal.
- **Urbanización.** Se asocia con mayor acceso y subyace a la brecha urbano-rural (CEPAL, 2018; Sunkel & Ullmann, 2019). No es un efecto puramente geográfico: en las regiones europeas la brecha refleja en parte el ingreso y la diferencia urbano-rural resultó menos importante de lo que suele afirmarse (Vicente & López, 2011).

Sobre el costo de llevar infraestructura a zonas dispersas, la CEPAL (2025b) señala que la falta de infraestructura y los costos elevados limitan el acceso en las zonas más remotas. El único análisis técnico revisado procede de un solo grupo de autores y trata de redes 5G: Chiaraviglio et al. (2016, 2017) examinan el despliegue de redes 5G en zonas rurales y de bajos ingresos; el segundo trabajo señala que los costos de capital y de operación y la escasez de electricidad desincentivan la inversión de los operadores, y propone una arquitectura alternativa que resultaría viable en tres casos de estudio. Esta evidencia es coherente con un componente de costos en la brecha territorial, pero no lo cuantifica para el Ecuador y no se extrapola a su caso. Núñez-Bernal et al. (2022) ilustran, con un estudio de caso de una comunidad rural panameña (ingresos cercanos a 80 dólares mensuales para más de la mitad de los residentes y ausencia de internet), cómo se combinan restricciones de infraestructura, ingreso y capacidades; el caso no se generaliza a las zonas rurales ecuatorianas.

Las hipótesis (§1.5) se derivan de este marco: si el ingreso, la pobreza y la educación se asocian con el acceso a escala internacional y de hogares, debería observarse una asociación análoga en la serie agregada del Ecuador (Hi1, frente a H01) y entre sus hogares (Hi2, frente a H02).

### 2.2.3 Analítica de datos aplicada a datos socioeconómicos

El estudio adopta un enfoque de **analítica de datos**: integrar, procesar y modelar datos para extraer conocimiento accionable. Emplea seis familias de técnicas, expuestas en el orden en que se usan en el Capítulo IV. Los datos agregados son series de tiempo anuales; los de hogares, cortes transversales repetidos (no panel).

**1. Análisis de tendencias.** Resume la evolución histórica de una serie con la tasa de crecimiento anual compuesta (CAGR), que expresa el cambio medio anual entre dos puntos, y con una regresión lineal sobre el tiempo, cuya pendiente y R² describen el ritmo y el ajuste (Hyndman & Athanasopoulos, 2021). Se emplea en §4.1 para el OE1.

**2. Análisis de correlación.** El coeficiente de Pearson mide la asociación lineal entre dos variables continuas, y el de Spearman, la asociación monótona, adecuado cuando hay valores atípicos o datos no normales (Schober et al., 2018). Ambos varían de −1 a +1 y no implican causalidad. Se emplea en §4.3.1 para el OE3.

**3. Regresión lineal múltiple por mínimos cuadrados ordinarios (OLS).** Estima la asociación conjunta de varios factores con el acceso (Draper & Smith, 1998; Wooldridge, 2025). Supone linealidad en los parámetros, independencia y homoscedasticidad de los residuos y ausencia de multicolinealidad severa (Gujarati & Porter, 2009). Como el ingreso, la pobreza y la educación tienden a moverse juntos, se reporta el factor de inflación de la varianza (VIF) de cada predictor. En series con tendencia, la regresión en niveles puede producir asociaciones espurias (Granger & Newbold, 1974); por eso se complementa con una especificación que controla la tendencia y con primeras diferencias (Wooldridge, 2025). Con *n* pequeño, la potencia para detectar efectos moderados es baja y los coeficientes son sensibles a valores atípicos, de modo que se informan el tamaño muestral, el valor *p* y el intervalo de confianza. Un coeficiente significativo no implica causalidad; por eso el texto usa "se asocia con" y no relaciones causales. Se emplea en §4.3.2 para el OE3.

**4. Modelos de proyección.** Las series son anuales y cortas: once observaciones en los indicadores TIC del INEC, hasta veintiséis en los del Banco Mundial y diecinueve en los de pobreza (§3.3). El método central es el **suavizado exponencial doble de Holt**, que modela nivel y tendencia sin componente estacional, ausente en datos anuales (Holt, 1957/2004; Hyndman & Athanasopoulos, 2021). Se contrasta con la regresión lineal sobre el tiempo y con un modelo ARIMA(*p*, *d*, *q*), donde *p* es el orden de la parte autorregresiva, *d* el grado de diferenciación y *q* el orden de la parte de media móvil (Hyndman & Athanasopoulos, 2021). ARIMA se aplica a una serie estacionaria, es decir, cuyas propiedades estadísticas no dependen del momento de observación. La prueba KPSS contrasta la hipótesis de estacionariedad y, si se rechaza, indica diferenciar la serie (Hyndman & Athanasopoulos, 2021).

Los valores del criterio de Akaike (AIC) no son comparables entre modelos con distinto *d* (Hyndman & Athanasopoulos, 2021), por lo que la elección entre métodos se basa en el error fuera de muestra. Una media móvil de ventana 3 sirve de referencia mínima, en línea con la recomendación de comparar todo método con alternativas simples (Hyndman & Athanasopoulos, 2021).

La evaluación usa *backtesting*: se retienen los últimos años observados, se reentrena cada método sin ellos y se compara la proyección con el valor real mediante el error absoluto medio (MAE) y el error porcentual absoluto medio (MAPE) (Hyndman & Athanasopoulos, 2021). 

Para series de telecomunicaciones, la literatura aplica ARIMA (Nalawade & Pawar, 2015), advierte que ningún modelo es adecuado en todas las etapas de adopción (Krizanovic Cik et al., 2016) y compara métodos con una misma evaluación (Ferreira et al., 2023).

Una limitación específica de estos indicadores es que están acotados. La difusión de una innovación se describe como un proceso acumulativo en forma de S, con crecimiento lento, aceleración y saturación (Rogers, 2003). Un porcentaje de hogares no puede crecer linealmente sin límite, de modo que una tendencia lineal extrapolada a 2030 puede sobrestimar el acceso si el indicador ya entró en la fase de desaceleración. Las proyecciones se leen como escenarios condicionados a la continuidad de la tendencia observada, no como predicciones. Se emplean en §4.4 para el OE4.

**5. Aprendizaje automático.** El **aprendizaje supervisado** predice una variable de respuesta a partir de predictores y se evalúa con observaciones no vistas durante el entrenamiento (James et al., 2021). Para respuestas binarias, como tener o no internet en el hogar, el modelo de referencia es la **regresión logística**, cuyos coeficientes, expresables como *odds ratios*, describen la dirección y magnitud de cada asociación (Hosmer et al., 2013); es la técnica que usó Botello-Peñaloza (2015). Como contrapunto no lineal se emplea el **bosque aleatorio**, un ensamble de árboles de decisión que captura interacciones y no linealidades sin especificarlas y entrega una importancia relativa de los predictores (Breiman, 2001); esa importancia, calculada por reducción de impureza, tiende a favorecer a las variables continuas o con muchas categorías (Strobl et al., 2007), por lo que se lee junto con los coeficientes logísticos. 

Si el método flexible no supera de forma material al lineal, ello es compatible con una relación aproximadamente aditiva (James et al., 2021). La evaluación separa una partición de prueba y reporta métricas independientes del umbral, como el área bajo la curva ROC (AUC), junto con exactitud, precisión, sensibilidad, especificidad y F1, interpretadas frente a la tasa sin información de la clase mayoritaria (James et al., 2021). Se emplea en §4.5, como profundización del OE3.

El **aprendizaje no supervisado** descubre estructura sin respuesta: el algoritmo K-means agrupa observaciones minimizando la distancia al centroide de su grupo (MacQueen, 1967) y el coeficiente de silueta compara la cohesión de cada observación con su grupo y con el vecino más próximo para elegir el número de grupos (Rousseeuw, 1987). Ambos se implementan con scikit-learn (Pedregosa et al., 2011). Se emplea en §4.6 para construir perfiles provinciales, como profundización del OE2.

**6. Descomposición de brechas.** Responde cuánto de la diferencia en una tasa entre dos grupos corresponde a diferencias en sus características observadas (componente explicado) y cuánto persiste al igualarlas (componente no explicado). La descomposición de Blinder (1973) y Oaxaca (1973), formulada para resultados continuos, fue extendida por Fairlie (2005) a resultados binarios mediante modelos logit o probit. Fairlie (2004) la aplicó a la brecha racial en la tenencia de computadora e internet en el hogar en Estados Unidos y encontró que las diferencias de educación, ingreso y ocupación explican buena parte de ella, mientras que el ingreso por sí solo explica solo entre el 10 y el 30 %. Galperin y Arcidiacono (2021) aplicaron una descomposición análoga a la brecha de género en el uso de internet en cuatro países de América Latina. El componente no explicado reúne factores no observados, oferta, precios y diferencias de coeficientes, por lo que no identifica efectos causales (Fairlie, 2005). Se emplea en §4.8 para contrastar la brecha por ingreso (quintil 5 frente a quintil 1) y la urbano-rural, como profundización del OE2 y del OE3.

### 2.2.4 Indicadores y su medición

La validez de los resultados depende de la definición operativa de cada indicador (Hilbert, 2011). Los principales son los **hogares con acceso a internet** (porcentaje de hogares con conexión, módulo TIC de la ENEMDU), las **personas que usan internet** (personas de 5 años y más que lo usaron en los últimos 12 meses), el **analfabetismo digital** (definido en §2.2.1), la **pobreza por ingresos** (línea nacional del INEC) y las series del Banco Mundial: uso de internet (IT.NET.USER.ZS, cuya fuente es la UIT), PIB per cápita, gasto público en educación (cuya fuente es el Instituto de Estadística de la UNESCO), urbanización y desempleo. La operacionalización completa figura en la Tabla 1 (§3.5) y en el Anexo A.

Las cifras del INEC proceden de la ENEMDU. Sus microdatos se ponderan con el factor de expansión que publica el instituto (INEC, 2025b; Anexo A); sin esa ponderación, las estimaciones no representan a la población. Las series del Banco Mundial (2026) permiten comparar países, pero su último año disponible puede ser anterior al de la fuente nacional: el uso de internet llega a 2024, mientras que la serie del INEC llega a 2025 (Tabla 1). Por eso el Capítulo IV señala el año de corte de cada cifra.

### 2.2.5 Base conceptual del sistema

El problema es de integración y análisis reproducible de datos, no de gestión transaccional; por eso el sistema se concibe como un servicio de análisis con una interfaz de visualización. Se basa en un desarrollo iterativo e incremental (Pressman & Maxim, 2015) y en una arquitectura por capas que separa la lógica de análisis de los detalles de *framework* y almacenamiento (Martin, 2017); su concreción está en §3.8–§3.12.

## 2.3 Marco conceptual, legal y de política pública

La Constitución de la República del Ecuador (2008) reconoce a todas las personas el derecho al «acceso universal a las tecnologías de información y comunicación» (art. 16, núm. 2) y dispone que el Estado facilitará ese acceso (art. 17, núm. 2). La rectoría del sector corresponde al Ministerio de Telecomunicaciones y de la Sociedad de la Información (MINTEL).

La Ley Orgánica de Telecomunicaciones (2015), publicada en el Tercer Suplemento del Registro Oficial N.º 439 del 18 de febrero de 2015, tiene por objeto desarrollar «el régimen general de telecomunicaciones y del espectro radioeléctrico como sectores estratégicos del Estado» (art. 1). Para otorgar y renovar los títulos habilitantes, la agencia de regulación debe considerar, entre otras necesidades, «el acceso universal a las tecnologías de información y comunicación» (art. 40). El artículo 89 define el servicio universal como la obligación de extender un conjunto definido de servicios de telecomunicaciones a todos los habitantes del territorio nacional, «con independencia de las condiciones económicas, sociales o la ubicación geográfica de la población». Estas disposiciones convierten el cierre del primer nivel de la brecha (§2.2.1) en una obligación normativa y fundamentan que las recomendaciones del Capítulo V apunten a la extensión de infraestructura en las zonas menos conectadas, y no solo a la sensibilización.

En la planificación sectorial intervienen dos instrumentos distintos que no deben confundirse. La *Agenda de Transformación Digital del Ecuador 2022-2025* se aprobó mediante el Acuerdo Ministerial N.º MINTEL-MINTEL-2022-0022 (12 de julio de 2022, publicado en el Suplemento del Registro Oficial N.º 114 del 27 de julio de 2022; MINTEL, 2022). La *política* de transformación digital 2022-2025 se emitió después, con el Acuerdo N.º MINTEL-MINTEL-2022-0031 (2 de noviembre de 2022; MINTEL, 2025). El Acuerdo N.º MINTEL-MINTEL-2025-0005 expidió la *Política Pública de Transformación Digital 2025-2030* y derogó el acuerdo de 2022-0031 (art. 3), según consta en el Registro Oficial, Suplemento N.º 15, de 8 de abril de 2025 (MINTEL, 2025). Ese acuerdo no menciona la derogación de la Agenda, que se cita aquí como antecedente.

La Agenda organizaba la política en siete ejes, entre ellos infraestructura digital (con el pilar de conectividad y servicios de telecomunicaciones) y cultura e inclusión digital (con el pilar de cultura digital) (MINTEL, 2025, Tabla 2). La política vigente conserva los siete ejes. En sus objetivos y estrategias, el eje de infraestructura digital se orienta a la infraestructura y los datos del sector público (modelo de datos, centros de datos y servicios en la nube). Su eje de cultura e inclusión digital busca desarrollar competencias digitales y alfabetización mediática e informacional, y fija una meta de reducir el analfabetismo digital de 7,6 % en 2023 a 4,6 % en 2030. Esa meta se vincula directamente con uno de los indicadores de esta tesis (§2.2.1); la conectividad territorial aparece en su alineación con el Plan Nacional de Desarrollo, como la meta de elevar de 75,82 % a 86,79 % las parroquias rurales y cabeceras cantonales con internet fijo por fibra óptica entre 2022 y 2025. Los territorios y grupos rezagados que identifica el Capítulo IV pueden servir de insumo para focalizar esos instrumentos.

## 2.4 Conclusiones del marco teórico

La revisión permite establecer cuatro conclusiones que orientan el resto de la investigación. Primera, la brecha digital es la expresión, en el plano digital, de desigualdades socioeconómicas estructurales de ingreso, educación, territorio y etnia (Norris, 2001; Hilbert, 2011; van Dijk, 2020), lo que justifica explicarla con factores socioeconómicos y no solo con infraestructura. Segunda, el ingreso aparece de forma consistente entre los determinantes principales (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023), pero su peso relativo varía según el estudio y la escala: Močnik y Širec (2010) asignan más peso a la infraestructura y a las capacidades, y Vicente y López (2011) hallan un efecto urbano-rural menor al supuesto. Esa tensión es la que aborda la descomposición de §4.8. Tercera, ampliar el acceso no cierra por sí solo la brecha, porque las desigualdades se desplazan hacia las habilidades y los resultados (van Deursen & Helsper, 2015; Scheerder et al., 2017), de modo que los hallazgos de acceso son condición necesaria pero no suficiente. Cuarta, para el Ecuador subsiste un vacío de integración de fuentes, de mirada longitudinal y de desagregación territorial (§2.1.3), que la propuesta tecnológica busca reducir.


---

<!-- origen: 03-capitulo3-propuesta.md -->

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


---

<!-- origen: 04-capitulo4-resultados.md -->

# Capítulo IV — Análisis y presentación de resultados

El presente capítulo expone los resultados del análisis de los factores socioeconómicos y
su relación con el acceso a recursos tecnológicos en el Ecuador. La presentación sigue el
orden de los objetivos específicos: la evolución histórica del acceso (§4.1, OE1), el
diagnóstico de la brecha digital actual y su desagregación territorial y social, que incluye la
validación de las estimaciones provinciales con el Censo 2022 (§4.2, OE2), la relación
estadística entre los factores socioeconómicos y el acceso a internet con el contraste de la
hipótesis Hi1 y sus pruebas de robustez (§4.3, OE3) y la proyección de los indicadores con la
estimación del horizonte de cierre de la brecha y su validación contra referencias externas
(§4.4, OE4). Cuatro secciones adicionales profundizan o amplían estos resultados: un modelo
predictivo del acceso a internet a nivel de hogar, entrenado sobre los microdatos de la
encuesta (§4.5, profundización del OE3); una tipología de perfiles territoriales construida
por agrupamiento no supervisado de las provincias (§4.6, profundización del OE2); un análisis
complementario de la posición regional del Ecuador en inteligencia artificial y de la
asequibilidad de esa tecnología (§4.7), que no responde a ningún objetivo específico; y una
descomposición de Fairlie de la brecha de acceso (§4.8), que contribuye a los OE2 y OE3 al
separar la parte de la brecha asociada con las características de los hogares de la parte que
estas no explican. Todas las cifras provienen de los tabulados y microdatos del INEC (2025a,
2025b), del Censo de Población y Vivienda 2022 (INEC, 2023) y de los indicadores del Banco
Mundial (2026) y de la CEPAL (2025a), procesados por el sistema desarrollado para este
estudio; los cálculos derivados (tasas de crecimiento, correlaciones, regresiones,
proyecciones, modelos de aprendizaje automático y descomposiciones) son de elaboración propia.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

**Fuente de datos:** INEC (2025b) y Banco Mundial (2026).

Esta sección responde al OE1: caracteriza la evolución histórica del acceso a recursos
tecnológicos, sus ritmos de crecimiento y la trayectoria de la brecha urbano-rural.

### 4.1.1 Tendencia del acceso a internet

El acceso a internet en el Ecuador registró un crecimiento sostenido durante el período
2014–2025. La proporción de hogares con acceso a internet pasó de 32,4 % en 2014 a 71,3 %
en 2025, un incremento de 38,9 puntos porcentuales (en adelante, pp) que equivale a una
tasa de crecimiento anual compuesta (CAGR) de 7,4 % (ver Tabla 3 y Figura 2). El ajuste de una
regresión lineal sobre el tiempo arroja una pendiente de 3,80 pp por año con un coeficiente
de determinación elevado (R² = 0,96; *p* < 0,001), lo que indica una tendencia creciente
fuerte y estadísticamente significativa. De forma paralela, el porcentaje de personas que
utilizan internet creció de 45,6 % a 80,1 % en el mismo período (CAGR = 5,3 %; pendiente =
3,06 pp/año; R² = 0,96; *p* < 0,001).

Este crecimiento es coherente con la serie del Banco Mundial, según la cual el porcentaje de
individuos que usan internet en el Ecuador aumentó de 1,5 % en el año 2000 a 77,2 % en 2024
(CAGR = 18,0 %), lo que es coherente con una masificación estructural del acceso durante las últimas dos décadas y no con un repunte coyuntural.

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
desiguales (ver Tabla 3). La tenencia de teléfono inteligente fue el indicador más dinámico
del lado de las personas: creció de 13,3 % en 2014 a 59,3 % en 2025 (CAGR = 14,6 %; R² =
0,91), con su mayor salto anual en 2016. El analfabetismo digital —porcentaje de personas
que no utilizan teléfono celular, computadora ni internet— se redujo de 14,4 % a 2,1 % en el
período (CAGR = −16,1 %; R² = 0,86; *p* < 0,001), lo que evidencia una incorporación masiva
de la población al uso básico de las TIC. En el plano de la infraestructura, las
suscripciones a telefonía móvil pasaron de 3,8 a 101,6 por cada 100 habitantes entre 2000 y 2024, y las de banda ancha fija de 0,02 (2001) a 17,2 por cada 100 habitantes en 2024.

Respecto al año de mayor cambio, el uso de internet por personas registró su mayor
incremento anual en 2020 (+11,5 pp), coincidente con el confinamiento por la COVID-19 y el
traslado forzado de actividades educativas y laborales al entorno digital. Este patrón —un
salto de adopción asociado a la pandemia— se observa de manera transversal en varios
indicadores y debe considerarse al interpretar las proyecciones (§4.4).

> **Tabla 3.** *Métricas de tendencia de los principales indicadores TIC (2014–2025) y de
> contexto (2000–2024).*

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
R² provienen de una regresión lineal sobre el tiempo. Las series del Banco Mundial cubren 2000–2024 (banda ancha fija, 2001–2024). La serie TIC del INEC no dispone de
dato para 2021.

> **Figura 2.** *Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la
> brecha urbano-rural.* *Nota. Elaboración propia a partir de INEC (2025b).*

![Figura 2. Evolución del acceso y uso de internet en Ecuador, 2014-2025, con la brecha urbano-rural](figuras/figura1_tendencia.png)

En síntesis, el acceso a internet creció de forma sostenida y estadísticamente significativa entre 2014 y 2025, mientras que la reducción de la brecha urbano-rural no constituye una tendencia estadísticamente robusta (OE1).

## 4.2 Diagnóstico de la brecha digital actual (OE2 — Presente)

**Fuente de datos:** INEC (2025b), INEC (2023), Banco Mundial (2026) y CEPAL (2025a).

Esta sección responde al OE2: diagnostica la brecha digital vigente en 2025 y su asociación con el ingreso, el área de residencia, la etnia, el nivel de instrucción y la provincia, y contrasta la posición del Ecuador con la de la región.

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
del quintil más rico (Q5), una brecha de 33,5 pp y una razón de 1,7 veces (ver Tabla 4). La
desigualdad es aún más marcada en el equipamiento tecnológico del hogar (Q1 = 11,6 %; Q5 = 57,8 %;
razón de 5,0 veces) y en la tenencia de teléfono inteligente (razón de 2,1 veces). El
analfabetismo digital muestra el patrón inverso: afecta al 7,4 % del Q1 frente al 0,3 % del
Q5. Estos resultados respaldan la idea de que la capacidad económica del hogar se asocia
estrechamente con la adquisición de dispositivos y con la contratación de servicios de
conectividad.

> **Tabla 4.** *Acceso tecnológico por quintil de ingreso (julio de 2025).*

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
(ver Tabla 5). En el acceso a internet de los hogares, la población indígena registró el
valor más bajo (46,1 %), seguida de la montubia (62,6 %) y la afroecuatoriana (64,2 %),
frente al 75,0 % de la población mestiza: una brecha de 28,9 pp entre el grupo más y menos
conectado. El mismo patrón se reproduce en el uso de internet por personas (indígena 57,3 %
frente a mestizo 83,6 %) y, de forma especialmente aguda, en el analfabetismo digital, que
afecta al 10,0 % de la población indígena frente al 1,0 % de la mestiza.

> **Tabla 5.** *Acceso tecnológico por autoidentificación étnica (julio de 2025).*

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
que la lectura nacional o urbano-rural no captura. En 2025, el acceso a internet de los hogares osciló entre 86,3 % en Azuay (seguida de Pichincha, con 84,7 %) y 55,4 % en Napo, la menor entre las 23 provincias con estimación estable (ver Tabla 6). La diferencia entre esos extremos, 30,9 pp, es el **rango observado entre estimaciones estables** y no una estimación de la brecha territorial: es el máximo menos el mínimo de 23 estimaciones con submuestras pequeñas y sin intervalo de confianza. Como medida de dispersión más estable, el rango intercuartil de esas 23 estimaciones va de 64,0 % a 77,4 % (mediana de 69,6 %), una amplitud de 13,4 pp.

Pastaza registra un valor aún menor (20,3 %), pero su estimación es inestable según el criterio definido en §3.4, porque un solo sector censal concentra más del 40 % del peso de expansión provincial (detalle en la nota de la Tabla 6); con ella el rango sería de 66,0 pp, cifra que no se adopta. Napo (55,4 %), Morona Santiago (61,8 %) y Orellana (62,8 %), tres provincias amazónicas, figuran entre las cinco de menor acceso con estimación estable, junto con Esmeraldas (62,6 %) y Los Ríos (63,4 %); en cambio, Sucumbíos (79,8 %) y Zamora Chinchipe (78,7 %), también amazónicas, pertenecen al grupo de conectividad alta (§4.6).

A la desigualdad entre provincias se suma una marcada desigualdad **interna** urbano-rural en
varias de ellas. Pastaza presenta la brecha intraprovincial más extrema (área urbana 71,9 % frente a rural 15,6 %; 56,3 pp, cifra afectada por la misma inestabilidad), seguida de Chimborazo (39,2 pp) y Morona Santiago
(37,6 pp). Esto indica que, en varias provincias amazónicas y de la sierra central, el rezago se concentra en las zonas rurales.

> **Tabla 6.** *Acceso a internet en el hogar por provincia (2025): provincias extremas.*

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
2025b). El ranking completo de las 24 provincias se presenta en el Anexo F. Las estimaciones
provinciales se basan en submuestras de menor tamaño (de 94 a 1 276 hogares por
provincia en 2025, y menos en el corte rural), por lo que deben interpretarse con mayor margen de error que las cifras nacionales. Una estimación provincial se considera inestable cuando un solo sector censal concentra más del 40 % del peso de expansión de la provincia (§3.4). En Pastaza, siete hogares rurales de un mismo sector censal, ninguno con internet, concentran el 67,2 % del peso rural y el 61,6 % del peso provincial: sin ponderar, el 62,0 % de los hogares rurales muestreados tiene acceso, y al excluir ese sector la estimación provincial sería de 52,8 % en lugar de 20,3 %. Las brechas se calculan con los valores sin redondear (por ejemplo, 90,45 − 52,81 = 37,64 pp en Morona Santiago), por lo que pueden diferir en una décima de la resta de las cifras mostradas.

Hay un dato que matiza el optimismo de la mejora nacional. Entre 2022 y 2025 el promedio nacional subió de 60,4 % a 71,3 %, mientras que el rango observado entre las provincias extremas con estimación estable fue de 56,5 pp en 2022 (Pichincha, 79,6 %, y Pastaza, 23,1 %; ninguna estimación de ese año supera el umbral), de 42,9 pp en 2023 (Pichincha y Napo), de 46,2 pp en 2024 (Pichincha y Morona Santiago) y de 30,9 pp en 2025 (Azuay y Napo).

Como las provincias extremas cambian de un año a otro y las estimaciones amazónicas fluctúan mucho (Napo pasó de 29,4 % en 2022 a 33,0 %, 20,4 % —estimación inestable— y 55,4 % en 2025), la serie no permite afirmar que la desigualdad territorial se haya ampliado ni que se haya reducido; dado el tamaño de las submuestras, estas diferencias no prueban por sí solas un cambio estadísticamente significativo. El crecimiento agregado puede coexistir con rezagos territoriales persistentes.

El criterio de inestabilidad es necesario pero no suficiente para detectar estimaciones poco fiables: Pastaza en 2022 (23,1 %) y en 2023 (52,0 %) apuntan en direcciones opuestas sin que ningún sector supere el umbral, y el rango de 56,5 pp de 2022 depende de la primera de esas cifras. La sección siguiente contrasta estas estimaciones con el Censo 2022.

### 4.2.6 Validación de las estimaciones provinciales con el Censo 2022

**Fuente de datos:** Censo de Población y Vivienda 2022 (INEC, 2023) y microdatos ENEMDU-TIC (INEC, 2025b).

Las estimaciones provinciales de §4.2.5 son una reagregación propia de los microdatos y descansan
en submuestras pequeñas, por lo que conviene contrastarlas con una fuente independiente. El Censo
de Población y Vivienda 2022 (INEC, 2023) ofrece un conteo completo de hogares por provincia y por
cantón. Según su tabulado, el 60,89 % de los 5 188 827 hogares del país disponía de internet fijo
(68,80 % en el área urbana y 47,08 % en la rural), cifra cercana al 60,4 % que estima la
ENEMDU-TIC de julio de 2022 para el total nacional.

Por provincia, las estimaciones de 2022 difieren del nivel censal en promedio 7,71 pp (error
absoluto medio, EAM; sesgo medio de −2,91 pp, es decir, la encuesta queda en promedio algo por
debajo del censo) y su correlación con él es *r* = 0,715 (*n* = 24; Figura 3a). Al excluir Pastaza, Napo y
Morona Santiago, las tres provincias amazónicas con estimaciones de mayor inestabilidad, el EAM
baja a 6,24 pp y la correlación sube a *r* = 0,787 (*n* = 21). La mayor diferencia corresponde a
Pastaza (23,1 % en la encuesta frente a 53,7 % en el censo; −30,6 pp).

En las cuatro estimaciones provincia-año marcadas como inestables en §3.4 (Pastaza 2024 y 2025,
Napo 2024 y Morona Santiago 2023; Tabla 7), el nivel censal está mucho más cerca de la estimación
calculada sin el sector censal dominante (distancia media de 6,1 pp) que de la estimación publicada
(27,4 pp). El caso más claro es Pastaza en 2025: el censo registra 53,7 %, la estimación sin el
sector dominante es 52,8 % y la estimación publicada, 20,3 %. Este resultado respalda la decisión
de tratar esas estimaciones como inestables y de no basar en ellas el rango territorial (§4.2.5).

> **Tabla 7.** *Estimaciones de la ENEMDU-TIC para Pastaza, Napo y Morona Santiago (2022–2025)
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

> **Figura 3.** *Validación de las estimaciones provinciales de la ENEMDU-TIC con el Censo 2022:
> (a) nivel provincial en 2022; (b) trayectoria 2022–2025 de Pastaza, Napo y Morona Santiago frente
> al nivel censal.* *Nota. Elaboración propia a partir de INEC (2025b) e INEC (2023).*

![Figura 3. Validación de las estimaciones provinciales con el Censo 2022](figuras/figura_validacion_censo.png)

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
por 100 habitantes), por encima de Colombia, Bolivia y Perú (Figura 4). Esta comparación sugiere que,
pese al avance interno, el Ecuador no ha cerrado su distancia respecto a los países líderes
de la región en el acceso individual a internet. Las cifras regionales provienen de los
indicadores de desarrollo mundial (Banco Mundial, 2026), cuya consulta posterior puede actualizar
el promedio regional; en cualquier caso, la posición del Ecuador no depende de esa revisión.

> **Figura 4.** *Brecha digital por provincia y comparación regional (2024–2025).* *Nota.
> Elaboración propia a partir de INEC (2025b) y Banco Mundial (2026).*

![Figura 4. Brecha digital por provincia y comparación regional](figuras/figura2_brechas.png)

**Brecha urbano-rural y por quintil frente a los vecinos andinos.** Las cifras del Banco Mundial
describen el uso individual y no permiten comparar la desigualdad *interna* de cada país. Para
ello se emplearon los indicadores armonizados de la CEPAL (2025a), que aplican una misma
definición de hogar con acceso a internet fijo o móvil sobre el Banco de Encuestas de Hogares
(BADEHOG) y lo desagregan por zona y por quintil de ingreso. La Tabla 8 reúne, para cada país, el
último año común sin quiebres de serie.

Para el Ecuador, la serie por zona coincide con la del INEC empleada en este estudio (40,4 % urbano y 14,6 % rural en 2014; en 2022, 60,4 % en el total nacional, 70,1 % urbano y 38,0 % rural), lo que constituye una verificación de consistencia de esa serie. La serie por quintil, en cambio, no coincide con la tabulación propia de 2022: la CEPAL registra 28,1 % en el Q1 y 93,1 % en el Q5 (65,0 pp), mientras que los microdatos de la ENEMDU-TIC de ese año arrojan 39,3 % y 79,2 % (39,9 pp; Tabla 20). Como el total nacional y la serie por zona sí coinciden, la diferencia no proviene del nivel general de acceso sino de la forma de ordenar a los hogares en quintiles. Los cinco quintiles de la CEPAL promedian 63,7 %, por encima del total de 60,4 %, lo que es incompatible con quintiles de igual número de hogares; los metadatos del indicador solo establecen que se trata de hogares por quintil de ingreso sobre el BADEHOG, y el procedimiento de construcción del quintil no está documentado en los datos obtenidos, de modo que la discrepancia no puede atribuirse a un factor concreto. Por ello la comparación por quintil se presenta únicamente como exploratoria.

> **Tabla 8.** *Hogares con acceso a internet por zona y por quintil de ingreso: Ecuador y países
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
2025). Las brechas se calculan como diferencia de porcentajes sin redondear previamente, por lo que pueden diferir en una décima de la resta de las cifras mostradas (por ejemplo, 85,48 − 51,34 = 34,13 pp en América Latina y el Caribe). Para Bolivia, 2021 es el último año
disponible. Perú presenta un quiebre de serie en 2023 (el total de hogares pasa de 55,2 % a
89,6 % y el área rural de 20,1 % a 76,8 %), por lo que se excluye ese año.

En 2022, la brecha urbano-rural de hogares conectados del Ecuador (32,1 pp) fue menor que la de
Colombia (35,0 pp) y la de Perú (44,5 pp) y, con 2021 como último dato disponible, que la de
Bolivia (46,1 pp); también fue inferior a la del agregado de América Latina y el Caribe (37,4 pp),
aunque muy superior a la de Chile (10,0 pp). El nivel urbano del Ecuador (70,1 %) es similar al de
Colombia y Bolivia, por lo que la menor brecha se asocia sobre todo con una mayor conectividad rural
(38,0 %, frente a 32,2 % en Colombia, 25,0 % en Bolivia y 20,1 % en Perú).

En la brecha por quintil, el Ecuador presenta la mayor del conjunto (65,0 pp), pero esa cifra no es comparable con la tabulación propia de 2022 (39,9 pp), y la serie ecuatoriana por quintil de la CEPAL es más volátil que la de zona (45,2 pp en 2023, con 38,5 % en Q1 y 83,7 % en Q5); por eso solo se interpreta como indicio exploratorio. Estas comparaciones son asociativas y descriptivas: la CEPAL armoniza las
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
aprovechamiento, lo que es coherente, para el caso ecuatoriano, con la advertencia teórica de que el acceso es condición necesaria pero no suficiente (Scheerder et al., 2017; van Dijk, 2020).
Este indicador registra únicamente la primera opción de uso declarada por el informante, de modo que
no excluye usos secundarios educativos o laborales; aun así, la distribución ilustra bien la
jerarquía de usos predominante.

En síntesis, en 2025 el acceso a internet es menor en el quintil más pobre, en el área rural, en la población indígena y entre los jefes de hogar con menor instrucción, con una dispersión provincial considerable y un uso concentrado en la comunicación y el entretenimiento (OE2).

## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de hipótesis)

**Fuente de datos:** Banco Mundial (2026).

Esta sección responde al OE3 en el plano agregado: examina la relación estadística entre los factores socioeconómicos de contexto y el uso de internet y contrasta la hipótesis de investigación del plano agregado (Hi1).

### 4.3.1 Análisis de correlación

Se calcularon los coeficientes de correlación de Pearson y Spearman entre el uso de internet
(porcentaje de la población, Banco Mundial) y los principales factores socioeconómicos de
contexto, para el período 2000–2024; cada coeficiente se calcula sobre los años con dato
simultáneo de ambas series, por lo que el número de observaciones (*n*) difiere entre pares y se
informa en la Tabla 9. El uso de internet presenta una
correlación positiva muy fuerte y significativa con el PIB per cápita (*r* = 0,93;
*p* < 0,001) y con el grado de urbanización (*r* = 0,85; *p* < 0,001), y una correlación
negativa fuerte y significativa con la pobreza extrema (*r* = −0,71; *p* < 0,001). En
cambio, la relación con el gasto público en educación (*r* = 0,21; *p* = 0,42) y con el
desempleo (*r* = −0,18; *p* = 0,39) no resultó estadísticamente significativa. El coeficiente de Spearman, que no supone linealidad, coincide en el sentido y la significancia de las tres primeras asociaciones y en la ausencia de significancia de las dos últimas; en el gasto en educación su signo es negativo (ρ = −0,40; *p* = 0,110), opuesto al de Pearson, lo que ilustra la fragilidad de esa relación. Estas correlaciones se calculan en niveles, entre series anuales que crecen o decrecen a lo largo del tiempo; §4.3.2 examina su robustez frente a la tendencia común.

> **Tabla 9.** *Correlación (Pearson y Spearman) entre el uso de internet y factores socioeconómicos (2000–2024).*

| Factor (variable X) | *n* | *r* (Pearson) | *p* | ρ (Spearman) | *p* (Spearman) | Interpretación |
|---|---|---|---|---|---|---|
| PIB per cápita | 25 | 0,93 | <0,001 | 0,92 | <0,001 | Positiva muy fuerte |
| Población urbana (%) | 25 | 0,85 | <0,001 | 1,00 | <0,001 | Positiva muy fuerte |
| Pobreza < $2,15/día (%) | 23 | −0,71 | <0,001 | −0,73 | <0,001 | Negativa fuerte |
| Gasto en educación (% PIB) | 17 | 0,21 | 0,417 | −0,40 | 0,110 | No significativa |
| Desempleo (%) | 25 | −0,18 | 0,389 | −0,32 | 0,117 | No significativa |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La variable dependiente es el
porcentaje de individuos que usan internet. La interpretación se basa en el coeficiente de Pearson; ρ es el coeficiente de correlación de rangos de Spearman.

### 4.3.2 Modelo de regresión múltiple

Para examinar la asociación conjunta de los factores socioeconómicos se ajustó un modelo de
regresión lineal múltiple por mínimos cuadrados ordinarios (OLS), con el uso de internet como
variable dependiente y el PIB per cápita, la pobreza extrema y el gasto público en educación
como variables explicativas (n = 17 años: 2000 y 2009–2024, los años con dato simultáneo de las cuatro series). El modelo es globalmente significativo
y tiene R² = 0,86 (R² ajustado = 0,83; *p* del modelo < 0,001). Esto indica que el
modelo ajusta el 86 % de la variación observada del uso de internet en los 17 años
analizados; no establece cuánto de esa variación fue causado por los predictores (Tabla 10).

A nivel de coeficientes individuales, el PIB per cápita resultó positivo y significativo
(+0,014 pp de uso de internet por cada dólar adicional de PIB per cápita; *p* = 0,012). El
gasto en educación resultó significativo pero con signo negativo (*p* = 0,017), un resultado
contraintuitivo respecto a Hi1. La pobreza, pese a su fuerte correlación bivariada,
no resultó significativa dentro del modelo (*p* = 0,37).

> **Tabla 10.** *Coeficientes del modelo de regresión múltiple (variable dependiente: uso de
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
temporal, su signo se invierte (+4,44; *p* = 0,050; Tabla 11), lo que es coherente con que el coeficiente negativo en niveles sea inestable y no refleje un efecto sustantivo.

**Robustez frente a la tendencia común y a observaciones influyentes.** El uso de internet, el PIB
per cápita y la pobreza son series con tendencia: el PIB per cápita correlaciona con el año con
*r* = 0,94 (2000–2024), y el uso de internet con el año con *r* = 0,99 en los 17 años del modelo. Una
regresión en niveles entre series con tendencia puede arrojar asociaciones significativas aunque no
haya relación sustantiva (regresión espuria; Granger & Newbold, 1974), por lo que se estimaron
cuatro especificaciones adicionales (Tabla 11). Al añadir el año como regresor de tendencia, el
coeficiente del PIB per cápita pasa de 0,0136 (*p* = 0,012) a −0,0002 (*p* = 0,883) y el ajuste
sube a R² = 0,991, de modo que la asociación en niveles no se distingue de una tendencia común; en ese modelo la pobreza pasa a ser positiva y significativa (0,954; *p* = 0,025), lo que indica que su coeficiente depende de la especificación. El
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

> **Tabla 11.** *Robustez del modelo de regresión múltiple del uso de internet (Banco Mundial):
> coeficientes (valor *p*) según especificación.*

| Especificación | *n* | PIB per cápita | Pobreza < $2,15/día | Gasto en educación | Tendencia (año) | R² |
|---|---|---|---|---|---|---|
| Niveles (Tabla 10) | 17 | 0,0136 (0,012) | −1,197 (0,366) | −14,866 (0,017) | — | 0,862 |
| Niveles con tendencia lineal | 17 | −0,0002 (0,883) | 0,954 (0,025) | 4,439 (0,050) | 3,975 (<0,001) | 0,991 |
| Niveles sin el año 2000 | 16 | 0,0186 (0,001) | 2,937 (0,161) | −13,700 (0,011) | — | 0,858 |
| Primeras diferencias | 15 | −0,0022 (0,449) | 0,789 (0,235) | 3,012 (0,191) | — | 0,578 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La muestra de 17 años comprende 2000 y 2009–2024. En
primeras diferencias solo intervienen pares de años consecutivos; el *p* del modelo en diferencias
es 0,020. Valores *p* sin corrección por el diseño de las series (autocorrelación).

### 4.3.3 Contraste de la hipótesis

Sobre la base de los resultados anteriores se contrasta el par Hi1 y H01 planteado en §1.5 para el plano agregado. La
hipótesis nula (H01) sostiene que no existe asociación estadísticamente significativa entre
los factores socioeconómicos y el acceso a recursos tecnológicos. En la especificación en niveles
el modelo de regresión múltiple es globalmente significativo (*p* < 0,001) y las correlaciones con
el PIB per cápita y con la pobreza son fuertes y significativas (*p* < 0,001), por lo que **H01 se
rechaza únicamente en niveles**. Ese rechazo, sin embargo, no resiste las pruebas de §4.3.2: con
una tendencia lineal añadida el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras
diferencias ningún predictor lo es, de modo que la asociación en niveles es compatible con, pero no
se distingue de, una tendencia común de series que crecen en el tiempo. Por ello el contraste
agregado se considera exploratorio y la evidencia de la asociación se apoya, sobre todo, en los
resultados de corte transversal a nivel de hogar, que corresponden a Hi2 (§4.5 y §4.8), que no dependen de una tendencia
temporal.

En consecuencia, el respaldo a la hipótesis de investigación Hi1 en el plano agregado es parcial y
débil. En niveles se observa que mayores niveles de PIB per cápita se asocian con mayor acceso y,
en el análisis bivariado, que menores niveles de pobreza se asocian con mayor acceso; en cambio, el
componente referido al gasto público en educación no se sostiene, pues su relación bivariada no es
significativa y presenta un signo inesperado en el modelo multivariado. Conviene reiterar que, por
tratarse de un diseño no experimental sobre datos secundarios, estas asociaciones no autorizan a
inferir causalidad: describen una covariación histórica, no un mecanismo causal demostrado.

En síntesis, en el plano agregado Hi1 solo se sostiene en niveles y no resiste el control de la tendencia común; el respaldo principal a la asociación proviene de la evidencia a nivel de hogar (Hi2; §4.5 y §4.8).

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** INEC (2025b) y Banco Mundial (2026).

Esta sección responde al OE4: proyecta los principales indicadores de acceso hacia 2030, valida las proyecciones y estima el horizonte de cierre de la brecha urbano-rural.

### 4.4.1 Método central y contrastes

El componente prospectivo se construyó sobre el **suavizado exponencial doble de Holt** como
método central, por las razones metodológicas expuestas en §2.2.3 y §3.6.3: las series
disponibles son anuales, cortas y con tendencia pero sin estacionalidad —once observaciones en los
indicadores TIC del INEC, hasta veintiséis en los del Banco Mundial y diecinueve en las de
pobreza—, condiciones en las que un modelo de nivel y tendencia con parámetros estimados a partir de los
datos (minimizando el error de predicción a un paso) resulta más estable que alternativas de mayor
complejidad paramétrica (Hyndman & Athanasopoulos, 2021).

Para no depender de un único método se incorporaron **dos contrastes independientes**. El primero
es la **regresión lineal simple (OLS)** del indicador sobre el tiempo, que cumple una doble
función: provee una extrapolación interpretable —su pendiente es directamente la velocidad de
cambio anual— y, mediante los intervalos de predicción al 80 % y al 95 % de Draper y Smith (1998),
aporta la cuantificación de incertidumbre con la que se construyen los escenarios optimista y
pesimista (§4.4.3). El segundo es un modelo **ARIMA** cuyo orden se selecciona por criterio de
información de Akaike entre los candidatos (1,1,1), (0,1,1), (1,1,0) y (0,2,1); en las cinco
series analizadas el orden seleccionado fue (0,2,1) —segunda diferencia con un término de media
móvil—, resultado que debe leerse con la salvedad que se expone más adelante sobre la
comparabilidad del AIC. El conjunto de candidatos se acota a órdenes aptos para series breves,
y la literatura aplica ARIMA a series de telecomunicaciones (Nalawade & Pawar, 2015). Finalmente, una **media móvil de ventana 3** se calcula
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
frente a 17,1 %.

En hogares, personas y uso del Banco Mundial, el ARIMA con *d* fijado por KPSS coincide exactamente con Holt en la proyección a 2030 y en el MAPE (90,8 % y 1,21 en hogares; 97,5 % y 0,55 en personas; 96,1 % y 0,90 en el uso del Banco Mundial). La coincidencia es genuina y no un error de cálculo: en esas series el ajuste de Holt converge a los límites del espacio de parámetros (α = 1 y β = 0 en hogares y en el Banco Mundial; α = β = 0 en personas), con lo que equivale a una caminata aleatoria con deriva, ARIMA (0,1,0) con deriva, o a una tendencia lineal, que el ARIMA (0,1,1) con deriva reproduce cuando su coeficiente de media móvil es prácticamente −1 (−0,999 en personas). Por ello, en esas series las cifras de Holt y del ARIMA con *d* por KPSS no son contrastes independientes entre sí.

Además, Holt y ARIMA tratan 2020 y 2022 como años consecutivos por la ausencia
de 2021 en la serie TIC. Al declarar 2021 como dato faltante en el ARIMA (0,2,1), o al interpolarlo
linealmente antes de ajustar Holt, el acceso de los hogares proyectado a 2030 es de 89,8 % y de
89,4 % (frente a 94,5 % y 90,8 % de la especificación original), y el de las personas, de 95,2 % y
de 95,8 % (frente a 97,4 % y 97,5 %). En conjunto, las proyecciones de acceso se mantienen en un
rango de 89 % a 94,5 % para los hogares y de 95,2 % a 97,5 % para las personas; la cifra
tendencial de 94,5 % para los hogares es la más alta de ese conjunto y depende de la elección de
*d* = 2. Las Tablas 12 y 13 conservan la especificación original del servicio de pronóstico, y esta
sensibilidad se declara también como limitación (§5.2).

Antes de pasar a los resultados conviene distinguir dos planos que el capítulo utiliza en
adelante. Holt es el método **central** en el plano metodológico: es el que la literatura respalda
para esta clase de series y el que el sistema ajusta sobre todas ellas, de modo que siempre existe
una trayectoria de referencia comparable. El método **recomendado** es solo una referencia
operativa: es el que, serie por serie, obtuvo el menor MAPE en el *backtesting* de §4.4.2 sobre una
ventana de dos años, y es el que alimenta el escenario tendencial de §4.4.3. Las diferencias de MAPE
entre métodos son pequeñas en varias series (por ejemplo, 0,90 % de Holt frente a 0,91 % de ARIMA en
el uso del Banco Mundial), de modo que el resultado que sostiene este capítulo es la convergencia de
los métodos en un rango estrecho (§4.4.3) y no la superioridad de uno de ellos.

### 4.4.2 Validación por backtesting

Los cuatro métodos se validaron sobre la misma ventana de evaluación mediante *backtesting* con
retención de los dos últimos años observados: cada modelo se reentrenó sin ellos, se proyectaron
esos dos años y las predicciones se compararon contra el valor real mediante el error absoluto
medio (MAE) y el error porcentual absoluto medio (MAPE). Esta partición común permite comparar los
métodos con una misma evaluación, como hacen Ferreira et al. (2023), y la validación por serie es coherente con la advertencia de Krizanovic Cik et al.
(2016) de que ningún modelo es adecuado en todas las etapas de adopción. La Tabla 12 reporta el resultado
completo y la Figura 5 contrasta las trayectorias que cada método proyecta sobre una misma serie.

> **Tabla 12.** *Error de validación retrospectiva (hold-out de los dos últimos años) por método y serie.*

| Serie (n) | Holt | OLS | ARIMA | Media móvil | Recomendado |
|---|---|---|---|---|---|
| Hogares con internet, INEC (11) | 0,86 / 1,21 | 1,36 / 1,94 | 0,52 / 0,76 | 10,05 / 14,51 | ARIMA |
| Personas usan internet, INEC (11) | 0,43 / 0,55 | 0,23 / 0,29 | 0,87 / 1,11 | 7,62 / 9,65 | OLS |
| Teléfono inteligente, INEC (11) | 5,03 / 8,56 | 8,89 / 15,17 | 1,62 / 2,75 | 5,40 / 9,21 | ARIMA |
| Uso de internet, Banco Mundial (25) | 0,69 / 0,90 | 2,50 / 3,35 | 0,70 / 0,91 | 5,09 / 6,71 | Holt |
| Pobreza nacional, INEC (19) | 2,97 / 12,43 | 3,02 / 11,11 | 3,08 / 13,08 | 3,31 / 14,56 | OLS |

*Nota.* Elaboración propia; cifras obtenidas del servicio de pronóstico del sistema a partir de series del INEC (2025a, 2025b) y del Banco Mundial (2026). Cada
celda reporta MAE / MAPE; *n* es el número de observaciones anuales de la serie. El MAE se expresa
en las unidades de cada serie y el MAPE en porcentaje. El método recomendado es el de menor MAPE en una ventana de dos años, por lo que funciona como referencia y no como veredicto;
el orden ARIMA seleccionado por criterio de información de Akaike fue (0,2,1) en las cinco series (véase la salvedad sobre la comparabilidad del AIC en §4.4.1).
La media móvil de ventana 3 se reporta como verificación de cordura y no como contraste
metodológico.

> **Figura 5.** *Uso de internet: contraste entre los métodos de pronóstico y su error de validación.* *Nota. Elaboración propia a partir de INEC (2025b).*

![Figura 5. Uso de internet: contraste entre los métodos de pronóstico](figuras/figura_comparacion_modelos.png)

Tres lecturas se desprenden de la Tabla 12. Primera, **ningún método domina**: ARIMA obtiene el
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

Sobre el método recomendado por serie (Tabla 12) se proyectaron los principales indicadores de
acceso hacia el año 2030, con un horizonte de cinco años dentro del límite de quince establecido
en §3.6.3. La Tabla 13 presenta, para cada indicador, el valor proyectado por los tres métodos
—lo que permite valorar la sensibilidad del resultado a la elección del modelo— y los tres escenarios derivados (la Figura 6 los ilustra para el acceso a internet).

> **Tabla 13.** *Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y escenarios.*

| Indicador | 2025 | Holt | OLS | ARIMA | Pesim. | Tendenc. | Optim. |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet (%) | 71,3 | 90,8 | 89,0 | 94,5 | 83,5 | 94,5 | 94,5 |
| Personas que usan internet (%) | 80,1 | 97,5 | 95,4 | 97,4 | 90,5 | 95,4 | 100,0 |
| Personas con teléfono inteligente (%) | 59,3 | 82,3 | 83,9 | 68,6 | 68,6 | 68,6 | 93,5 |

*Nota.* Elaboración propia a partir de INEC (2025b), con horizonte de cinco años.
La columna 2025 es el valor observado; Holt, OLS y ARIMA son las proyecciones de cada método al
año 2030, y las tres últimas, los escenarios para ese mismo año. El escenario tendencial
corresponde al método recomendado por *backtesting* (Tabla 12); el optimista y el pesimista, a los
límites del intervalo de predicción al 80 % de la regresión lineal, expandidos cuando es necesario
para contener la proyección del método recomendado, de modo que no constituyen una distribución
probabilística calibrada. Los porcentajes se interpretan dentro del rango 0–100 %. Las bandas no son simétricas alrededor del escenario tendencial: el optimista coincide con el tendencial en los hogares y el pesimista, en el teléfono inteligente (véase el texto).

El contraste entre métodos es informativo por sí mismo. En las dos series de acceso a internet las
tres proyecciones convergen en un rango estrecho —entre 89,0 % y 94,5 % para los hogares, y entre
95,4 % y 97,5 % para las personas—, lo que indica que la conclusión sustantiva (el acceso
continuaría creciendo y se aproximaría a la universalización hacia el final de la década) no
depende de la elección del modelo. Esa convergencia también explica por qué, en el acceso de
los hogares, el escenario tendencial y el optimista aparecen con el mismo valor en la Tabla 13: el
tendencial sigue a ARIMA, el método recomendado para esa serie (94,45 %), y el optimista toma el
límite superior del intervalo de predicción al 80 % de la regresión lineal (94,48 %), que apenas lo
supera; ambos se redondean a 94,5 %. La coincidencia es un efecto del redondeo, no una banda de
incertidumbre nula. En la tenencia de teléfono inteligente, en cambio, la dispersión es amplia
(68,6 % según ARIMA frente a 83,9 % según OLS), porque la serie muestra una desaceleración reciente
que ARIMA recoge y la recta global no. Como ARIMA es el método recomendado y proyecta el valor más bajo, el escenario pesimista coincide con el tendencial (68,6 %); aquí la lectura prudente es el intervalo entre escenarios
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
que la tendencia histórica es, en este caso, indistinguible de una ausencia de tendencia.

Por esta razón, el tablero del sistema desarrollado para este estudio presenta como "no confiable" cualquier año de cierre posterior a 2075, aproximadamente medio siglo después del último dato, en lugar de mostrarlo como una fecha puntual. Con ese criterio, el año 2081 de la brecha de los hogares (56 años después de 2025) queda también marcado como no confiable: es la salida mecánica de una pendiente no significativa y no una estimación del cierre, y el 2482 de las personas lo es con mayor razón. Así se evita que una cifra matemáticamente válida pero sin poder predictivo se lea como un pronóstico.

De ambos ejercicios se desprende que la tendencia observada no permite estimar un horizonte de cierre de la brecha urbano-rural, ni en los hogares ni en las personas: la pendiente no es distinguible de cero y no puede estimarse de forma confiable cuándo, o si, se cerraría. El mínimo alcanzado en 2025 es alentador, pero no basta como evidencia de una convergencia sostenida; qué ocurra con la brecha en los próximos años queda como pregunta abierta, que requeriría series más largas y datos territoriales más finos, como los provinciales de §4.2.5.

### 4.4.5 Contraste externo de las proyecciones

**Fuente de datos:** FMI (2026); metas de conectividad de la UIT y la ONU (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022).

Para valorar la plausibilidad de las proyecciones propias, estas se contrastaron con dos
referencias externas independientes. La primera es un contraste contra un **pronóstico
institucional**: la proyección del PIB per cápita generada por el sistema (método ARIMA,
seleccionado por backtesting) se comparó con la del *World Economic Outlook* de abril de
2026 del Fondo Monetario Internacional, que constituye el pronóstico macroeconómico de
referencia a nivel internacional. Ambas trayectorias resultan consistentes: la diferencia
absoluta promedio en el período 2025–2030 es de 5,97 %, con una divergencia que crece
gradualmente desde −2,09 % en 2025 hasta −9,09 % en 2030 (ver Tabla 14). La proyección propia
es sistemáticamente más conservadora que la del FMI —lo esperable, dado que el método de
ARIMA extrapola la serie histórica observada sin incorporar los supuestos de política
económica que el FMI sí modela—, pero se mantiene en el mismo orden de magnitud y con la
misma dirección. Esta concordancia es una comprobación contextual de plausibilidad, no una
validación de exactitud: el pronóstico del FMI tampoco es un resultado observado y la
diferencia entre ambos aumenta con el horizonte.

> **Tabla 14.** *Proyección propia del PIB per cápita frente al World Economic Outlook del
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
cumplida" a partir del 95 % (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology,
2022). El contraste arroja un resultado dual: en el **uso individual de internet**, el
escenario tendencial del sistema para la serie del Banco Mundial (96,1 % en 2030, con Holt como método recomendado; serie no incluida en la Tabla 13) alcanzaría el
umbral numérico del 95 % precisamente en 2030. La comparación es orientativa: el indicador
del Banco Mundial se refiere a la población general y la meta a personas de 15 años o más,
por lo que no permite declarar cumplida la meta. En el **acceso de los hogares**, el escenario tendencial
(94,45 % en 2030) quedaría ligeramente por debajo del umbral, que se alcanzaría hacia 2031, y el
escenario pesimista lo situaría más lejos (83,47 % en 2030). Los dos contrastes tienen naturaleza
distinta: la comparación con el FMI contextualiza una extrapolación frente a otro pronóstico,
mientras que la meta de la UIT ofrece un referente normativo del ritmo, es decir,
a dónde debería llegar el país. Que el primero resulte favorable y el segundo solo parcialmente
refuerza la cautela de §4.4.4: la trayectoria inercial es favorable, pero en la dimensión del hogar queda ligeramente por debajo del umbral, donde pesa la brecha territorial y rural documentada en §4.2.

En síntesis, los indicadores de acceso convergen entre métodos hacia valores cercanos a la universalización en 2030, mientras que la tendencia observada no permite estimar un horizonte de cierre de la brecha urbano-rural (OE4).

## 4.5 Modelo predictivo del acceso a internet a nivel de hogar (profundización del OE3)

**Fuente de datos:** microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).

El análisis de §4.3 estableció la asociación entre factores socioeconómicos y acceso a
internet sobre series agregadas anuales (n = 17 años), un diseño informativo pero limitado
por el reducido número de observaciones, por la multicolinealidad entre agregados
nacionales y por la tendencia común de las series (§4.3.2). Para superar esas limitaciones, esta
sección desciende al nivel del **hogar individual**: se entrenaron modelos de clasificación
supervisada que predicen si un hogar tiene acceso a internet (según la ENEMDU-TIC) a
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
exactitud ponderada de 78,8 % y 78,5 % respectivamente (ver Tabla 15). El AUC de 0,795 de la regresión logística, obtenido en una única partición de prueba (semilla 42), es la cifra de referencia de este capítulo. Los otros dos valores que aparecen más adelante son verificaciones del mismo modelo: 0,811 con una validación cruzada de cinco pliegues agrupada por sector censal (1 288 sectores; entre 0,787 y 0,854 por pliegue; exactitud de 77,3 %) y 0,819 como media de 30 particiones aleatorias estratificadas (§4.5.3). Ambos muestran que la capacidad discriminativa no depende de la partición elegida ni de que hogares de un mismo sector aparezcan en el entrenamiento y en la prueba.

La exactitud debe leerse frente a la tasa sin información: como el 72,3 % de los hogares de la partición de prueba (ponderado)
tiene acceso, predecir siempre «con acceso» acertaría esa proporción, de modo que los modelos
mejoran la exactitud en unos 6 pp. Además, la sensibilidad es alta (0,92–0,94) pero la
especificidad es baja (0,44 en la regresión logística y 0,39 en el bosque): el modelo identifica
correctamente a menos de la mitad de los hogares sin acceso, y la exactitud balanceada es de 0,68
y 0,66.

El hallazgo de esta sección es, por tanto, que **la condición socioeconómica del hogar
contiene información que permite anticipar su acceso a internet con una discriminación moderada**
(AUC cercano a 0,80), pero no que el modelo sirva por sí solo para detectar a los hogares excluidos
con el umbral de 0,5; para fines de focalización habría que ajustar el umbral. Estos resultados son
evidencia descriptiva coherente con Hi2, no una prueba independiente de H01 ni de H02. El
bosque aleatorio no mejora de forma apreciable la discriminación en esta partición de prueba, pero
esa similitud no permite deducir que la relación sea aditiva o monótona.

> **Tabla 15.** *Desempeño de los modelos de clasificación sobre la partición de prueba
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
capacidad discriminativa reportada en la Tabla 15 y la práctica equivalencia entre la regresión
logística y el bosque aleatorio.

> **Figura 7.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 7. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

### 4.5.2 Determinantes del acceso a nivel de hogar

Los coeficientes estandarizados de la regresión logística —cuyas magnitudes son comparables
entre variables— y las importancias del bosque aleatorio son convergentes en la
identificación de los determinantes (ver Tabla 16 y Figura 8). En la regresión logística, las mayores
asociaciones positivas corresponden al tamaño del hogar (β = 1,17; *odds ratio* [OR] = 3,22), al
nivel de instrucción superior del jefe de hogar (β = 0,73; OR = 2,07 respecto a un jefe sin
instrucción), medio (β = 0,65; OR = 1,91) y básico (β = 0,39; OR = 1,47), a la presencia de algún
miembro que asiste a clases (β = 0,60; OR = 1,83) y al ingreso per cápita del hogar (β = 0,52;
OR = 1,68). El número de menores de 18 años presenta la mayor asociación negativa (β = −0,84;
OR = 0,43), manteniendo constante el tamaño del hogar: a igual número de miembros, los hogares con
más niños tienen menor probabilidad de estar conectados. El coeficiente del tamaño del hogar es condicional al número de menores y no
contradice, por tanto, el perfil de exclusión: un hogar más grande con igual número de niños
tiene más adultos y más fuentes potenciales de ingreso y de uso. En el bosque aleatorio, el
ingreso per cápita es la variable individual más importante (22,8 % de la importancia total),
seguida del tamaño del hogar (16,3 %) y de la edad del jefe (14,5 %); esta importancia por
reducción de impureza tiende a favorecer a las variables continuas o con muchas categorías (Strobl
et al., 2007), por lo que se interpreta junto con los coeficientes de la regresión logística y no
se calculó la importancia por permutación.

> **Tabla 16.** *Principales determinantes del acceso a internet del hogar según ambos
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

Estos resultados son coherentes, a nivel micro, con los determinantes que señalan la literatura
(Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) y la asociación del PIB per cápita del análisis
agregado (§4.3): el **ingreso**, la **educación** y la **composición del hogar**. Añaden
matices que el análisis agregado no podía revelar: la asociación positiva de tener miembros
estudiando, coherente con la demanda educativa de conectividad; la penalización asociada al
mayor número de menores, y la asociación negativa de la edad del jefe de hogar. Por tratarse de
datos observacionales de corte transversal, estos coeficientes describen asociaciones y no
efectos causales.

Para traducir estos coeficientes a una magnitud interpretable, la Tabla 17 reporta la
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

> **Tabla 17.** *Probabilidad de acceso a internet predicha por el modelo para perfiles de
> hogar contrastantes (partición de prueba, ola de julio de 2025).*

| Perfil de hogar | Acceso observado (%) | P. predicha logística (%) | P. predicha RF (%) | n (prueba) |
|---|---|---|---|---|
| Rural · jefe instrucción baja · ingreso bajo (C1) | 48,7 | 52,8 | 53,0 | 192 |
| Urbano · jefe instrucción media · ingreso intermedio (C2–C3) | 84,2 | 86,3 | 85,4 | 278 |
| Urbano · jefe instrucción superior · ingreso alto (C4) | 86,9 | 91,3 | 87,9 | 268 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b), ponderados por el
factor de expansión y calculados sobre la partición de prueba. La probabilidad predicha es el promedio ponderado de la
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
(0,793–0,842), 0,840 en 2024 (0,821–0,863) y 0,819 en 2025 (0,781–0,850; es la media de particiones citada en §4.5.1); los intervalos se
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

**Fuente de datos:** microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).

El análisis provincial de §4.2.5 ordenó las provincias en un ranking unidimensional. Esta
sección lo complementa con una **tipología multidimensional**: se agruparon las 24 provincias
mediante el algoritmo K-means (aprendizaje no supervisado) sobre cuatro rasgos estandarizados
de su perfil de brecha digital en 2025: el acceso total a internet del hogar, el acceso en el
área rural, la brecha interna urbano-rural y la variación del acceso total entre 2022 y 2025.
El número de grupos se seleccionó maximizando el coeficiente de silueta —una medida de la
calidad del agrupamiento— en el rango de 2 a 5, resultando óptimo k = 3 (silueta = 0,35). Cabe advertir que el agrupamiento emplea la estimación de 2025 de Pastaza, marcada como inestable según el criterio de §3.4; su efecto se evalúa más adelante.

El agrupamiento revela dos perfiles territoriales consolidados y un tercer grupo que depende de una estimación inestable (ver Tabla 18 y Figura 9):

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
- **Perfil atípico por estimación inestable** (1 provincia: Pastaza): el algoritmo la aísla en un grupo propio por una estimación de 2025 con acceso de 20,3 %, área rural de 15,6 %, brecha interna de 56,3 pp y variación **negativa** (−2,8 pp desde 2022). Estos valores descansan en un solo sector censal con un peso de expansión desproporcionado (§4.2.5). Guayas también registra una baja menor (−0,8 pp), pero pertenece al perfil intermedio por sus otros indicadores.

> **Tabla 18.** *Perfiles territoriales de brecha digital identificados por K-means
> (promedios por grupo, 2025).*

| Perfil | Provincias | Acceso total (%) | Acceso rural (%) | Brecha U-R (pp) | Variación 2022–2025 (pp) |
|---|---|---|---|---|---|
| Conectividad alta | 10 | 78,0 | 73,5 | 6,9 | +18,7 |
| Conectividad media / rezago rural | 13 | 64,8 | 52,6 | 24,0 | +15,6 |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | 20,3 | 15,6 | 56,3 | −2,8 |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC,
2025b). K-means sobre rasgos estandarizados (k-means++, 10 inicializaciones); k = 3
seleccionado por coeficiente de silueta (0,35) frente a k = 2 (0,34), k = 4 (0,32) y k = 5
(0,33). Se excluyen las zonas no delimitadas. Pastaza se agrupa con una estimación marcada como inestable (§3.4); véase la verificación de sensibilidad en el texto.

Para valorar la dependencia del tercer grupo respecto de la estimación inestable, se repitió el agrupamiento sin Pastaza como verificación de sensibilidad, sin modificar los resultados reportados en la Tabla 18. Con 23 provincias, el criterio de silueta selecciona k = 2 (silueta = 0,42) y los dos grupos resultantes reproducen exactamente la composición de los perfiles de conectividad alta (10 provincias) y media (13 provincias). El tercer perfil existe, por tanto, únicamente por la estimación inestable de Pastaza y no constituye evidencia independiente de un rezago crítico; la provincia requiere una estimación mejor medida, por ejemplo con una submuestra mayor o con la consolidación de varios años. 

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

## 4.7 La brecha emergente: posición regional en inteligencia artificial y asequibilidad (análisis complementario)

Esta sección no responde a ningún objetivo específico: proyecta los hallazgos hacia una desigualdad emergente, el uso de herramientas de inteligencia artificial (IA) generativa, situando al Ecuador entre sus vecinos andinos y dimensionando una posible barrera de precio. En el marco de los niveles de la brecha digital (van Dijk, 2020), el precio de las funciones de pago puede ser una barrera material, aunque existen modalidades gratuitas y, por tanto, el precio de una suscripción no mide el acceso total a la IA.

**Posición del Ecuador frente a sus vecinos andinos.** La literatura reciente permite situar el caso ecuatoriano, con la advertencia de que ninguna de sus fuentes es una encuesta de hogares. El informe de difusión de la IA del *AI Economy Institute* de Microsoft (Microsoft AI Economy Institute, 2026) se basa en telemetría agregada y anónima de la propia empresa, ajustada por la cuota de mercado de sistemas operativos y dispositivos, la penetración de internet y la población; no mide a los hogares ni permite distinguir ingreso o educación. Según ese informe, la proporción de la población que usó IA generativa en el segundo semestre de 2025 fue de 22,0 % en Colombia, 17,7 % en Ecuador, 14,7 % en Perú y 11,6 % en Bolivia. El Índice Latinoamericano de Inteligencia Artificial (ILIA) 2025 (Soto et al., 2025), elaborado por la CEPAL y el Centro Nacional de Inteligencia Artificial (CENIA) para 19 países, asigna al Ecuador 40,68 puntos y el décimo lugar, por debajo de Colombia (55,84; cuarto lugar) y de Perú (51,93; séptimo lugar) y por encima de Bolivia (26,06; decimoctavo lugar) (Tabla 19). El comunicado de presentación de la edición 2026 (Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe, 2026) informa que el Ecuador subió a 51,8 puntos (noveno lugar), frente a 56,8 de Colombia y 52,7 de Perú; esta cifra proviene del comunicado y no se contrastó con el documento oficial de esa edición.

> **Tabla 19.** *Posición del Ecuador frente a sus vecinos andinos en difusión y preparación para la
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

Las dos fuentes no coinciden en la posición relativa del Ecuador: según la telemetría de Microsoft supera a Perú (17,7 % frente a 14,7 %), mientras que según el ILIA queda por debajo de él (40,68 frente a 51,93 puntos). Solo coinciden en situarlo por debajo de Colombia y por encima de Bolivia. La discrepancia es esperable, pues miden fenómenos distintos (uso observado en una plataforma frente a un índice compuesto), y ninguna de las dos permite determinar por qué el Ecuador ocupa esa posición.

En cuanto a la asequibilidad, una suscripción hipotética de 20 USD mensuales equivaldría al 29,3 % del ingreso per cápita medio del primer quintil frente al 2,9 % del quinto, bajo un supuesto de precio y no de uso observado, pues la ENEMDU no mide el uso de IA. El procedimiento, la distribución por quintil y su discusión se presentan en el Anexo H; por su carácter complementario, este análisis no se incorpora a la discusión de §4.9 y se retoma entre las líneas de investigación futura (§5.4).

## 4.8 Descomposición de la brecha: características de los hogares frente a factores no observados (profundización del OE2 y del OE3)

**Fuente de datos:** microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).

Esta sección contribuye a los objetivos específicos 2 y 3: separa, en la brecha de acceso que el OE2 diagnostica, la parte asociada con las características socioeconómicas de los hogares que el OE3 examina de la parte que estas no explican. Los modelos de §4.5 muestran que el ingreso, la educación y otras características del hogar se asocian con el acceso a internet, pero no responden cuánto de la *diferencia* de acceso entre dos grupos corresponde a que sus hogares son distintos en esas características y cuánto persiste una vez que se las iguala. Esta sección aborda esa pregunta con una descomposición no lineal de Fairlie (2005), extensión de la descomposición de Blinder (1973) y Oaxaca (1973) a resultados binarios. La brecha entre un grupo de mayor acceso (A) y uno de referencia (B) se separa en una parte **explicada**, atribuible a diferencias en las características observadas, y una parte **no explicada**, que agrupa la oferta territorial, la infraestructura, los precios, las diferencias en los coeficientes y los factores no observados. Se comparan dos contrastes: urbano frente a rural y quintil 5 frente a quintil 1 de ingreso per cápita, en cada ola 2022–2025 y en la muestra agrupada con efectos fijos de año (n = 34 766 hogares). El procedimiento se describe en §3.6.3.

Los resultados dependen del contraste (Tabla 20 y Figura 10). Entre quintiles extremos de ingreso, las características observadas dan cuenta de casi toda la brecha: en la muestra agrupada, 36,7 pp de 37,3 pp (98 %; IC 95 %: 95–102 %), y el componente no explicado no se distingue de cero en ninguna ola, salvo un valor pequeño en 2022 (2,9 pp). Este resultado es en buena medida mecánico, porque el ingreso per cápita es la variable que define los quintiles: el grupo de ingreso aporta 26,4 pp (71 % de la brecha agrupada), la educación del jefe 6,0 pp (16 %) y las variables laborales 4,7 pp (12 %).

El contraste urbano-rural, en cambio, deja un componente no explicado material y significativo: en la muestra agrupada, 15,0 pp de 24,9 pp (60 %; IC 95 %: 54–67 %) se asocian con diferencias en las características de los hogares, y 9,9 pp (IC 95 %: 7,4–12,4 pp) permanecen sin explicar. Esa parte residual es mayor en 2022 (15,4 pp) que en 2025 (6,1 pp; IC 95 %: 1,1–10,6 pp), pero los intervalos de las olas individuales se solapan, de modo que no permiten afirmar que la reducción sea estadísticamente distinta entre años, lo que es coherente con que el descenso de la brecha urbano-rural no sea robusto (§4.1.2).

> **Tabla 20.** *Descomposición de Fairlie de la brecha de acceso a internet del hogar (puntos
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

*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b), ponderados por el factor de expansión. Descomposición no lineal de Fairlie (2005) con coeficientes logit agrupados (con indicador de grupo en el contraste urbano-rural y sin él en el de quintiles), promedio de 1 000 ordenamientos aleatorios de las variables. Intervalos de confianza percentil del 95 % por *bootstrap* de 1 000 réplicas por conglomerados (sector = ciudad + conglomerado). El quintil se construye por año con el ingreso per cápita del hogar ponderado; el acceso resultante en julio de 2025 (Q1 = 50,8 %; Q5 = 84,3 %) coincide con las cifras publicadas por el INEC (Tabla 4). La brecha urbano-rural de 2025 (17,7 pp) difiere de los 17,9 pp tabulados (§4.1.2) porque la descomposición utiliza solo los hogares con información completa en las variables del modelo (99,1 % de la muestra de 2025). Variables explicativas: logaritmo del ingreso per cápita, nivel de instrucción, edad (y su cuadrado), sexo, ocupación y afiliación a seguro del jefe, tamaño del hogar, número de menores, presencia de estudiantes y tenencia de la vivienda; no se incluyen el área ni la provincia.

> **Figura 10.** *Descomposición de la brecha de acceso a internet del hogar: contribución de cada grupo de variables y componente no explicado, por contraste y año.* *Nota. Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).*

![Figura 10. Descomposición de la brecha de acceso a internet del hogar por grupo de variables](figuras/figura_fairlie.png)

Dentro del contraste urbano-rural, la parte explicada de la muestra agrupada se reparte entre el ingreso (6,7 pp; 27 % de la brecha), la educación del jefe (3,8 pp; 15 %) y las variables demográficas del hogar (4,4 pp; 18 %), mientras que las variables laborales (0,6 pp) y la tenencia de la vivienda (−0,7 pp) contribuyen poco. Es decir, el rezago de los hogares rurales se asocia con menores ingresos y menor educación del jefe, pero también con una composición distinta del hogar, y no con una sola característica. La contribución demográfica suma contribuciones de signo opuesto (por ejemplo, número de menores y tamaño del hogar), que se compensan en parte, por lo que conviene leerla como un conjunto y no por variable.

El componente no explicado no debe interpretarse como discriminación ni como efecto causal del territorio. Reúne todo lo que las variables incluidas no capturan: disponibilidad y calidad de la oferta de conectividad (cobertura de redes, infraestructura), precios y competencia entre proveedores, factores no medidos del hogar (por ejemplo, habilidades digitales o preferencias) y diferencias en cómo las mismas características se asocian con el acceso en cada grupo. Con los datos disponibles no es posible repartir ese residuo entre esas explicaciones; lo que la descomposición muestra es que, en el contraste urbano-rural, una parte considerable de la brecha persiste entre hogares con características observadas comparables, lo que es compatible con un papel de la oferta territorial, pero no lo demuestra. Esta lectura es coherente con la tipología de §4.6, que muestra un rezago rural interno en 13 de las 24 provincias.

**Sensibilidad.** Se evaluó la robustez de estos resultados en tres frentes, con las estimaciones puntuales de la muestra agrupada. Primero, el reparto entre grupos depende del orden de sustitución de las variables, no así la parte explicada total. La estimación principal promedia 1 000 ordenamientos aleatorios de las variables individuales (ingreso: 6,7 pp en el contraste urbano-rural y 26,4 pp entre quintiles). Si en cambio se ordenan los cinco grupos de variables de forma aleatoria, fija o inversa, el ingreso aporta entre 7,4 y 7,8 pp en el contraste urbano-rural y entre 28,1 y 32,5 pp entre quintiles, algo más que en la estimación principal, y el resto de los grupos varía en magnitud pero no en signo. Segundo, al excluir las cuatro estimaciones provincia-año marcadas como inestables en §3.4 (554 hogares), la parte explicada del contraste urbano-rural pasa de 60 % a 63 % y la del contraste entre quintiles de 98 % a 97 %.

Tercero, la elección de los coeficientes importa más: con los de grupo de referencia (B) la parte explicada urbano-rural es de 64 % y la de quintiles de 97 %, y con los del grupo de mayor acceso (A) baja a 48 % y 66 %, respectivamente, porque las características se asocian de forma distinta con el acceso en cada grupo. En el contraste entre quintiles, la especificación con indicador de grupo, casi colineal con el ingreso por construcción, reduce la parte explicada a 90 %, y por ello no se adopta como principal. Como validación, la descomposición lineal de Oaxaca-Blinder (modelo de probabilidad lineal) con la misma especificación arroja una parte explicada de 54 % en el contraste urbano-rural y de 98 % entre quintiles, de modo que coincide en dirección y magnitud con la versión no lineal. La magnitud exacta del residuo urbano-rural, entre 35 % y 52 % de la brecha agrupada según los coeficientes empleados, depende de la especificación.

En síntesis, la brecha de acceso entre quintiles de ingreso corresponde casi por completo a diferencias en las características de los hogares, mientras que, entre áreas, una parte considerable persiste entre hogares comparables sin que los datos permitan atribuirla a una causa específica.

**Valoración de Hi2.** Con la evidencia de §4.5 y §4.8, la hipótesis de investigación Hi2 recibe un respaldo consistente en signo y estabilidad: el ingreso per cápita y la instrucción del jefe mantienen signo positivo en las cuatro olas, y la descomposición de Fairlie atribuye a las características observadas el 98 % de la brecha entre quintiles y el 60 % de la brecha urbano-rural, con intervalos percentil del 95 % obtenidos por *bootstrap* por conglomerados. Ese respaldo no se apoya en pruebas de significancia por coeficiente ni en errores estándar que incorporen el diseño muestral, de modo que H02 no se contrasta formalmente. La evidencia es asociativa y no autoriza a inferir causalidad.

## 4.9 Discusión de los resultados

Esta sección interpreta los resultados anteriores —y la propuesta tecnológica del Capítulo III— a
la luz del marco teórico y los antecedentes del Capítulo II. La discusión se organiza por objetivo
específico, y las limitaciones que condicionan cada lectura se recogen en §5.2. El argumento
general que recorre el capítulo es que los hallazgos empíricos del caso ecuatoriano son
compatibles, con matices, con el modelo teórico según el cual la brecha digital está estrechamente
asociada a desigualdades socioeconómicas estructurales. La descomposición de §4.8 introduce un
matiz central: la brecha de acceso entre grupos de ingreso es, en términos estadísticos, casi por
completo una diferencia en las características de los hogares, mientras que una parte considerable
de la brecha urbano-rural persiste entre hogares con características observadas comparables.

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

El diagnóstico de 2025 muestra que la brecha digital ecuatoriana se asocia con desigualdades socioeconómicas, en línea con el marco de Hilbert (2011): el acceso es menor en el quintil más pobre, en el área rural, en la población indígena y en los hogares de menor instrucción (§4.2). El contraste con la CEPAL se apoya en la Tabla 8, que aplica una misma definición de hogar conectado a los países de la región. En 2022, la brecha urbano-rural del Ecuador (32,1 pp) es menor que la del agregado de América Latina y el Caribe (37,4 pp) y que las de Colombia, Perú y Bolivia, y mayor que la de Chile (10,0 pp). Esto concuerda con la CEPAL (2025b), que documenta brechas por área superiores a 30 pp en la región, y es superior a los 27 pp de promedio que reportaba la CEPAL (2018), aunque los años y las coberturas difieren. La brecha urbano-rural de 17,9 pp de 2025 es menor que la de 2022, descenso cuya robustez no está establecida (§4.1.2). En la brecha por quintil no hay concordancia: la serie de la CEPAL para el Ecuador en 2022 (65,0 pp) difiere de la tabulación propia de ese año (39,9 pp), de modo que el contraste con los 20 pp que reportaba la CEPAL (2018) y con los 33,5 pp de 2025 no es concluyente y se mantiene como exploratorio (§4.2.7).

Respecto de otros autores, el perfil del excluido digital identificado en §4.2.4 —rural, del quintil más pobre, indígena y con bajo nivel de instrucción— es coherente con el hallazgo de Botello-Peñaloza (2015) para los hogares ecuatorianos de 2013, lo que sugiere que, pese al fuerte aumento del acceso en una década, la *estructura* de la exclusión se ha mantenido, aunque ambos estudios usan indicadores y unidades de análisis distintos. La preeminencia del nivel educativo como eje de mayor desigualdad (hasta 61,3 pp en el uso individual) concuerda con el papel del capital humano que Chinn y Fairlie (2007) sitúan entre los principales determinantes, si bien su análisis es entre países y no entre hogares.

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

La dimensión provincial (§4.2.5) amplía la literatura previa, que rara vez desciende a este nivel de desagregación para el Ecuador: el rango de 30,9 pp entre Azuay y Napo —máximo y mínimo de las estimaciones estables, no una estimación de la brecha— y la volatilidad de las estimaciones de las provincias amazónicas matizan el optimismo de la mejora nacional y muestran que el crecimiento agregado puede coexistir con rezagos territoriales persistentes.

La tipología territorial obtenida por aprendizaje no supervisado (§4.6) precisa este diagnóstico: las 24 provincias no forman un continuo homogéneo sino dos perfiles consolidados —conectividad alta con área rural integrada y conectividad media con rezago rural marcado— y un caso atípico, Pastaza, cuyo perfil depende de una estimación inestable y desaparece al excluirla. Este hallazgo dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no se reduce a la dicotomía urbano-rural: el rasgo que separa a los dos grupos mayoritarios no es su nivel de acceso urbano —relativamente alto en ambos— sino la integración o el abandono de sus zonas rurales internas, lo que desplaza el foco de la política desde el promedio provincial hacia la brecha *dentro* de cada provincia. Finalmente, la posición rezagada del Ecuador frente a la región en uso individual (§4.2.7) es consistente con la brecha global descrita por Norris (2001) y con el diagnóstico del Banco Mundial (2024).

### 4.9.3 Sobre la relación socioeconómica (OE3)

El contraste de Hi1 (§4.3) ofrece un respaldo parcial al modelo teórico de determinantes. En
niveles, la fuerte correlación del uso de internet con el PIB per cápita (*r* = 0,93) y con la
pobreza (*r* = −0,71), y la significancia global del modelo de regresión (R² = 0,86), son
coherentes con Chinn y Fairlie (2007) —para quienes el ingreso es el determinante principal— y con
Botello-Peñaloza (2015). Esa asociación, sin embargo, no resiste el control de la tendencia (el
*p* del PIB per cápita pasa a 0,883) ni las primeras diferencias (§4.3.2), de modo que es
compatible con una tendencia común de series que crecen en el tiempo y no se distingue de ella. El
peso del argumento recae, por ello, en la evidencia transversal a nivel de hogar (§4.5 y §4.8).

En el plano agregado, dos resultados exigen además una lectura cuidadosa. La pérdida de significancia de la pobreza en el modelo multivariado, pese a su fuerte correlación bivariada, es compatible con la multicolinealidad entre los predictores (por ejemplo, pobreza y urbanización con *r* = −0,96) y con la influencia del año 2000, cuya exclusión cambia el signo de su coeficiente; además, al añadir la tendencia, su coeficiente pasa a ser positivo y significativo (0,954; *p* = 0,025), lo que muestra que depende de la especificación (Tabla 11). El signo negativo y significativo del gasto en educación contradice la expectativa teórica; en lugar de interpretarlo como un efecto sustantivo, que carecería de respaldo teórico, se lo considera un resultado inestable, compatible con la multicolinealidad y con la serie corta, máxime cuando el análisis bivariado no halla asociación significativa y su signo se invierte al controlar la tendencia. Ninguno de los dos resultados permite inferir causalidad.

El modelo predictivo a nivel de hogar (§4.5) aporta una perspectiva complementaria a la
serie agregada: trabaja con 8 526 hogares de la ola de 2025 (y 34 766 en el conjunto
2022–2025), aunque sus predictores también pueden estar correlacionados. Un AUC cercano a
0,80 en la partición de prueba indica una capacidad de discriminación moderada con variables
socioeconómicas; no constituye por sí mismo una prueba independiente de la hipótesis
estadística sobre la serie agregada. Ingreso, instrucción del jefe de hogar y composición
figuran entre los predictores destacados, en línea con los factores estudiados por
Botello-Peñaloza (2015) en microdatos de 2013 y por Chinn y Fairlie (2007) entre países, aunque
esa coincidencia no demuestra estabilidad de los efectos durante una década. La regresión
logística y el bosque aleatorio obtienen AUC similares (0,795 y 0,798), y esa similitud tampoco
permite descartar interacciones o relaciones no lineales. Finalmente, el AUC medio de las 30
particiones por ola no muestra una caída monótona entre 2022 y 2025 (§4.5.3), por lo que la
evolución del AUC no se usa para sostener una menor estratificación del acceso; la señal
descriptiva disponible es el estrechamiento de la razón Q5/Q1 (de 2,01 a 1,66).

La descomposición de Fairlie (§4.8) precisa qué significa que los factores socioeconómicos se
asocien con el acceso. Entre los quintiles extremos de ingreso, las características observadas de
los hogares dan cuenta de casi toda la diferencia, un resultado en buena medida mecánico porque el
ingreso define los quintiles; la brecha por ingreso es, por tanto, en términos estadísticos, una
brecha de características de los hogares. Entre áreas, en cambio, alrededor del 40 % de la brecha
agrupada permanece sin explicar (entre 35 % y 52 % según los coeficientes empleados). Ello es
compatible con un papel de la oferta territorial y de la infraestructura —en línea con la
advertencia de Vicente y López (2011) de que la brecha regional no se reduce a la ruralidad ni al
ingreso, y con las brechas por área superiores a 30 pp que documenta la CEPAL (2025b)—, pero no lo
demuestra: el residuo reúne también precios, factores no observados y diferencias de coeficientes,
y sin datos de cobertura de red (por ejemplo, de la ARCOTEL a nivel de sector censal) no puede
repartirse. Las implicaciones de política son por ello condicionales: las medidas sobre la demanda
(ingreso, educación) se asocian con la brecha entre quintiles, y las medidas sobre la oferta en
las zonas rurales serían pertinentes para la parte urbano-rural no explicada, cuya contribución
relativa requiere información adicional.

En el contexto regional, la brecha urbano-rural del Ecuador en 2022 (32,1 pp) resulta menor que la de
Colombia, Perú y Bolivia con indicadores armonizados por la CEPAL (2025a), según la Tabla 8. Ello sugiere
que el componente urbano-rural no explicado (§4.8) se presenta en un país cuya
brecha urbano-rural no destaca entre las más amplias de la subregión, pero no permite atribuirlo a la oferta ni
saber si los vecinos presentan un residuo menor o mayor, porque la descomposición de Fairlie solo se
estimó para el Ecuador y las encuestas nacionales difieren en diseño y definición de zona.

### 4.9.4 Sobre las proyecciones (OE4)

Las proyecciones (§4.4) sugieren que, de mantenerse las tendencias, el uso de internet de las personas superaría el 95 % hacia 2030 (entre 95,4 % y 97,5 % según el método en la serie del INEC, y 96,1 % en el escenario tendencial de la serie del Banco Mundial) y el acceso de los hogares se ubicaría entre 89,0 % y 94,5 % (94,5 % en el escenario tendencial, que depende de la elección de la segunda diferencia; §4.4.1). Estos escenarios son plausibles a la luz de la trayectoria histórica y de la experiencia regional, pero deben leerse como extrapolaciones condicionales, no como pronósticos deterministas.

Para la brecha urbano-rural, la tendencia observada no permite estimar un horizonte de cierre: la pendiente no es estadísticamente distinta de cero (§4.4.4) y la extrapolación lineal (2081) es una cifra que el propio sistema marca como no confiable. Este resultado dialoga con van Dijk (2020) y la CEPAL (2018, 2025b), que insisten en que cerrar la brecha requiere intervención deliberada —infraestructura, asequibilidad y habilidades— y no la sola difusión espontánea de la tecnología; los datos de esta tesis, sin embargo, no permiten evaluar el efecto de esas intervenciones. El aporte del componente prospectivo es, por tanto, mostrar los límites de extrapolar la tendencia, no pronosticar el cierre.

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

El sistema de analítica desarrollado integra fuentes oficiales dispersas, automatiza los cálculos principales y presenta los resultados en un tablero y una API de consulta, lo que es coherente con la modalidad de proyecto integrador. No reemplaza los tabulados del INEC ni los indicadores del Banco Mundial: su aporte es articularlos en un flujo común de descarga, limpieza, análisis, predicción y visualización, cuya descripción, recursos, etapas y validación funcional se documentan en el Capítulo III (§3.8–§3.12) y en el Anexo G. La trazabilidad descrita en §3.10 permite rehacer las cifras de este capítulo, con la salvedad de la cifra del comunicado ILIA 2026 señalada en §4.7. Se trata de una herramienta de apoyo a la investigación y no de una plataforma institucional en producción, pues carece de autenticación, gestión multiusuario y actualización programada; su simulador de hogar (página *Modelo IA*) ilustra las asociaciones de la regresión logística, sujetas a su desempeño moderado (AUC cercano a 0,80), y no es un instrumento de decisión sobre hogares individuales.


---

<!-- origen: 05-capitulo5-conclusiones.md -->

# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El objetivo se cumplió sobre las series
2014–2025. El acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso por personas, de
45,6 % a 80,1 %, con pendientes de 3,80 y 3,06 pp por año (R² = 0,96; §4.1.1). La brecha
urbano-rural llegó en 2025 a su mínimo (17,9 pp en hogares), pero su reducción no constituye una
tendencia lineal robusta (R² = 0,15; *p* = 0,236; §4.1.2). Se concluye que el país avanzó en el
primer nivel de la brecha digital sin que ello asegure una convergencia territorial consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** El objetivo de describir la brecha de 2025 se
cumplió con la ola de julio. El acceso aumenta con el ingreso (33,5 pp entre los quintiles Q1 y Q5),
es menor en el área rural (17,9 pp) y en la población indígena (28,9 pp respecto a la mestiza), y
el nivel de instrucción es el eje de mayor desigualdad (hasta 61,3 pp en el uso individual de
internet; §4.2.4). La brecha por sexo es reducida y de sentido variable. El perfil del excluido
digital acumula desventajas: hogar rural, del quintil más pobre, indígena y de baja instrucción.

En el plano regional, el Ecuador ocupa el último lugar entre los seis referentes del Banco Mundial
en uso de internet (77,2 % en 2024; §4.2.7). En el territorial, el acceso de los hogares osciló
30,9 pp entre las provincias extremas con estimación estable (Azuay y Napo), rango observado entre
estimaciones con submuestras pequeñas y no una estimación de la brecha territorial. Napo (55,4 %),
Morona Santiago (61,8 %) y Orellana (62,8 %) figuran entre las de menor acceso estable, y la
tipología de §4.6 distingue provincias de conectividad alta, provincias con rezago rural y un caso
atípico, Pastaza, cuya estimación es inestable (§4.2.5, §4.2.6).

**C3 (cumplimiento del OE3 — asociación socioeconómica).** El objetivo se cumplió con un resultado
más matizado de lo esperado. En el plano agregado (Hi1), el uso de internet correlaciona con el PIB
per cápita (*r* = 0,93) y con la pobreza extrema (*r* = −0,71), y la regresión múltiple es
significativa (R² = 0,86; *p* < 0,001), por lo que H01 se rechaza solo en niveles: con una
tendencia añadida el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras
diferencias ningún predictor lo es (§4.3). El respaldo a Hi1 es parcial y débil, y la
multicolinealidad y la brevedad de la serie limitan la lectura de los coeficientes.

En el plano de los hogares (Hi2), con 34 766 hogares de la ENEMDU-TIC 2022–2025, el ingreso
per cápita y la instrucción del jefe mantienen signo positivo y orden de magnitud en las cuatro
olas, y las variables socioeconómicas discriminan el acceso con un AUC cercano a 0,80 (§4.5). La
descomposición de Fairlie sobre la muestra agrupada atribuye a las características de los hogares
el 98 % de la brecha entre los quintiles extremos, en parte de forma mecánica porque el ingreso
define los quintiles, y el 60 % de la brecha urbano-rural (§4.8). Hi2 cuenta, por tanto, con
respaldo consistente en signo y estabilidad, aunque sin prueba de significancia por coeficiente
ni errores estándar del diseño muestral (§5.2). Los hallazgos describen asociaciones y no
autorizan a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** El objetivo se cumplió con proyecciones evaluadas por
*backtesting*: Holt como método central, con OLS y ARIMA como contrastes (§4.4.2). De mantenerse las
tendencias, en 2030 el acceso de los hogares se ubicaría entre 89,0 % y 94,5 % según el método,
por debajo del umbral de 95 % de la UIT, y el uso de internet por personas entre 95,4 % y 97,5 %;
con 2021 como dato faltante o interpolado, la proyección de los hogares baja a entre 89,4 % y
89,8 % (§4.4.1, §4.4.3). La tendencia observada no permite estimar el horizonte de cierre de la
brecha urbano-rural (R² = 0,15; *p* = 0,236): el año 2081 de la extrapolación se marca como no
confiable (§4.4.4). Su cierre, por tanto, no puede darse por supuesto.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos se asocian
con el acceso a recursos tecnológicos en el Ecuador. El ingreso y la educación lo hacen de forma
consistente en los hogares; la pobreza y la ubicación provincial, con menor solidez, pues la
pobreza pierde significancia en el modelo multivariado (§4.3.2) y las estimaciones provinciales
proceden de submuestras pequeñas (§4.2.5). En la muestra agrupada 2022–2025, las características de
los hogares dan cuenta casi por completo de la brecha entre quintiles extremos, mientras que cerca
del 40 % de la brecha urbano-rural (9,9 de 24,9 pp) persiste entre hogares comparables, lo que es
compatible con un papel de la oferta territorial pero no lo demuestra (§4.8). El acceso creció
con fuerza entre 2014 y 2025, pero las desigualdades de fondo persisten, de modo que reducirlas
parece exigir políticas focalizadas en los grupos y territorios más rezagados y no la confianza en
una difusión espontánea de la tecnología.

**Conclusión tecnológica del proyecto integrador.** El producto cumple la finalidad aplicada de la
modalidad: convierte un problema de análisis de información dispersa en un sistema funcional
formado por un *backend*, los servicios estadísticos y un tablero interactivo de ocho vistas analíticas, que
cubre las cuatro dimensiones del estudio —histórica, actual, explicativa y prospectiva—. Permite
reproducir los resultados centrales de la tesis y verificar las cifras, con el alcance que §3.12
precisa: las pruebas automatizadas acreditan que los servicios funcionan sobre los datos reales,
y la coincidencia con las cifras del Capítulo IV se comprobó consultando los *endpoints*. El
artefacto no acompaña al documento desde fuera: es la implementación del método de integración,
análisis y visualización que la tesis propone.

## 5.2 Limitaciones del estudio

Los hallazgos deben interpretarse considerando las siguientes limitaciones:

- **Series cortas.** La serie TIC del INEC dispone de once observaciones anuales (2014–2025);
  los coeficientes de tendencia y los modelos de proyección son sensibles a valores atípicos y
  a la longitud de la serie, lo que amplía la incertidumbre, especialmente en el módulo
  prospectivo.
- **Diseño del módulo prospectivo.** La validación retrospectiva de §4.4.2 se apoya en una ventana
  de solo dos años, por lo que las diferencias de MAPE entre métodos próximos no deben leerse como
  una jerarquía definitiva; el orden del modelo ARIMA se elige por AIC entre cuatro candidatos con
  órdenes de diferenciación distintos (*d* = 1 y *d* = 2), cuyos AIC no son comparables, y la
  elección final entre métodos descansa en el MAPE fuera de muestra (§4.4.1). Los escenarios
  optimista y pesimista derivan del intervalo de predicción de la regresión lineal, de modo que no
  constituyen una distribución probabilística calibrada alrededor del método recomendado. Los
  cuatro métodos extrapolan la tendencia histórica y ninguno incorpora choques externos ni cambios
  de política.
- **Vacío y quiebre metodológico 2020–2021.** No existe dato TIC para 2021 y el período
  pandémico introduce un quiebre que obliga a interpretar con cautela las comparaciones que lo
  atraviesan. Holt y ARIMA tratan 2020 y 2022 como años consecutivos; al interpolar 2021 en Holt o
  declararlo faltante en ARIMA, la proyección de acceso de los hogares a 2030 baja a 89,4 % y
  89,8 %, respectivamente, frente a 90,8 % y 94,5 % de la especificación original (§4.4.1).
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
  leerse como un instrumento descriptivo de focalización y no como una clasificación definitiva;
  además, el perfil de Pastaza depende de una estimación inestable y desaparece al excluirla.
- **Estimaciones provinciales con submuestras pequeñas.** Las cifras por provincia, en especial
  el corte rural, se basan en muestras reducidas y conllevan mayor margen de error. En cuatro de
  las 96 estimaciones provincia-año un solo sector censal concentra más del 40 % del peso de
  expansión (§3.4), por lo que se marcan como inestables. Aun sin marca, las provincias con
  submuestras pequeñas siguen siendo ruidosas: Napo en 2025 se estima con 131 hogares y Morona
  Santiago con 94.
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

Estas limitaciones restringen el respaldo de la evidencia agregada de §4.3 a un nivel parcial y la
lectura de las proyecciones a escenarios condicionales. Dejan en pie los resultados a nivel de
hogar y la descomposición de §4.8, que se apoyan en microdatos y en cuatro olas, aunque sin errores
estándar del diseño muestral. Además, fundamentan las líneas de investigación futura de §5.4.

## 5.3 Recomendaciones

Cada recomendación se dirige a un actor y se deriva de un hallazgo del Capítulo IV.

**Al Ministerio de Telecomunicaciones y de la Sociedad de la Información (MINTEL).** Focalizar la
inversión en conectividad en los grupos con menor acceso en 2025: los hogares rurales (brecha de
17,9 pp), los del quintil de ingreso más bajo (33,5 pp frente al más alto) y la población indígena
(28,9 pp frente a la mestiza; §4.2). En el plano territorial, priorizar las provincias amazónicas
de menor acceso con estimación estable —Napo (55,4 %), Morona Santiago (61,8 %) y Orellana
(62,8 %)—; Pastaza requiere antes una medición más estable (§4.2.5). La tipología de §4.6 permite
diferenciar la estrategia por perfil, como sintetiza la Tabla 21, y los tabulados cantonales del
Censo 2022 (INEC, 2023) permiten afinar la focalización por cantón. Estas acciones pueden
articularse con la Política Pública de Transformación Digital 2025-2030 (MINTEL, 2025).

Puesto que el nivel de instrucción es el eje de mayor desigualdad (§4.2.4), las medidas de
conectividad deberían acompañarse de programas de competencias digitales, de modo que se aborde
también el segundo nivel de la brecha. La descomposición de §4.8 sugiere, además, distinguir el
tipo de medida: las que actúan sobre la demanda (ingreso, educación del jefe, composición del
hogar) se asocian con la brecha entre quintiles, y las que actúan sobre la oferta serían
pertinentes para el 40 % de la brecha urbano-rural agrupada que esas características no explican.
Esta distinción es una hipótesis de trabajo cuya evaluación requiere datos de cobertura de red.

> **Tabla 21.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. Dentro del grupo, priorizar las provincias amazónicas con estimación estable (Napo, Morona Santiago y Orellana). |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | Estimación de 2025 inestable (un sector concentra el 61,6 % del peso); el acceso bajo y la brecha U-R de 56 pp no son concluyentes | Mejorar la medición antes de intervenir (ampliar la submuestra o consolidar varios años) y, mientras tanto, incluirla en la focalización de las provincias amazónicas. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La focalización por
perfil responde a diferencias observadas entre grupos; su costo-eficiencia debe
evaluarse antes de aplicarla.

**Al Instituto Nacional de Estadística y Censos (INEC).** Ampliar la submuestra provincial de
la ENEMDU-TIC, consolidar varios años o producir estimaciones en áreas pequeñas para las
provincias con estimaciones inestables o con submuestras reducidas (Pastaza; Napo con 131 hogares
y Morona Santiago con 94 en 2025). Con las cifras actuales no es posible ordenarlas con
confianza, como muestran la validación con el Censo 2022 y la volatilidad interanual de sus
estimaciones (§4.2.5, §4.2.6).

**A la Agencia de Regulación y Control de las Telecomunicaciones (ARCOTEL).** Poner a disposición
datos de cobertura de red por sector censal, precios y suscripciones de internet fijo. Esos datos
permitirían contrastar si el componente no explicado de la brecha urbano-rural (9,9 pp en la
muestra agrupada; §4.8) se asocia con la oferta (Estacio Corozo, 2026).

**A la institución y al equipo responsable del sistema (ULEAM).** Preparar una versión desplegable
del tablero, con documentación de uso, control de versiones de datos, actualización programada de
fuentes y pruebas más amplias de rendimiento, accesibilidad y seguridad básica, para que pase de
artefacto de investigación a herramienta institucional de consulta (§5.2). Con cada nueva ola de
la ENEMDU-TIC conviene actualizar el pipeline de integración, reentrenar los modelos de hogar y
reevaluar por *backtesting* el método de proyección recomendado. Para seguir la estratificación del
acceso se propone monitorear la razón entre el acceso del quintil más rico y el del más pobre en
cada ola (2,01 en 2022 y 1,66 en 2025; §4.5.3).

## 5.4 Líneas de investigación futura

Las siguientes líneas se dirigen sobre todo a la comunidad académica.

- Diseños longitudinales de panel que sigan a los mismos hogares en el tiempo y técnicas de
  inferencia causal apropiadas, para ir más allá de la asociación estimada en este estudio.
- Análisis territorial de mayor resolución (cantonal y parroquial) y de sus brechas internas, con
  una tipología provincial refinada mediante más rasgos y unidades de menor escala.
- Incorporación de la calidad y la asequibilidad del servicio, de las habilidades y de los
  usos digitales, para abordar el segundo y tercer nivel de la brecha.
- Medición del acceso efectivo a las herramientas de inteligencia artificial generativa. La ENEMDU
  no mide uso de IA, de modo que el análisis de asequibilidad de §4.7 y del Anexo H descansa en un
  precio hipotético; futuras encuestas deberían incluir preguntas sobre uso, modalidad gratuita o
  de pago y gasto. Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide
  el uso de IA según el ingreso o la educación de los hogares en los países andinos; los datos de
  acceso de este trabajo pueden servir de base para ese diseño (Microsoft AI Economy Institute,
  2026; Soto et al., 2025).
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

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. Recuperado el 9 de abril de 2026 (comparación regional: 12 de junio de 2026), de https://data.worldbank.org/indicator

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Broadband Commission for Sustainable Development. (2018). *Advocacy target 2: Affordability* [Meta 2: asequibilidad]. International Telecommunication Union y UNESCO. https://www.broadbandcommission.org/advocacy-targets/2-affordability/

Centro Nacional de Inteligencia Artificial y Comisión Económica para América Latina y el Caribe. (2026, 20 de octubre). *ILIA 2026: 4ta edición revela que América Latina y el Caribe se juegan su futuro en IA en la colaboración regional para datos, talento y cómputo* [Comunicado de prensa]. CENIA. https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/

Cervantes Díaz, D. J., y Morales Caluña, E. R. (2026). Digital inequality in Ecuador: A multivariate analysis of ICT access and use using multiple correspondence analysis (MCA) and ENEMDU 2025 data. *Frontiers in Sociology, 11*, Artículo 1770327. https://doi.org/10.3389/fsoc.2026.1770327

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., y Wu, J. (2016). 5G in rural and low-income areas: Are we ready? En *2016 ITU Kaleidoscope: ICTs for a Sustainable World (ITU WT)* (pp. 1–8). IEEE. https://doi.org/10.1109/ITU-WT.2016.7805720

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., Bagula, A., y Wu, J. (2017). Bringing 5G into rural and low-income areas: Is it feasible? *IEEE Communications Standards Magazine, 1*(3), 50–57. https://doi.org/10.1109/MCOMSTD.2017.1700023

Chinn, M. D., y Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Comisión Económica para América Latina y el Caribe. (2018). *Estado de la banda ancha en América Latina y el Caribe 2017* (LC/TS.2018/11). Naciones Unidas. https://www.cepal.org/es/publicaciones/43365-estado-la-banda-ancha-america-latina-caribe-2017

Comisión Económica para América Latina y el Caribe. (2025a). *Hogares con acceso a Internet (banda ancha fija y/o móvil), por zona geográfica y por quintil de ingreso* [Conjunto de datos; indicadores 4891 y 4052]. CEPALSTAT. Recuperado el 9 de noviembre de 2026, de https://statistics.cepal.org/portal/cepalstat/

Comisión Económica para América Latina y el Caribe. (2025b). *Superar las trampas del desarrollo de América Latina y el Caribe en la era digital: El potencial transformador de las tecnologías digitales y la inteligencia artificial* (LC/CMSI.9/3/Rev.1). Naciones Unidas. https://www.cepal.org/es/publicaciones/80841-superar-trampas-desarrollo-america-latina-caribe-la-era-digital-potencial

Constitución de la República del Ecuador. (2008). Registro Oficial N.º 449, 20 de octubre de 2008. https://www.asambleanacional.gob.ec/sites/default/files/constituciondelarepublicadelecuador-incluyereformas-consultapopular7demayo.pdf

Cruz-Jesus, F., Vicente, M. R., Bacao, F., y Oliveira, T. (2016). The education-related digital divide: An analysis for the EU-28. *Computers in Human Behavior, 56*, 72–82. https://doi.org/10.1016/j.chb.2015.11.027

De La Hoz-Rosales, B., Camacho Ballesta, J. A., Tamayo-Torres, I., y Buelvas-Ferreira, K. (2019). Effects of information and communication technology usage by individuals, businesses, and government on human development: An international analysis. *IEEE Access, 7*, 129225–129243. https://doi.org/10.1109/ACCESS.2019.2939404

Draper, N. R., y Smith, H. (1998). *Applied regression analysis* (3.ª ed.). Wiley. https://doi.org/10.1002/9781118625590

Estacio Corozo, K. L. (2026). Crecimiento y concentración territorial del internet fijo en Ecuador: Comparación provincial 2024-2025. *Revista InGenio, 9*(2), 96–106. https://doi.org/10.18779/ingenio.v9i2.1292

Fairlie, R. W. (2004). Race and the digital divide. *Contributions in Economic Analysis & Policy, 3*(1), 1–38. https://doi.org/10.2202/1538-0645.1263

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Ferreira, G. O., Ravazzi, C., Dabbene, F., Calafiore, G. C., y Fiore, M. (2023). Forecasting network traffic: A survey and tutorial with open-source comparative evaluation. *IEEE Access, 11*, 6018–6044. https://doi.org/10.1109/ACCESS.2023.3236261

Fondo Monetario Internacional. (2026). *World Economic Outlook database: abril de 2026* [Conjunto de datos]. Recuperado el 5 de julio de 2026, de https://data.imf.org/Datasets/WEO

Fúquene-Patiño, J. (2025). *Fully Bayesian spectral clustering and benchmarking with uncertainty quantification for small area estimation* [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2512.15643

Galperin, H., y Arcidiacono, M. (2021). Employment and the gender digital divide in Latin America: A decomposition analysis. *Telecommunications Policy, 45*(7), Artículo 102166. https://doi.org/10.1016/j.telpol.2021.102166

Gmyrek, P., Winkler, H., y Garganta, S. (2024). *Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America* (ILO Working Paper 121). International Labour Office; The World Bank. https://doi.org/10.54394/TFZY7681

Granger, C. W. J., y Newbold, P. (1974). Spurious regressions in econometrics. *Journal of Econometrics, 2*(2), 111–120. https://doi.org/10.1016/0304-4076(74)90034-7

Gujarati, D. N., y Porter, D. C. (2009). *Basic econometrics* (5.ª ed.). McGraw-Hill/Irwin.

Hargittai, E. (2002). Second-level digital divide: Differences in people's online skills. *First Monday, 7*(4). https://doi.org/10.5210/fm.v7i4.942

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Holt, C. C. (2004). Forecasting seasonals and trends by exponentially weighted moving averages. *International Journal of Forecasting, 20*(1), 5–10. https://doi.org/10.1016/j.ijforecast.2003.09.015 (Obra original publicada en 1957)

Hosmer, D. W., Lemeshow, S., y Sturdivant, R. X. (2013). *Applied logistic regression* (3.ª ed.). Wiley. https://doi.org/10.1002/9781118548387

Humpiri Mamani, H. E. (2023). El acceso a Internet y los determinantes socioeconómicos en el Perú, período 2016-2019. *Semestre Económico, 12*(1), 39–49. https://doi.org/10.26867/se.2023.v12i1.143

Hyndman, R. J., y Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3.ª ed.). OTexts. https://otexts.com/fpp3/

Instituto Nacional de Estadística y Censos. (2023). *Censo de Población y Vivienda 2022: Uso de las Tecnologías de la Información y Comunicación* [Tabulado]. Recuperado el 8 de noviembre de 2026, de https://www.censoecuador.gob.ec/resultados-censo/

Instituto Nacional de Estadística y Censos. (2025a). *Pobreza por ingresos: Resultados diciembre 2025* [Conjunto de datos]. Recuperado el 22 de junio de 2026, de https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Conjunto de datos]. Recuperado el 9 de abril de 2026, de https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

International Telecommunication Union. (2025). *Measuring digital development: Facts and figures 2025*. https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/

International Telecommunication Union y Office of the Secretary-General's Envoy on Technology. (2022). *Achieving universal and meaningful digital connectivity: Setting a baseline and targets for 2030*. https://www.itu.int/itu-d/meetings/statistics/wp-content/uploads/sites/8/2022/04/UniversalMeaningfulDigitalConnectivityTargets2030_BackgroundPaper.pdf

James, G., Witten, D., Hastie, T., y Tibshirani, R. (2021). *An introduction to statistical learning: With applications in R* (2.ª ed.). Springer. https://doi.org/10.1007/978-1-0716-1418-1

Katz, R., Valencia, R., Callorda, F., Puig Gabarró, P., García Zaballos, A., Iglesias Rodríguez, E., y Dalio, M. (2024). *Impacto de la conectividad digital en hogares liderados por mujeres, individuos de pueblos indígenas o afrodescendientes en Ecuador* (Monografía IDB-MG-01177). Banco Interamericano de Desarrollo. https://doi.org/10.18235/0012873

Krizanovic Cik, V., Zagar, D., y Kordic, K. (2016). Comparison of models for prediction and forecast of broadband services adoption. En *2016 39th International Conference on Telecommunications and Signal Processing (TSP)* (pp. 33–39). IEEE. https://doi.org/10.1109/TSP.2016.7760824

Ley Orgánica de Telecomunicaciones. (2015). Registro Oficial, Tercer Suplemento N.º 439, 18 de febrero de 2015. https://www.telecomunicaciones.gob.ec/wp-content/uploads/downloads/2016/05/Ley-Org%C3%A1nica-de-Telecomunicaciones.pdf

Liborio, M. P., Ekel, P. Y., De Mello Lyrio, R., Bernardes, P., Soares, G. L., y Machado-Coelho, T. M. (2020). Structural equation modeling applied to internet consumption forecast in Brazil. *IEEE Access, 8*, 161816–161824. https://doi.org/10.1109/ACCESS.2020.3016286

MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. En L. M. Le Cam y J. Neyman (Eds.), *Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability* (Vol. 1, pp. 281–297). University of California Press. https://projecteuclid.org/euclid.bsmsp/1200512992

Martin, R. C. (2017). *Clean architecture: A craftsman's guide to software structure and design*. Prentice Hall. https://www.pearson.com/en-us/subject-catalog/p/Martin-Clean-Architecture-A-Craftsman-s-Guide-to-Software-Structure-and-Design/P200000009528

Martínez-Domínguez, M., y Mora-Rivera, J. (2020). Internet adoption and usage patterns in rural Mexico. *Technology in Society, 60*, Artículo 101226. https://doi.org/10.1016/j.techsoc.2019.101226

Microsoft AI Economy Institute. (2026). *Global AI adoption in 2025: A widening digital divide* [Informe]. Microsoft. https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2022). *Agenda de Transformación Digital del Ecuador 2022–2025* (Acuerdo Ministerial N.º MINTEL-MINTEL-2022-0022). https://dnpse.gobiernoelectronico.gob.ec/tipologias/observatorio/wp-content/uploads/2022/09/Agenda-transformacion-digital-2022-2025.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2025). *Política Pública de Transformación Digital 2025-2030* (Acuerdo Ministerial N.º MINTEL-MINTEL-2025-0005). Registro Oficial, Suplemento N.º 15, 8 de abril de 2025. https://strapi.lexis.com.ec/uploads/SRO_15_20250408_54e3378d79.pdf

Močnik, D., y Širec, K. (2010). The determinants of Internet use controlling for income level: Cross-country empirical evidence. *Information Economics and Policy, 22*(3), 243–256. https://doi.org/10.1016/j.infoecopol.2010.01.002

Montalbán Román, E. O. (2025). *La brecha digital y su impacto en la desigualdad social* [Ensayo académico, Universidad Laica Eloy Alfaro de Manabí]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/8611

Muñoz Olvera, E. Y., Jácome Bastidas, E. G., y Medina Espinoza, G. J. (2024). Análisis de la brecha digital y el acceso a recursos tecnológicos en las instituciones de educación secundaria en Ecuador. *Ciencia Latina Revista Científica Multidisciplinar, 8*(2), 6698–6719. https://doi.org/10.37811/cl_rcm.v8i2.11086

Nalawade, N. S., y Pawar, M. M. (2015). Forecasting telecommunications data with autoregressive integrated moving average models. En *2015 2nd International Conference on Recent Advances in Engineering & Computational Sciences (RAECS)* (pp. 1–6). IEEE. https://doi.org/10.1109/RAECS.2015.7453427

Norris, P. (2001). *Digital divide: Civic engagement, information poverty, and the Internet worldwide*. Cambridge University Press. https://doi.org/10.1017/CBO9781139164887

Núñez-Bernal, Y., Camargo-Henríquez, I., Isaza-Gonzalez, J., y Castillo, J. (2022). Availability and use of ICTs in rural areas in Panamá: Tulú case study. En *2022 8th International Engineering, Sciences and Technology Conference (IESTEC)* (pp. 273–278). IEEE. https://doi.org/10.1109/IESTEC54539.2022.00048

Oaxaca, R. (1973). Male-female wage differentials in urban labor markets. *International Economic Review, 14*(3), 693–709. https://doi.org/10.2307/2525981

OpenAI. (2026). *ChatGPT pricing* [Página web de precios del plan ChatGPT Plus]. Recuperado el 24 de septiembre de 2026, de https://openai.com/chatgpt/pricing/

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., y Duchesnay, É. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830. https://jmlr.org/papers/v12/pedregosa11a.html

Pressman, R. S., y Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8.ª ed.). McGraw-Hill Education. https://glencoe.mheducation.com/sites/0078022126/information_center_view0/table_of_contents.html

Rogers, E. M. (2003). *Diffusion of innovations* (5.ª ed.). Free Press.

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Runfola, D., Anderson, A., Baier, H., Crittenden, M., Dowker, E., Fuhrig, S., Goodman, S., Grimsley, G., Layko, R., Melville, G., Mulder, M., Oberman, R., Panganiban, J., Peck, A., Seitz, L., Shea, S., Slevin, H., Youngerman, R., y Hobbs, L. (2020). geoBoundaries: A global database of political administrative boundaries. *PLOS ONE, 15*(4), Artículo e0231866. https://doi.org/10.1371/journal.pone.0231866

Sánchez Pazmiño, D. (2026, 9 de octubre). *Apagón estadístico: ¿qué está pasando en el INEC en 2026?* El Quantificador. https://elquantificador.org/post/economia/2026-10-09-apagon-estadistico-inec/

Scheerder, A., van Deursen, A. J. A. M., y van Dijk, J. A. G. M. (2017). Determinants of Internet skills, uses and outcomes. A systematic review of the second- and third-level digital divide. *Telematics and Informatics, 34*(8), 1607–1624. https://doi.org/10.1016/j.tele.2017.07.007

Schober, P., Boer, C., y Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia, 126*(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864

Soto, Á., Durán, R., Moreno, A., Adasme, S., Rovira, S., Jordán, V., y Poveda, L. (Coords.). (2025). *Índice Latinoamericano de Inteligencia Artificial (ILIA) 2025* (Documentos de Proyectos LC/TS.2025/68). Comisión Económica para América Latina y el Caribe; Centro Nacional de Inteligencia Artificial. https://indicelatam.cl/wp-content/uploads/2025/10/Documento_ILIA_2025.pdf

Strobl, C., Boulesteix, A.-L., Zeileis, A., y Hothorn, T. (2007). Bias in random forest variable importance measures: Illustrations, sources and a solution. *BMC Bioinformatics, 8*, Artículo 25. https://doi.org/10.1186/1471-2105-8-25

Sunkel, G., y Ullmann, H. (2019). Las personas mayores de América Latina en la era digital: Superación de la brecha digital. *Revista CEPAL*, (127), 243–268. https://repositorio.cepal.org/handle/11362/44580

van Deursen, A. J. A. M., y Helsper, E. J. (2015). The third-level digital divide: Who benefits most from being online? En L. Robinson, S. R. Cotten, J. Schulz, T. M. Hale, y A. Williams (Eds.), *Communication and information technologies annual* (Vol. 10, pp. 29–52). Emerald. https://doi.org/10.1108/S2050-206020150000010002

van Dijk, J. A. G. M. (2020). *The digital divide*. Polity Press.

Veintimilla Rojas, C. M. (2025). *Análisis del gobierno electrónico y la brecha tecnológica en el Ecuador* [Tesis de grado, Universidad Técnica Particular de Loja]. Repositorio Institucional UTPL. https://dspace.utpl.edu.ec/handle/29.500.19856/73447

Vicente, M. R., y López, A. J. (2011). Assessing the regional digital divide across the European Union-27. *Telecommunications Policy, 35*(3), 220–237. https://doi.org/10.1016/j.telpol.2010.12.013

Wickham, H. (2014). Tidy data. *Journal of Statistical Software, 59*(10), 1–23. https://doi.org/10.18637/jss.v059.i10

Wooldridge, J. M. (2025). *Introductory econometrics: A modern approach* (8.ª ed.). Cengage Learning. https://www.cengage.com/c/introductory-econometrics-a-modern-approach-8e-wooldridge/9780357900161


---

<!-- origen: 07-anexos.md -->

# Anexos

- **Anexo A — Diccionario de variables.** Variables del Banco Mundial y del INEC, campos de microdatos y lista completa de predictores del modelo de hogar.
- **Anexo B — Recolección de datos y reproducibilidad.** Cobertura efectiva de las fuentes, características de cada ola de la ENEMDU-TIC y orden de ejecución del procesamiento.
- **Anexo C — Limpieza y transformación.** Problemas de los datos crudos, transformaciones y ejemplo de reestructuración a formato largo.
- **Anexo D — Métodos de proyección y de aprendizaje automático.** Notas metodológicas y configuración de cada técnica.
- **Anexo E — Arquitectura, trazabilidad y verificación del sistema.** Esquema de capas, trazabilidad de objetivos a servicios, pruebas por requisito, incrementos de desarrollo y versiones de software.
- **Anexo F — Tablas extensas de resultados.** Acceso a internet por provincia en 2025.
- **Anexo G — Capturas del tablero.** Vistas del sistema en ejecución.
- **Anexo H — Asequibilidad de una suscripción de IA por quintil de ingreso.** Análisis de escenarios que resume §4.7.

---

## Anexo A — Diccionario de variables

> **Tabla A1.** *Variables del Banco Mundial (World Development Indicators).*

| Variable | Código | Unidad | Definición operativa | Fuente primaria |
|---|---|---|---|---|
| Uso de internet | IT.NET.USER.ZS | % de la población | Individuos que usaron internet en los últimos tres meses, desde cualquier lugar y dispositivo | ITU |
| Suscripciones a telefonía móvil | IT.CEL.SETS.P2 | por cada 100 habitantes | Suscripciones activas a telefonía celular, prepago y pospago | ITU |
| Suscripciones a banda ancha fija | IT.NET.BBND.P2 | por cada 100 habitantes | Accesos fijos a internet con velocidad de descarga de al menos 256 kbit/s | ITU |
| PIB per cápita | NY.GDP.PCAP.CD | USD corrientes | Producto interno bruto dividido por la población a mitad de año | Cuentas nacionales del Banco Mundial y de la OCDE |
| Pobreza internacional | SI.POV.DDAY | % de la población | Población con menos de 2,15 USD diarios a precios internacionales de 2017 (PPA) | Banco Mundial |
| Alfabetización de adultos | SE.ADT.LITR.ZS | % de personas de 15 años y más | Personas que pueden leer y escribir una declaración breve y sencilla | UNESCO (UIS) |
| Gasto público en educación | SE.XPD.TOTL.GD.ZS | % del PIB | Gasto público total, corriente y de capital, en educación | UNESCO (UIS) |
| Desempleo total | SL.UEM.TOTL.ZS | % de la fuerza laboral | Fuerza laboral sin empleo que busca trabajo; estimación modelada | OIT |
| Población urbana | SP.URB.TOTL.IN.ZS | % del total | Población que vive en áreas urbanas según la definición nacional | División de Población de las Naciones Unidas |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). El PIB per cápita en USD corrientes no refleja el poder adquisitivo. La pobreza del Banco Mundial no es la pobreza por ingresos del INEC, que usa una línea nacional.

> **Tabla A2.** *Indicadores TIC del INEC (tabulados de la ENEMDU-TIC).*

| Indicador | Definición operativa | Población de referencia |
|---|---|---|
| Hogares con acceso a internet (%) | Hogares con servicio de internet en la vivienda, de cualquier tipo de conexión | Total de hogares |
| Personas que utilizan internet (%) | Personas que usaron internet en los últimos 12 meses, en cualquier lugar y dispositivo | Personas de 5 años y más |
| Personas con celular activado (%) | Personas con un teléfono celular con línea activa | Personas de 5 años y más |
| Personas con teléfono inteligente (%) | Personas con un teléfono celular inteligente | Personas de 5 años y más |
| Analfabetismo digital (%) | Personas sin celular activado, sin uso de computadora y sin uso de internet en los últimos 12 meses | Personas de 15 a 49 años |
| Equipamiento tecnológico del hogar (%) | Hogares con al menos un dispositivo tecnológico (computadora de escritorio, portátil o tableta) | Total de hogares |

*Nota.* Elaboración propia a partir de INEC (2025b). Las desagregaciones disponibles son nacional, área (urbana y rural), sexo, quintil de ingreso per cápita, nivel de instrucción y autoidentificación étnica. La serie histórica de 2014 a 2020 proviene de la encuesta multipropósito (diciembre) y la de 2022 a 2025, del módulo TIC (julio); no hay dato de 2021.

> **Tabla A3.** *Campos del microdato ENEMDU-TIC usados para construir las variables del modelo de hogar.*

| Variable del estudio | Campo del microdato | Construcción |
|---|---|---|
| Acceso a internet del hogar | vi20 | 1 si el hogar tiene servicio de internet (valor 1); 0 si no (valor 2) |
| Factor de expansión | fexp | Se usa tal cual como peso muestral |
| Área | area | 1 = urbana; 2 = rural |
| Provincia | ciudad | Los dos primeros dígitos del código de seis dígitos identifican la provincia |
| Vivienda propia | vi14 | 1 si la vivienda se está pagando (3) o está totalmente pagada (4) |
| Miembros, menores y estudiantes | p03, p07 (personas) | Conteo de miembros; conteo de menores de 18 años; 1 si algún miembro asiste a clases |
| Jefe del hogar | p04 | Persona con parentesco 1 |
| Sexo y edad del jefe | p02, p03 | 1 = hombre, 2 = mujer; edad en años cumplidos |
| Instrucción del jefe | nnivins | 1 = ninguno; 2 = alfabetización; 3 = básica; 4 = media o bachillerato; 5 = superior |
| Ocupación del jefe | condact | 1 si la condición de actividad está entre 1 y 6 |
| Seguro del jefe | p05a | 1 si el valor es distinto de 10 («ninguno») |
| Ingreso per cápita | ingpc | Ingreso per cápita del hogar; se usa su logaritmo |
| Identificador del hogar | ciudad, conglomerado, panelm, vivienda, hogar | Clave compuesta que une las bases de hogares y de personas |

*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b) y del programa de construcción del conjunto de datos. El identificador publicado del hogar no es confiable en todas las olas (en 2023 aparece en notación científica), por lo que se usa la clave compuesta.

> **Tabla A4.** *Los 37 predictores del modelo de acceso a internet del hogar.*

| Familia | Predictores | N.º |
|---|---|---|
| Territorio | Área urbana (referencia: rural); 23 indicadores de provincia (referencia: Azuay) | 24 |
| Jefe del hogar | Sexo mujer (referencia: hombre); instrucción alfabetización, básica, media o bachillerato y superior (referencia: ninguno); edad; ocupado; afiliado a seguro | 8 |
| Composición del hogar | Número de miembros; número de menores de 18 años; algún miembro asiste a clases | 3 |
| Vivienda | Vivienda propia | 1 |
| Ingreso | Logaritmo del ingreso per cápita | 1 |

*Nota.* Elaboración propia. El equipamiento tecnológico del hogar se excluye deliberadamente para evitar fuga de información (§3.6.3). Los predictores numéricos se estandarizan solo en la regresión logística.

---

## Anexo B — Recolección de datos y reproducibilidad

**Estrategia.** La recolección se diseñó en dos niveles: un nivel macro, con indicadores del Banco Mundial para el Ecuador obtenidos de su API pública, y un nivel micro, con encuestas de hogares del INEC obtenidas del portal web mediante rastreo automatizado y descarga directa. La automatización responde a la reproducibilidad: cada programa documenta la dirección exacta de cada archivo, la fecha y hora de la descarga y su *hash* MD5, y escribe un registro en formato JSON.

**Incidencias.** Dos indicadores del Banco Mundial (pobreza internacional y alfabetización) fallaron en el primer intento por tiempo de espera y se obtuvieron al repetir la consulta con un tiempo mayor. El INEC no publica datos TIC de 2021. Un paquete comprimido de tabulados de 2024 no pudo extraerse por caracteres especiales en un nombre interno, y se usó el Excel equivalente.

**Actualización.** En junio de 2026 se amplió el proceso para detectar el paquete de empleo más reciente (mayo de 2026) y para construir una capa de agregados ponderados desde microdatos. La última extracción de paquetes produjo 439 archivos sin errores.

**Datos crudos.** Los archivos descargados y extraídos (514 archivos, cerca de 791 MB) se conservan en el repositorio del proyecto, por lo que el procesamiento puede repetirse sin nuevas descargas. Los registros de cada proceso se guardan en la carpeta de registros del repositorio.

> **Tabla B1.** *Fuentes, series y cobertura efectiva.*

| Fuente | Serie o conjunto | Años efectivos | Observaciones |
|---|---|---|---|
| Banco Mundial | Uso de internet, PIB per cápita, población urbana, telefonía móvil | 2000–2024 | 25 por indicador |
| Banco Mundial | Banda ancha fija | 2001–2024 | 24 |
| Banco Mundial | Pobreza internacional (2,15 USD) | 2000–2025, sin 2001 y 2002 | 24 |
| Banco Mundial | Gasto público en educación | 2000 y 2009–2024 | 17 |
| Banco Mundial | Alfabetización de adultos | 2001–2024, con ocho vacíos | 16 |
| Banco Mundial | Desempleo total | 2000–2025 | 26 |
| Banco Mundial | Comparación regional (cuatro indicadores; Ecuador, Colombia, Perú, Bolivia, Chile y América Latina y el Caribe) | 2000–2024 (promedio regional hasta 2025) | 593 registros |
| INEC | Series TIC (seis indicadores; total, urbana y rural) | 2014–2025, sin 2021 | 11 años; 198 registros |
| INEC | Porcentajes TIC por desagregación | Julio de 2022 a julio de 2025 | 432 registros |
| INEC | Uso de internet por tipo de servicio | Julio de 2022 a julio de 2025 | 24 registros |
| INEC | Pobreza por ingresos (nacional, urbana y rural) | 2007–2025 | 214 registros |
| INEC | Empleo (14 indicadores; no se usa en el Capítulo IV) | 2007 a mayo de 2026 | 7 349 registros |
| INEC | Estimaciones provinciales (24 provincias, total, urbana y rural) | 2022–2025 | 288 registros |
| INEC | Microdatos de hogares para el modelo | Julio de 2022 a 2025 | 34 766 hogares |
| INEC | Censo 2022, uso de TIC por provincia | 2022 | 24 provincias |
| CEPAL | Hogares con internet por zona (indicador 4891) y por quintil (indicador 4052) | 2000–2023 | 844 registros |
| FMI | *World Economic Outlook*, PIB per cápita corriente | 2015–2031 | 17 |

*Nota.* Elaboración propia a partir de los conjuntos procesados. La serie TIC se toma del tabulado de series de la publicación más reciente; los archivos descargados corresponden a las publicaciones de 2017 a 2025. El modelo explicativo del Capítulo IV usa los 17 años en que coinciden las cuatro series (2000 y 2009–2024).

> **Tabla B2.** *Olas de la ENEMDU-TIC: hogares, factores de expansión y porcentaje de hogares con internet.*

| Ola | Hogares del módulo | Hogares analizados (%) | Suma de factores, módulo | Con internet, módulo (%) | Con internet, analizados (%) | Cifra oficial del INEC (%) |
|---|---|---|---|---|---|---|
| Julio de 2022 | 8 937 | 8 855 (99,1) | 4 857 175 | 60,4 | 60,5 | 60,4 |
| Julio de 2023 | 8 616 | 8 525 (98,9) | 5 022 207 | 62,2 | 62,4 | 62,2 |
| Julio de 2024 | 8 931 | 8 860 (99,2) | 5 146 753 | 66,0 | 66,2 | 66,0 |
| Julio de 2025 | 8 607 | 8 526 (99,1) | 5 256 715 | 71,3 | 71,4 | 71,3 |
| Total | 35 091 | 34 766 (99,1) | — | — | — | — |

*Nota.* Elaboración propia a partir de los archivos de hogares de cada ola (INEC, 2025b). Los porcentajes del módulo se calcularon con la variable de acceso a internet y el factor de expansión de todos los hogares con dato; los de los hogares analizados, sobre el conjunto de 34 766 hogares con información completa. Las cifras oficiales son las de los tabulados del INEC. La diferencia de hasta 0,2 puntos porcentuales entre columnas se debe a los hogares sin información completa.

> **Tabla B3.** *Orden de ejecución del procesamiento.*

| Paso | Programa | Entrada | Salida |
|---|---|---|---|
| 1 | download_banco_mundial.py; download_banco_mundial_regional.py | API del Banco Mundial | Archivos crudos y registros de descarga |
| 2 | download_inec_tic.py; download_inec_socio_v2.py | Portal del INEC | Archivos crudos y registros de descarga |
| 3 | extract_zips.py | Paquetes comprimidos | Archivos extraídos y registro de extracción |
| 4 | clean_all.py (y clean_pobreza_v2.py) | Archivos crudos | Indicadores del Banco Mundial, series y porcentajes TIC, empleo y pobreza |
| 5 | build_microdata_aggregates.py | Microdatos del INEC | Agregados de microdatos e inventario |
| 6 | build_provincias_tic.py | Microdatos ENEMDU-TIC | Estimaciones provinciales |
| 7 | build_ml_dataset.py | Microdatos ENEMDU-TIC | Conjunto de 34 766 hogares |
| 8 | concentracion_peso_provincial.py | Microdatos ENEMDU-TIC | Concentración del peso por sector |
| 9 | validacion_censo_2022.py | Censo 2022; pasos 6 y 8 | Validación provincial |
| 10 | download_fmi_weo.py; cepal_brecha_andina.py | API del FMI y de CEPALSTAT | Proyecciones del FMI e indicadores de la CEPAL |
| 11 | descomposicion_fairlie.py; revision_reestimaciones.py | Pasos 7 y 8 | Descomposición y reestimaciones |
| 12 | generar_figuras_tesis.py; generar_figura_propuesta.py | Conjuntos procesados | Figuras |
| 13 | validate_data_completeness.py | Conjuntos procesados | Informe de completitud |

*Nota.* Elaboración propia. No existe un programa maestro; el orden se deriva de las dependencias entre entradas y salidas. Los pasos 5 a 8 y 10 pueden ejecutarse en cualquier orden entre sí una vez cumplidos los previos.

---

## Anexo C — Limpieza y transformación

Los archivos crudos presentaron problemas que debieron resolverse antes del análisis.

- **Banco Mundial.** Veintisiete de 234 registros no tenían valor y se eliminaron (quedan 207). Los valores traían hasta 15 decimales y se redondearon a cuatro. La API entrega los datos en orden descendente por año y se reordenaron.
- **INEC, módulo TIC.** Los CSV usan punto y coma como separador de campos y coma decimal. Algunos archivos usan codificación latin-1 o cp1252, y los tabulados tienen encabezados en dos o tres filas. Se probaron varias codificaciones, se forzó el separador y se escribió un lector fila por fila que mapea cada columna a su categoría.
- **INEC, empleo.** Los períodos vienen como texto (por ejemplo, dic-25) y con años de dos dígitos; se convirtieron a año y mes numéricos.
- **INEC, pobreza.** El Excel tiene una hoja por área, filas vacías al inicio, el mes solo en la primera fila de cada grupo y anotaciones junto a los años. Un lector por hoja salta las filas vacías, propaga el mes y limpia las anotaciones; los valores marcados como no disponibles se ignoran.

Todos los archivos procesados usan UTF-8, coma como separador de campos y punto como separador decimal, con una sola fila de encabezado y sin valores nulos. Los tabulados de formato ancho se reestructuraron a formato largo (*tidy data*; Wickham, 2014). Por ejemplo, la fila de un tabulado del INEC con las columnas Encuesta, Período, Indicador, Total, Urbana y Rural (ENEMDU, jul-25, Hogares con internet, 71,3; 76,6; 58,7) pasa a tres filas del formato largo de la Tabla C1.

> **Tabla C1.** *Ejemplo de reestructuración a formato largo.*

| indicador | anio | area | valor | fuente |
|---|---|---|---|---|
| Hogares con acceso a internet (%) | 2025 | Total | 71.3 | INEC-ENEMDU-TIC |
| Hogares con acceso a internet (%) | 2025 | Urbana | 76.6 | INEC-ENEMDU-TIC |
| Hogares con acceso a internet (%) | 2025 | Rural | 58.7 | INEC-ENEMDU-TIC |

*Nota.* Elaboración propia a partir de INEC (2025b). Los nombres de columna y el separador decimal son los de los archivos procesados.

**Validación.** Tras la limpieza se contrastaron cifras con las publicaciones oficiales: los valores del PIB y del uso de internet coinciden con los del Banco Mundial; el 71,3 % de hogares con internet de 2025 y los porcentajes por quintil y área, con los tabulados del INEC; y la tasa de desempleo de diciembre de 2025 (2,6 %) y la pobreza nacional de diciembre de 2025 (21,37 %), con los boletines oficiales.

**Microdatos.** En junio de 2026 se añadió una capa de agregados ponderados por área, provincia, sexo y grupos de edad desde los microdatos. Esa capa complementa los tabulados, que siguen siendo la referencia para las cifras nacionales publicadas. El agregado provincial genérico inicial mezclaba provincias por no conservar el cero inicial del código y calculaba la proporción sobre una variable inadecuada; fue reemplazado por una reagregación específica del acceso a internet del hogar, que reproduce el valor nacional del INEC con una diferencia menor de 0,1 puntos porcentuales.

---

## Anexo D — Métodos de proyección y de aprendizaje automático

**Proyecciones.** El catálogo ofrece 19 series anuales: seis del INEC-ENEMDU-TIC, nueve del Banco Mundial y cuatro de pobreza del INEC. Una serie requiere al menos cuatro observaciones. Para cada una se calculan una regresión lineal con intervalos de predicción y un suavizado de Holt, y la API añade ARIMA y una media móvil. La validación retiene los dos últimos años; el método recomendado es el de menor MAPE. Los escenarios parten de la proyección recomendada: el tendencial es su valor central, y el optimista y el pesimista son los límites superior e inferior del intervalo de predicción al 80 % de la regresión lineal.

La brecha urbano-rural se proyecta ajustando una regresión lineal a la serie urbana menos rural de cada indicador. Si la pendiente es negativa, el año de cierre es el cruce de la recta con cero, siempre que sea posterior al último dato; si es positiva, la brecha se clasifica como en ampliación. Se exigen al menos cuatro años con datos simultáneos de ambas áreas.

**Limitaciones.** Las series son cortas (de 4 a 26 observaciones), por lo que el R² y el valor *p* pueden ser inestables. Los métodos extrapolan la tendencia histórica sin incorporar políticas ni choques. La ausencia de 2021 se trata como un año más. Los intervalos de predicción se ensanchan a horizontes largos.

**Aprendizaje automático.** El conjunto de 34 766 hogares se construyó con los microdatos de hogares y de personas de las cuatro olas, unidos con una clave compuesta. Todas las fases usan el factor de expansión como peso. La regresión logística se entrena con predictores numéricos estandarizados; el bosque aleatorio usa los valores originales. Que ambos modelos rindan de forma similar no permite concluir que la relación sea aditiva o monótona. El agrupamiento de las 24 provincias usa cuatro rasgos estandarizados, y la selección de k por silueta arrojó k = 3.

**Limitaciones.** Las olas son cortes transversales repetidos, no un panel, de modo que los coeficientes describen asociaciones y no efectos causales. Con 71,4 % de hogares con acceso en 2025, hay desbalance de clases. El agrupamiento reúne solo 24 unidades, con una silueta moderada.

> **Tabla D1.** *Configuración de las técnicas de análisis.*

| Técnica | Configuración |
|---|---|
| Tendencia lineal | Mínimos cuadrados (scipy.stats.linregress); intervalos de predicción de Draper y Smith al 80 % y al 95 %; valores truncados en cero |
| Holt | statsmodels, inicialización estimada y parámetros optimizados con el criterio por defecto de la biblioteca |
| ARIMA | Órdenes candidatos (1,1,1), (0,1,1), (1,1,0) y (0,2,1); se elige el de menor AIC |
| Media móvil | Ventana de 3 años; proyección constante igual al promedio de los tres últimos años |
| Backtesting | Retención de los 2 últimos años; MAE y MAPE; mínimo de 4 observaciones de entrenamiento para Holt |
| Horizonte | De 1 a 15 años |
| Regresión logística | Penalización L2 con C = 1, máximo de 2 000 iteraciones, semilla 42; predictores numéricos estandarizados; peso muestral |
| Bosque aleatorio | 300 árboles, mínimo de 5 observaciones por hoja, semilla 42; peso muestral |
| Partición | 75 % entrenamiento y 25 % prueba, estratificada por la variable objetivo; semilla 42 |
| AUC repetido | 30 particiones estratificadas 75/25 con semillas de 0 a 29 |
| Validación agrupada | Cinco pliegues agrupados por sector (ciudad más conglomerado), ola 2025 |
| K-means | Inicialización k-means++, 10 arranques, semilla 42; k entre 2 y 5 por silueta |
| Descomposición de Fairlie | Semilla 20260515; 1 000 ordenamientos en la estimación puntual y 40 por réplica; 1 000 réplicas *bootstrap* por conglomerados |
| Criterio de inestabilidad provincial | Un sector con más del 40 % del peso de expansión provincial |

*Nota.* Elaboración propia a partir del código del sistema. El programa de la descomposición usa 1 000 réplicas por defecto, las del resultado reportado en el Capítulo IV. La penalización L2 con C = 1 es la configuración por defecto de scikit-learn.

---

## Anexo E — Arquitectura, trazabilidad y verificación del sistema

**Esquema de capas del *backend*.** Las flechas indican la dirección de las dependencias.

```
 Cliente React ──HTTP/JSON──►  presentation/api.py        Rutas REST, validación, CORS
                                      │ llama a
                                      ▼
                               use_cases/                 AnalysisService, ForecastService,
                                      │                   MLService y puerto DataPort
                                      │ lee a través del puerto
                                      ▼
                               infrastructure/            DataRepository: CSV a memoria
                               data_repository.py         (implementa DataPort)

                               domain/entities.py         Entidades Pydantic (no importadas
                                                          por los servicios)

 main.py (composición): crea DataRepository y los tres servicios y los inyecta en create_router
```

> **Tabla E1.** *Trazabilidad de objetivos a vistas, rutas de la API y servicios.*

| Objetivo | Vista | Rutas de la API | Servicio |
|---|---|---|---|
| OE1 | Tendencias (/tendencias) | /api/analisis/pobreza-vs-internet; /api/analisis/empleo-vs-internet; /api/pobreza; /api/tic/series | AnalysisService.evolucion_pobreza_vs_internet, evolucion_empleo_vs_internet |
| OE1 | Narrativa (/) y Detalles (/detalles) | /api/kpis; /api/tic/series; /api/tic/porcentajes; /api/analisis/brecha-quintil; /api/analisis/brecha-provincia; /api/banco-mundial/comparacion-regional; /api/comparativo/fuentes | AnalysisService.calcular_kpis, brecha_por_quintil, brecha_provincia, comparacion_regional |
| OE1 | Sin vista dedicada | /api/analisis/tendencias | AnalysisService.analizar_tendencias |
| OE2 | Brechas (/brechas) | /api/analisis/brecha-urbano-rural; brecha-quintil; brecha-etnia; brecha-desagregaciones; resumen-tic; /api/tic/uso-internet | AnalysisService.brecha_urbano_rural, brecha_por_quintil, brecha_por_etnia, desagregaciones_tic, resumen_tic |
| OE2 | Provincias (/provincias) | /api/analisis/brecha-provincia | AnalysisService.brecha_provincia |
| OE2 | Sin vista dedicada | /api/analisis/perfil-brecha | AnalysisService.perfil_brecha_digital |
| OE2 | Modelo IA (/modelo-ia), tipología | /api/ml/clustering-provincias | MLService.clustering_provincias |
| OE3 | Correlaciones (/correlaciones) | /api/analisis/correlacion | AnalysisService.correlacion_indicadores |
| OE3 | Sin vista dedicada | /api/analisis/matriz-correlaciones | AnalysisService.matriz_correlaciones |
| OE3 | Proyecciones (/proyecciones), modelo explicativo | /api/analisis/regresion-multiple | ForecastService.regresion_multiple |
| OE3 | Modelo IA, modelo y determinantes | /api/ml/modelo-acceso; /api/ml/evolucion-determinantes | MLService.modelo_acceso, evolucion_determinantes |
| OE3 | Modelo IA, simulador | GET /api/ml/simulador/config; POST /api/ml/simular | MLService.simulador_config, simular |
| OE4 | Proyecciones | /api/prediccion/catalogo; /api/prediccion/{serie_id}; /api/prediccion/cierre-brecha | ForecastService.catalogo, proyectar, cierre_brecha |
| OE4 | Proyecciones, contraste externo | /api/prediccion/validacion-externa | ForecastService.validacion_externa |
| Transversal | Todas (estado de conexión) | /api/status | DataRepository.summary |

*Nota.* Elaboración propia a partir del módulo de rutas de la API y de las llamadas de cada página del tablero. La API expone además rutas de consulta de datos (Banco Mundial, empleo, pobreza y microdatos) que no se asignan a un objetivo. Son 40 rutas en total.

> **Tabla E2.** *Requisitos, pruebas automatizadas y resultado.*

| Requisito | Archivos de prueba | Pruebas | Qué verifican | Resultado |
|---|---|---|---|---|
| RF1 | Análisis; API | 8 | KPI, tendencias sobre serie perfecta, cruces de pobreza y empleo con internet | Aprobadas |
| RF2 | Análisis; API | 11 | Brechas por área, quintil y etnia (con el período más reciente), perfil, desagregaciones y comparación regional | Aprobadas |
| RF3 | Análisis; API | 8 | Estructura provincial, resumen territorial, marcado de estimaciones inestables y año inválido | Aprobadas |
| RF4 | Aprendizaje automático | 3 | Estructura, orden por acceso y k fijo | Aprobadas |
| RF5 | Análisis; API | 9 | Correlación por pares, código inválido, matriz simétrica e interpretación | Aprobadas |
| RF6 | Pronóstico; API | 3 | Estructura de la regresión múltiple y VIF | Aprobadas |
| RF7 | Aprendizaje automático | 10 | Estructura, métricas, curva ROC, coeficientes, año inválido, determinismo, evolución, especificidad y AUC repetido | Aprobadas |
| RF8 | Aprendizaje automático; API | 9 | Probabilidad en rango, monotonía en ingreso e instrucción, recorte de valores, perfiles sin provincias inestables y entradas inválidas | Aprobadas |
| RF9 | Pronóstico; API | 11 | Catálogo, proyección, tres modelos, límites del horizonte, métricas de error y serie inexistente | Aprobadas |
| RF10 | Pronóstico; Aprendizaje automático; API | 5 | Cierre de la brecha y contraste con el FMI y la meta de la UIT | Aprobadas |
| Seguridad (§3.10.2) | API; extracción de paquetes | 18 | CORS, filtros literales y limitados, rutas fuera del destino, enlaces simbólicos y límites de paquetes | Aprobadas |
| Datos y completitud | API; validación de datos | 8 | Estado, uso de internet, microdatos y detección de conjuntos ausentes | Aprobadas |
| Total | Seis archivos | 103 | | 103 aprobadas |

*Nota.* Elaboración propia. Resultado de la ejecución de la suite del *backend* con la versión de Python y de las bibliotecas de la Tabla E4. Las pruebas no fijan las métricas de error de pronóstico ni el AUC (solo exigen un AUC superior a 0,65). El frontend suma 13 pruebas de catálogos de traducción, también aprobadas. La accesibilidad (RNF5) se verifica con una auditoría automatizada del frontend y no con esta suite.

> **Tabla E3.** *Incrementos de desarrollo reconstruidos del historial de versiones.*

| Incremento | Período | Producto | Evidencia (confirmaciones) |
|---|---|---|---|
| 1 | 9 de abril a 28 de junio de 2026 | Descarga y limpieza de datos; servicio de análisis y de pronóstico con regresión lineal y Holt; API; tablero inicial; pruebas; microdatos y brecha provincial | 306bdcc, 80aa615, 40ee423, 6ebf059 |
| 2 | 2 a 6 de julio de 2026 | Rediseño de la interfaz; servicio de aprendizaje automático; vista Modelo IA y mapa coroplético; validación externa con FMI y UIT; VIF y curva ROC | ded4bab, 6bb4c3f, 42a523c, 6cd2b3b, 890f965 |
| 3 | 20 de julio a 25 de agosto de 2026 | Comparación de modelos de proyección; ARIMA y media móvil; URL base de la API configurable; interfaz bilingüe | 82761a5, 73a73d3, 90226ba, dbd7989, 1f33424 |
| 4 | 13 a 26 de septiembre de 2026 | Identidad visual; temas claro y oscuro; accesibilidad y auditoría de 238 estados; CORS y filtros seguros; extracción segura de paquetes; puerto de datos; carga diferida de rutas | 4c25a68, 4748329, e05d328, 6cfb0b1, c047e45, 76f38c6 |
| 5 | 8 y 9 de noviembre de 2026 | Rediseño editorial (Narrativa y Detalles); marcado de estimaciones inestables; validación con el Censo 2022; descomposición de Fairlie; simulador de hogar; reestimaciones; modo de defensa; indicadores andinos de la CEPAL | 50c87dd, 4c40a93, 9c0d5f3, f24b3d6, 7e0bc8b, 6a911f5, fd6c048, 9686519 |

*Nota.* Elaboración propia a partir del historial de versiones del repositorio (`git log`). Los incrementos son una agrupación posterior por tema y período.

> **Tabla E4.** *Versiones de software.*

| Componente | Mínimo declarado | Versión verificada |
|---|---|---|
| Python | 3.12 | 3.14.6 |
| FastAPI | 0.135.0 | 0.139.2 |
| Starlette (dependencia de FastAPI) | — | 1.3.1 |
| Pydantic (dependencia de FastAPI) | — | 2.13.4 |
| Uvicorn | 0.44.0 | 0.51.0 |
| pandas | 3.0.0 | 3.0.3 |
| NumPy | 2.4.0 | 2.5.1 |
| SciPy | 1.17.0 | 1.18.0 |
| statsmodels | 0.14.0 | 0.14.6 |
| scikit-learn | 1.5.0 | 1.9.0 |
| openpyxl | 3.1.0 | 3.1.5 |
| requests | 2.32.0 | 2.34.2 |
| matplotlib | 3.9.0 | 3.11.1 |
| python-docx | 1.1.0 | 1.2.0 |
| pytest | 8.0.0 | 9.1.1 |
| httpx | 0.27.0 | 0.28.1 |
| Node.js | 18 | 26.0.0 |
| React y React DOM | 19.2.4 | 19.2.5 |
| react-router-dom | 7.14.0 | 7.18.3 |
| Recharts | 3.8.1 | 3.8.1 |
| lucide-react | 1.8.0 | 1.8.0 |
| Vite | 8.0.4 | 8.2.2 |
| Plugin de React para Vite | 6.0.1 | 6.0.1 |
| ESLint | 9.39.4 | 9.39.4 |
| Playwright | 1.61.1 | 1.61.1 |
| axe-core | 4.10.3 | 4.10.3 |

*Nota.* Elaboración propia. Las versiones de Python provienen del entorno virtual del proyecto y las del cliente, del archivo de bloqueo de npm. El archivo de requisitos de Python declara solo versiones mínimas y no existe archivo de bloqueo para Python; las del cliente se declaran con el prefijo de compatibilidad de npm (^).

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

*Nota.* Elaboración propia a partir de la reagregación de los microdatos ENEMDU-TIC de julio de 2025 (INEC, 2025b), con el factor de expansión. La muestra del módulo comprende 8 607 hogares. Las estimaciones rurales de provincias con submuestras reducidas conllevan mayor margen de error. Se marca como inestable la estimación de Pastaza porque un solo sector concentra el 61,6 % de su peso de expansión (umbral: 40 %; §3.4).

---

## Anexo G — Capturas del tablero en ejecución

Las capturas se obtuvieron el 14 de noviembre de 2026 con el sistema en ejecución (API local y cliente de desarrollo), en español, tema claro y ventana de escritorio de 1 440 px de ancho. Cada imagen muestra la región más informativa de la vista, de hasta unos 1 100 px de alto. Corresponden a la interfaz posterior a la revisión editorial de noviembre de 2026 e incluyen las ocho vistas analíticas y el simulador de hogar. Muestran cifras citadas en el cuerpo del documento (por ejemplo, 71,3 % de hogares con internet, *r* = 0,927 en Correlaciones, AUC = 0,795 en Modelo IA y rango provincial de 30,9 pp en Provincias).

> **Figura G1.** *Vista Narrativa (página de entrada).* Titular con el resultado principal, introducción del problema y de los datos, mapa de hogares con internet por provincia y encabezado de la primera sección (acceso urbano y rural, 2014–2025). El resto de la página recorre, con cada sección encabezada por su hallazgo, las brechas actuales, la posición regional, la asociación con los factores socioeconómicos, la descomposición, las proyecciones, los límites, las implicaciones y la conclusión.

![Anexo G1. Vista Narrativa (página de entrada)](figuras/anexo_g/dashboard.png)

> **Figura G2.** *Vista Detalles.* Introducción de la vista y tarjetas de los seis indicadores clave (hogares con internet, 71,3 %; personas que usan internet, 80,1 %; teléfono inteligente, 59,3 %; analfabetismo digital, 2,1 %; pobreza por ingresos, 21,4 %; desempleo, 3,1 %), cada una con su fuente y su período. Debajo, los paneles de evolución, desigualdad, territorio, contexto regional y fuentes.

![Anexo G2. Vista Detalles](figuras/anexo_g/detalles.png)

> **Figura G3.** *Vista Brechas.* Introducción de la vista y comparación urbano-rural de los indicadores TIC (pestaña inicial), con pestañas para quintil de ingreso, etnia, sexo y educación, resumen 2025 y uso de internet.

![Anexo G3. Vista Brechas](figuras/anexo_g/brechas.png)

> **Figura G4.** *Vista Correlaciones.* Introducción y explorador de correlación de Pearson y Spearman entre pares de variables (PIB per cápita frente a uso de internet: *r* = 0,927; *n* = 25), con la lectura del valor *p* y la advertencia sobre las correlaciones espurias.

![Anexo G4. Vista Correlaciones](figuras/anexo_g/correlaciones.png)

> **Figura G5.** *Vista Tendencias.* Introducción y cruce de series: teléfono inteligente por área, pobreza frente a internet, empleo adecuado frente a internet y pobreza por área (2007–2025).

![Anexo G5. Vista Tendencias](figuras/anexo_g/tendencias.png)

> **Figura G6.** *Vista Provincias.* Rango observado entre provincias con estimación estable (30,9 pp; no es una estimación de la brecha territorial), indicadores de mayor y menor acceso, mapa coroplético del acceso a internet en el hogar (2025) y *ranking* de las 24 provincias; más abajo, la tabla de detalle urbano-rural.

![Anexo G6. Vista Provincias](figuras/anexo_g/provincias.png)

> **Figura G7.** *Vista Proyecciones.* Introducción, proyección al 2030 con las líneas de Holt, OLS y ARIMA y la banda de confianza del 80 %, y panel de metodología y validación retrospectiva (*backtesting*; MAE y MAPE). Más abajo, el cierre de la brecha urbano-rural, la regresión múltiple asociacional (R² = 0,86), el contraste externo con el *World Economic Outlook* del FMI y las metas 2030 de la UIT y la ONU.

![Anexo G7. Vista Proyecciones](figuras/anexo_g/proyecciones.png)

> **Figura G8.** *Vista Modelo IA.* Selector de ola, tamaño de la muestra, AUC de la regresión logística y del bosque aleatorio (0,795 y 0,798), tabla comparativa de métricas y determinantes e importancias. Más arriba, el simulador; más abajo, las matrices de confusión, la evolución 2022–2025 y los perfiles territoriales de K-means.

![Anexo G8. Vista Modelo IA](figuras/anexo_g/modelo_ia.png)

> **Figura G9.** *Vista Simulador de hogar (vista Modelo IA).* Hogar típico de la muestra (jefe con instrucción básica, área urbana, Guayas), con la probabilidad estimada de tener internet (76,3 %) frente al promedio nacional de la ola 2025 (71,4 %, hogares con información completa), 4,9 pp por encima; el resultado es asociativo y no causal (§3.8.1).

![Anexo G9. Vista Simulador de hogar (vista Modelo IA)](figuras/anexo_g/simulador.png)

*Simulador de hogar.* El simulador devuelve, para un hogar hipotético, la probabilidad de acceso a internet según la regresión logística de la ola 2025 y la compara con la línea base nacional (71,4 %). Se alimenta de las rutas GET /api/ml/simulador/config y POST /api/ml/simular, recorta las entradas numéricas al rango observado, ofrece perfiles predefinidos que omiten las provincias inestables y declara en la interfaz que el resultado es asociativo y no causal (§3.8.1). La Figura G9 muestra uno de esos perfiles.


*Nota.* Elaboración propia. Capturas del sistema en ejecución; reproducibles con las instrucciones del archivo de lectura del repositorio.

---

## Anexo H — Asequibilidad de una suscripción de inteligencia artificial por quintil de ingreso

Este anexo desarrolla el análisis de escenarios que §4.7 resume. A diferencia de las secciones del Capítulo IV, no mide el uso observado de inteligencia artificial (IA) —variable no disponible en la ENEMDU—, sino la carga económica que representaría su adopción. Se utilizó el ingreso per cápita mensual real de los hogares (microdatos ENEMDU-TIC de julio de 2025, n = 8 526 hogares, ponderado por el factor de expansión) y se contrastó con el costo de una suscripción mensual a un servicio de IA generativa en dos escenarios de precio: 20 USD, correspondiente al plan individual de referencia ChatGPT Plus (OpenAI, 2026), y 5 USD, como escenario hipotético de plan reducido. La meta del 2 % de la Comisión de Banda Ancha corresponde al precio de un servicio de banda ancha de nivel básico como proporción del ingreso nacional bruto per cápita; no define la asequibilidad de una suscripción de IA según el ingreso de cada quintil (Broadband Commission for Sustainable Development, 2018).

> **Tabla H1.** *Costo de una suscripción de IA como proporción del ingreso per cápita mensual,
> por quintil de ingreso (Ecuador, 2025).*

| Quintil de ingreso | Ingreso per cápita (USD/mes) | IA a 20 USD/mes (% del ingreso) | IA a 5 USD/mes (% del ingreso) |
|---|---|---|---|
| Q1 (más pobre) | 68,3 | 29,3 | 7,3 |
| Q2 | 131,0 | 15,3 | 3,8 |
| Q3 | 192,6 | 10,4 | 2,6 |
| Q4 | 291,7 | 6,9 | 1,7 |
| Q5 (más rico) | 683,5 | 2,9 | 0,7 |

*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC de julio de 2025 (INEC, 2025b; ingreso per cápita ponderado por el factor de expansión). Los precios de la IA constituyen supuestos de escenario, no valores observados.

El ejercicio muestra una diferencia de carga relativa cercana a diez a uno: para el quintil más pobre, una suscripción de 20 USD mensuales equivale al 29,3 % de su ingreso per cápita, frente al 2,9 % del quintil más rico. En el escenario de 5 USD, las proporciones serían 7,3 % y 0,7 %, respectivamente. Estos cocientes comparan un precio individual con el ingreso per cápita medio de cada quintil; no permiten afirmar qué proporción de hogares podría pagar el servicio ni establecer un umbral oficial de asequibilidad para la IA.

El modelo de §4.5 identifica asociaciones entre ingreso, educación, residencia y acceso a internet. Es plausible que esas condiciones influyan también en la contratación de servicios de IA de pago, pero la ENEMDU no pregunta por uso ni gasto en IA, de modo que estos datos no permiten identificar hogares con ambas formas de exclusión ni cuantificar una eventual doble exclusión.

Las brechas de acceso documentadas en §4.2 —33,5 pp entre quintiles, 28,9 pp entre la población indígena y la mestiza y 17,9 pp entre el área urbana y la rural— acotan desde el inicio quién puede usar servicios de IA en línea, pues un hogar sin conexión no puede utilizarlos. Gmyrek et al. (2024) llegan a una conclusión análoga con datos laborales de América Latina, incluido el Ecuador: casi la mitad de los puestos que podrían beneficiarse de la complementariedad con la IA generativa se ven limitados por la falta de uso de tecnologías digitales, un efecto más marcado en los países más pobres, de modo que la brecha digital funciona como un cuello de botella para los beneficios potenciales de la IA. Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide el uso de IA según el ingreso o la educación de los hogares en los países andinos, lo que impide verificar empíricamente esa doble exclusión (§5.4).

Este análisis es prospectivo y de escenario: sus resultados dependen de supuestos de precio que pueden variar —la tendencia a la baja de los costos podría atenuar la brecha— y comparan el costo de una suscripción individual con el ingreso per cápita del hogar. La existencia y magnitud de una brecha de uso de IA quedan como preguntas empíricas abiertas.

---

**Repositorio.** El repositorio del proyecto contiene los archivos completos de metadatos (fuentes, procesos de recolección y limpieza, metodologías, arquitectura y diccionario de variables), los programas, los datos crudos y procesados y los registros de descarga a los que se resumen en estos anexos.
