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
microdatos del INEC (2025) y de los indicadores del Banco Mundial (2026), procesados por el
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
salto reciente cuya persistencia no puede asumirse (este punto se retoma en §4.4.2).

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

*Nota.* Elaboración propia a partir de INEC (2025) y Banco Mundial (2026). La pendiente y el
R² provienen de una regresión lineal sobre el tiempo. La serie TIC del INEC no dispone de
dato para 2021.

> **Figura 1.** *Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la
> brecha urbano-rural.* *Nota. Elaboración propia a partir de INEC (2025).*

![Figura 1. Evolución del acceso y uso de internet en Ecuador, 2014-2025, con la brecha urbano-rural](figuras/figura1_tendencia.png)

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

*Nota.* Elaboración propia a partir de INEC (2025).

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

*Nota.* Elaboración propia a partir de INEC (2025).

### 4.2.4 Perfil del excluido digital

La combinación de las desagregaciones anteriores permite caracterizar al grupo con mayor
exclusión digital. El eje de desigualdad más pronunciado es el nivel de instrucción: en el
acceso a internet de los hogares, la diferencia entre hogares cuyo jefe no tiene instrucción
(38,0 %) y aquellos con educación superior (88,5 %) alcanza 50,5 pp; en el uso individual de
internet la brecha educativa llega a 61,3 pp (29,7 % sin instrucción frente a 91,0 % con
educación superior). De este modo, el perfil del excluido digital en el Ecuador corresponde
a personas y hogares que **acumulan desventajas**: residentes en áreas rurales,
pertenecientes al quintil de ingresos más bajo, de autoidentificación indígena y con bajo
nivel de instrucción. La exclusión digital no es, por tanto, un fenómeno aislado, sino la
expresión tecnológica de desigualdades socioeconómicas estructurales preexistentes.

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

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC,
2025). El ranking completo de las 24 provincias se presenta en el Anexo F. Las estimaciones
provinciales se basan en submuestras de menor tamaño (del orden de 100 a 160 hogares por
provincia, y menos en el corte rural), por lo que deben interpretarse con mayor margen de
error que las cifras nacionales.

Cabe acotar que, entre 2022 y 2025, mientras el promedio nacional subió de 60,4 % a 71,3 %,
la brecha territorial entre la provincia extrema superior y la inferior aumentó (de 56,5 pp
en 2022 a 66,0 pp en 2025), debido a que Pastaza no solo no avanzó sino que retrocedió
(23,1 % en 2022 frente a 20,3 % en 2025). Este hallazgo matiza el optimismo de la mejora
nacional: el crecimiento agregado puede coexistir con el estancamiento o retroceso de las
provincias más rezagadas.

### 4.2.6 Posición regional del Ecuador

En la comparación regional con datos del Banco Mundial (2024), el Ecuador se ubica en una
posición rezagada en uso de internet: con 77,2 % de individuos usuarios, ocupa el último
lugar entre los seis referentes considerados, por detrás de Chile (95,6 %), Perú (82,0 %),
el promedio de América Latina y el Caribe (81,4 %), Bolivia (79,7 %) y Colombia (79,4 %).
La posición mejora en banda ancha fija, donde el país se ubica tercero (17,2 suscripciones
por 100 habitantes), por encima de Colombia, Bolivia y Perú. Esta comparación sugiere que,
pese al avance interno, el Ecuador no ha cerrado su distancia respecto a los países líderes
de la región en el acceso individual a internet.

> **Figura 2.** *Brecha digital por provincia y comparación regional (2024–2025).* *Nota.
> Elaboración propia a partir de INEC (2025) y Banco Mundial (2026).*

![Figura 2. Brecha digital por provincia y comparación regional](figuras/figura2_brechas.png)

