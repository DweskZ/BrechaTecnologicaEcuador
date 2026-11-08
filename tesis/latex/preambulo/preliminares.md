# Certificación del director de trabajo de titulación

En calidad de docente tutor(a) de la Facultad de Ciencias de la Vida y Tecnologías de la
Universidad Laica "Eloy Alfaro" de Manabí, CERTIFICO: haber dirigido y revisado el trabajo de
titulación bajo la autoría de los estudiantes **Luis Emilio Figueroa Arteaga** y **Carlos Chile
Silva**, legalmente matriculados en la carrera de Software, período académico 2025-2026, bajo la
opción de titulación de Proyecto Integrador, cuyo tema es "*Analítica de datos sobre factores
socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador*". La presente
investigación ha sido desarrollada en apego a los requisitos académicos exigidos por el
Reglamento de Régimen Académico, reuniendo los méritos suficientes para ser sometida a la
evaluación del tribunal de titulación.

Manta, [día] de [mes] de 2026.

Lo certifico,

Ing. [nombre del tutor] — Docente Tutor *(por confirmar)*

# Tribunal de sustentación

Trabajo de titulación modalidad Proyecto Integrador, previo a la obtención del título de
**Ingeniero en Software**. Tribunal examinador que declara APROBADO el trabajo:

- Presidente del tribunal: [nombre]
- Miembro del tribunal: [nombre]
- Miembro del tribunal: [nombre]

Manta, [día] de [mes] de 2026.

# Declaración expresa de autoría

Nosotros, **Luis Emilio Figueroa Arteaga** (C.I.: [número]) y **Carlos Chile Silva**
(C.I.: [número]), estudiantes de la Universidad Laica "Eloy Alfaro" de Manabí, Facultad de
Ciencias de la Vida y Tecnologías, carrera de Software, libre y voluntariamente declaramos que
el trabajo de titulación "*Analítica de datos sobre factores socioeconómicos y su impacto en el
acceso a recursos tecnológicos en el Ecuador*" es de nuestra exclusiva responsabilidad, excepto
aquellas partes que se encuentran debidamente citadas.

# Dedicatoria

*(Texto de dedicatoria a incorporar por los autores.)*

# Agradecimiento

*(Texto de agradecimiento a incorporar por los autores.)*

# Lista de abreviaturas y siglas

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
| R2 | Coeficiente de determinación |
| RF | Bosque Aleatorio (*Random Forest*) |
| ROC | Característica Operativa del Receptor (*Receiver Operating Characteristic*) |
| TIC | Tecnologías de la Información y la Comunicación |
| UIT | Unión Internacional de Telecomunicaciones |
| VIF | Factor de Inflación de la Varianza (*Variance Inflation Factor*) |

# Resumen

