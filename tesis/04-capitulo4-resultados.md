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

*Nota.* Elaboración propia a partir de INEC (2025) y Banco Mundial (2026). La pendiente y el
R² provienen de una regresión lineal sobre el tiempo. La serie TIC del INEC no dispone de
dato para 2021.

> **Figura 2.** *Evolución del acceso y uso de internet en el Ecuador, 2014–2025, con la
> brecha urbano-rural.* *Nota. Elaboración propia a partir de INEC (2025).*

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
provinciales se basan en submuestras de menor tamaño (del orden de 100 a 160 hogares por
provincia, y menos en el corte rural), por lo que deben interpretarse con mayor margen de error que las cifras nacionales. Una estimación provincial se considera inestable cuando un solo sector censal concentra más del 40 % del peso de expansión de la provincia (§3.4). En Pastaza, siete hogares rurales de un mismo sector censal, ninguno con internet, concentran el 67,2 % del peso rural y el 61,6 % del peso provincial: sin ponderar, el 62,0 % de los hogares rurales muestreados tiene acceso, y al excluir ese sector la estimación provincial sería de 52,8 % en lugar de 20,3 %. Por ello Pastaza se excluye de la brecha territorial de 30,9 pp (Azuay–Napo), cuyo valor incluyéndola sería de 66,0 pp.

Hay un dato que matiza el optimismo de la mejora nacional. Entre 2022 y 2025 el promedio nacional subió de 60,4 % a 71,3 %. La brecha entre las provincias extremas con estimación estable fue de 56,5 pp en 2022 (Pichincha, 79,6 %, y Pastaza, 23,1 %; ninguna estimación de ese año supera el umbral), de 42,9 pp en 2023 (Pichincha y Napo), de 46,2 pp en 2024 (Pichincha y Morona Santiago) y de 30,9 pp en 2025 (Azuay y Napo). Como las provincias extremas cambian de un año a otro y las estimaciones amazónicas fluctúan mucho (Napo pasó de 29,4 % en 2022 a 33,0 %, 20,4 % —estimación inestable— y 55,4 % en 2025), la serie no permite afirmar que la brecha territorial se haya ampliado ni que se haya reducido. Guayas presentó una baja menor (69,1 % a 68,2 %). Dado el tamaño de las submuestras provinciales, estas diferencias no prueban por sí solas un cambio estadísticamente significativo. El crecimiento agregado puede coexistir con rezagos territoriales persistentes.

### 4.2.6 Posición regional del Ecuador

En la comparación regional con datos del Banco Mundial (2024), el Ecuador se ubica en una
posición rezagada en uso de internet: con 77,2 % de individuos usuarios, ocupa el último
lugar entre los seis referentes considerados, por detrás de Chile (95,6 %), Perú (82,0 %),
el promedio de América Latina y el Caribe (81,4 %), Bolivia (79,7 %) y Colombia (79,4 %).
La posición mejora en banda ancha fija, donde el país se ubica tercero (17,2 suscripciones
por 100 habitantes), por encima de Colombia, Bolivia y Perú. Esta comparación sugiere que,
pese al avance interno, el Ecuador no ha cerrado su distancia respecto a los países líderes
de la región en el acceso individual a internet.

> **Figura 3.** *Brecha digital por provincia y comparación regional (2024–2025).* *Nota.
> Elaboración propia a partir de INEC (2025) y Banco Mundial (2026).*

![Figura 3. Brecha digital por provincia y comparación regional](figuras/figura2_brechas.png)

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
Este indicador registra únicamente la primera opción de uso declarada por el informante, de modo que
no excluye usos secundarios educativos o laborales; aun así, la distribución ilustra bien la
jerarquía de usos predominante.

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