### 4.2.7 Uso de internet por tipo de servicio o actividad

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
Cabe precisar que este indicador registra únicamente la primera opción de uso declarada por
el informante, por lo que no excluye usos secundarios educativos o laborales; aun así, la
distribución resulta ilustrativa de la jerarquía de usos predominante.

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
—anunciado en la metodología (§2.2.3, §3.6.3)— confirma la fuente de estas anomalías: la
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

> **Figura 3.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota.
> Elaboración propia.*

![Figura 3. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

### 4.4.3 Validación externa de las proyecciones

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

### 4.4.4 Comparación de modelos de proyección

Para robustecer las proyecciones y valorar su sensibilidad al método elegido, se contrastaron
cuatro modelos sobre la serie de uso de internet a nivel de personas (2014-2025, once
observaciones anuales): la regresión lineal y el suavizado exponencial de Holt —ya empleados en
§4.4.1—, un modelo ARIMA (autorregresivo integrado de media móvil, con orden seleccionado por el
criterio de información de Akaike) y un modelo de crecimiento logístico, apropiado para una
variable acotada que satura cerca del 100 %. Los cuatro se validaron por backtesting, ocultando
los dos últimos años observados y comparando la predicción con el valor real (Tabla 9); la
Figura 4 muestra las trayectorias proyectadas al año 2030.

> **Tabla 9.** *Comparación de modelos de proyección del uso de internet: error de backtesting y
> proyección al año 2030.*

| Modelo | MAE | MAPE (%) | Proyección 2030 (%) |
|---|---|---|---|
| Regresión lineal | 0,23 | 0,29 | 95,3 |
| Holt (suavizado exponencial) | 0,43 | 0,55 | 97,5 |
| ARIMA (1,1,2) | 5,95 | 7,53 | 97,7 |
| Crecimiento logístico | 2,53 | 3,20 | 88,1 |

*Nota.* Elaboración propia a partir de la serie ENEMDU-TIC 2014-2025 (uso de internet por
personas). MAE: error absoluto medio; MAPE: error porcentual absoluto medio, calculados sobre los
dos últimos años ocultados en el backtesting.

> **Figura 4.** *Proyección del uso de internet en el Ecuador al 2030: comparación de cuatro
> modelos.*

![Figura 4. Proyección del uso de internet al 2030 según cuatro modelos](figuras/figura_comparacion_modelos.png)

Tres lecturas se desprenden de la comparación. Primera, los modelos más simples —la regresión
lineal y Holt— obtienen el menor error de backtesting (MAPE de 0,3 % y 0,6 %), lo que respalda su
elección como métodos principales del estudio: con una serie anual corta, la parsimonia supera a
la complejidad. Segunda, el modelo ARIMA, pese a su mayor sofisticación, produce el mayor error
(MAPE de 7,5 %), resultado consistente con la advertencia de que los modelos autorregresivos
requieren series más largas para estimar sus parámetros con fiabilidad; su inclusión, por tanto,
no mejora la proyección sino que ilustra ese límite metodológico. Tercera, el modelo de
crecimiento logístico ofrece la proyección más conservadora (88,1 % en 2030) porque incorpora
explícitamente la saturación del indicador, mientras que los modelos lineales extrapolan el
crecimiento sin ese freno. En conjunto, las cuatro estimaciones para 2030 se sitúan en un rango
de 88 % a 98 % que envuelve la proyección central del estudio (§4.4.1) y confirma su robustez
frente a la elección del modelo.

Dos modelos habituales en la comparación de pronósticos —SARIMA y Prophet— no se incorporaron por
adecuación a los datos: SARIMA modela estacionalidad, ausente en una serie anual, y Prophet está
diseñado para series largas y de alta frecuencia, condiciones que la serie disponible no cumple.
Esta acotación se retoma en las limitaciones del componente prospectivo (Capítulo VI).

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
exactitud ponderada de 79,0 % y 78,3 % respectivamente (ver Tabla 10). Que un conjunto de
variables puramente socioeconómicas —sin ninguna variable tecnológica— permita clasificar
correctamente a cerca de cuatro de cada cinco hogares constituye, en sí mismo, el hallazgo
central: **la condición socioeconómica del hogar contiene información suficiente para
anticipar su acceso a internet**, lo que refuerza a escala micro el rechazo de la hipótesis
nula establecido en §4.3.3. La equivalencia entre ambos modelos indica, además, que la
relación es fundamentalmente aditiva y monótona: el bosque aleatorio, pese a su capacidad de
capturar no linealidades, no supera de forma material al modelo lineal.

> **Tabla 10.** *Desempeño de los modelos de clasificación sobre la partición de prueba
> (2 132 hogares, ola de julio de 2025; métricas ponderadas por factor de expansión).*

| Métrica | Regresión logística | Random Forest |
|---|---|---|
| AUC (ROC) | 0,795 | 0,797 |
| Exactitud | 0,790 | 0,783 |
| Precisión | 0,811 | 0,799 |
| Sensibilidad | 0,926 | 0,934 |
| F1 | 0,864 | 0,862 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b). Partición
75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo; semilla fija para
reproducibilidad. La sensibilidad elevada y la menor especificidad reflejan que la clase
mayoritaria es tener acceso (71,4 % ponderado): los modelos aciertan más al identificar
hogares conectados que hogares excluidos.

