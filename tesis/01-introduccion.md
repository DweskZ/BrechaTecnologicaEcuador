# Introducción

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
comparaban países (Norris, 2001; Chinn & Fairlie, 2007) hasta los análisis de panel más
recientes (Mocnik & Sirec, 2010; Vicente & López, 2011; Cruz-Jesus et al., 2016), el ingreso,
la educación y la ubicación geográfica aparecen sistemáticamente como los determinantes de
mayor peso, lo que sugiere que la brecha digital no es un fenómeno tecnológico autónomo, sino
la expresión, en el plano digital, de desigualdades socioeconómicas ya existentes.

América Latina y el Caribe no escapan a este patrón. La Comisión Económica para América
Latina y el Caribe (CEPAL, 2025) documenta que, pese al crecimiento sostenido del acceso en la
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
factores socioeconómicos condicionan el acceso a las TIC en el país, y explica por qué buena
parte de la literatura ecuatoriana disponible se limita a un año, una fuente o un sector
específico (§2.1.3), sin ofrecer una mirada longitudinal e integrada de la brecha digital.

El presente trabajo aborda ese vacío mediante un enfoque de analítica de datos aplicado a
fuentes oficiales. Su objetivo general es analizar la influencia de los factores
socioeconómicos en el acceso a recursos tecnológicos en el Ecuador, integrando datos del INEC
y del Banco Mundial en un sistema reproducible que permite caracterizar la brecha digital en
cuatro dimensiones: su evolución histórica (pasado), su estado actual y su desagregación social
y territorial (presente), su relación estadística con los factores socioeconómicos (dimensión
explicativa) y su proyección futura (dimensión prospectiva). De este modo, el estudio no solo
describe la brecha, sino que la explica y la proyecta, ofreciendo además un instrumento
analítico —una interfaz de programación de aplicaciones (API) y un tablero interactivo con seis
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
internacional y regional se sostienen en la trayectoria histórica ecuatoriana (§1.4). En lo
práctico, entrega un sistema reproducible y un instrumento analítico reutilizable, en lugar de
un diagnóstico estático que queda desactualizado apenas se publican nuevos datos. En lo social,
identifica con precisión qué grupos —por área, quintil de ingreso, sexo, etnia y provincia—
están más excluidos digitalmente, un insumo directo para la Agenda de Transformación Digital
del Ecuador 2022-2025 (§2.3), cuyos ejes de infraestructura y de inclusión digital dependen de
un diagnóstico focalizado para asignar recursos con eficacia.

El presente trabajo se organiza en seis capítulos. El Capítulo I plantea el problema —con su
análisis macro, meso y micro—, la pregunta de investigación, los objetivos, la justificación,
los impactos esperados, la hipótesis y la delimitación del estudio; el Capítulo II desarrolla el
marco teórico, revisando los antecedentes internacionales, regionales y nacionales, las bases
teóricas y el marco legal y de política pública que sustentan la investigación; el Capítulo III
—marco investigativo— describe el diseño metodológico, con el enfoque, el diseño, la población y
muestra, y las técnicas de recolección y análisis empleadas; el Capítulo IV presenta el análisis
y los resultados organizados según los cuatro objetivos específicos; el Capítulo V —marco
propositivo— elabora la propuesta tecnológica del proyecto integrador (el sistema de analítica),
describiendo sus recursos, sus etapas de desarrollo y su validación funcional; y el Capítulo VI
discute los hallazgos a la luz del marco teórico y reconoce las limitaciones del estudio.
Finalmente, se exponen las conclusiones y recomendaciones, las referencias bibliográficas y los
anexos que documentan las fuentes, el procesamiento de datos y la arquitectura del sistema
desarrollado.
