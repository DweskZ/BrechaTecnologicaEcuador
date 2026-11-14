# Resumen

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

# Abstract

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

# Lista de abreviaturas y siglas

| Sigla | Significado |
|---|---|
| AIC | Criterio de Información de Akaike |
| API | Interfaz de Programación de Aplicaciones |
| ARCOTEL | Agencia de Regulación y Control de las Telecomunicaciones |
| ARIMA | Modelo autorregresivo integrado de media móvil |
| AUC | Área bajo la curva ROC |
| CAGR | Tasa de crecimiento anual compuesta |
| CEPAL | Comisión Económica para América Latina y el Caribe |
| ENEMDU | Encuesta Nacional de Empleo, Desempleo y Subempleo |
| FMI | Fondo Monetario Internacional |
| H01, H02 | Hipótesis nulas del plano agregado y del plano de los hogares |
| Hi1, Hi2 | Hipótesis de investigación del plano agregado y del plano de los hogares |
| IC | Intervalo de confianza |
| INEC | Instituto Nacional de Estadística y Censos |
| KPSS | Prueba de estacionariedad de Kwiatkowski, Phillips, Schmidt y Shin |
| MAE | Error absoluto medio |
| MAPE | Error porcentual absoluto medio |
| MINTEL | Ministerio de Telecomunicaciones y de la Sociedad de la Información |
| OE | Objetivo específico |
| OLS | Mínimos cuadrados ordinarios |
| OR | Razón de momios (*odds ratio*) |
| PIB | Producto interno bruto |
| pp | Puntos porcentuales |
| Q1, Q5 | Primer y quinto quintil de ingreso (más pobre y más rico) |
| ROC | Característica operativa del receptor |
| TIC | Tecnologías de la información y la comunicación |
| UIT | Unión Internacional de Telecomunicaciones |
| ULEAM | Universidad Laica Eloy Alfaro de Manabí |
| VIF | Factor de inflación de la varianza |

# Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

# Capítulo I — Introducción y planteamiento del problema

## 1.1 Introducción

La transformación digital ha situado a las tecnologías de la información y la comunicación
(TIC) en el centro del desarrollo socioeconómico contemporáneo. El acceso a internet dejó de
ser un servicio accesorio para convertirse en una condición de participación plena en la
educación, el trabajo, los servicios financieros y la vida pública. En este escenario, la
desigualdad en el acceso, el uso y la apropiación de las TIC, conocida como brecha digital,
se ha consolidado como un determinante del desarrollo y un amplificador de las desigualdades
socioeconómicas preexistentes (Hilbert, 2011; Norris, 2001).

El Ecuador ilustra esa tensión. El acceso ha crecido de forma sostenida, pero de manera desigual
entre áreas, niveles de ingreso, grupos étnicos y provincias, y los datos necesarios para relacionar
esa desigualdad con las condiciones socioeconómicas se encuentran dispersos en fuentes con formatos
y periodicidades distintas. El planteamiento del problema (§1.2.1) documenta este contexto.

Este trabajo aborda ese vacío mediante analítica de datos aplicada a fuentes oficiales. Integra datos
del Instituto Nacional de Estadística y Censos (INEC) y del Banco Mundial en un sistema reproducible
que caracteriza la brecha digital en cuatro dimensiones: su evolución histórica (pasado), su estado
actual y su desagregación social y territorial (presente), su asociación estadística con los factores
socioeconómicos (dimensión explicativa) y su proyección futura (dimensión prospectiva). Ofrece además
una interfaz de programación de aplicaciones (API) y un tablero interactivo de ocho vistas analíticas
para su exploración. La relevancia del trabajo es teórica, práctica y social, como se detalla en la
justificación (§1.4).

El documento se organiza en cinco capítulos: el planteamiento del problema (I), el marco teórico (II), el diseño metodológico y el sistema de analítica (III), los resultados y su discusión según los cuatro objetivos específicos (IV) y las conclusiones, limitaciones y recomendaciones (V). Al final se incluyen las referencias y los anexos.

## 1.2 Planteamiento y formulación del problema

### 1.2.1 Planteamiento del problema

**Nivel macro (contexto global).** La evidencia comparativa converge: desde los primeros estudios
entre países (Norris, 2001; Chinn & Fairlie, 2007) hasta los más recientes (Močnik & Širec, 2010;
Vicente & López, 2011; Cruz-Jesus et al., 2016), el ingreso, la educación, la infraestructura y el
área de residencia se asocian de forma sistemática con el acceso a las TIC. La brecha digital no se
cierra de manera automática con la expansión de la conectividad (van Dijk, 2020; §2.1, §2.2).

**Nivel meso (América Latina y el Caribe).** La Comisión Económica para América Latina y el Caribe
(CEPAL, 2025b) reporta que, dentro de los países de la región, las brechas de acceso por ingreso y
por área geográfica superan en algunos casos los 30 puntos porcentuales (pp), y que el Ecuador tiene
el valor más bajo de nueve países en habilidades digitales básicas (24 %, frente a un promedio de
45 %, en 2023), lo que sitúa el caso ecuatoriano dentro de un problema estructural compartido (§2.1.2).

**Nivel micro (Ecuador).** En 2025, el 71,3 % de los hogares disponía de acceso a internet y el
80,1 % de las personas lo utilizaba (INEC, 2025b), frente al 32,4 % de los hogares y el 45,6 % de las
personas en 2014. Ese avance convive con desigualdades pronunciadas: el 76,6 % de los hogares urbanos
tenía acceso, frente al 58,7 % de los rurales, una diferencia de 17,9 pp (INEC, 2025b), y persisten
distancias por ingreso y por pertenencia étnica. Siguen presentes, además, la pobreza por ingresos
(21,4 % en diciembre de 2025; INEC, 2025a) y una tasa de desempleo del 2,6 % que convive con niveles
altos de subempleo, factores que limitarían la capacidad de los hogares para adquirir dispositivos y
contratar servicios.

A esto se suma una dimensión territorial poco explorada. En 2025, el acceso de los hogares osciló en
un rango de 30,9 pp entre las provincias extremas con estimación estable (Azuay y Napo; §4.2.5). Esa
cifra es el rango observado entre los extremos de 23 estimaciones con submuestras pequeñas, no una
estimación de la brecha territorial, y no es comparable con la brecha urbano-rural, que contrasta dos
grupos. Motiva, no obstante, una pregunta de fondo: cuánta parte de la brecha se asocia con las
características socioeconómicas de los hogares y cuánta persiste al igualarlas (§4.8).

**El problema de información.** Los datos necesarios se encuentran dispersos entre el INEC y el
Banco Mundial, en formatos heterogéneos que dificultan su integración. El INEC publica indicadores
TIC, de empleo y de pobreza en tabulados separados, y el Banco Mundial ofrece series comparables
internacionalmente pero con rezagos de uno a dos años; ningún producto oficial une ambas fuentes en
un conjunto analítico único. Por ello los antecedentes nacionales (§2.1.3) suelen limitarse a un año,
una fuente o un sector.

### 1.2.2 Formulación del problema

**Pregunta central:** ¿Cómo se relacionan los factores socioeconómicos con el acceso a recursos
tecnológicos en el Ecuador durante el período de estudio?

**Preguntas directrices:**

- ¿Cómo ha evolucionado históricamente el acceso a recursos tecnológicos y la brecha digital
  urbano-rural en el Ecuador?
- ¿Cuál es el estado actual de la brecha digital según área, quintil de ingreso, sexo y etnia, y
  cómo se posiciona el Ecuador frente a la región?
- ¿Qué asociación estadística existe entre los factores socioeconómicos (PIB per cápita, pobreza,
  gasto en educación, ingreso y educación del jefe del hogar) y el acceso a internet?
- ¿En qué medida las brechas de acceso por ingreso y por área se asocian con diferencias en las
  características observadas de los hogares, y cuánto de ellas persiste una vez igualadas esas
  características? *(Profundización de los objetivos 2 y 3, §4.8.)*
- ¿Cómo evolucionarían los indicadores de acceso tecnológico y cuándo podría cerrarse la brecha
  urbano-rural si las tendencias actuales continúan?

### 1.2.3 Diagrama causa-efecto

El problema central, una brecha digital persistente y poco caracterizada con evidencia integrada, se esquematizó con un diagrama de Ishikawa que distingue los factores asociados que propone la literatura (pobreza e ingreso desigual, bajo nivel educativo, dispersión rural y amazónica, baja densidad de infraestructura), que el estudio examina sin establecerlos como causas, de las limitaciones de información que busca resolver (datos dispersos y formatos heterogéneos). Sus efectos son la exclusión de los grupos más vulnerables, la persistencia de la brecha urbano-rural y territorial y un diagnóstico fragmentado que dificulta focalizar la política pública.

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

Cada objetivo se responde en el Capítulo IV (OE1 en §4.1, OE2 en §4.2, OE3 en §4.3 y OE4 en §4.4) y
se cierra en una conclusión (C1–C4). Las secciones §4.5 y §4.6 profundizan los objetivos 3 y 2;
§4.8 contribuye a ambos; y §4.7 es complementaria y no responde a ningún objetivo. Hi1 se contrasta
en §4.3 y Hi2 en §4.5 y §4.8.

## 1.4 Justificación

- **Teórica.** Aporta evidencia local a la discusión sobre los determinantes socioeconómicos de la
  brecha digital (§2.1, §2.2). A diferencia de los antecedentes nacionales, transversales, dispersos
  entre fuentes o acotados a un sector (§2.1.3), integra la trayectoria histórica, el diagnóstico
  actual, la relación estadística y la proyección en un mismo marco analítico.
- **Práctica.** Integra en un sistema reproducible datos dispersos entre el INEC y el Banco Mundial y
  ofrece un instrumento analítico reutilizable para actualizar el diagnóstico cuando se publiquen
  nuevos datos.
- **Social.** Identifica qué grupos están más excluidos digitalmente, por área, quintil de ingreso,
  sexo, etnia y provincia, un insumo para focalizar las acciones de conectividad e inclusión digital de
  la Política Pública de Transformación Digital 2025-2030 (Ministerio de Telecomunicaciones y de la
  Sociedad de la Información [MINTEL], 2025; §2.3).
- **Metodológica.** Demuestra la aplicación de técnicas de analítica de datos sobre datos secundarios
  oficiales, con un proceso documentado y reproducible (Capítulo III).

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

Hi1 se contrasta en §4.3 con correlaciones (Pearson y Spearman) y una regresión múltiple por mínimos
cuadrados ordinarios (OLS), con el factor de inflación de la varianza (VIF) de cada predictor. Hi2 se
valora en §4.5 y §4.8: la regresión logística penalizada no produce errores estándar, de modo que se
valora por el signo y la estabilidad de los coeficientes en las cuatro olas y por los intervalos de
confianza (IC) del 95 % de la descomposición de Fairlie. Rechazar una hipótesis nula respaldaría la
hipótesis de investigación, pero no demostraría causalidad.

## 1.6 Delimitación

- **Temporal:** Banco Mundial (2026), 2000–2024/2025; INEC (2025b), módulo TIC, 2014–2025 (sin dato 2021, por el cambio metodológico de la encuesta durante la pandemia); INEC, empleo y pobreza, 2007–2025/2026; microdatos de hogares de las olas de julio de 2022 a 2025 de la ENEMDU-TIC.
- **Espacial:** Ecuador, con desagregación urbano-rural y provincial. Las comparaciones regionales usan indicadores ya publicados por la CEPAL y el Banco Mundial.
- **Unidad de análisis:** el año, en las series agregadas; la provincia-año, en las estimaciones provinciales (24 unidades en cuatro olas); y el hogar, en los modelos de microdatos (34 766 hogares).
- **De contenido:** acceso y uso de TIC y su relación con factores socioeconómicos y de contexto. Se excluyen la calidad del servicio, la ciberseguridad y el consumo de contenidos, por falta de series comparables, y las brechas de segundo y tercer nivel (§2.2.1), salvo como limitación.

## 1.7 Variables

Las variables independientes son, en el plano agregado, el PIB per cápita, la pobreza extrema, el gasto público en educación, la urbanización y el desempleo y, en el plano de los hogares, el ingreso per cápita, la instrucción del jefe, el área y la composición del hogar. Las dependientes son los hogares con acceso a internet, las personas que usan internet, la tenencia de celular y teléfono inteligente y el analfabetismo digital. Las de desagregación son el área, el quintil de ingreso, el sexo, la etnia y la provincia. La operacionalización figura en la Tabla 1 (§3.5) y en el Anexo A.


# Capítulo II — Marco teórico

Este capítulo reúne la base conceptual del estudio: los antecedentes internacionales, regionales y nacionales (§2.1), las bases teóricas (§2.2), el marco legal y de política pública (§2.3) y las conclusiones que orientan la investigación (§2.4).

## 2.1 Antecedentes / Estado del arte

### 2.1.1 Antecedentes internacionales

Norris (2001) analizó el acceso y el uso de internet en 179 países y distinguió una *brecha global* entre sociedades industrializadas y en desarrollo, una *brecha social* entre ricos y pobres dentro de cada país y una *brecha democrática* entre quienes usan o no los recursos en línea para participar en la vida pública. Esa tipología trasladó el problema de una lectura tecnológica a una socioeconómica y política.

Chinn y Fairlie (2007) estimaron un panel de 161 países para 1999–2001, antes de la difusión del teléfono inteligente, y concluyeron que las diferencias de penetración se explican principalmente, aunque no de forma exclusiva, por el ingreso, seguido de la densidad telefónica y la calidad regulatoria. Sus datos describen otra etapa tecnológica y no sirven para caracterizar la brecha actual; se conservan porque fijan el marco explicativo que las investigaciones posteriores contrastaron.

Močnik y Širec (2010) encontraron que la infraestructura TIC y las capacidades de la población tuvieron el mayor efecto positivo sobre el uso de internet, seguidas de la distribución del ingreso. Vicente y López (2011) hallaron, para las regiones de la Unión Europea (UE-27), que la brecha refleja en parte la desigualdad de ingreso y que la diferencia urbano-rural es menos importante de lo que suele afirmarse. Cruz-Jesus et al. (2016) mostraron que incluso los países más avanzados de la UE-28 presentan desigualdades internas por nivel educativo que las cifras agregadas ocultan. Las cifras globales recientes confirman que la desigualdad territorial persiste: cerca de tres cuartas partes de la población mundial usan internet, con 85 % de uso en las áreas urbanas frente a 58 % en las rurales (International Telecommunication Union [ITU], 2025).

### 2.1.2 Antecedentes regionales (América Latina y el Caribe)

