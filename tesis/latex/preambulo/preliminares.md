# Certificación del director de trabajo de titulación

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

# Tribunal de sustentación

Trabajo de titulación modalidad Proyecto Integrador, previo a la obtención del título de
**Ingeniero en Software**. Tribunal examinador que declara APROBADO el trabajo:

- Presidente del tribunal: ____________________
- Miembro del tribunal: ____________________
- Miembro del tribunal: ____________________

Manta, ____ de ____________ de 2026.

# Declaración expresa de autoría

Nosotros, **Luis Emilio Figueroa Arteaga** (C.I.: __________) y **Carlos Chile Silva**
(C.I.: __________), estudiantes de la Universidad Laica "Eloy Alfaro" de Manabí, Facultad de
Ciencias de la Vida y Tecnologías, carrera de Ingeniería en Software, libre y voluntariamente declaramos que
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