La brecha digital constituye una manifestación tecnológica de las desigualdades
socioeconómicas y un determinante del desarrollo. En el Ecuador, la información necesaria para
analizar la relación entre las condiciones socioeconómicas y el acceso tecnológico se encuentra
dispersa en fuentes oficiales heterogéneas, lo que dificulta su estudio integrado. El presente
trabajo tuvo como objetivo analizar la influencia de los factores socioeconómicos en el acceso
a recursos tecnológicos en el Ecuador mediante técnicas de analítica de datos aplicadas a
fuentes del INEC y del Banco Mundial. Se adoptó un enfoque cuantitativo de alcance
descriptivo, correlacional y prospectivo, con diseño no experimental longitudinal (2000–2025),
integrando datos secundarios en un sistema reproducible y aplicando análisis de tendencias,
correlación, regresión lineal múltiple, modelos de proyección validados por backtesting y
técnicas de aprendizaje automático (clasificación supervisada sobre 34 766 hogares de los
microdatos ENEMDU-TIC 2022–2025 y agrupamiento K-means de las 24 provincias). Los
resultados muestran que el acceso a internet de los hogares creció de 32,4 % (2014) a 71,3 %
(2025) y el uso individual de 45,6 % a 80,1 %, aunque persisten desigualdades pronunciadas: una
brecha urbano-rural de 17,9 puntos porcentuales, una brecha por quintil de ingreso de 33,5
puntos y una brecha territorial de 30,9 puntos entre la provincia más y la menos conectada con estimación estable (Azuay y Napo; una estimación puntual que incluye a Pastaza alcanza 66,0 puntos, pero descansa en un solo sector censal que concentra el 61,6 % de su peso de expansión). El
uso de internet se asocia de forma muy fuerte con el PIB per cápita (r = 0,93) y negativa con
la pobreza (r = −0,71); el modelo de regresión múltiple resultó significativo (R2 = 0,86;
p < 0,001), por lo que se rechazó la hipótesis nula. A nivel de hogar, las variables
socioeconómicas por sí solas predicen el acceso a internet con un AUC cercano a 0,80, con el
ingreso per cápita, la instrucción del jefe de hogar y la composición del hogar como
principales determinantes, y el agrupamiento territorial identifica dos perfiles provinciales consolidados de brecha digital y un caso atípico (Pastaza) que depende de una estimación inestable; las proyecciones propias resultan consistentes con el pronóstico del FMI y
con las metas de conectividad 2030 de la UIT. Se concluye que los factores socioeconómicos
—en especial el ingreso, la educación y el territorio— se asocian significativamente con el
acceso tecnológico, y que el cierre de la brecha urbano-rural requiere políticas focalizadas,
pues no se produciría por la sola continuación de las tendencias actuales.

**Palabras clave:** brecha digital, factores socioeconómicos, acceso a internet,
analítica de datos, aprendizaje automático, Ecuador.

# Abstract

The digital divide is a technological manifestation of socioeconomic inequalities and a
determinant of development. In Ecuador, the information required to analyze the relationship
between socioeconomic conditions and technological access is scattered across heterogeneous
official sources, which hinders its integrated study. This work aimed to analyze the influence
of socioeconomic factors on access to technological resources in Ecuador through data analytics
techniques applied to INEC and World Bank sources. A quantitative approach with a descriptive,
correlational, and prospective scope was adopted, using a non-experimental longitudinal design
(2000–2025), integrating secondary data into a reproducible system and applying trend analysis,
correlation, multiple linear regression, forecasting models validated through backtesting, and
machine learning techniques (supervised classification on 34,766 households from the
2022–2025 ENEMDU-ICT microdata and K-means clustering of the 24 provinces). The results show
that household internet access grew from 32.4 % (2014) to 71.3 % (2025) and
individual use from 45.6 % to 80.1 %, although pronounced inequalities persist: an urban-rural
gap of 17.9 percentage points, an income-quintile gap of 33.5 points, and a territorial gap of
30.9 points between the most and least connected provinces with a stable estimate (Azuay and Napo; a point estimate that includes Pastaza reaches 66.0 points but rests on a single census sector holding 61.6 % of its expansion weight). Internet use is very strongly
associated with GDP per capita (r = 0.93) and negatively with poverty (r = −0.71); the multiple
regression model was significant (R2 = 0.86; p < 0.001), so the null hypothesis was rejected.
At the household level, socioeconomic variables alone predict internet access with an AUC close
to 0.80 —with per capita income, the household head's education, and household composition as
the main determinants— and territorial clustering identifies two consolidated provincial profiles of the digital divide and one atypical case (Pastaza) that depends on an unstable estimate; the study's own projections are consistent with the IMF forecast and with the
ITU 2030 connectivity targets. It is concluded that socioeconomic factors —especially income,
education, and territory— are significantly associated with technological access, and that closing the
urban-rural gap requires targeted policies, since it would not occur through the mere
continuation of current trends.

**Keywords:** digital divide, socioeconomic factors, internet access, data analytics, machine
learning, Ecuador.