La CEPAL ofrece dos cortes que no son comparables entre sí, porque difieren en fecha, países e indicador. En 2017, la diferencia urbano-rural de penetración llegaba a 40 pp en el país de mayor brecha (27 en promedio regional) y la diferencia entre el quintil más rico y el más pobre, hasta 20 pp en algunos países (CEPAL, 2018). En su diagnóstico más reciente, las brechas por ingreso y por ubicación geográfica superan en algunos casos los 30 pp y afectan sobre todo a los hogares de menores ingresos y a las zonas remotas (CEPAL, 2025b). Que el Ecuador esté por debajo del promedio en habilidades mientras su acceso crece sugiere un posible desacople entre ambas dimensiones, hipótesis que estos datos no permiten contrastar. Como los datos disponibles miden con precisión solo el acceso, los resultados se leen como condición necesaria, pero no suficiente, para cerrar la brecha.

Desde 2019, varios estudios con encuestas de hogares examinan los determinantes en la región. Sunkel y Ullmann (2019) hallaron, en ocho países incluido el Ecuador, que la residencia urbana y el nivel educativo son los factores más asociados al uso de internet entre personas de 60 años o más. Martínez-Domínguez y Mora-Rivera (2020) identificaron que, en la población rural de México, la probabilidad de uso fue mayor entre quienes poseen habilidades digitales. Humpiri Mamani (2023) halló, con datos de panel del Perú, que el ingreso del hogar, los años de educación y la edad del jefe se asocian positivamente con el acceso, y la pobreza, negativamente. Liborio et al. (2020) encontraron, para el Brasil, que el contexto económico incide de forma indirecta en el consumo de internet. Una línea reciente extiende el problema a la inteligencia artificial (IA) generativa: casi la mitad de los puestos que podrían beneficiarse de ella en América Latina se ven limitados por la falta de uso de tecnologías digitales (Gmyrek et al., 2024), y los indicadores recientes ubican al Ecuador por debajo de sus vecinos andinos (Microsoft AI Economy Institute, 2026; Soto et al., 2025).

### 2.1.3 Antecedentes nacionales (Ecuador)

Botello-Peñaloza (2015) estimó un modelo logit de la probabilidad de uso de internet con microdatos del INEC de 2013: el ingreso y el nivel educativo tuvieron la mayor influencia positiva, y se observaron brechas de género y una desventaja rural atribuida a la falta de infraestructura. El modelo alcanzó un pseudo-R² de 0,43 y clasificó correctamente el 83 % de los casos, un ajuste de probabilidad y no de varianza explicada.

Otros trabajos son recientes y sectoriales. Montalbán Román (2025) sostiene que la brecha digital perpetúa la desigualdad educativa y económica y que la pandemia actuó como catalizador. El Banco Mundial (2024) elaboró un diagnóstico de la economía digital del Ecuador, Muñoz Olvera et al. (2024) hallaron diferencias entre instituciones públicas y privadas y entre zonas urbanas y rurales en 360 colegios secundarios, y Veintimilla Rojas (2025) concluyó que la exclusión tecnológica es más pronunciada en las zonas rurales. Dos estudios se acercan más al objeto de esta tesis. Cervantes Díaz y Morales Caluña (2026) analizaron el módulo TIC de la ENEMDU 2025 con correspondencias múltiples y reportaron que el 71,3 % de los hogares tenía acceso y que la edad fue el determinante más fuerte del uso; su estudio es transversal y no incluye ingreso, etnia ni provincia. Katz et al. (2024) estimaron el efecto del uso de tecnologías digitales sobre los ingresos y el empleo de los hogares liderados por mujeres y de las personas indígenas o afrodescendientes.

**Síntesis y vacíos.** La literatura asocia de forma consistente el ingreso, la educación, el área de residencia y la infraestructura con el acceso, pero su peso relativo no es uniforme: Močnik y Širec (2010) hallan mayor efecto de la infraestructura y de las capacidades que del ingreso, y Vicente y López (2011) un efecto urbano-rural menor al supuesto. Esa tensión justifica la descomposición de §4.8. Para el Ecuador persisten cuatro vacíos: (1) los estudios suelen ser de un solo año y no integran trayectoria, situación actual y proyección; (2) la información está dispersa entre el INEC y el Banco Mundial; (3) la desagregación territorial fina rara vez se explota; y (4) los estudios nacionales se concentran en un sector o en una fuente.

## 2.2 Bases teóricas

### 2.2.1 Brecha digital: definiciones y niveles

La **brecha digital** se define como la desigualdad en el acceso, el uso y la apropiación de las TIC entre grupos sociales y territorios (Hilbert, 2011; van Dijk, 2020). Esta tesis agrupa en tres niveles las fases de acceso que describe van Dijk (2020), en línea con van Deursen y Helsper (2015). El **primer nivel** es el acceso material a dispositivos y conexión. El **segundo nivel** abarca las habilidades y los usos diferenciados entre quienes ya tienen acceso (Hargittai, 2002). El **tercer nivel** corresponde a los resultados efectivamente obtenidos: las personas de mayor estatus social obtienen más resultados de internet sin necesariamente usarlo más (van Deursen & Helsper, 2015). La investigación sobre habilidades, usos y resultados se ha concentrado en determinantes sociodemográficos y socioeconómicos (Scheerder et al., 2017), y el uso individual de las TIC se asocia positivamente con el desarrollo humano (De La Hoz-Rosales et al., 2019), lo que respalda considerar el uso y no solo el acceso.

Los hogares con internet corresponden al primer nivel. Las personas que usan internet son un indicador de uso empleado como aproximación, pues no distingue intensidad, tipo ni calidad. El analfabetismo digital, definido por el INEC como la ausencia simultánea de celular activado y de uso de computadora e internet en los últimos 12 meses en personas de 15 a 49 años (MINTEL, 2025), aproxima la carencia de habilidades básicas. El tercer nivel no se mide. En el título, «recursos tecnológicos» designa la disponibilidad de conexión a internet en el hogar y el uso de internet, celular y teléfono inteligente por las personas (Tabla 1, §3.5); quedan fuera la calidad de la conexión, la tenencia de otros equipos y las habilidades.

### 2.2.2 Factores socioeconómicos determinantes del acceso a las TIC

El ingreso aparece de forma recurrente entre los determinantes principales, pero su peso relativo varía según la escala y la especificación.

- **Ingreso y desarrollo económico.** Condiciona la capacidad de adquirir dispositivos y contratar servicios (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023). Se aproxima con el PIB per cápita.
- **Pobreza.** Cara inversa del ingreso, se asocia negativamente con el acceso (Humpiri Mamani, 2023). El PIB per cápita capta el nivel agregado de desarrollo y la incidencia de pobreza, la proporción de personas bajo el umbral; por eso ambos se incluyen de forma complementaria en §4.3.2.
- **Educación.** La escolaridad se asocia positivamente con el uso de internet (Botello-Peñaloza, 2015; Sunkel & Ullmann, 2019). El modelo agregado usa el gasto público en educación (% del PIB), indicador contextual que no mide la escolaridad individual; la instrucción del jefe se incorpora en los modelos de hogar.
- **Empleo.** Las diferencias de empleo son el mayor contribuyente individual a la brecha de género en el uso de internet en cuatro países latinoamericanos (Galperin & Arcidiacono, 2021). En el modelo agregado el desempleo es una variable de contexto.
- **Urbanización.** Se asocia con mayor acceso y subyace a la brecha urbano-rural (CEPAL, 2018; Sunkel & Ullmann, 2019), aunque no es un efecto puramente geográfico (Vicente & López, 2011).

Sobre el costo de llevar infraestructura a zonas dispersas, el único análisis técnico revisado procede de un solo grupo de autores y trata de redes 5G en zonas rurales y de bajos ingresos (Chiaraviglio et al., 2016, 2017); es coherente con un componente de costos en la brecha territorial, pero no lo cuantifica para el Ecuador. Núñez-Bernal et al. (2022) ilustran con una comunidad rural panameña cómo se combinan restricciones de infraestructura, ingreso y capacidades; el caso no se generaliza. Las hipótesis (§1.5) se derivan de este marco: Hi1 frente a H01 en la serie agregada, y Hi2 frente a H02 entre los hogares.

### 2.2.3 Analítica de datos aplicada a datos socioeconómicos

El estudio adopta un enfoque de **analítica de datos**: integrar, procesar y modelar datos para extraer conocimiento accionable, con seis familias de técnicas expuestas en el orden en que se usan en el Capítulo IV. Los datos agregados son series de tiempo anuales; los de hogares, cortes transversales repetidos (no panel).

**1. Tendencias.** La tasa de crecimiento anual compuesta (CAGR) expresa el cambio medio anual entre dos puntos, y la regresión lineal sobre el tiempo describe el ritmo (pendiente) y el ajuste (R²) (Hyndman & Athanasopoulos, 2021). Se emplea en §4.1 (OE1).

**2. Correlación.** El coeficiente de Pearson mide la asociación lineal y el de Spearman la monótona, adecuado con valores atípicos o datos no normales (Schober et al., 2018); ninguno implica causalidad. Se emplea en §4.3.1 (OE3).

**3. Regresión lineal múltiple (OLS).** Estima la asociación conjunta de varios factores con el acceso (Draper & Smith, 1998; Wooldridge, 2025) y supone ausencia de multicolinealidad severa (Gujarati & Porter, 2009), por lo que se reporta el VIF de cada predictor. En series con tendencia, la regresión en niveles puede producir asociaciones espurias (Granger & Newbold, 1974), por lo que se complementa con una especificación que controla la tendencia y con primeras diferencias. Con *n* pequeño la potencia es baja, y se informan el tamaño muestral, el valor *p* y el intervalo de confianza (§4.3.2, OE3).

**4. Modelos de proyección.** Las series son anuales y cortas: once observaciones en los indicadores TIC del INEC, hasta veintiséis en los del Banco Mundial y diecinueve en los de pobreza (§3.3). El método central es el **suavizado exponencial doble de Holt**, que modela nivel y tendencia sin componente estacional (Holt, 1957/2004; Hyndman & Athanasopoulos, 2021). Se contrasta con la regresión lineal y con un modelo ARIMA(*p*, *d*, *q*), donde *p* es el orden autorregresivo, *d* el grado de diferenciación y *q* el orden de media móvil. ARIMA se aplica a una serie estacionaria, cuyas propiedades no dependen del momento de observación; la prueba KPSS contrasta esa hipótesis y, si se rechaza, indica diferenciar la serie. Los valores del criterio de Akaike (AIC) no son comparables entre modelos con distinto *d*, por lo que la elección se basa en el error fuera de muestra, y una media móvil de ventana 3 sirve de referencia mínima (Hyndman & Athanasopoulos, 2021). La evaluación usa *backtesting*: se retienen los últimos años, se reentrena cada método sin ellos y se compara con el valor real mediante el error absoluto medio (MAE) y el error porcentual absoluto medio (MAPE). Para series de telecomunicaciones, la literatura aplica ARIMA (Nalawade & Pawar, 2015), advierte que ningún modelo es adecuado en todas las etapas de adopción (Krizanovic Cik et al., 2016) y compara métodos con una misma evaluación (Ferreira et al., 2023). Como la difusión de una innovación sigue una curva en S, con saturación (Rogers, 2003), una tendencia lineal extrapolada a 2030 puede sobrestimar el acceso, y las proyecciones se leen como escenarios condicionados (§4.4, OE4).

**5. Aprendizaje automático.** El aprendizaje supervisado predice una respuesta y se evalúa con observaciones no vistas (James et al., 2021). Para tener o no internet se emplean la **regresión logística**, cuyos coeficientes se expresan como *odds ratios* (Hosmer et al., 2013) y que usó Botello-Peñaloza (2015), y el **bosque aleatorio**, un ensamble de árboles que captura no linealidades (Breiman, 2001) y cuya importancia por reducción de impureza favorece a las variables continuas (Strobl et al., 2007). La evaluación usa una partición de prueba y métricas como el área bajo la curva ROC (AUC), interpretadas frente a la tasa sin información de la clase mayoritaria (§4.5). K-means agrupa observaciones minimizando la distancia al centroide (MacQueen, 1967) y el coeficiente de silueta elige el número de grupos (Rousseeuw, 1987); ambos se implementan con scikit-learn (Pedregosa et al., 2011) (§4.6).

**6. Descomposición de brechas.** Separa la diferencia en una tasa entre dos grupos en una parte explicada por sus características observadas y una no explicada. La descomposición de Blinder (1973) y Oaxaca (1973) fue extendida por Fairlie (2005) a resultados binarios. Fairlie (2004) la aplicó a la brecha racial en la tenencia de computadora e internet en Estados Unidos, y Galperin y Arcidiacono (2021) a la brecha de género en cuatro países latinoamericanos. El componente no explicado reúne factores no observados, oferta, precios y diferencias de coeficientes, por lo que no identifica efectos causales (Fairlie, 2005). Se emplea en §4.8.

### 2.2.4 Indicadores y su medición

La validez de los resultados depende de la definición operativa de cada indicador (Hilbert, 2011). Los principales son los hogares con acceso a internet, las personas de 5 años y más que usaron internet en los últimos 12 meses, el analfabetismo digital (§2.2.1), la pobreza por ingresos (línea nacional del INEC) y las series del Banco Mundial (uso de internet, PIB per cápita, gasto público en educación, urbanización y desempleo); su operacionalización figura en la Tabla 1 (§3.5) y en el Anexo A. Las cifras del INEC proceden de la ENEMDU y sus microdatos se ponderan con el factor de expansión que publica el instituto (INEC, 2025b); sin esa ponderación, las estimaciones no representan a la población. Las series del Banco Mundial (2026) permiten comparar países, pero su último año puede ser anterior al de la fuente nacional (el uso de internet llega a 2024, frente a 2025 en el INEC), por lo que el Capítulo IV señala el año de corte de cada cifra.

### 2.2.5 Base conceptual del sistema

El problema es de integración y análisis reproducible de datos, no de gestión transaccional; por eso el sistema se concibe como un servicio de análisis con una interfaz de visualización. Se basa en un desarrollo iterativo e incremental (Pressman & Maxim, 2015) y en una arquitectura por capas que separa la lógica de análisis de los detalles de *framework* y almacenamiento (Martin, 2017); su concreción está en §3.8–§3.12.

## 2.3 Marco conceptual, legal y de política pública

La Constitución de la República del Ecuador (2008) reconoce a todas las personas el derecho al «acceso universal a las tecnologías de información y comunicación» (art. 16, núm. 2) y dispone que el Estado facilitará ese acceso (art. 17, núm. 2). La rectoría del sector corresponde al MINTEL.

La Ley Orgánica de Telecomunicaciones (2015) desarrolla «el régimen general de telecomunicaciones y del espectro radioeléctrico como sectores estratégicos del Estado» (art. 1), exige considerar «el acceso universal a las tecnologías de información y comunicación» al otorgar y renovar títulos habilitantes (art. 40) y define el servicio universal como la obligación de extender servicios de telecomunicaciones a todos los habitantes «con independencia de las condiciones económicas, sociales o la ubicación geográfica» (art. 89). Estas disposiciones convierten el cierre del primer nivel de la brecha en una obligación normativa y fundamentan que las recomendaciones del Capítulo V apunten a la extensión de infraestructura en las zonas menos conectadas.