La curva característica operativa del receptor (ROC) de ambos modelos (Figura 5) se sitúa
claramente por encima de la diagonal de azar en todo el rango, confirmando visualmente la
capacidad discriminativa reportada en la Tabla 10 y la práctica equivalencia entre la regresión
logística y el bosque aleatorio.

> **Figura 5.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 5. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

### 4.5.2 Determinantes del acceso a nivel de hogar

Los coeficientes estandarizados de la regresión logística —cuyas magnitudes son comparables
entre variables— y las importancias del bosque aleatorio son convergentes en la
identificación de los determinantes (ver Tabla 11). En la regresión logística, los mayores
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

> **Tabla 11.** *Principales determinantes del acceso a internet del hogar según ambos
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
(§4.3) y la literatura (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) identifican: el
**ingreso**, la **educación** y la **composición del hogar**, y añaden matices que el
análisis agregado no podía revelar: el efecto protector de tener miembros estudiando
—coherente con la demanda educativa de conectividad—, la penalización asociada a la
dependencia infantil y el efecto negativo de la edad del jefe de hogar, que apunta a una
brecha generacional. Cabe reiterar que, por tratarse de datos observacionales de corte
transversal, estos coeficientes describen asociaciones y no efectos causales.

Para traducir estos coeficientes a una magnitud interpretable, la Tabla 12 reporta la
**probabilidad de acceso a internet que el modelo predice** para tres perfiles de hogar
contrastantes, definidos a partir de los propios microdatos de 2025. El gradiente es
pronunciado: un hogar rural cuyo jefe tiene instrucción baja (ninguna, alfabetización o
básica) y se ubica en el quintil de ingreso más bajo tiene una probabilidad predicha de
acceso cercana al 50 %, frente a un 85 % de un hogar urbano de instrucción media e ingreso
intermedio y a más del 90 % de un hogar urbano con jefe de instrucción superior e ingreso
alto. Que la probabilidad de estar conectado prácticamente se duplique entre el primer y el
tercer perfil ilustra, en términos concretos, cómo la acumulación de ventajas socioeconómicas
—área, educación e ingreso— estructura el acceso. Además, las probabilidades predichas
coinciden estrechamente con las tasas efectivamente observadas en cada grupo (por ejemplo,
49,5 % predicho frente a 50,0 % observado en el primer perfil), lo que evidencia que el modelo
está bien calibrado y no solo ordena correctamente los casos.

> **Tabla 12.** *Probabilidad de acceso a internet predicha por el modelo para perfiles de
> hogar contrastantes (ola de julio de 2025).*