Para examinar la asociación conjunta de los factores socioeconómicos se ajustó un modelo de
regresión lineal múltiple por mínimos cuadrados ordinarios (OLS), con el uso de internet como
variable dependiente y el PIB per cápita, la pobreza extrema y el gasto público en educación
como variables explicativas (n = 17 años, 2000–2024). El modelo es globalmente significativo
y tiene R² = 0,86 (R² ajustado = 0,83; *p* del modelo < 0,001). Esto indica que el
modelo ajusta el 86 % de la variación observada del uso de internet en los 17 años
analizados; no establece cuánto de esa variación fue causado por los predictores (Tabla 6).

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
puede reflejar inestabilidad de la estimación y no debe leerse como un efecto sustantivo. Se reporta este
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
en estos datos el componente referido al PIB per cápita —mayores niveles se
asocian con mayor acceso— y, en el análisis bivariado, el componente referido a la pobreza
—menores niveles de pobreza se asocian con mayor acceso—. En cambio, no se confirma el
componente referido al gasto público en educación, cuya relación no es significativa en
términos bivariados y presenta un signo inesperado en el modelo multivariado. Conviene
reiterar que, por tratarse de un diseño no experimental sobre datos secundarios, estas
asociaciones no autorizan a inferir causalidad: describen una covariación histórica, no un
mecanismo causal demostrado.

## 4.4 Proyección y cierre de la brecha (OE4 — Futuro)

**Fuente de datos:** `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha`.

### 4.4.1 Método central y contrastes

El componente prospectivo se construyó sobre el **suavizado exponencial doble de Holt** como
método central, por las razones metodológicas expuestas en §2.2.3 y §3.6.3: las series
disponibles son anuales, cortas y con tendencia pero sin estacionalidad —once observaciones en los
indicadores TIC del INEC, hasta veintiséis en los del Banco Mundial y diecinueve en las de
pobreza—, condiciones en las que un modelo de nivel y tendencia con parámetros estimados por
máxima verosimilitud resulta más estable que alternativas de mayor complejidad paramétrica
(Chamsukhee, 2020; Li, 2013).

Para no depender de un único método se incorporaron **dos contrastes independientes**. El primero
es la **regresión lineal simple (OLS)** del indicador sobre el tiempo, que cumple una doble
función: provee una extrapolación interpretable —su pendiente es directamente la velocidad de
cambio anual— y, mediante los intervalos de predicción al 80 % y al 95 % de Draper y Smith (1998),
aporta la cuantificación de incertidumbre con la que se construyen los escenarios optimista y
pesimista (§4.4.3). El segundo es un modelo **ARIMA** cuyo orden se selecciona por criterio de
información de Akaike entre los candidatos (1,1,1), (0,1,1), (1,1,0) y (0,2,1); en las cinco
series analizadas el orden seleccionado fue (0,2,1) —segunda diferencia con un término de media
móvil—, coherente con series que crecen de forma sostenida, y el carácter acotado del conjunto de
candidatos responde a la advertencia de Nalawade y Pawar (2015) sobre la sensibilidad de la
identificación del orden en series breves. Finalmente, una **media móvil de ventana 3** se calcula
como verificación de cordura del servicio de pronóstico: por construcción no puede extrapolar una
tendencia, de modo que opera como referente mínimo y no como contraste metodológico.

Dos modelos habituales en la comparación de pronósticos —SARIMA y Prophet— no se incorporaron por
adecuación a los datos: SARIMA modela estacionalidad, ausente en una serie anual, y Prophet está
diseñado para series largas y de alta frecuencia, condiciones que la serie disponible no cumple.
Esta acotación se retoma en las limitaciones del componente prospectivo (§5.2).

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
(2016) de no asumir que un modelo domine en todos los indicadores. La Tabla 7 reporta el resultado
completo y la Figura 4 contrasta las trayectorias que cada método proyecta sobre una misma serie.

> **Tabla 7.** *Error de validación retrospectiva (hold-out de los dos últimos años) por método y serie.*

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

> **Figura 4.** *Uso de internet: contraste entre los métodos de pronóstico y su error de validación.* *Nota. Elaboración propia a partir de `GET /api/prediccion/personas_internet`.*

![Figura 4. Uso de internet: contraste entre los métodos de pronóstico](figuras/figura_comparacion_modelos.png)

Tres lecturas se desprenden de la Tabla 7. Primera, **ningún método domina**: ARIMA obtiene el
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

Sobre el método recomendado por serie (Tabla 7) se proyectaron los principales indicadores de
acceso hacia el año 2030, con un horizonte de cinco años dentro del límite de quince establecido
en §3.6.3. La Tabla 8 presenta, para cada indicador, el valor proyectado por los tres métodos
—lo que permite valorar la sensibilidad del resultado a la elección del modelo— y los tres
escenarios derivados.

