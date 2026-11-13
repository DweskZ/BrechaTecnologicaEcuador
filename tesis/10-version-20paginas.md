# Brecha tecnológica en Ecuador: acceso, uso y desigualdades digitales

## Portada

**Autores:** Luis Emilio Figueroa Arteaga y Carlos Chile Silva

**Carrera:** Ingeniería en Software

**Institución:** Universidad Laica Eloy Alfaro de Manabí

**Modalidad:** Proyecto Integrador (versión condensada del trabajo de titulación)

**Tutor:** Ing. Jorge Sergio Herrera Tapia

**Fecha:** noviembre de 2026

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

**Palabras clave:** brecha digital, factores socioeconómicos, acceso a internet, descomposición de Fairlie, Ecuador.

## Introducción

El acceso a internet en el Ecuador creció con fuerza en la última década, pero los datos para estudiar quién queda fuera y por qué están dispersos en fuentes oficiales distintas. Este trabajo los integra en un sistema reproducible y analiza cómo se relacionan los factores socioeconómicos con el acceso a recursos tecnológicos. Se mide solo el primer nivel de la brecha digital (acceso y uso), no las habilidades ni los resultados del uso, y todos los hallazgos describen asociaciones, no causas (Hilbert, 2011).

## Planteamiento del problema

**Pregunta central:** ¿cómo se relacionan los factores socioeconómicos con el acceso a recursos tecnológicos en el Ecuador durante el período de estudio? El promedio nacional oculta desigualdades por área, ingreso, instrucción, etnia y provincia, y las cifras oficiales no se pueden cruzar con facilidad. El trabajo responde cuatro preguntas directrices: cómo evolucionó el acceso, cuál es el estado actual de la brecha, qué asociación existe con los factores socioeconómicos y qué indican las tendencias para el futuro.

## Objetivos

**Objetivo general**

Analizar la relación entre los factores socioeconómicos y el acceso a recursos
tecnológicos en el Ecuador, mediante técnicas de analítica de datos aplicadas a fuentes
oficiales del INEC y del Banco Mundial, con el fin de caracterizar la brecha digital en
sus dimensiones histórica, actual, explicativa y prospectiva.

**Objetivos específicos**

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

## Hipótesis

El estudio es cuantitativo y de alcance correlacional-explicativo; por ello formula hipótesis asociacionales en dos pares, uno por plano de análisis, con un nivel de significancia α = 0,05 (§1.5 de la tesis completa).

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

## Marco teórico resumido

La brecha digital es la desigualdad en el acceso, el uso y los resultados del uso de las tecnologías (Hilbert, 2011); el ingreso, la educación y el territorio figuran entre sus determinantes (Chinn y Fairlie, 2007). La descomposición de Fairlie (2005) separa una brecha en una parte explicada por características y otra no explicada, sin identificar efectos causales. La difusión de una tecnología sigue una curva en S con saturación (Rogers, 2003), por lo que una recta extrapolada puede sobrestimar el acceso.

## Metodología

El diseño es no experimental, con series anuales (2000–2025) y cortes transversales repetidos de hogares distintos, no un panel. Los datos son secundarios: indicadores del INEC (2025b) y del Banco Mundial (2026) y los microdatos del módulo TIC de la ENEMDU de julio de 2022 a 2025 (34 766 hogares), con el factor de expansión del INEC. Una estimación provincial es inestable si un solo sector concentra más del 40 % del peso (4 de 96). Se aplicaron correlación y regresión múltiple, proyecciones con Holt, regresión lineal y ARIMA validadas por *backtesting* (Hyndman y Athanasopoulos, 2021), regresión logística, bosque aleatorio, K-means y la descomposición de Fairlie. El producto es una API REST y un tablero de ocho vistas analíticas y un modo de defensa, con 103 pruebas del *backend* aprobadas y sin evaluación de usabilidad.

## Resultados

El acceso de los hogares pasó de 32,4 % a 71,3 % entre 2014 y 2025 y el uso de internet por personas, de 45,6 % a 80,1 %. En 2025 la brecha fue de 17,9 pp entre áreas y de 33,5 pp entre quintiles; los hogares con jefe sin instrucción tuvieron 38,0 % de acceso frente a 88,5 % con instrucción superior. Entre provincias con estimación estable, el rango observado fue de 30,9 pp (Azuay, 86,3 %, y Napo, 55,4 %); Pastaza es una estimación inestable. El modelo de hogar tiene un AUC de 0,795. En 2030 el acceso de los hogares se ubicaría entre 89,0 % y 94,5 %. El detalle y los contrastes figuran en las conclusiones.

## Discusión

El crecimiento del acceso no implica igualdad: el ingreso y la instrucción se asocian de forma consistente con el acceso de los hogares, y la asociación agregada con el PIB es compatible con una tendencia común. Las limitaciones principales son las series cortas, las submuestras provinciales pequeñas, un modelo de desempeño moderado y la inferencia sin el diseño muestral complejo completo.

## Conclusiones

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

**Conclusión tecnológica del proyecto integrador.** El producto convierte la información dispersa en un sistema funcional (*backend*, servicios estadísticos y un tablero de ocho vistas analíticas) que permite reproducir los resultados centrales y verificar las cifras, con el alcance de una validación funcional y sin evaluación de usabilidad con usuarios.

## Recomendaciones

Al MINTEL: focalizar la inversión en los hogares rurales, el quintil más pobre y la población indígena, y priorizar Napo, Morona Santiago y Orellana; al INEC: ampliar la submuestra provincial o producir estimaciones en áreas pequeñas; a la ARCOTEL: poner a disposición datos de cobertura y precios; a la ULEAM: preparar una versión desplegable del tablero. Las remisiones § corresponden a la tesis completa.

## Referencias

Banco Mundial. (2026). *World Development Indicators* [Conjunto de datos]. Recuperado el 9 de abril de 2026 (comparación regional: 12 de junio de 2026), de https://data.worldbank.org/indicator

Chinn, M. D., y Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Hyndman, R. J., y Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3.ª ed.). OTexts. https://otexts.com/fpp3/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Conjunto de datos]. Recuperado el 9 de abril de 2026, de https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

Rogers, E. M. (2003). *Diffusion of innovations* (5.ª ed.). Free Press.