| Perfil de hogar | Acceso observado (%) | P. predicha logística (%) | P. predicha RF (%) | n |
|---|---|---|---|---|
| Rural · jefe instrucción baja · ingreso bajo (Q1) | 50,0 | 49,5 | 52,7 | 697 |
| Urbano · jefe instrucción media · ingreso medio | 87,3 | 85,0 | 85,9 | 1 149 |
| Urbano · jefe instrucción superior · ingreso alto (Q4) | 90,7 | 91,5 | 88,5 | 1 047 |

*Nota.* Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b), ponderados por el
factor de expansión. La probabilidad predicha es el promedio ponderado de la probabilidad que
cada modelo asigna a los hogares que cumplen el perfil; "ingreso bajo/alto" corresponde al
primer y al cuarto cuartil del ingreso per cápita del hogar. La cercanía entre la probabilidad
predicha y el acceso observado indica una buena calibración del modelo.

> **Figura 6.** *Determinantes socioeconómicos del acceso a internet del hogar según la
> regresión logística y el Random Forest (2025).* (Página *Modelo IA* del sistema; ver Anexo
> G.) *Nota. Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 6. Determinantes socioeconómicos del acceso a internet del hogar según ambos modelos](figuras/figura5_modelo_ml.png)

### 4.5.3 Evolución de los determinantes (2022–2025)

Para examinar la estabilidad temporal de los determinantes, la regresión logística se
reentrenó de forma independiente para cada ola anual disponible (2022, 2023, 2024 y 2025;
entre 8 525 y 8 860 hogares por ola). Dos hallazgos destacan. Primero, la **capacidad
predictiva del modelo disminuye de forma monótona**: el AUC pasa de 0,834 en 2022 a 0,829
(2023), 0,819 (2024) y 0,795 (2025). Dado que los predictores son exclusivamente
socioeconómicos, esta caída admite una lectura sustantiva: a medida que el acceso se
masifica (del 60,4 % de los hogares en 2022 al 71,3 % en 2025), el acceso deja de estar tan
estrictamente estratificado por la condición socioeconómica; la conectividad se "des-elitiza"
y los factores socioeconómicos pierden —gradualmente— poder de discriminación. Segundo, la
**jerarquía de los determinantes se mantiene estable**: el tamaño del hogar (β entre 1,17 y
1,30), el número de menores (β entre −0,80 y −0,99) y el ingreso per cápita (β entre 0,52 y
0,74) conservan su signo y orden de magnitud en las cuatro olas, lo que respalda la robustez
de los hallazgos de §4.5.2 frente al año concreto de medición.

Esta des-elitización se corrobora en la evolución descriptiva de la brecha por quintil: la
razón de acceso entre el quintil más rico (Q5) y el más pobre (Q1) descendió de 2,01 en 2022 a
1,66 en 2025, pues el quintil más pobre ganó 11,5 puntos porcentuales de acceso en el período
(de 39,3 % a 50,8 %) frente a 5,1 del más rico (de 79,2 % a 84,3 %). Ambas señales —la caída
monótona del AUC y el estrechamiento de la brecha por ingreso— apuntan en el mismo sentido:
aunque la desigualdad persiste (§4.2.1), el peso de la condición socioeconómica en el acceso se
atenúa a medida que la conectividad se generaliza.

## 4.6 Perfiles territoriales de la brecha digital (profundización del OE2)

**Fuente de datos:** `/api/ml/clustering-provincias`; `inec_tic_provincias.csv`.

El análisis provincial de §4.2.5 ordenó las provincias en un ranking unidimensional. Esta
sección lo complementa con una **tipología multidimensional**: se agruparon las 24 provincias
mediante el algoritmo K-means (aprendizaje no supervisado) sobre cuatro rasgos estandarizados
de su perfil de brecha digital en 2025: el acceso total a internet del hogar, el acceso en el
área rural, la brecha interna urbano-rural y la variación del acceso total entre 2022 y 2025.
El número de grupos se seleccionó maximizando el coeficiente de silueta —una medida de la
calidad del agrupamiento— en el rango de 2 a 5, resultando óptimo k = 3 (silueta = 0,35).