> **Tabla 8.** *Proyección al año 2030 de los indicadores de acceso: contraste entre métodos y escenarios.*

| Indicador | 2025 | Holt | OLS | ARIMA | Pesim. | Tendenc. | Optim. |
|---|---|---|---|---|---|---|---|
| Hogares con acceso a internet (%) | 71,3 | 90,8 | 89,0 | 94,5 | 83,5 | 94,5 | 94,5 |
| Personas que usan internet (%) | 80,1 | 97,5 | 95,4 | 97,4 | 90,5 | 95,4 | 100,0 |
| Personas con teléfono inteligente (%) | 59,3 | 82,3 | 83,9 | 68,6 | 68,6 | 68,6 | 93,5 |

*Nota.* Elaboración propia a partir de `GET /api/prediccion/{serie}` con horizonte de cinco años.
La columna 2025 es el valor observado; Holt, OLS y ARIMA son las proyecciones de cada método al
año 2030, y las tres últimas, los escenarios para ese mismo año. El escenario tendencial
corresponde al método recomendado por *backtesting* (Tabla 7); el optimista y el pesimista, a los
límites del intervalo de predicción al 80 % de la regresión lineal, expandidos cuando es necesario
para contener la proyección del método recomendado, de modo que no constituyen una distribución
probabilística calibrada. Los porcentajes se interpretan dentro del rango 0–100 %.

El contraste entre métodos es informativo por sí mismo. En las dos series de acceso a internet las
tres proyecciones convergen en un rango estrecho —entre 89,0 % y 94,5 % para los hogares, y entre
95,4 % y 97,5 % para las personas—, lo que indica que la conclusión sustantiva (el acceso
continuaría creciendo y se aproximaría a la universalización hacia el final de la década) no
depende de la elección del modelo. Esa convergencia también explica por qué, en el acceso de
los hogares, el escenario tendencial y el optimista aparecen con el mismo valor en la Tabla 8: el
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

> **Figura 5.** *Proyección del acceso a internet al 2030 con banda de escenarios.* *Nota. Elaboración propia.*

![Figura 5. Proyección del acceso a internet al 2030 con banda de escenarios](figuras/figura3_proyeccion.png)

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
gradualmente desde −2,09 % en 2025 hasta −9,09 % en 2030 (ver Tabla 9). La proyección propia
es sistemáticamente más conservadora que la del FMI —lo esperable, dado que el método de
ARIMA extrapola la serie histórica observada sin incorporar los supuestos de política
económica que el FMI sí modela—, pero se mantiene en el mismo orden de magnitud y con la
misma dirección. Esta concordancia es una comprobación contextual de plausibilidad, no una
validación de exactitud: el pronóstico del FMI tampoco es un resultado observado y la
diferencia entre ambos aumenta con el horizonte.

> **Tabla 9.** *Proyección propia del PIB per cápita frente al World Economic Outlook del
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
correctamente a cerca de cuatro de cada cinco hogares es el hallazgo central de esta sección:
**la condición socioeconómica del hogar contiene información suficiente para anticipar su acceso a
internet**, lo que refuerza a escala micro el rechazo de la hipótesis nula establecido en §4.3.3.
El bosque aleatorio no mejora de forma apreciable la discriminación en esta partición de
prueba. Esa similitud de desempeño no permite deducir que la relación sea aditiva o monótona.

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

La curva característica operativa del receptor (ROC) de ambos modelos (Figura 6) se sitúa
claramente por encima de la diagonal de azar en todo el rango, confirmando visualmente la
capacidad discriminativa reportada en la Tabla 10 y la práctica equivalencia entre la regresión
logística y el bosque aleatorio.

> **Figura 6.** *Curva ROC del modelo de acceso a internet del hogar (2025).* *Nota.
> Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 6. Curva ROC del modelo de acceso a internet del hogar](figuras/figura4_roc.png)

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
brecha generacional. Por tratarse de datos observacionales de corte transversal, estos
coeficientes describen asociaciones y no efectos causales.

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

> **Figura 7.** *Determinantes socioeconómicos del acceso a internet del hogar según la
> regresión logística y el Random Forest (2025).* (Página *Modelo IA* del sistema; ver Anexo
> G.) *Nota. Elaboración propia a partir de microdatos ENEMDU-TIC (INEC, 2025b).*