En la planificación sectorial intervienen dos instrumentos distintos. La *Agenda de Transformación Digital del Ecuador 2022-2025* se aprobó con el Acuerdo Ministerial N.º MINTEL-MINTEL-2022-0022 (MINTEL, 2022). La política de transformación digital 2022-2025 se emitió después con el Acuerdo N.º MINTEL-MINTEL-2022-0031 y fue derogada por el Acuerdo N.º MINTEL-MINTEL-2025-0005, que expidió la *Política Pública de Transformación Digital 2025-2030* (MINTEL, 2025). La Agenda organizaba la política en siete ejes, entre ellos infraestructura digital y cultura e inclusión digital, que la política vigente conserva. Esta fija una meta de reducir el analfabetismo digital de 7,6 % en 2023 a 4,6 % en 2030, vinculada a uno de los indicadores de esta tesis, y su alineación con el Plan Nacional de Desarrollo incluye elevar de 75,82 % a 86,79 % las parroquias rurales y cabeceras cantonales con internet fijo por fibra óptica entre 2022 y 2025 (MINTEL, 2025). Los territorios y grupos rezagados que identifica el Capítulo IV pueden servir para focalizar esos instrumentos.

## 2.4 Conclusiones del marco teórico

La revisión permite establecer cuatro conclusiones. Primera, la brecha digital expresa, en el plano digital, desigualdades socioeconómicas estructurales de ingreso, educación, territorio y etnia (Norris, 2001; Hilbert, 2011; van Dijk, 2020). Segunda, el ingreso aparece de forma consistente entre los determinantes principales (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023), pero su peso relativo varía según el estudio y la escala (Močnik & Širec, 2010; Vicente & López, 2011), tensión que aborda la descomposición de §4.8. Tercera, ampliar el acceso no cierra por sí solo la brecha, porque las desigualdades se desplazan hacia las habilidades y los resultados (van Deursen & Helsper, 2015; Scheerder et al., 2017). Cuarta, para el Ecuador subsiste un vacío de integración de fuentes, de mirada longitudinal y de desagregación territorial (§2.1.3), que la propuesta busca reducir.


# Capítulo III — Propuesta

La propuesta tiene dos componentes inseparables. El primero es el **diseño metodológico** con el que se produce la evidencia (§3.1–§3.7). El segundo es el **artefacto tecnológico** que lo materializa: un sistema de analítica formado por una API y un tablero, del que se describen el propósito y los requisitos (§3.8), los recursos y las decisiones tecnológicas (§3.9), la arquitectura (§3.10), el desarrollo (§3.11) y la validación (§3.12). El artefacto no sustituye a las fuentes oficiales ni al Capítulo IV: encadena descarga, limpieza, análisis, predicción y visualización, de modo que cada cifra pueda rastrearse hasta su fuente (Anexo E).

## 3.1 Enfoque y tipo de investigación

El enfoque es cuantitativo: el estudio mide indicadores socioeconómicos y tecnológicos y analiza sus relaciones con técnicas estadísticas (§2.2.3). Se descartó un enfoque cualitativo o mixto porque las cuatro preguntas directrices (§1.2) piden medir magnitudes, direcciones y significancia, no interpretar percepciones.

## 3.2 Tipo y alcance

El alcance es descriptivo, correlacional, explicativo y prospectivo. El componente descriptivo atiende al OE1 y a parte del OE2; el correlacional y el explicativo (regresión múltiple) responden al OE3; el prospectivo corresponde al OE4.

## 3.3 Diseño

El diseño es no experimental, con series de tiempo anuales y cortes transversales repetidos (no panel): no se manipula ninguna variable, sino que se observan datos secundarios oficiales. Las series anuales nacionales del Banco Mundial y del INEC (cobertura efectiva en la Tabla B1) permiten caracterizar tendencias y proyectar (OE1 y OE4). El corte de julio de 2025 desagrega la brecha por área, quintil, sexo, etnia y provincia en un único momento comparable (OE2). A ello se suma un componente de nivel micro: los microdatos de las cuatro olas del módulo de tecnologías de la información y la comunicación de la Encuesta Nacional de Empleo, Desempleo y Subempleo (ENEMDU-TIC, julio de 2022 a 2025). Cada ola es un corte transversal de hogares distintos y no un panel; con ellas se modela la probabilidad de acceso del hogar (OE3) y se repite el modelo por ola para comprobar la estabilidad de sus determinantes.

## 3.4 Población y muestra

**Nivel agregado.** La unidad de análisis es el año y se usan todas las observaciones disponibles de cada serie, sin muestreo.

**Nivel micro.** La unidad de análisis es el hogar. La población objetivo son los hogares representados por la ENEMDU-TIC; no se aplica muestreo propio y cada hogar trae un factor de expansión publicado por el INEC, usado en todas las estimaciones. La ola de julio de 2025 comprende 8 607 hogares (Tabla B2). Las cifras nacionales proceden de tabulados oficiales; las provinciales son una reagregación propia, con submuestras de 94 a 1 276 hogares por provincia en 2025, que se interpretan con cautela. Los errores estándar y los intervalos de confianza de este estudio no incorporan el diseño muestral complejo de la encuesta.

**Criterio de estabilidad provincial.** Para cada provincia y año se calculó la proporción del peso de expansión que concentra su sector más pesado (ciudad y conglomerado). Se consideró **inestable** toda estimación en la que un solo sector supera el 40 % de ese peso, porque entonces el valor depende de pocos hogares. De las 96 estimaciones provincia-año de 2022 a 2025, cuatro superan el umbral: Morona Santiago 2023 (44,9 %), Napo 2024 (60,2 %), Pastaza 2024 (69,7 %) y Pastaza 2025 (61,6 %); la mayor concentración restante es de 32,6 %. Las estimaciones inestables se publican, pero se excluyen al determinar las provincias extremas y la brecha territorial. Este criterio explica la inestabilidad de Pastaza, a la que el resto del documento solo remite.

**Submuestra del modelo de hogar.** Al unir las bases de hogares y de personas se obtuvieron 34 766 hogares con información completa, entre 8 525 y 8 860 por ola (98,9 % a 99,2 % de cada muestra). La agregación ponderada reproduce las cifras oficiales (71,4 % de hogares con internet en 2025, frente a 71,3 % del tabulado).

## 3.5 Operacionalización de variables

La Tabla 1 define las variables del estudio; el diccionario completo, con los 37 predictores del modelo de hogar, está en el Anexo A.

> **Tabla 1.** *Operacionalización de variables.*

| Variable | Indicador | Unidad | Fuente | Cobertura |
|---|---|---|---|---|
| Uso de internet (país) | Individuos que usan internet | % población | Banco Mundial (2026) | 2000–2024 |
| PIB per cápita | PIB per cápita | USD corrientes | Banco Mundial (2026) | 2000–2024 |
| Pobreza extrema internacional | Población bajo 2,15 USD diarios (PPA) | % población | Banco Mundial (2026) | 2000–2025 |
| Gasto en educación | Gasto público en educación | % PIB | Banco Mundial (2026) | 2000, 2009–2024 |
| Acceso a internet del hogar (serie) | Hogares con internet | % hogares | INEC (2025b) | 2014–2025, sin 2021 |
| Uso de TIC de las personas | Uso de internet, celular, teléfono inteligente; analfabetismo digital | % personas | INEC (2025b) | 2014–2025, sin 2021 |
| Pobreza por ingresos | Pobreza y pobreza extrema (línea nacional) | % personas | INEC (2025a) | 2007–2025 |
| Acceso a internet del hogar (micro) | Hogar con servicio de internet | Binaria | INEC (2025b), microdato | 2022–2025 |
| Predictores del hogar | Área, provincia, tenencia; composición del hogar; sexo, edad, instrucción, ocupación y seguro del jefe; ingreso per cápita (logaritmo) | Mixta | INEC (2025b), microdato | 2022–2025 |

*Nota.* Elaboración propia. PIB = producto interno bruto; PPA = paridad de poder adquisitivo; USD = dólares estadounidenses; INEC = Instituto Nacional de Estadística y Censos.

## 3.6 Técnicas e instrumentos

El proceso, de la fuente oficial a la cifra citada en el Capítulo IV, sigue seis etapas: descarga, extracción, limpieza, consolidación, análisis, y exposición y visualización; el orden de ejecución figura en la Tabla B3.

### 3.6.1 Recolección

Todos los datos son secundarios y se obtuvieron con programas automatizados: uno consume la API pública del Banco Mundial y otros rastrean el portal del INEC, que no ofrece una API equivalente. La descarga inicial reunió 46 archivos (19 del Banco Mundial, 17 del módulo TIC del INEC y 10 de empleo y pobreza) y cada una genera un registro con la fecha, la dirección, el tamaño y el *hash* MD5 del archivo, de modo que otro investigador pueda verificar que obtuvo los mismos datos. El Capítulo IV usa además fuentes ya publicadas: indicadores del Banco Mundial (2026) y armonizados de la CEPAL (2025a), el tabulado del Censo 2022 (INEC, 2023), el *World Economic Outlook* del Fondo Monetario Internacional (FMI, 2026) y las metas de conectividad 2030 de la Unión Internacional de Telecomunicaciones (UIT) y la ONU (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022).

### 3.6.2 Procesamiento y limpieza

Los archivos crudos presentaron problemas propios de fuentes administrativas: codificación distinta, punto y coma como separador, coma decimal, encabezados repartidos en varias filas y formato ancho. Programas de limpieza dedicados los homologan y reestructuran a formato largo (*tidy data*; Wickham, 2014). El resultado son cinco conjuntos analíticos que suman 8 400 registros sin valores nulos, validados contra una muestra de cifras oficiales (Anexo C).

### 3.6.3 Análisis