El agrupamiento revela tres perfiles territoriales nítidos (ver Tabla 13):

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
- **Rezago crítico** (1 provincia: Pastaza): acceso de 20,3 %, área rural de 15,6 %, la
  brecha interna más extrema del país (56,3 pp) y, a contracorriente de todo el resto, una
  variación **negativa** (−2,8 pp desde 2022). El algoritmo aísla a Pastaza en un grupo
  propio: su perfil no es una versión más pobre del grupo intermedio, sino un caso
  cualitativamente distinto.

> **Tabla 13.** *Perfiles territoriales de brecha digital identificados por K-means
> (promedios por grupo, 2025).*

| Perfil | Provincias | Acceso total (%) | Acceso rural (%) | Brecha U-R (pp) | Variación 2022–2025 (pp) |
|---|---|---|---|---|---|
| Conectividad alta | 10 | 78,0 | 73,5 | 6,9 | +18,7 |
| Conectividad media / rezago rural | 13 | 64,8 | 52,6 | 24,0 | +15,6 |
| Rezago crítico | 1 (Pastaza) | 20,3 | 15,6 | 56,3 | −2,8 |

*Nota.* Elaboración propia a partir de la re-agregación de microdatos ENEMDU-TIC (INEC,
2025). K-means sobre rasgos estandarizados (k-means++, 10 inicializaciones); k = 3
seleccionado por coeficiente de silueta (0,35) frente a k = 2 (0,34), k = 4 (0,32) y k = 5
(0,33). Se excluyen las zonas no delimitadas.

Dos implicaciones se desprenden de esta tipología. La primera es que **la brecha relevante
dentro de la mayoría del territorio es la urbano-rural interna**: 13 provincias que
concentran a la mayor parte de la población —incluida Guayas, la más poblada del país—
pertenecen al perfil intermedio, cuyo problema característico no es el acceso urbano sino el
rezago de sus zonas rurales. La segunda es que la política pública no enfrenta un continuo
homogéneo sino **tres problemas distintos**: mantener y universalizar en el primer grupo,
cerrar la brecha rural interna en el segundo, e intervenir de forma integral y prioritaria
en Pastaza, cuyo retroceso mientras el resto del país avanza (ya señalado en §4.2.5) queda
aquí formalizado como un perfil territorial propio. Esta tipología, visualizada como mapa
coroplético en la página *Modelo IA* del sistema, ofrece un criterio de focalización
directamente accionable que el promedio nacional oculta.

> **Figura 7.** *Mapa de los perfiles territoriales de brecha digital identificados por
> K-means (2025).* *Nota. Elaboración propia a partir de la re-agregación de microdatos
> ENEMDU-TIC (INEC, 2025b); límites provinciales de geoBoundaries.*

![Figura 7. Mapa de los perfiles territoriales de brecha digital identificados por K-means](figuras/figura6_clusters.png)

### 4.7 La brecha emergente: la asequibilidad del acceso a la inteligencia artificial

Los resultados anteriores caracterizaron la brecha digital ecuatoriana en su dimensión de
acceso a internet y equipamiento. No obstante, la evolución tecnológica reciente introduce un
nuevo nivel de desigualdad: el acceso efectivo a las herramientas de inteligencia artificial
(IA) generativa. En el marco de los niveles de la brecha digital (van Dijk, 2020), este acceso
constituye una manifestación emergente del segundo nivel —las condiciones materiales y las
habilidades para el uso de la tecnología—, en tanto las aplicaciones de IA de uso extendido
operan mayoritariamente bajo modelos de suscripción de pago. En consecuencia, la capacidad de
pago del hogar se convierte en una barrera estructural, análoga a la que históricamente se
asoció con el acceso a internet.