![Figura 7. Determinantes socioeconómicos del acceso a internet del hogar según ambos modelos](figuras/figura5_modelo_ml.png)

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
calidad del agrupamiento— en el rango de 2 a 5, resultando óptimo k = 3 (silueta = 0,35). Cabe advertir que el agrupamiento emplea la estimación de 2025 de Pastaza, marcada como inestable según el criterio de §3.4; su efecto se evalúa más adelante.

El agrupamiento revela dos perfiles territoriales consolidados y un tercer grupo que depende de una estimación inestable (ver Tabla 13):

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

> **Tabla 13.** *Perfiles territoriales de brecha digital identificados por K-means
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

Para valorar la dependencia del tercer grupo respecto de la estimación inestable, se repitió el agrupamiento sin Pastaza como verificación de sensibilidad, sin modificar los resultados reportados en la Tabla 13. Con 23 provincias, el criterio de silueta selecciona k = 2 (silueta = 0,42) y los dos grupos resultantes reproducen exactamente la composición de los perfiles de conectividad alta (10 provincias) y media (13 provincias). El tercer perfil existe, por tanto, únicamente por la estimación inestable de Pastaza y no constituye evidencia independiente de un rezago crítico; la provincia requiere una estimación mejor medida, por ejemplo con una submuestra mayor o con la consolidación de varios años. Dos implicaciones se desprenden de la tipología consolidada. La primera es que **la brecha relevante
dentro de la mayoría del territorio es la urbano-rural interna**: 13 provincias que
concentran a la mayor parte de la población —incluida Guayas, la más poblada del país—
pertenecen al perfil intermedio, cuyo problema característico no es el acceso urbano sino el
rezago de sus zonas rurales. La segunda es que la política pública no enfrenta un continuo homogéneo sino **dos problemas establecidos**: mantener y universalizar en el primer grupo y cerrar la brecha rural interna en el segundo; en Pastaza, en cambio, la decisión de intervenir debe esperar a una estimación mejor medida, pues su perfil propio no se sostiene al excluir el sector que concentra su peso. Esta tipología, visualizada como mapa
coroplético en la página *Modelo IA* del sistema, ofrece un criterio de focalización
directamente accionable que el promedio nacional oculta.

> **Figura 8.** *Mapa de los perfiles territoriales de brecha digital identificados por
> K-means (2025).* *Nota. Elaboración propia a partir de la re-agregación de microdatos
> ENEMDU-TIC (INEC, 2025b); límites provinciales de geoBoundaries.*

![Figura 8. Mapa de los perfiles territoriales de brecha digital identificados por K-means](figuras/figura6_clusters.png)

## 4.7 La brecha emergente: la asequibilidad del acceso a la inteligencia artificial

Los resultados anteriores caracterizaron la brecha digital ecuatoriana en su dimensión de
acceso a internet y equipamiento. No obstante, la evolución tecnológica reciente introduce un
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

Los resultados responden a la pregunta de si la brecha se debe principalmente a las características socioeconómicas de los hogares o a algo que estas no explican, y la respuesta depende del contraste (Tabla 15). Entre quintiles extremos de ingreso, las características observadas dan cuenta de casi toda la brecha: en la muestra agrupada, 36,7 pp de 37,3 pp (98 %; IC 95 %: 95–102 %), y el componente no explicado no se distingue de cero en ninguna ola, salvo un valor pequeño en 2022 (2,9 pp). Este resultado es en buena medida mecánico, porque el ingreso per cápita es la variable que define los quintiles: el grupo de ingreso aporta 26,4 pp (71 % de la brecha agrupada), la educación del jefe 6,0 pp (16 %) y las variables laborales 4,7 pp (13 %). El contraste urbano-rural, en cambio, deja un componente no explicado material y significativo: en la muestra agrupada, 15,0 pp de 24,9 pp (60 %; IC 95 %: 54–67 %) se asocian con diferencias en las características de los hogares, y 9,9 pp (IC 95 %: 7,4–12,4 pp) permanecen sin explicar. Esa parte residual es mayor en 2022 (15,4 pp) y menor en 2025 (6,1 pp; IC 95 %: 1,1–10,6 pp), en línea con el cierre de la brecha urbano-rural documentado en §4.1.2, aunque los intervalos de las olas individuales se solapan y no permiten afirmar que la reducción sea estadísticamente distinta entre años.

