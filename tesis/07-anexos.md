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