Para dimensionar esta barrera se realizó un análisis de asequibilidad por escenarios. A
diferencia de las secciones previas, este análisis no mide el uso observado de IA —variable no
disponible en la ENEMDU—, sino la carga económica que representaría su adopción. Se utilizó el
ingreso per cápita mensual real de los hogares (microdatos ENEMDU-TIC de julio de 2025,
n = 8 526 hogares, ponderado por el factor de expansión) y se contrastó con el costo de una
suscripción mensual a un servicio de IA generativa en dos escenarios de precio: 20 USD,
correspondiente al plan individual de referencia ChatGPT Plus (OpenAI, 2026), y 5 USD, como
escenario de plan reducido. Como referencia de asequibilidad se adopta el umbral internacional
de la Comisión de Banda Ancha para el Desarrollo Sostenible, que fija en el 2 % del ingreso
mensual la frontera por debajo de la cual un servicio digital de nivel básico se considera
asequible (Broadband Commission for Sustainable Development, 2018).

> **Tabla 14.** *Costo de una suscripción de IA como proporción del ingreso per cápita mensual,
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

Los datos revelan una brecha de asequibilidad cercana a diez a uno: para el quintil más pobre,
una suscripción de 20 USD mensuales equivale al 29,3 % de su ingreso per cápita, frente al
2,9 % del quintil más rico. Contrastados con el umbral del 2 % de la Comisión de Banda Ancha,
los resultados son concluyentes: a 20 USD mensuales el costo supera dicho umbral en los cinco
quintiles —esto es, para la totalidad de la población, incluido el quintil más rico—, de modo
que una suscripción de IA a precio corriente no resulta asequible para ningún grupo de ingreso
en el Ecuador. Aun en el escenario de precio reducido (5 USD), el costo permanece por encima
del umbral de asequibilidad para los tres quintiles de menores ingresos.

Este hallazgo cobra mayor relevancia al vincularlo con el modelo de focalización desarrollado
en la §4.5. Los hogares que dicho modelo identifica como estructuralmente excluidos del acceso
a internet —caracterizados por menor ingreso, menor nivel educativo y residencia rural— son,
en su mayoría, los mismos para los que la adopción de IA resulta económicamente inviable. La
desigualdad no se limita, por tanto, a reproducirse en la nueva capa tecnológica, sino que
tiende a agravarse: un mismo hogar acumula la exclusión del acceso a internet y la exclusión
del acceso a las herramientas de IA, configurando un fenómeno de doble exclusión digital.

Debe subrayarse el carácter prospectivo y de escenario de este análisis, que no responde a un
objetivo específico del estudio sino que proyecta sus hallazgos hacia una desigualdad
emergente. Sus resultados dependen de supuestos de precio sujetos a variación —la tendencia a
la baja de los costos podría atenuar la brecha en el futuro— y comparan el costo de una
suscripción individual con el ingreso per cápita del hogar. No obstante, el anclaje empírico en
la distribución real del ingreso permite sostener que, bajo las condiciones de precios
vigentes, el acceso a la IA generativa reproduciría —y con probabilidad intensificaría— el
patrón de estratificación socioeconómica documentado a lo largo de este capítulo. Esta
proyección se retoma en la discusión y en las recomendaciones como una de las principales
líneas de continuidad del estudio.

---

> **Verificación de trazabilidad:** cada §4.x responde a su objetivo específico (OE1–OE4)
> y alimenta su conclusión (C1–C4); §4.5 profundiza el OE3 a nivel de microdato y §4.6
> profundiza la dimensión territorial del OE2; §4.7 constituye una proyección prospectiva complementaria, ajena a los objetivos específicos. Toda cifra que aparezca en el resumen, la
> discusión o las conclusiones debe aparecer primero aquí, con su fuente.

> El resultado tecnológico del proyecto integrador —el sistema de analítica que produce,
> integra y visualiza los datos presentados en este capítulo— se elabora y valida como
> propuesta en el Capítulo V — Marco Propositivo, donde se documenta su descripción, los
> recursos empleados, las etapas de desarrollo y su validación funcional (Anexo G).