> **Tabla 15.** *Descomposición de Fairlie de la brecha de acceso a internet del hogar (puntos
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

> **Figura 9.** *Descomposición de la brecha de acceso a internet del hogar: contribución de cada grupo de variables y componente no explicado, por contraste y año.* *Nota. Elaboración propia a partir de los microdatos ENEMDU-TIC 2022–2025 (INEC, 2025b).*

![Figura 9. Descomposición de la brecha de acceso a internet del hogar por grupo de variables](figuras/figura_fairlie.png)

Dentro del contraste urbano-rural, la parte explicada de la muestra agrupada se reparte entre el ingreso (6,7 pp; 27 % de la brecha), la educación del jefe (3,8 pp; 15 %) y las variables demográficas del hogar (4,4 pp; 18 %), mientras que las variables laborales (0,6 pp) y la tenencia de la vivienda (−0,7 pp) contribuyen poco (Figura 9). Es decir, el rezago de los hogares rurales se asocia con menores ingresos y menor educación del jefe, pero también con una composición distinta del hogar, y no con una sola característica. La contribución demográfica suma contribuciones de signo opuesto (por ejemplo, número de menores y tamaño del hogar), que se compensan en parte, por lo que conviene leerla como un conjunto y no por variable.

El componente no explicado no debe interpretarse como discriminación ni como efecto causal del territorio. Reúne todo lo que las variables incluidas no capturan: disponibilidad y calidad de la oferta de conectividad (cobertura de redes, infraestructura), precios y competencia entre proveedores, factores no medidos del hogar (por ejemplo, habilidades digitales o preferencias) y diferencias en cómo las mismas características se asocian con el acceso en cada grupo. Con los datos disponibles no es posible repartir ese residuo entre esas explicaciones; lo que la descomposición muestra es que, en el contraste urbano-rural, una parte considerable de la brecha persiste entre hogares con características observadas comparables, lo que es compatible con un papel de la oferta territorial, pero no lo demuestra. Esta lectura es coherente con la tipología de §4.6, que muestra un rezago rural interno en 13 de las 24 provincias.

Se evaluó la sensibilidad de estos resultados en tres frentes (estimaciones puntuales de la muestra agrupada; detalle por ola en `descomposicion_fairlie.csv`). Primero, el reparto entre grupos depende del orden de sustitución de las variables, no así la parte explicada total: con órdenes de grupos aleatorio, fijo e inverso, el ingreso aporta entre 7,4 y 7,8 pp en el contraste urbano-rural y entre 28,1 y 32,5 pp entre quintiles, y el resto de los grupos varía en magnitud pero no en signo. Segundo, al excluir las cuatro estimaciones provincia-año marcadas como inestables en §3.4 (554 hogares), la parte explicada del contraste urbano-rural pasa de 60 % a 63 % y la del contraste entre quintiles de 98 % a 97 %. Tercero, la elección de los coeficientes importa más: con los coeficientes del grupo de referencia (B) la parte explicada urbano-rural es de 64 % y la de quintiles de 97 %, y con los del grupo de mayor acceso (A) baja a 48 % y 66 %, respectivamente, porque las características se asocian de forma distinta con el acceso en cada grupo; en el contraste entre quintiles, la especificación con indicador de grupo, casi colineal con el ingreso por construcción, reduce la parte explicada a 90 %, y por ello no se adopta como principal. Como validación, la descomposición lineal de Oaxaca-Blinder (modelo de probabilidad lineal) con la misma especificación arroja una parte explicada de 54 % en el contraste urbano-rural y de 98 % entre quintiles, de modo que coincide en dirección y magnitud con la versión no lineal. En conjunto, la conclusión cualitativa —parte explicada predominante entre quintiles y un residuo no despreciable entre áreas— se mantiene en todas las especificaciones, aunque la magnitud exacta del residuo urbano-rural, entre 35 % y 52 % de la brecha agrupada según los coeficientes empleados, depende de la especificación.

## 4.9 Discusión de los resultados

Esta sección interpreta los resultados anteriores —y la propuesta tecnológica del Capítulo III— a
la luz del marco teórico y los antecedentes del Capítulo II. La discusión se organiza por objetivo
específico, y las limitaciones que condicionan cada lectura se recogen en §5.2. El argumento
general que recorre el capítulo es que los hallazgos empíricos del caso ecuatoriano confirman, con
matices, el modelo teórico según el cual la brecha digital es una expresión tecnológica de
desigualdades socioeconómicas estructurales.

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
nivel de desagregación para el Ecuador: la brecha territorial de 30,9 pp entre Azuay y Napo, las provincias extremas con estimación estable en 2025, y la volatilidad de las estimaciones de las provincias amazónicas (§4.2.5) matizan el optimismo de la mejora nacional y muestran que el crecimiento agregado puede coexistir con rezagos territoriales persistentes. La tipología territorial obtenida por aprendizaje no supervisado (§4.6) precisa
este diagnóstico: las 24 provincias no forman un continuo homogéneo sino dos perfiles consolidados —conectividad alta con área rural integrada y conectividad media con rezago rural marcado— y un caso atípico, Pastaza, cuyo perfil de rezago depende de una estimación inestable y desaparece al excluirla (§4.6).
Este hallazgo dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no
se reduce a la dicotomía urbano-rural: en efecto, el rasgo que separa a los dos grupos
mayoritarios no es su nivel de acceso urbano —relativamente alto en ambos— sino la integración
o el abandono de sus zonas rurales internas, lo que desplaza el foco de la política desde el
promedio provincial hacia la brecha *dentro* de cada provincia. Finalmente, la posición
rezagada del Ecuador frente a la región (§4.2.6) es consistente con la brecha global descrita
por Norris (2001) y con el diagnóstico del Banco Mundial (2024).

### 4.9.3 Sobre la relación socioeconómica (OE3)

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
permite descartar interacciones o relaciones no lineales. Finalmente, el AUC cae de 0,834 en
2022 a 0,795 en 2025. Esto puede ser compatible con una menor diferenciación socioeconómica
del acceso, pero también depende de la prevalencia de la clase y de la composición de cada
ola; no permite atribuir por sí solo la caída a un cambio estructural.

### 4.9.4 Sobre las proyecciones (OE4)

Las proyecciones (§4.4) sugieren que, de mantenerse las tendencias, el uso de internet
superaría el 95 % y el acceso de los hogares rondaría el 91 % hacia 2030. Estos escenarios son
plausibles a la luz de la trayectoria histórica y de la experiencia regional, pero deben
leerse como extrapolaciones condicionales, no como pronósticos deterministas. El hallazgo más
relevante para la política es que el horizonte de cierre de la brecha urbano-rural es lejano e
incierto (estimación hacia 2081, no significativa): la brecha no se cerraría por la mera
continuación de la tendencia. Este resultado dialoga directamente con van Dijk (2020) y la
CEPAL (2018, 2025), que insisten en que cerrar la brecha requiere intervención deliberada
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
proceso de integración. Su límite, en cambio, es que se trata de una herramienta analítica de
apoyo a la investigación y no de una plataforma institucional en producción; por ello no
incluye autenticación, gestión multiusuario ni actualización automática programada. Esta
delimitación es adecuada para el alcance del estudio, pero marca una línea clara para trabajos
futuros orientados a despliegue institucional.

---

> **Verificación de trazabilidad:** cada §4.x responde a su objetivo específico (OE1–OE4)
> y alimenta su conclusión (C1–C4); §4.5 profundiza el OE3 a nivel de microdato, §4.6
> profundiza la dimensión territorial del OE2 y §4.7 constituye una proyección prospectiva
> complementaria, ajena a los objetivos específicos. Toda cifra que aparezca en el resumen, en
> la discusión de §4.9 o en las conclusiones del Capítulo V debe aparecer primero en §4.1–§4.8,
> con su fuente.

> El resultado tecnológico del proyecto integrador —el sistema de analítica que produce,
> integra y visualiza los datos presentados en este capítulo— se elabora y valida como
> propuesta en el Capítulo III (§3.8–§3.12), donde se documenta su descripción, los
> recursos empleados, las etapas de desarrollo y su validación funcional (Anexo G).
