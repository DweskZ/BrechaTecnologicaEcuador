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