Las técnicas siguen el orden del Capítulo IV y su configuración figura en la Tabla D1. Las tendencias (§4.1) se resumen con el CAGR = (*V*final / *V*inicial)^(1/*n*) − 1 y una regresión lineal sobre el tiempo. Las brechas (§4.2) son diferencias en pp entre grupos; las estimaciones provinciales reagregan los microdatos con el factor de expansión y se contrastan con el Censo 2022 (INEC, 2023) mediante el error absoluto medio, el sesgo y la correlación de Pearson. Esa comparación verifica la plausibilidad del nivel y no es una validación estricta, pues difieren la fecha de referencia y la definición (internet fijo en el censo; acceso del hogar, que puede incluir el acceso solo móvil, en la encuesta). La relación con los factores socioeconómicos (§4.3) se mide con Pearson y Spearman y con una regresión OLS del uso de internet sobre el PIB per cápita, la pobreza extrema y el gasto en educación, con el VIF de cada predictor y pruebas de robustez (año como regresor, primeras diferencias, diagnóstico de influencia y estimación sin el año 2000). Hi1 se contrasta frente a H01 con α = 0,05; rechazar H01 respaldaría Hi1 sin demostrar causalidad.

Las proyecciones (§4.4) usan el suavizado de Holt como método central, con parámetros estimados minimizando el error a un paso, y dos contrastes: la regresión lineal, con intervalos de predicción del 80 % y del 95 % (Draper & Smith, 1998) de los que salen los escenarios optimista y pesimista, y un ARIMA cuyo orden se elige por AIC entre cuatro candidatos. Como estos tienen distinto *d*, la elección entre métodos se basa en el MAPE fuera de muestra y se incluye una sensibilidad con *d* fijado por KPSS; Holt y ARIMA tratan 2020 y 2022 como años consecutivos porque falta 2021. Una media móvil de ventana 3 es solo verificación de cordura. Los métodos se validan por *backtesting* con los dos últimos años, el de menor MAPE se recomienda por serie y sobre él se construyen los escenarios (horizonte de uno a quince años) y el año en que la tendencia lineal de la brecha urbano-rural cruzaría cero. La proyección del PIB per cápita se contrasta con el FMI (2026) y las de acceso, con el umbral del 95 % de la UIT.

Los modelos de hogar (§4.5 y §4.6) estiman la probabilidad de acceso con características socioeconómicas del hogar y de su jefe, sin el equipamiento tecnológico, que forma parte del mismo constructo y produciría fuga de información. Se comparan una regresión logística penalizada (Hosmer et al., 2013) y un bosque aleatorio (Breiman, 2001), con partición de 75 % y 25 %, estratificada y ponderada, y se reportan AUC, exactitud, sensibilidad, especificidad, tasa sin información y puntaje de Brier, además de la discriminación en 30 particiones por ola y en una validación cruzada agrupada por sector. Hi2 se valora frente a H02 por el signo y la estabilidad de los coeficientes en las cuatro olas y por los intervalos de §4.8, sin prueba de significancia por coeficiente, pues la regresión penalizada no produce errores estándar. K-means (MacQueen, 1967) agrupa las 24 provincias según cuatro rasgos estandarizados, con el número de grupos entre 2 y 5 que maximiza la silueta (Rousseeuw, 1987).

La descomposición de Fairlie (2005) (§4.8) se aplica a los contrastes urbano-rural y quintil 5 frente a quintil 1, en cada ola y en la muestra agrupada con efectos fijos de año, con un logit ponderado sin área ni provincia; los intervalos del 95 % son percentiles de un *bootstrap* de 1 000 réplicas por conglomerados y la sensibilidad se valida con la descomposición lineal de Oaxaca-Blinder. Describe asociaciones, no efectos causales. La posición regional en IA (§4.7) compara cifras de fuentes secundarias y la asequibilidad (Anexo H) es un cálculo de escenario con precios supuestos.

### 3.6.4 Herramientas

El análisis se programó en Python con pandas, SciPy, statsmodels y scikit-learn (Pedregosa et al., 2011). Esas bibliotecas sostienen tres servicios (análisis, pronóstico y aprendizaje automático) que una API REST en FastAPI expone bajo arquitectura limpia (§3.10). Un tablero en React consume la API y presenta ocho vistas analíticas y un modo de defensa (§3.8), con mapas provinciales sobre los límites de geoBoundaries (Runfola et al., 2020). Las versiones exactas figuran en la Tabla E4.

## 3.7 Consideraciones metodológicas y éticas

Los datos son oficiales y de acceso libre, con licencia CC BY 4.0, y se respeta la atribución. No se recolectó información directa de personas, por lo que no aplica consentimiento informado ni existen riesgos de identificación individual. El quiebre metodológico de la ENEMDU en 2020–2021 obliga a interpretar con cautela las comparaciones que lo atraviesan, y la pobreza por ingresos del INEC (línea nacional) no es comparable con la del Banco Mundial (2,15 USD diarios en PPA), por lo que se usan como perspectivas complementarias. La asociación estadística no se interpreta como causalidad.

**Reproducibilidad.** La descarga, la limpieza, el análisis y las figuras se ejecutan con programas versionados que conservan los datos crudos y los registros de descarga, de modo que el procesamiento puede repetirse sin nuevas descargas (Tabla B3). Las semillas son fijas (42 en el aprendizaje automático y 20260515 en la descomposición de Fairlie), pero no se verificó la reproducción con otras versiones de las bibliotecas y las API del Banco Mundial, del FMI y de la CEPAL pueden devolver valores revisados.

## 3.8 Descripción de la propuesta

La propuesta es un **sistema de analítica de datos sobre la brecha digital del Ecuador**, compuesto por una **API REST**, que ejecuta el análisis y la predicción sobre los datos oficiales procesados, y un **tablero web interactivo** que consume esa API. Atiende el problema de información de §1.2.1 al reunir los datos del INEC y del Banco Mundial en un conjunto validado que conserva la referencia a su origen, y se dirige a investigadores, estudiantes y tomadores de decisión, como el MINTEL.

El tablero expone ocho vistas analíticas y un modo de defensa (una presentación con cifras en vivo): **Narrativa** expone la investigación desde el problema hasta la conclusión, con cada sección encabezada por su hallazgo y con las cifras leídas desde la API; **Detalles** muestra la serie, la desagregación y la fuente de cada indicador; **Brechas** desagrega el acceso por área, quintil y etnia; **Correlaciones** explora la asociación entre indicadores; **Tendencias** cruza pobreza y empleo con el acceso; **Provincias** presenta el mapa y el *ranking* de las 24 provincias; **Proyecciones** muestra pronósticos, validación, modelo explicativo y contraste externo; y **Modelo IA** presenta el modelo del hogar, el simulador y la tipología. La interfaz es bilingüe y ofrece tema claro y oscuro. La Tabla E1 vincula cada objetivo con las vistas, las rutas de la API y los servicios.

### 3.8.1 Simulador de hogar

El simulador devuelve la probabilidad predicha de acceso de un hogar hipotético con la regresión logística penalizada de la ola 2025 (8 526 hogares, 37 predictores y AUC de 0,795 en la partición de prueba) y la compara con la línea base nacional (71,4 %). El modelo se ajusta una vez por ola y se conserva en memoria; los valores se recortan al rango observado; los perfiles predefinidos se derivan de los datos y excluyen las provincias inestables; y la interfaz advierte que el resultado es asociativo y no causal. Ilustra las asociaciones del modelo y no es un instrumento de decisión sobre hogares individuales.

### 3.8.2 Requisitos del sistema

Los requisitos se derivaron de lo que el sistema hace: diez funcionales (RF1 a RF10), que cubren la evolución de los indicadores, las desagregaciones, la estimación provincial con marcado de inestabilidad, la tipología, la correlación y la regresión, el modelo y el simulador de hogar, la proyección y el cierre de la brecha; y cinco no funcionales, a saber, reproducibilidad, tiempo de respuesta (menos de 20 ms por consulta analítica, medido sin red en un equipo de desarrollo), portabilidad (Python 3.12 o superior y Node.js 18 o superior, sin base de datos), mantenibilidad (capas separadas y 103 pruebas del *backend*) y accesibilidad (objetivo de las Pautas de Accesibilidad para el Contenido Web, WCAG 2.2 AA, con una auditoría automatizada de 238 estados sin fallos que no es una certificación de conformidad). La Tabla E1 vincula cada objetivo con las vistas y los servicios, y la Tabla E2, cada requisito con sus pruebas.

## 3.9 Determinación de recursos

Los recursos humanos son el equipo de titulación y el tutor. Los de datos son los tabulados y microdatos de la ENEMDU y los indicadores del Banco Mundial, bajo licencia abierta, el conjunto de 34 766 hogares y las proyecciones del FMI como referencia externa. Los tecnológicos son de código abierto (Tabla E4) y el hardware, un equipo de desarrollo estándar: los archivos procesados ocupan unos 10 MB y se cargan en memoria.

### 3.9.1 Decisiones tecnológicas

Se eligió FastAPI porque el sistema solo necesita servir resultados como API REST y Django, considerado como alternativa, es un *framework* completo que habría añadido complejidad innecesaria; FastAPI es más ligero, genera documentación automática y valida los tipos de forma nativa. Se eligió React por su ecosistema de visualización y Recharts por ofrecer los gráficos que el tablero necesita; el repositorio no documenta una comparación con otras bibliotecas. Los archivos procesados son pocos y pequeños y la API es de solo lectura, por lo que una base relacional habría añadido instalación y migraciones sin beneficio real. La arquitectura limpia (Martin, 2017) separa la lógica de análisis de los detalles del *framework* y del almacenamiento y permite probar cada capa de forma aislada; la documentación no registra una arquitectura alternativa evaluada.

## 3.10 Arquitectura de la propuesta

La Figura 1 resume el flujo de datos y de pronóstico, no la arquitectura de software (§3.10.1). Se lee en cinco bloques: el flujo de datos de §3.6.1 y §3.6.2; el núcleo de pronóstico, con Holt como método central y la regresión lineal y ARIMA como contrastes; el *backtesting*, que calcula el MAE y el MAPE y devuelve el método recomendado por serie (Tabla 9); la proyección y los escenarios, con el cierre de la brecha y su contraste con el FMI y la UIT; y la exposición en la API y el tablero. Ningún bloque produce una cifra que no provenga del anterior, lo que constituye la cadena de trazabilidad.

> **Figura 1.** *Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero.* *Nota. MAE = error absoluto medio; MAPE = error porcentual absoluto medio; OLS = mínimos cuadrados ordinarios; FMI = Fondo Monetario Internacional; UIT = Unión Internacional de Telecomunicaciones. Elaboración propia.*

![Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado y a la vista del tablero](figuras/figura1_propuesta.png)

### 3.10.1 Arquitectura de software por capas

El *backend* sigue la arquitectura limpia (Martin, 2017) con dependencias hacia el interior (esquema en el Anexo E): una capa de dominio con las entidades del problema, una de casos de uso con tres servicios (análisis, pronóstico y aprendizaje automático) y el puerto de lectura de datos, una de infraestructura que implementa ese puerto cargando los archivos procesados en memoria, una de presentación que publica los servicios como API REST y un punto de composición que inyecta las dependencias. Esa separación permite probar los servicios sin levantar un servidor.

### 3.10.2 Despliegue, seguridad y límites

El sistema se ejecuta en un solo equipo y la API no maneja credenciales ni almacena datos personales. Los orígenes permitidos por CORS se leen de una variable de entorno y se rechazan comodines; solo se permiten consultas de lectura y la simulación; los filtros de texto se interpretan de forma literal y con longitud máxima; y la extracción de paquetes comprimidos rechaza rutas fuera del destino y enlaces simbólicos (Tabla E2). Condiciones previas a una publicación en Internet, como HTTPS, límites de frecuencia y revisión de registros, están fijadas en la política de seguridad pero no implementadas. El sistema es un artefacto de investigación y no una plataforma institucional: carece de autenticación, de gestión de varios usuarios y de actualización programada, y la separación en capas se aprovecha solo en parte, pues ningún servicio importa las entidades del dominio. El simulador y los modelos no son instrumentos de decisión sobre hogares individuales.

## 3.11 Etapas de acción para el desarrollo de la propuesta

El Capítulo II previó un enfoque iterativo e incremental (Pressman & Maxim, 2015). El historial del repositorio, con 112 confirmaciones entre el 9 de abril y el 9 de noviembre de 2026, permite reconstruir cinco incrementos (Tabla E3): el flujo de datos y los servicios de análisis y pronóstico; el aprendizaje automático y el mapa provincial; la comparación de modelos y la interfaz bilingüe; la accesibilidad y la seguridad; y la profundización analítica, el simulador y la presentación. Es una reconstrucción posterior, pues el historial no distingue iteraciones formales.

## 3.12 Validación funcional de la propuesta

Al no tratarse de un despliegue con usuarios finales, la propuesta se validó mediante pruebas de funcionalidad en tres niveles. **Verificación automatizada:** la suite del *backend* consta de 103 pruebas, todas aprobadas en la última ejecución, y el *frontend* suma 13 pruebas de catálogos de traducción, también aprobadas (Tabla E2). Las pruebas no fijan los errores de pronóstico de la Tabla 9 ni las cifras de desempeño de los modelos: solo exigen que el AUC supere 0,65, y la correspondencia con el Capítulo IV se comprobó consultando los servicios. **Integración y accesibilidad:** el *build* de producción se genera sin errores y una auditoría automatizada con Playwright y axe-core, con fecha 26 de septiembre de 2026, recorrió 238 estados sin fallos frente al objetivo WCAG 2.2 AA; no equivale a una certificación ni incluyó lectores de pantalla. **Evidencia de funcionamiento:** el Anexo G presenta capturas con cifras del Capítulo IV (*r* = 0,927, R² = 0,862 y AUC = 0,795). No se realizó una evaluación de usabilidad con usuarios, de modo que los tres niveles muestran que el sistema integra las fuentes y ejecuta el análisis sobre datos reales, pero no acreditan su usabilidad ni su idoneidad para uso institucional.


# Capítulo IV — Análisis y presentación de resultados

El capítulo sigue el orden de los objetivos específicos: la evolución histórica del acceso (§4.1, OE1), el diagnóstico de la brecha actual, con la validación provincial frente al Censo 2022 (§4.2, OE2), la relación estadística con los factores socioeconómicos y el contraste de Hi1 (§4.3, OE3) y la proyección y el horizonte de cierre de la brecha (§4.4, OE4). Cuatro secciones profundizan o amplían esos resultados: un modelo de acceso a nivel de hogar (§4.5, OE3), una tipología territorial (§4.6, OE2), una posición regional en inteligencia artificial (§4.7, complementaria) y una descomposición de Fairlie (§4.8, OE2 y OE3). La discusión se recoge en §4.9. Las cifras proceden de los tabulados y microdatos del INEC (2023, 2025a, 2025b) y de los indicadores del Banco Mundial (2026) y de la CEPAL (2025a); los cálculos derivados son de elaboración propia.

## 4.1 Evolución histórica del acceso tecnológico (OE1 — Pasado)

### 4.1.1 Tendencia del acceso a internet

La proporción de hogares con acceso a internet pasó de 32,4 % en 2014 a 71,3 % en 2025, un incremento de 38,9 pp que equivale a una tasa de crecimiento anual compuesta (CAGR) de 7,4 % (Tabla 2 y Figura 2). La regresión lineal sobre el tiempo arroja una pendiente de 3,80 pp por año (R² = 0,96; *p* < 0,001). El porcentaje de personas que usan internet creció de 45,6 % a 80,1 % (CAGR = 5,3 %; pendiente = 3,06 pp por año; R² = 0,96; *p* < 0,001). La serie del Banco Mundial es coherente con una masificación estructural y no con un repunte coyuntural: el uso de internet pasó de 1,5 % en 2000 a 77,2 % en 2024 (CAGR = 18,0 %).

### 4.1.2 Trayectoria de la brecha urbano-rural

La brecha urbano-rural de los hogares se redujo de 25,8 pp en 2014 (40,4 % urbano y 14,6 % rural) a 17,9 pp en 2025 (76,6 % y 58,7 %); en el uso de internet por personas, de 21,0 a 16,8 pp. La reducción no fue lineal: la brecha llegó a 34,5 pp en 2019, se contrajo a 27,0 pp en 2020 y osciló antes de caer a su mínimo en 2025. Por ello el ajuste lineal tiene pendiente negativa (−0,45 pp por año) pero un poder explicativo bajo y no significativo (R² = 0,15; *p* = 0,236): la brecha actual es la menor del período, pero su reducción no constituye una tendencia estadísticamente robusta (§4.4.4).

### 4.1.3 Otros indicadores TIC y de contexto

La tenencia de teléfono inteligente fue el indicador más dinámico: de 13,3 % a 59,3 % (CAGR = 14,6 %; R² = 0,91). El analfabetismo digital se redujo de 14,4 % a 2,1 % (CAGR = −16,1 %; R² = 0,86), y las suscripciones móviles pasaron de 3,8 a 101,6 por cada 100 habitantes entre 2000 y 2024. El uso de internet por personas registró su mayor incremento anual en 2020 (+11,5 pp), coincidente con el confinamiento por la COVID-19, un salto que debe considerarse al interpretar las proyecciones.

> **Tabla 2.** *Métricas de tendencia de los principales indicadores TIC (2014–2025) y de contexto (2000–2024).*

| Indicador | Inicio | Fin | Cambio (pp) | CAGR (%) | Pendiente (pp/año) | R² | *p* |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet (%) | 32,4 (2014) | 71,3 (2025) | +38,9 | 7,4 | 3,80 | 0,96 | <0,001 |
| Personas que usan internet (%) | 45,6 (2014) | 80,1 (2025) | +34,5 | 5,3 | 3,06 | 0,96 | <0,001 |
| Personas con teléfono inteligente (%) | 13,3 (2014) | 59,3 (2025) | +46,0 | 14,6 | 3,92 | 0,91 | <0,001 |
| Analfabetismo digital (%) | 14,4 (2014) | 2,1 (2025) | −12,3 | −16,1 | −0,85 | 0,86 | <0,001 |
| Suscripciones móviles (por 100 hab.) | 3,8 (2000) | 101,6 (2024) | +97,8 | 14,7 | 3,75 | 0,66 | <0,001 |

*Nota.* Elaboración propia a partir de INEC (2025b) y Banco Mundial (2026). La pendiente y el R² provienen de una regresión lineal sobre el tiempo. La serie del INEC no tiene dato para 2021.

> **Figura 2.** *Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la brecha urbano-rural.* *Nota. Elaboración propia a partir de INEC (2025b).*

![Figura 2. Evolución del acceso y uso de internet en Ecuador, 2014-2025, con la brecha urbano-rural](figuras/figura1_tendencia.png)

En síntesis, el acceso a internet creció de forma sostenida y significativa entre 2014 y 2025, mientras que la reducción de la brecha urbano-rural no constituye una tendencia robusta (OE1).

## 4.2 Diagnóstico de la brecha digital actual (OE2 — Presente)

El diagnóstico usa la ENEMDU-TIC de julio de 2025: el 71,3 % de los hogares tenía acceso a internet y el 80,1 % de las personas lo usaba, valores máximos que ocultan desigualdades pronunciadas.

### 4.2.1 Brecha por quintil de ingreso

El acceso del quintil más pobre (Q1) fue de 50,8 % frente a 84,3 % del más rico (Q5), una brecha de 33,5 pp y una razón de 1,7 veces (Tabla 3). La desigualdad es mayor en el equipamiento tecnológico del hogar (Q1 = 11,6 %; Q5 = 57,8 %; razón de 5,0) y en la tenencia de teléfono inteligente (razón de 2,1). El analfabetismo digital afecta al 7,4 % del Q1 frente al 0,3 % del Q5.

> **Tabla 3.** *Acceso tecnológico por quintil de ingreso (julio de 2025).*

| Indicador | Q1 (más pobre) | Q5 (más rico) | Brecha (pp) | Razón Q5/Q1 |
|---|---|---|---|---|
| Hogares con equipamiento tecnológico (%) | 11,6 | 57,8 | 46,2 | 4,98 |
| Hogares con acceso a internet (%) | 50,8 | 84,3 | 33,5 | 1,66 |
| Personas que usan internet (%) | 65,5 | 86,5 | 21,0 | 1,32 |
| Personas con teléfono inteligente (%) | 36,2 | 77,5 | 41,3 | 2,14 |

*Nota.* Elaboración propia a partir de INEC (2025b). Q1 y Q5 = primer y quinto quintil de ingreso.

### 4.2.2 Brecha por área, sexo y etnia

El acceso de los hogares fue de 76,6 % en el área urbana frente a 58,7 % en la rural (17,9 pp), y el uso por personas, de 85,3 % frente a 68,5 % (16,8 pp). La brecha por sexo es reducida y de sentido variable: los hogares con jefatura masculina registraron 73,2 % frente a 67,8 % en los de jefatura femenina (5,4 pp), mientras que en el uso individual las mujeres superan ligeramente a los hombres (82,1 % frente a 78,0 %). La desigualdad por etnia es mucho más marcada: la población indígena registró 46,1 % de hogares con internet, frente a 62,6 % de la montubia, 64,2 % de la afroecuatoriana y 75,0 % de la mestiza, una brecha de 28,9 pp entre el grupo más y el menos conectado. El patrón se repite en el uso de internet por personas (57,3 % de la población indígena frente a 83,6 % de la mestiza) y en el analfabetismo digital (10,0 % frente a 1,0 %).

### 4.2.3 Perfil del excluido digital

El eje de desigualdad más pronunciado es la instrucción: el acceso de los hogares cuyo jefe no tiene instrucción es de 38,0 %, frente a 88,5 % con educación superior (50,5 pp), y en el uso individual la brecha llega a 61,3 pp (29,7 % frente a 91,0 %). El excluido digital acumula desventajas: reside en áreas rurales, pertenece al quintil más bajo, se autoidentifica como indígena y tiene bajo nivel de instrucción.

### 4.2.4 Uso de internet por tipo de actividad

Entre quienes usaron internet en julio de 2025, la primera opción de uso declarada se concentra en las comunicaciones y redes sociales (76,8 %) y el entretenimiento (13,0 %), mientras que la educación (6,9 %), el trabajo (1,9 %) y la información (1,1 %) suman una décima parte; la educación como primera razón bajó de 12,3 % en 2022 a 6,9 % en 2025. La expansión del acceso no se ha traducido, en la misma medida, en usos orientados a la formación o a la productividad, aunque el indicador registra solo la primera opción declarada.

### 4.2.5 Dimensión provincial de la brecha

En 2025, el acceso de los hogares osciló entre 86,3 % en Azuay (seguida de Pichincha, con 84,7 %) y 55,4 % en Napo, la menor entre las 23 provincias con estimación estable (Tabla 4). La diferencia, 30,9 pp, es el **rango observado entre estimaciones estables**, no una estimación de la brecha territorial: es el máximo menos el mínimo de 23 estimaciones con submuestras pequeñas y sin intervalo de confianza. Como medida de dispersión más estable, el rango intercuartil va de 64,0 % a 77,4 % (mediana de 69,6 %), una amplitud de 13,4 pp.

Pastaza registra un valor aún menor (20,3 %), pero su estimación es inestable según el criterio de §3.4; con ella el rango sería de 66,0 pp, cifra que no se adopta. Napo, Morona Santiago (61,8 %), Esmeraldas (62,6 %), Orellana (62,8 %) y Los Ríos (63,4 %) son las cinco provincias de menor acceso con estimación estable. Además, varias provincias presentan una brecha urbano-rural interna marcada: Chimborazo (39,2 pp) y Morona Santiago (37,6 pp), y Pastaza (56,3 pp, afectada por la misma inestabilidad). El ranking completo está en la Tabla F1.

> **Tabla 4.** *Acceso a internet en el hogar por provincia (2025): tres provincias de mayor y tres de menor acceso con estimación estable.*

| Provincia | Total (%) | Urbana (%) | Rural (%) | Brecha U-R (pp) |
|---|---|---|---|---|
| Azuay | 86,3 | 91,0 | 79,5 | 11,5 |
| Pichincha | 84,7 | 85,7 | 76,5 | 9,2 |
| Sucumbíos | 79,8 | 87,1 | 69,8 | 17,3 |
| Esmeraldas | 62,6 | 67,0 | 55,2 | 11,9 |
| Morona Santiago | 61,8 | 90,5 | 52,8 | 37,6 |
| Napo | 55,4 | 76,3 | 48,5 | 27,8 |
| Pastaza (estimación inestable) | 20,3 | 71,9 | 15,6 | 56,3 |
| **Promedio nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la reagregación de microdatos ENEMDU-TIC (INEC, 2025b). U-R = urbano-rural. Las submuestras provinciales van de 94 a 1 276 hogares en 2025 y son menores en el corte rural. Las brechas se calculan con valores sin redondear y pueden diferir en una décima de la resta de las cifras mostradas.

Entre 2022 y 2025 el promedio nacional subió de 60,4 % a 71,3 %, mientras que el rango observado entre las provincias extremas con estimación estable fue de 56,5 pp en 2022 (Pichincha y Pastaza), 42,9 pp en 2023 (Pichincha y Napo), 46,2 pp en 2024 (Pichincha y Morona Santiago) y 30,9 pp en 2025 (Azuay y Napo). Como las provincias extremas cambian y las estimaciones amazónicas fluctúan mucho (Napo pasó de 29,4 % en 2022 a 55,4 % en 2025), la serie no permite afirmar que la desigualdad territorial se haya ampliado ni reducido; el criterio de inestabilidad es necesario pero no suficiente, pues Pastaza en 2022 (23,1 %) y en 2023 (52,0 %) apuntan en direcciones opuestas sin superar el umbral.

### 4.2.6 Validación de las estimaciones provinciales con el Censo 2022

Según el Censo 2022 (INEC, 2023), el 60,89 % de los hogares del país disponía de internet fijo, cifra cercana al 60,4 % que estima la ENEMDU-TIC de julio de 2022. Por provincia, las estimaciones de 2022 difieren del nivel censal en promedio 7,71 pp (error absoluto medio; sesgo medio de −2,91 pp) y su correlación con él es *r* = 0,715 (*n* = 24; Figura 3, panel a). Al excluir Pastaza, Napo y Morona Santiago, el error baja a 6,24 pp y la correlación sube a *r* = 0,787 (*n* = 21).

En las cuatro estimaciones marcadas como inestables (Morona Santiago 2023, Napo 2024 y Pastaza 2024 y 2025), el nivel censal está mucho más cerca de la estimación calculada sin el sector dominante (distancia media de 6,1 pp) que de la publicada (27,4 pp). El caso más claro es Pastaza en 2025: el censo registra 53,7 %, la estimación sin el sector dominante es 52,8 % y la publicada, 20,3 %. Ello respalda tratar esas estimaciones como inestables y no basar en ellas el rango territorial (Figura 3, panel b).

> **Figura 3.** *Validación de las estimaciones provinciales de la ENEMDU-TIC con el Censo 2022: (a) nivel provincial en 2022; (b) trayectoria 2022–2025 de Pastaza, Napo y Morona Santiago frente al nivel censal.* *Nota. Elaboración propia a partir de INEC (2025b) e INEC (2023).*

![Figura 3. Validación de las estimaciones provinciales con el Censo 2022](figuras/figura_validacion_censo.png)

La comparación es una verificación de plausibilidad y no una validación estricta: el censo se levantó entre noviembre de 2022 y 2023 y la encuesta en julio, y el acceso creció entre ambos momentos, lo que es coherente con el sesgo negativo; el censo mide internet fijo y la encuesta, acceso del hogar, que puede incluir conexión solo móvil; el criterio de inestabilidad no explica todas las estimaciones bajas (Pastaza, 23,1 %, y Napo, 29,4 %, en 2022 quedan muy por debajo del nivel censal sin haber sido marcadas); y que el nivel censal se acerque al valor sin el sector dominante no demuestra que este sea el verdadero, solo que es más plausible que el publicado.

### 4.2.7 Posición regional del Ecuador

Con datos del Banco Mundial (2026) de 2024, el Ecuador ocupa el último lugar entre los seis referentes en uso de internet de las personas (indicador del Banco Mundial, distinto del 80,1 % del INEC): 77,2 % de individuos usuarios, por detrás de Chile (95,6 %), Perú (82,0 %), el promedio de América Latina y el Caribe (81,4 %), Bolivia (79,7 %) y Colombia (79,4 %). En banda ancha fija se ubica tercero (17,2 suscripciones por 100 habitantes), por encima de Colombia, Bolivia y Perú.

Para comparar la desigualdad interna se emplearon los indicadores armonizados de la CEPAL (2025a), con una misma definición de hogar con acceso a internet fijo o móvil (Tabla 5). La serie ecuatoriana por zona coincide con la del INEC (en 2022, 60,4 % en el total, 70,1 % urbano y 38,0 % rural). La serie por quintil, en cambio, no coincide con la tabulación propia: la CEPAL registra 28,1 % en el Q1 y 93,1 % en el Q5 (65,0 pp), mientras que los microdatos de la ENEMDU-TIC de 2022 arrojan 39,3 % y 79,2 % (39,9 pp; Tabla 14). Como el total y la serie por zona sí coinciden, la diferencia proviene de la forma de ordenar los quintiles: los cinco quintiles de la CEPAL promedian 63,7 %, por encima del total de 60,4 %, lo que es incompatible con quintiles de igual número de hogares, y su procedimiento no está documentado. Por ello la comparación por quintil es solo exploratoria.

> **Tabla 5.** *Hogares con acceso a internet por zona y por quintil de ingreso: Ecuador y países de referencia (último año común disponible).*

| País | Año | Urbano (%) | Rural (%) | Brecha urbano-rural (pp) | Q1 (%) | Q5 (%) | Brecha Q5–Q1 (pp) |
|---|---|---|---|---|---|---|---|
| Ecuador | 2022 | 70,1 | 38,0 | 32,1 | 28,1 | 93,1 | 65,0 |
| Colombia | 2022 | 67,2 | 32,2 | 35,0 | 36,2 | 82,2 | 46,0 |
| Perú | 2022 | 64,6 | 20,1 | 44,5 | 24,8 | 79,2 | 54,4 |
| Bolivia | 2021 | 71,1 | 25,0 | 46,1 | 35,0 | 70,7 | 35,7 |
| Chile | 2022 | 95,6 | 85,6 | 10,0 | 93,5 | 98,0 | 4,5 |
| América Latina y el Caribe | 2022 | 76,7 | 39,3 | 37,4 | 51,3 | 85,5 | 34,1 |

*Nota.* Elaboración propia a partir de CEPAL (2025a), indicadores 4891 y 4052. Las brechas se calculan sin redondear previamente y pueden diferir en una décima. Para Bolivia, 2021 es el último año disponible. Perú presenta un quiebre de serie en 2023, por lo que se excluye ese año.

En 2022, la brecha urbano-rural del Ecuador (32,1 pp) fue menor que la de Colombia (35,0 pp), Perú (44,5 pp), Bolivia (46,1 pp, con 2021 como último dato) y el agregado regional (37,4 pp), y muy superior a la de Chile (10,0 pp). Como el nivel urbano es similar al de Colombia y Bolivia, la menor brecha se asocia sobre todo con una mayor conectividad rural (38,0 %, frente a 32,2 % en Colombia, 25,0 % en Bolivia y 20,1 % en Perú). Son comparaciones descriptivas: las encuestas difieren en diseño, cuestionario y criterio de zona urbana, de modo que diferencias de pocos puntos, como la del Ecuador frente a Colombia, no son una ventaja establecida.

En síntesis, en 2025 el acceso es menor en el quintil más pobre, en el área rural, en la población indígena y entre los jefes con menor instrucción, con una dispersión provincial considerable y un uso concentrado en la comunicación y el entretenimiento (OE2).

## 4.3 Relación entre factores socioeconómicos y acceso a internet (OE3 — Contraste de Hi1)

### 4.3.1 Análisis de correlación

Se calcularon los coeficientes de Pearson y Spearman entre el uso de internet (% de la población, Banco Mundial) y los factores de contexto para 2000–2024, con los años de dato simultáneo de cada par (Tabla 6). El uso de internet presenta una correlación positiva muy fuerte con el PIB per cápita (*r* = 0,93; *p* < 0,001) y con la urbanización (*r* = 0,85), y negativa fuerte con la pobreza extrema (*r* = −0,71). La relación con el gasto público en educación (*r* = 0,21; *p* = 0,42) y con el desempleo (*r* = −0,18; *p* = 0,39) no es significativa. Spearman coincide en sentido y significancia, salvo que en el gasto en educación su signo es negativo (ρ = −0,40; *p* = 0,110), lo que ilustra la fragilidad de esa relación. Estas correlaciones se calculan en niveles, entre series con tendencia, por lo que §4.3.2 examina su robustez.

> **Tabla 6.** *Correlación (Pearson y Spearman) entre el uso de internet y factores socioeconómicos (2000–2024).*

| Factor | *n* | *r* (Pearson) | *p* | ρ (Spearman) | *p* (Spearman) | Interpretación |
|---|---|---|---|---|---|---|
| PIB per cápita | 25 | 0,93 | <0,001 | 0,92 | <0,001 | Positiva muy fuerte |
| Población urbana (%) | 25 | 0,85 | <0,001 | 1,00 | <0,001 | Positiva muy fuerte |
| Pobreza < 2,15 USD/día (%) | 23 | −0,71 | <0,001 | −0,73 | <0,001 | Negativa fuerte |
| Gasto en educación (% PIB) | 17 | 0,21 | 0,417 | −0,40 | 0,110 | No significativa |
| Desempleo (%) | 25 | −0,18 | 0,389 | −0,32 | 0,117 | No significativa |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La interpretación se basa en el coeficiente de Pearson; ρ es la correlación de rangos de Spearman.

### 4.3.2 Modelo de regresión múltiple

Se ajustó una regresión OLS con el uso de internet como variable dependiente y el PIB per cápita, la pobreza extrema y el gasto en educación como explicativas (*n* = 17 años: 2000 y 2009–2024). El modelo es globalmente significativo (R² = 0,86; R² ajustado = 0,83; *p* < 0,001), lo que indica que ajusta el 86 % de la variación observada, no cuánto fue causado por los predictores (Tabla 7). El PIB per cápita resultó positivo y significativo (+0,014 pp por cada dólar; *p* = 0,012); el gasto en educación, significativo pero con signo negativo (*p* = 0,017), contrario a Hi1; y la pobreza, pese a su fuerte correlación bivariada, no resultó significativa (*p* = 0,37).

> **Tabla 7.** *Coeficientes del modelo de regresión múltiple (variable dependiente: uso de internet, %).*

| Variable | Coeficiente | *p* | Significativo (*p* < 0,05) | VIF |
|---|---|---|---|---|
| Intercepto | 44,704 | 0,419 | No | — |
| PIB per cápita (USD) | 0,0136 | 0,012 | Sí | 8,46 |
| Pobreza < 2,15 USD/día (%) | −1,197 | 0,366 | No | 18,23 |
| Gasto en educación (% PIB) | −14,866 | 0,017 | Sí | 5,58 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). *n* = 17; R² = 0,86; R² ajustado = 0,83. VIF = factor de inflación de la varianza; valores mayores de 10 indican multicolinealidad severa y mayores de 5, moderada (Gujarati & Porter, 2009).

El VIF de la pobreza (18,23) supera el umbral de 10 y el del PIB per cápita (8,46) está en la zona de alerta, por lo que la pobreza pierde precisión y significancia dentro del modelo; los factores están muy correlacionados entre sí (pobreza y urbanización, *r* = −0,96) y la serie es corta. Por ello el signo negativo del gasto en educación no debe leerse como efecto sustantivo: no es significativo en el análisis bivariado y su signo se invierte al controlar la tendencia (+4,44; *p* = 0,050; Tabla 8).

**Robustez.** El PIB per cápita correlaciona con el año con *r* = 0,94 y el uso de internet, con *r* = 0,99 en los 17 años del modelo, de modo que una regresión en niveles puede ser espuria (Granger & Newbold, 1974) (Tabla 8). Al añadir el año como regresor, el coeficiente del PIB per cápita pasa de 0,0136 (*p* = 0,012) a −0,0002 (*p* = 0,883) y el R² sube a 0,991: la asociación en niveles no se distingue de una tendencia común, y la pobreza pasa a ser positiva y significativa (0,954; *p* = 0,025), por lo que su coeficiente depende de la especificación. El año 2000 es muy influyente (distancia de Cook de 30,19, frente a un umbral orientativo de 0,24; apalancamiento de 0,964, frente a 0,47); al excluirlo, la pobreza cambia de signo (+2,94; *p* = 0,161) y el PIB per cápita sigue siendo significativo (0,0186; *p* = 0,001). En primeras diferencias (*n* = 15) ningún coeficiente es significativo y el PIB per cápita tiene signo negativo; las variaciones anuales de pobreza y desempleo correlacionan con la del uso de internet con signo positivo (*r* = +0,55 y +0,75) porque en 2020 el uso saltó (+11,5 pp) mientras la pandemia elevaba ambos indicadores, episodio que domina esas correlaciones.

> **Tabla 8.** *Robustez del modelo de regresión múltiple del uso de internet: coeficientes (valor *p*) según especificación.*

| Especificación | *n* | PIB per cápita | Pobreza < 2,15 USD/día | Gasto en educación | Tendencia (año) | R² |
|---|---|---|---|---|---|---|
| Niveles (Tabla 7) | 17 | 0,0136 (0,012) | −1,197 (0,366) | −14,866 (0,017) | — | 0,862 |
| Niveles con tendencia lineal | 17 | −0,0002 (0,883) | 0,954 (0,025) | 4,439 (0,050) | 3,975 (<0,001) | 0,991 |
| Niveles sin el año 2000 | 16 | 0,0186 (0,001) | 2,937 (0,161) | −13,700 (0,011) | — | 0,858 |
| Primeras diferencias | 15 | −0,0022 (0,449) | 0,789 (0,235) | 3,012 (0,191) | — | 0,578 |

*Nota.* Elaboración propia a partir de Banco Mundial (2026). La muestra de 17 años comprende 2000 y 2009–2024. El *p* del modelo en diferencias es 0,020. Los valores *p* no se corrigen por autocorrelación.

### 4.3.3 Contraste de la hipótesis Hi1

La hipótesis nula H01 sostiene que no existe asociación estadísticamente significativa entre los factores socioeconómicos y el acceso. En niveles, el modelo es globalmente significativo (*p* < 0,001) y las correlaciones con el PIB per cápita y la pobreza son fuertes (*p* < 0,001), por lo que **H01 se rechaza únicamente en niveles**. Ese rechazo no resiste las pruebas de §4.3.2: con una tendencia lineal el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras diferencias ningún predictor lo es. El contraste agregado se considera, por tanto, exploratorio, y el respaldo a Hi1 es parcial y débil: mayores niveles de PIB per cápita se asocian con mayor acceso y, en lo bivariado, menores niveles de pobreza también; en cambio, el gasto en educación no se sostiene. El diseño es no experimental, por lo que estas asociaciones describen una covariación histórica y no un mecanismo causal. El respaldo principal proviene de la evidencia a nivel de hogar (Hi2; §4.5 y §4.8).


## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

### 4.4.1 Método central y contrastes

El componente prospectivo se construyó sobre el suavizado exponencial doble de Holt como método central (§2.2.3, §3.6.3), con dos contrastes: la regresión lineal sobre el tiempo, cuyos intervalos de predicción al 80 % y al 95 % dan los escenarios optimista y pesimista, y un modelo ARIMA cuyo orden se selecciona por AIC entre (1,1,1), (0,1,1), (1,1,0) y (0,2,1). En las cinco series el orden seleccionado fue (0,2,1). La literatura aplica ARIMA a series de telecomunicaciones (Nalawade & Pawar, 2015). Una media móvil de ventana 3 es solo verificación de cordura. No se incorporaron SARIMA ni Prophet, porque el primero modela una estacionalidad ausente en series anuales y el segundo está diseñado para series largas y de alta frecuencia.

**Sensibilidad.** Los candidatos incluyen *d* = 1 y *d* = 2, cuyos AIC no son comparables, de modo que la selección de (0,2,1) no evidencia que las series requieran dos diferenciaciones. Al fijar *d* con la prueba KPSS (*d* = 1 en hogares, personas y uso del Banco Mundial; *d* = 2 en teléfono inteligente; *d* = 0 en pobreza), el ARIMA de los hogares, (0,1,0), proyecta 90,8 % en 2030 frente a 94,5 % del ARIMA (0,2,1) (MAPE de 1,21 % frente a 0,76 %), y el de las personas, 97,5 % frente a 97,4 %. En hogares, personas y uso del Banco Mundial ese ARIMA coincide exactamente con Holt en la proyección y en el MAPE (90,8 % y 1,21 en hogares; 97,5 % y 0,55 en personas; 96,1 % y 0,90 en el Banco Mundial). La coincidencia es genuina: en esas series el ajuste de Holt converge a los límites del espacio de parámetros (α = 1 y β = 0 en hogares y en el Banco Mundial; α = β = 0 en personas) y equivale a una caminata aleatoria con deriva, de modo que sus cifras no son contrastes independientes. Al declarar 2021 como dato faltante en el ARIMA (0,2,1), o al interpolarlo antes de ajustar Holt, el acceso de los hogares proyectado a 2030 es de 89,8 % y 89,4 % (frente a 94,5 % y 90,8 %), y el de las personas, de 95,2 % y 95,8 % (frente a 97,4 % y 97,5 %). Las proyecciones de acceso se mantienen así en un rango de 89 % a 94,5 % para los hogares y de 95,2 % a 97,5 % para las personas; la cifra de 94,5 % es la más alta y depende de *d* = 2.

Holt es el método **central** en el plano metodológico; el método **recomendado** es solo una referencia operativa: el de menor MAPE por serie en el *backtesting* de §4.4.2, que alimenta el escenario tendencial. Como las diferencias de MAPE son pequeñas en varias series (0,90 % de Holt frente a 0,91 % de ARIMA en el Banco Mundial), lo que sostiene el capítulo es la convergencia de los métodos en un rango estrecho y no la superioridad de uno.

### 4.4.2 Validación retrospectiva de los métodos

Los métodos se validaron sobre la misma ventana, reteniendo los dos últimos años observados, con el MAE y el MAPE. Esa partición común permite comparar los métodos con una misma evaluación, como hacen Ferreira et al. (2023), y la validación por serie es coherente con la advertencia de Krizanovic Cik et al. (2016) de que ningún modelo es adecuado en todas las etapas de adopción (Tabla 9).

> **Tabla 9.** *Error de validación retrospectiva (dos últimos años retenidos) por método y serie: MAE / MAPE.*

| Serie (*n*) | Holt | OLS | ARIMA | Media móvil | Recomendado |
|---|---|---|---|---|---|
| Hogares con internet, INEC (11) | 0,86 / 1,21 | 1,36 / 1,94 | 0,52 / 0,76 | 10,05 / 14,51 | ARIMA |
| Personas usan internet, INEC (11) | 0,43 / 0,55 | 0,23 / 0,29 | 0,87 / 1,11 | 7,62 / 9,65 | OLS |
| Teléfono inteligente, INEC (11) | 5,03 / 8,56 | 8,89 / 15,17 | 1,62 / 2,75 | 5,40 / 9,21 | ARIMA |
| Uso de internet, Banco Mundial (25) | 0,69 / 0,90 | 2,50 / 3,35 | 0,70 / 0,91 | 5,09 / 6,71 | Holt |
| Pobreza nacional, INEC (19) | 2,97 / 12,43 | 3,02 / 11,11 | 3,08 / 13,08 | 3,31 / 14,56 | OLS |

*Nota.* Elaboración propia a partir de INEC (2025a, 2025b) y Banco Mundial (2026). El MAE se expresa en las unidades de cada serie y el MAPE en porcentaje. El método recomendado es el de menor MAPE y funciona como referencia, no como veredicto. La media móvil de ventana 3 es verificación de cordura. OLS = regresión lineal sobre el tiempo; *n* = observaciones anuales.

Ningún método domina: ARIMA obtiene el menor MAPE en hogares y teléfono inteligente, la regresión lineal en el uso individual y en la pobreza, y Holt en la serie larga del Banco Mundial; el resultado favorece elegir el método por serie, sin establecer cuál será superior en el futuro. Holt es el más estable: nunca registra el error más alto y su MAPE es menor de 1,3 % en las tres series de acceso a internet. La media móvil es una referencia mínima: su MAPE supera al del método recomendado en las cinco series. Los errores de la pobreza nacional son de otro orden (MAPE de 11 % a 15 % en los cuatro métodos), por lo que sus proyecciones se usan solo como contexto.

### 4.4.3 Proyección de los principales indicadores y escenarios

Sobre el método recomendado se proyectó cada indicador a 2030 (Tabla 10 y Figura 4). Los escenarios optimista y pesimista corresponden a los límites del intervalo de predicción al 80 % de la regresión lineal, expandidos cuando es necesario para contener la proyección recomendada, y no son una distribución probabilística calibrada.

> **Tabla 10.** *Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y escenarios (%).*

| Indicador | 2025 | Holt | OLS | ARIMA | Pesimista | Tendencial | Optimista |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet | 71,3 | 90,8 | 89,0 | 94,5 | 83,5 | 94,5 | 94,5 |
| Personas que usan internet | 80,1 | 97,5 | 95,4 | 97,4 | 90,5 | 95,4 | 100,0 |
| Personas con teléfono inteligente | 59,3 | 82,3 | 83,9 | 68,6 | 68,6 | 68,6 | 93,5 |

*Nota.* Elaboración propia a partir de INEC (2025b), con horizonte de cinco años. La columna 2025 es el valor observado. El escenario tendencial corresponde al método recomendado (Tabla 9). Los porcentajes se interpretan dentro del rango 0–100 %.

> **Figura 4.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota. Elaboración propia.*

![Figura 4. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

En las dos series de acceso a internet las proyecciones convergen en un rango estrecho (entre 89,0 % y 94,5 % para los hogares y entre 95,4 % y 97,5 % para las personas), por lo que la conclusión sustantiva no depende del modelo. En los hogares, el escenario tendencial y el optimista coinciden en 94,5 % porque el tendencial sigue a ARIMA (94,45 %) y el límite superior del intervalo al 80 % (94,48 %) apenas lo supera; es un efecto del redondeo y no una banda de incertidumbre nula. En el teléfono inteligente la dispersión es amplia (68,6 % según ARIMA frente a 83,9 % según OLS) y el pesimista coincide con el tendencial, por lo que la lectura prudente es el intervalo entre escenarios (68,6 % a 93,5 %). El analfabetismo digital tiende a cerca de 0 % en 2030, pero su MAPE (> 100 %) es inestable porque la serie se aproxima a cero, por lo que se interpreta de forma cualitativa.

### 4.4.4 Horizonte de cierre de la brecha urbano-rural

El ajuste lineal de la serie de brecha de los hogares tiene una pendiente de −0,45 pp por año y situaría el cierre teórico hacia 2081, pero su poder explicativo es bajo y no significativo (R² = 0,15; *p* = 0,236). La proyección lineal para 2030 (22,8 pp) es incluso superior a la brecha observada en 2025 (17,9 pp), porque el modelo se ajusta sobre una serie de brechas mayores. En el uso de internet por personas, el ajuste es prácticamente nulo (pendiente = −0,05 pp por año; R² = 0,003; *p* = 0,867) y el año de cierre que arroja, 2482, carece de significado.

El tablero presenta como «no confiable» cualquier año de cierre posterior a 2075; con ese criterio, el 2081 de los hogares (56 años después del último dato) y el 2482 de las personas quedan marcados, pues son salidas mecánicas de pendientes no significativas. De ambos ejercicios se desprende que la tendencia observada no permite estimar un horizonte de cierre de la brecha urbano-rural: la pendiente no es distinguible de cero y no puede estimarse cuándo, o si, se cerraría. Esa pregunta queda abierta y requeriría series más largas y datos territoriales más finos.

### 4.4.5 Contraste externo de las proyecciones

La proyección del PIB per cápita del sistema (ARIMA) se comparó con el *World Economic Outlook* del FMI (abril de 2026): la diferencia absoluta promedio en 2025–2030 es de 5,97 %, con una divergencia que crece de −2,09 % en 2025 a −9,09 % en 2030 (7 915,1 frente a 8 706,5 USD corrientes). Tiene la misma dirección, pero es más conservadora porque ARIMA extrapola la serie sin los supuestos de política que el FMI modela; es una comprobación contextual de plausibilidad y no una validación de exactitud.

La segunda referencia es la meta normativa de conectividad universal a 2030 de la UIT y la ONU, que considera la meta «cumplida o casi cumplida» a partir del 95 % (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022). En el uso individual, el escenario tendencial de la serie del Banco Mundial (96,1 % en 2030, con Holt) alcanzaría el umbral, aunque la comparación es orientativa porque la meta se refiere a personas de 15 años o más. En el acceso de los hogares, el escenario tendencial (94,45 %) quedaría ligeramente por debajo del umbral, que se alcanzaría hacia 2031, y el pesimista (83,47 %) lo situaría más lejos. En síntesis, los indicadores de acceso convergen entre métodos hacia valores cercanos a la universalización en 2030, mientras que la tendencia observada no permite estimar un horizonte de cierre de la brecha urbano-rural (OE4).

## 4.5 Modelo predictivo del acceso a internet a nivel de hogar (profundización del OE3)

El análisis agregado de §4.3 está limitado por el reducido número de observaciones, la multicolinealidad y la tendencia común. Esta sección desciende al hogar con modelos de clasificación supervisada entrenados con los microdatos de la ola de julio de 2025 (8 526 hogares con información completa, 99,1 % de la muestra), ponderados por el factor de expansión.

### 4.5.1 Especificación y desempeño

Se entrenaron una regresión logística penalizada (L2), cuyos coeficientes describen dirección y magnitud de cada asociación y no producen errores estándar, y un bosque aleatorio. Los predictores comprenden el área, la provincia, la tenencia de la vivienda, el tamaño y la composición del hogar y las características del jefe (sexo, edad, instrucción, ocupación, afiliación a la seguridad social e ingreso per cápita en logaritmo). Se excluyó el equipamiento tecnológico, que forma parte del mismo constructo que la variable objetivo y habría producido fuga de información. La evaluación usó una partición de prueba del 25 % (2 132 hogares).

Ambos modelos alcanzan un desempeño moderado y equivalente: un AUC de 0,795 la regresión logística y de 0,798 el bosque aleatorio, con una exactitud ponderada de 78,8 % y 78,5 % (Tabla 11). El AUC de 0,795, obtenido en una única partición de prueba, es la cifra de referencia; 0,811 (validación cruzada de cinco pliegues agrupada por sector censal, entre 0,787 y 0,854 por pliegue) y 0,819 (media de 30 particiones; §4.5.3) son verificaciones del mismo modelo. Como el 72,3 % de los hogares de la partición de prueba tiene acceso, predecir siempre «con acceso» acertaría esa proporción, por lo que los modelos mejoran la exactitud en unos 6 pp; la sensibilidad es alta (0,92–0,94) pero la especificidad es baja (0,44 y 0,39), pues el modelo identifica a menos de la mitad de los hogares sin acceso. La condición socioeconómica del hogar permite, por tanto, anticipar su acceso con una discriminación moderada (AUC cercano a 0,80), pero no detectar hogares excluidos con el umbral de 0,5. Estos resultados son evidencia descriptiva coherente con Hi2, no una prueba independiente de H02.

> **Tabla 11.** *Desempeño de los modelos de clasificación sobre la partición de prueba (2 132 hogares, julio de 2025; métricas ponderadas).*

| Métrica | Regresión logística | Bosque aleatorio |
|---|---|---|
| AUC | 0,795 | 0,798 |
| Exactitud | 0,788 | 0,785 |
| Tasa sin información (clase mayoritaria) | 0,723 | 0,723 |
| Sensibilidad | 0,923 | 0,937 |
| Especificidad | 0,436 | 0,391 |
| Exactitud balanceada | 0,680 | 0,664 |
| Puntaje de Brier | 0,154 | 0,152 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b). Partición 75 % y 25 %, estratificada, con semilla fija; umbral de clasificación de 0,5. El puntaje de Brier de un predictor constante es de 0,201. AUC = área bajo la curva ROC (característica operativa del receptor).

### 4.5.2 Determinantes del acceso a nivel de hogar

Los coeficientes estandarizados de la regresión logística y las importancias del bosque identifican los mismos determinantes (Tabla 12). En la regresión logística, las mayores asociaciones positivas corresponden al tamaño del hogar (β = 1,17; *odds ratio* [OR] = 3,22), la instrucción superior del jefe (OR = 2,07 respecto a un jefe sin instrucción), la presencia de algún miembro que asiste a clases (OR = 1,83) y el ingreso per cápita (OR = 1,68); el número de menores presenta la mayor asociación negativa (OR = 0,43), con el tamaño del hogar constante. En el bosque, el ingreso per cápita es la variable más importante (22,8 %), seguido del tamaño del hogar (16,3 %) y la edad del jefe (14,5 %); esa importancia favorece a las variables continuas, por lo que se lee junto con los coeficientes logísticos.

> **Tabla 12.** *Principales determinantes del acceso a internet del hogar según ambos modelos (julio de 2025).*

| Variable | β (logística, estandarizado) | OR | Importancia (bosque) |
|---|---|---|---|
| Número de miembros del hogar | +1,17 | 3,22 | 0,163 |
| Instrucción del jefe: superior | +0,73 | 2,07 | 0,024 |
| Instrucción del jefe: media/bachillerato | +0,65 | 1,91 | 0,027 |
| Número de menores de 18 años | −0,84 | 0,43 | 0,066 |
| Algún miembro asiste a clases | +0,60 | 1,83 | 0,054 |
| Ingreso per cápita (logaritmo) | +0,52 | 1,68 | 0,228 |
| Instrucción del jefe: básica | +0,39 | 1,47 | 0,028 |
| Jefe afiliado a seguro social | +0,29 | 1,34 | 0,051 |
| Edad del jefe de hogar | −0,27 | 0,77 | 0,145 |

*Nota.* Elaboración propia. Coeficientes estandarizados de la regresión logística penalizada; el OR indica cuántas veces cambia la probabilidad relativa de acceso por desviación estándar o frente a la categoría de referencia (instrucción «Ninguno»). La importancia del bosque es la reducción media de impureza (las 37 variables suman 1). Las variables de provincia se incluyen como control y se omiten.

Los determinantes (ingreso, educación y composición del hogar) son coherentes con la literatura (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015). Un hogar rural con jefe de instrucción baja e ingreso en el primer cuartil tiene una probabilidad predicha de acceso cercana al 53 %, frente a 86 % de un hogar urbano de instrucción media e ingreso intermedio y a 91 % de uno urbano con jefe de instrucción superior e ingreso alto (unos 38 pp de diferencia). Las probabilidades predichas se aproximan a las tasas observadas (diferencia absoluta media por deciles de 3,5 pp), una calibración suficiente para ordenar y dimensionar grupos pero no fina. Los coeficientes describen asociaciones y no efectos causales.

### 4.5.3 Evolución de los determinantes (2022–2025)

La regresión logística se reentrenó por ola (entre 8 525 y 8 860 hogares). Con la partición única, el AUC pasa de 0,834 en 2022 a 0,829, 0,818 y 0,795 en 2025, pero esa secuencia depende de la partición. Con 30 particiones por ola, el AUC medio es de 0,844 en 2022 (intervalo percentil 0,824–0,862), 0,818 en 2023, 0,840 en 2024 y 0,819 en 2025 (0,781–0,850); los intervalos se solapan y la serie no es monótona, de modo que no sostiene que el poder de discriminación se reduzca a medida que el acceso se masifica (de 60,4 % en 2022 a 71,3 % en 2025). Además, la jerarquía de los determinantes se mantiene: el tamaño del hogar (β entre 1,17 y 1,30), el número de menores (entre −0,80 y −0,99), el ingreso per cápita (entre 0,52 y 0,74) y la instrucción del jefe respecto a «Ninguno» (superior, entre 0,72 y 0,92) conservan signo y orden de magnitud en las cuatro olas. Una señal descriptiva más directa de menor estratificación es que la razón de acceso entre Q5 y Q1 bajó de 2,01 en 2022 a 1,66 en 2025: el quintil más pobre ganó 11,5 pp (de 39,3 % a 50,8 %) frente a 5,1 del más rico (de 79,2 % a 84,3 %).

## 4.6 Perfiles territoriales de la brecha digital (profundización del OE2)

Se agruparon las 24 provincias con K-means sobre cuatro rasgos estandarizados de 2025 (acceso total, acceso rural, brecha urbano-rural interna y variación 2022–2025). La silueta maximiza en k = 3 (0,35; Tabla 13 y Figura 5). El agrupamiento emplea la estimación de 2025 de Pastaza, marcada como inestable (§3.4).

- **Conectividad alta** (10 provincias, entre ellas Azuay, Pichincha y Manabí): acceso promedio de 78,0 %, área rural integrada (73,5 %), brecha interna reducida (6,9 pp) y el mayor avance desde 2022 (+18,7 pp).
- **Conectividad media con rezago rural** (13 provincias, entre ellas Guayas, Chimborazo, Napo y Morona Santiago): acceso promedio de 64,8 %, área rural rezagada (52,6 %), brecha interna de 24,0 pp, más de tres veces la del primer grupo, y avance de +15,6 pp.
- **Perfil atípico** (Pastaza): acceso de 20,3 %, área rural de 15,6 %, brecha interna de 56,3 pp y variación negativa (−2,8 pp), valores que descansan en un solo sector con peso desproporcionado.

> **Tabla 13.** *Perfiles territoriales de brecha digital identificados por K-means (promedios por grupo, 2025).*

| Perfil | Provincias | Acceso total (%) | Acceso rural (%) | Brecha U-R (pp) | Variación 2022–2025 (pp) |
|---|---|---|---|---|---|
| Conectividad alta | 10 | 78,0 | 73,5 | 6,9 | +18,7 |
| Conectividad media / rezago rural | 13 | 64,8 | 52,6 | 24,0 | +15,6 |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | 20,3 | 15,6 | 56,3 | −2,8 |

*Nota.* Elaboración propia a partir de la reagregación de microdatos ENEMDU-TIC (INEC, 2025b). K-means++ con 10 inicializaciones; k = 3 por silueta (0,35), frente a k = 2 (0,34), k = 4 (0,32) y k = 5 (0,33). U-R = urbano-rural.

Al repetir el agrupamiento sin Pastaza, la silueta selecciona k = 2 (0,42) y los grupos reproducen exactamente los perfiles de conectividad alta y media: el tercer perfil existe únicamente por esa estimación inestable y no es evidencia independiente de un rezago crítico. De la tipología se desprenden dos implicaciones: la brecha relevante en la mayoría del territorio (13 de 24 provincias, incluida Guayas) es la urbano-rural interna, y la política enfrenta dos problemas diferenciados, universalizar en el primer grupo y cerrar la brecha rural interna en el segundo, mientras que en Pastaza la decisión debe esperar a una estimación mejor medida.

## 4.7 La brecha emergente: posición regional en inteligencia artificial y asequibilidad (análisis complementario)

Esta sección no responde a ningún objetivo. La telemetría del *AI Economy Institute* de Microsoft (Microsoft AI Economy Institute, 2026) estima que la proporción de la población que usó IA generativa en el segundo semestre de 2025 fue de 22,0 % en Colombia, 17,7 % en Ecuador, 14,7 % en Perú y 11,6 % en Bolivia. El Índice Latinoamericano de Inteligencia Artificial 2025 (Soto et al., 2025) asigna al Ecuador 40,68 puntos y el décimo lugar entre 19 países, por debajo de Colombia (55,84) y Perú (51,93) y por encima de Bolivia (26,06). Las fuentes discrepan en la posición frente a Perú porque miden fenómenos distintos, y ninguna es una encuesta de hogares ni permite distinguir ingreso o educación. Una suscripción hipotética de 20 USD mensuales equivaldría al 29,3 % del ingreso per cápita medio del primer quintil frente al 2,9 % del quinto, bajo un supuesto de precio y no de uso observado; el procedimiento y su discusión figuran en el Anexo H.

## 4.8 Descomposición de la brecha: características de los hogares frente a factores no observados (profundización del OE2 y del OE3)

Los modelos de §4.5 muestran que el ingreso, la educación y otras características se asocian con el acceso, pero no cuánto de la diferencia entre dos grupos corresponde a que sus hogares son distintos en ellas. La descomposición de Fairlie (2005) separa la brecha entre un grupo de mayor acceso y uno de referencia en una parte **explicada** por las características observadas y una **no explicada**, que agrupa la oferta territorial, la infraestructura, los precios, las diferencias en los coeficientes y los factores no observados. Se comparan urbano frente a rural y quintil 5 frente a quintil 1, en cada ola y en la muestra agrupada con efectos fijos de año (34 766 hogares; §3.6.3).

Entre quintiles extremos, las características observadas dan cuenta de casi toda la brecha: en la muestra agrupada, 36,7 pp de 37,3 pp (98 %; IC 95 %: 95–102 %), y el componente no explicado no se distingue de cero salvo un valor pequeño en 2022 (2,9 pp; Tabla 14 y Figura 5). Es en buena medida mecánico, porque el ingreso define los quintiles: el grupo de ingreso aporta 26,4 pp (71 %), la educación del jefe 6,0 pp (16 %) y las variables laborales 4,7 pp (12 %). La brecha de 2022 entre quintiles (39,9 pp) es la tabulación propia a la que alude §4.2.7.

El contraste urbano-rural deja un componente no explicado material: en la muestra agrupada, 15,0 pp de 24,9 pp (60 %; IC 95 %: 54–67 %) se asocian con diferencias en las características de los hogares y 9,9 pp (IC 95 %: 7,4–12,4) permanecen sin explicar. La parte residual es mayor en 2022 (15,4 pp) que en 2025 (6,1 pp; IC 95 %: 1,1–10,6), pero los intervalos se solapan y no permiten afirmar que la reducción sea distinta entre años, lo que es coherente con que el descenso de la brecha urbano-rural no sea robusto (§4.1.2).

> **Tabla 14.** *Descomposición de Fairlie de la brecha de acceso a internet del hogar (pp y porcentaje de la brecha), 2022–2025.*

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

*Nota.* Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b), ponderados. Descomposición no lineal de Fairlie (2005) con coeficientes logit agrupados y promedio de 1 000 ordenamientos aleatorios; intervalos percentil del 95 % por *bootstrap* de 1 000 réplicas por conglomerados. El quintil se construye por año con el ingreso per cápita del hogar. La brecha urbano-rural de 2025 (17,7 pp) difiere de los 17,9 pp tabulados (§4.1.2) porque la descomposición usa solo los hogares con información completa (99,1 % de la muestra de 2025). Variables explicativas: ingreso (logaritmo), instrucción, edad y su cuadrado, sexo, ocupación y seguro del jefe, tamaño del hogar, menores, estudiantes y tenencia de la vivienda; no se incluyen el área ni la provincia.

> **Figura 5.** *Descomposición de la brecha de acceso a internet del hogar: contribución de cada grupo de variables y componente no explicado, por contraste y año.* *Nota. Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).*

![Figura 5. Descomposición de la brecha de acceso a internet del hogar por grupo de variables](figuras/figura_fairlie.png)

Dentro del contraste urbano-rural, la parte explicada se reparte entre el ingreso (6,7 pp; 27 % de la brecha), la educación del jefe (3,8 pp; 15 %) y las variables demográficas del hogar (4,4 pp; 18 %), mientras que las laborales (0,6 pp) y la tenencia de la vivienda (−0,7 pp) contribuyen poco. El componente no explicado no debe interpretarse como discriminación ni como efecto causal del territorio; reúne la oferta y la calidad de la conectividad, los precios, factores no medidos del hogar, como las habilidades, y diferencias de coeficientes, y los datos no permiten repartirlo. Que una parte considerable de la brecha persista entre hogares comparables es compatible con un papel de la oferta territorial, pero no lo demuestra, y es coherente con la tipología de §4.6.

**Sensibilidad.** El reparto entre grupos depende del orden de sustitución, no la parte explicada total: con otros ordenamientos el ingreso aporta entre 7,4 y 7,8 pp en el contraste urbano-rural y entre 28,1 y 32,5 pp entre quintiles. Al excluir las cuatro estimaciones provinciales inestables (554 hogares), la parte explicada urbano-rural pasa de 60 % a 63 % y la de quintiles de 98 % a 97 %. La elección de los coeficientes importa más: con los del grupo de referencia la parte explicada urbano-rural es de 64 % y la de quintiles de 97 %, y con los del grupo de mayor acceso baja a 48 % y 66 %. La descomposición lineal de Oaxaca-Blinder arroja 54 % y 98 %, en dirección y magnitud similares. Por ello la magnitud del residuo urbano-rural, entre 35 % y 52 % de la brecha agrupada según los coeficientes, depende de la especificación.

En síntesis, la brecha entre quintiles de ingreso corresponde casi por completo a diferencias en las características de los hogares, mientras que, entre áreas, una parte considerable persiste entre hogares comparables sin que los datos permitan atribuirla a una causa específica.

**Valoración de Hi2.** Con la evidencia de §4.5 y §4.8, la hipótesis de investigación Hi2 recibe un respaldo consistente en signo y estabilidad: el ingreso per cápita y la instrucción del jefe mantienen signo positivo en las cuatro olas, y la descomposición de Fairlie atribuye a las características observadas el 98 % de la brecha entre quintiles y el 60 % de la brecha urbano-rural, con intervalos percentil del 95 % obtenidos por *bootstrap* por conglomerados. Ese respaldo no se apoya en pruebas de significancia por coeficiente ni en errores estándar que incorporen el diseño muestral, de modo que H02 no se contrasta formalmente. La evidencia es asociativa y no autoriza a inferir causalidad.

## 4.9 Discusión de los resultados

La discusión se organiza por objetivo; las limitaciones se recogen en §5.2. Los hallazgos son compatibles, con matices, con el modelo según el cual la brecha digital se asocia a desigualdades socioeconómicas estructurales; el matiz central es que la brecha por ingreso es, en términos estadísticos, una diferencia de características de los hogares, mientras que parte de la brecha urbano-rural persiste entre hogares comparables.

### 4.9.1 Sobre la evolución histórica (OE1)

El crecimiento sostenido del acceso junto con una brecha territorial de trayectoria irregular (§4.1) es coherente con la advertencia de Norris (2001) y van Dijk (2020): la expansión del acceso no elimina automáticamente las desigualdades, que se desplazan y recomponen. El salto de 2020 coincide con el efecto catalizador de la pandemia que señala Montalbán Román (2025), sobre una desigualdad preexistente.

### 4.9.2 Sobre el diagnóstico actual (OE2)

El perfil del excluido digital es coherente con el hallazgo de Botello-Peñaloza (2015) para los hogares de 2013, lo que sugiere que la estructura de la exclusión se ha mantenido, aunque ambos estudios usan indicadores distintos, y la preeminencia de la instrucción concuerda con el papel del capital humano que señalan Chinn y Fairlie (2007) en su análisis entre países. La brecha urbano-rural de 2022 (32,1 pp) concuerda con las brechas por área superiores a 30 pp que documenta la CEPAL (2025b), mientras que en la brecha por quintil no hay concordancia con la tabulación propia, por lo que el contraste sigue siendo exploratorio (§4.2.7). Las cifras de 2025 coinciden con las de Cervantes Díaz y Morales Caluña (2026), una confirmación de consistencia de la fuente y no una validación independiente. Estacio Corozo (2026) documenta, con suscripciones de internet fijo, que Guayas y Pichincha concentran más de la mitad del total provincial, evidencia convergente de desigualdad en la oferta que mide suscripciones y no acceso. La tipología de §4.6 dialoga con Vicente y López (2011): lo que separa a los dos grupos mayoritarios no es el acceso urbano sino la integración de sus zonas rurales, lo que desplaza el foco de la política hacia la brecha dentro de cada provincia. La posición rezagada en uso individual es consistente con la brecha global de Norris (2001) y con el diagnóstico del Banco Mundial (2024).

### 4.9.3 Sobre la relación socioeconómica (OE3)

El respaldo parcial a Hi1 es coherente en niveles con Chinn y Fairlie (2007) y con Botello-Peñaloza (2015), pero no resiste el control de la tendencia ni las primeras diferencias (§4.3). La pérdida de significancia de la pobreza y el signo negativo del gasto en educación son compatibles con la multicolinealidad, la serie corta y la influencia del año 2000, y no permiten inferir causalidad. El peso del argumento recae en el nivel de hogar: ingreso, instrucción del jefe y composición figuran entre los predictores destacados, en línea con los autores citados, aunque esa coincidencia no demuestra estabilidad de los efectos durante una década, y la similitud de AUC entre ambos modelos no permite descartar relaciones no lineales.

La descomposición precisa qué significa la asociación: la brecha por ingreso es una brecha de características de los hogares, resultado en buena medida mecánico, mientras que alrededor del 40 % de la brecha urbano-rural agrupada permanece sin explicar (entre 35 % y 52 % según los coeficientes). Ello es compatible con un papel de la oferta y la infraestructura, en línea con Vicente y López (2011) y con la CEPAL (2025b), pero no lo demuestra, y sin datos de cobertura de red no puede repartirse. Las implicaciones de política son condicionales: las medidas sobre la demanda se asocian con la brecha entre quintiles y las medidas sobre la oferta rural serían pertinentes para la parte urbano-rural no explicada. Como la descomposición solo se estimó para el Ecuador, no se sabe si los países vecinos, con brechas urbano-rurales mayores (Tabla 5), presentan un residuo menor o mayor.

### 4.9.4 Sobre las proyecciones (OE4)

De mantenerse las tendencias, el uso de internet de las personas superaría el 95 % hacia 2030 y el acceso de los hogares se ubicaría entre 89,0 % y 94,5 %; son extrapolaciones condicionales, no pronósticos. Para la brecha urbano-rural, la tendencia no permite estimar un horizonte de cierre y el año 2081 es una cifra que el propio sistema marca como no confiable. Ello dialoga con van Dijk (2020) y la CEPAL (2018, 2025b), que insisten en que cerrar la brecha requiere intervención deliberada, aunque estos datos no permiten evaluar el efecto de esas intervenciones; el aporte del componente prospectivo es mostrar los límites de extrapolar la tendencia. La distancia creciente con el FMI impide tratar esa coincidencia como validación predictiva.

### 4.9.5 Sobre el producto tecnológico del proyecto integrador

El sistema integra fuentes oficiales dispersas, automatiza los cálculos principales y los presenta en un tablero y una API, lo que es coherente con la modalidad de proyecto integrador (§3.8–§3.12 y Anexo G). No reemplaza los tabulados del INEC ni los indicadores del Banco Mundial, y es una herramienta de apoyo a la investigación y no una plataforma institucional en producción; su simulador ilustra asociaciones sujetas al desempeño moderado del modelo (AUC cercano a 0,80).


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
internet; §4.2.3). La brecha por sexo es reducida y de sentido variable. El perfil del excluido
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
y la coincidencia con las cifras del Capítulo IV se comprobó consultando los servicios de la API. El
artefacto no acompaña al documento desde fuera: es la implementación del método de integración,
análisis y visualización que la tesis propone.

## 5.2 Limitaciones del estudio

- **Series cortas y módulo prospectivo.** La serie TIC del INEC tiene once observaciones anuales y la validación de §4.4.2 usa una ventana de solo dos años, por lo que las diferencias de MAPE entre métodos próximos no son una jerarquía definitiva. Los escenarios no son una distribución calibrada, ningún método incorpora choques externos y, al interpolar 2021 o declararlo faltante, la proyección de los hogares a 2030 baja a 89,4 % y 89,8 % (§4.4.1).
- **Series agregadas con tendencia.** Las asociaciones de §4.3 se calculan entre series con tendencia común, con 17 observaciones, un año muy influyente (2000), multicolinealidad y sin corrección de la autocorrelación ni pruebas formales de raíz unitaria.
- **Datos observacionales y diseño muestral.** Los resultados describen asociaciones y no efectos causales. La regresión logística penalizada no produce errores estándar y los intervalos de la descomposición provienen de un *bootstrap* por conglomerados que no respeta los estratos de la encuesta, por lo que podrían ser algo estrechos. El componente no explicado de la descomposición reúne oferta, precios, diferencias de coeficientes y factores no observados, y su magnitud cambia con la especificación (§4.8).
- **Modelo de hogar y tipología.** El modelo es de corte transversal repetido, su discriminación es moderada (AUC ≈ 0,80), su exactitud supera a la tasa sin información en solo unos 6 pp y su especificidad es baja (0,44). La tipología agrupa 24 unidades con silueta moderada (0,35) y el perfil de Pastaza desaparece al excluir su estimación inestable.
- **Estimaciones provinciales y fuentes.** Las submuestras son pequeñas (Napo, 131 hogares en 2025; Morona Santiago, 94), y la migración del marco muestral de la ENEMDU al censo de 2022 podría afectar la comparabilidad futura (Sánchez Pazmiño, 2026). La comparación con el Censo 2022 es solo de plausibilidad, las fuentes sobre IA no son encuestas de hogares, la pobreza del INEC no es comparable con la del Banco Mundial y los indicadores de este último tienen un rezago de uno a dos años.
- **Alcance.** El estudio mide el primer nivel de la brecha, no las habilidades ni los resultados (Hargittai, 2002; van Dijk, 2020), y el tablero es un artefacto de investigación evaluado solo por su consistencia funcional, sin pruebas de carga, seguridad o adopción por usuarios finales.

Estas limitaciones restringen el respaldo de la evidencia agregada a un nivel parcial y la lectura de las proyecciones a escenarios condicionales; dejan en pie los resultados a nivel de hogar y la descomposición, aunque sin errores estándar del diseño muestral, y fundamentan las líneas futuras de §5.4.

## 5.3 Recomendaciones

Cada recomendación se dirige a un actor y se deriva de un hallazgo del Capítulo IV.

**Al Ministerio de Telecomunicaciones y de la Sociedad de la Información (MINTEL).** Focalizar la
inversión en conectividad en los grupos con menor acceso en 2025: los hogares rurales (brecha de
17,9 pp), los del quintil de ingreso más bajo (33,5 pp frente al más alto) y la población indígena
(28,9 pp frente a la mestiza; §4.2). En el plano territorial, priorizar las provincias amazónicas
de menor acceso con estimación estable (Napo, Morona Santiago y Orellana); Pastaza requiere antes una
medición más estable (§4.2.5). La tipología de §4.6 permite diferenciar la estrategia: universalizar el
tramo final y atender habilidades y calidad en las provincias de conectividad alta, y extender la
banda ancha fija a las parroquias rurales y subsidiar a los hogares rurales de bajo ingreso en las de
rezago rural, previa evaluación de su costo-eficiencia. Estas acciones pueden articularse con la
Política Pública de Transformación Digital 2025-2030 (MINTEL, 2025) y afinarse por cantón con los
tabulados del Censo 2022 (INEC, 2023). Como la instrucción es el eje de mayor desigualdad, la
conectividad debería acompañarse de programas de competencias digitales; y como las medidas sobre
la demanda se asocian con la brecha entre quintiles y las de oferta serían pertinentes para el 40 %
de la brecha urbano-rural agrupada que las características no explican, esa distinción es una
hipótesis de trabajo que requiere datos de cobertura de red.

**Al Instituto Nacional de Estadística y Censos (INEC).** Ampliar la submuestra provincial de la
ENEMDU-TIC, consolidar varios años o producir estimaciones en áreas pequeñas para las provincias con
estimaciones inestables o submuestras reducidas (Pastaza; Napo con 131 hogares y Morona Santiago con
94 en 2025), pues con las cifras actuales no es posible ordenarlas con confianza (§4.2.5, §4.2.6).

**A la Agencia de Regulación y Control de las Telecomunicaciones (ARCOTEL).** Poner a disposición
datos de cobertura de red por sector censal, precios y suscripciones de internet fijo, que permitirían
contrastar si el componente no explicado de la brecha urbano-rural (9,9 pp en la muestra agrupada;
§4.8) se asocia con la oferta (Estacio Corozo, 2026).

**A la institución y al equipo responsable del sistema (ULEAM).** Preparar una versión desplegable del
tablero, con documentación de uso, actualización programada de fuentes y pruebas más amplias de
rendimiento, accesibilidad y seguridad (§5.2). Con cada nueva ola conviene actualizar la integración
de datos, reentrenar los modelos de hogar, reevaluar por *backtesting* el método recomendado y
monitorear la razón de acceso entre el quintil más rico y el más pobre (2,01 en 2022 y 1,66 en 2025;
§4.5.3).

## 5.4 Líneas de investigación futura

Se dirigen sobre todo a la comunidad académica: diseños de panel e inferencia causal; análisis
territorial cantonal y parroquial con una tipología refinada; incorporación de la calidad y la
asequibilidad del servicio, de las habilidades y de los usos digitales; medición del acceso efectivo a
la IA generativa, pues la ENEMDU no mide su uso y el análisis del Anexo H descansa en un precio
hipotético; datos de oferta de la ARCOTEL para repartir el residuo urbano-rural entre oferta, precios y
factores no observados (Estacio Corozo, 2026); estimación en áreas pequeñas (Fúquene-Patiño, 2025,
preprint sin revisión por pares); y evaluación del impacto de las políticas de conectividad sobre el
cierre efectivo de las brechas.

# Referencias

Banco Mundial. (2024). *Economía digital para América Latina y el Caribe: Diagnóstico de país, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. Recuperado el 9 de abril de 2026 (comparación regional: 12 de junio de 2026), de https://data.worldbank.org/indicator

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Broadband Commission for Sustainable Development. (2018). *Advocacy target 2: Affordability* [Meta 2: asequibilidad]. International Telecommunication Union y UNESCO. https://www.broadbandcommission.org/advocacy-targets/2-affordability/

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

# Anexos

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

**Esquema de capas del backend.** Las flechas indican la dirección de las dependencias.

```
Cliente React --HTTP/JSON--> presentation/api.py (rutas REST, CORS)
                                  | llama a
                                  v
                             use_cases/ (AnalysisService, ForecastService,
                                  |      MLService y puerto DataPort)
                                  | lee a través del puerto
                                  v
                             infrastructure/data_repository.py
                             (DataRepository: CSV a memoria)

domain/entities.py: entidades Pydantic (no importadas por los servicios)
main.py (composición): crea DataRepository y los tres servicios y los
inyecta en create_router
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

*Nota.* Elaboración propia a partir del historial de versiones del repositorio (historial de versiones). Los incrementos son una agrupación posterior por tema y período.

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
