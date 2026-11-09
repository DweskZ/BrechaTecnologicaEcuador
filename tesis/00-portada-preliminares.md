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
Silva**, legalmente matriculados en la carrera de Software, período académico 2025-2026, bajo la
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
Ciencias de la Vida y Tecnologías, carrera de Software, libre y voluntariamente declaramos que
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

- Tabla 1. Métricas de tendencia de los principales indicadores TIC y de contexto (§4.1).
- Tabla 2. Acceso tecnológico por quintil de ingreso (§4.2.1).
- Tabla 3. Acceso tecnológico por autoidentificación étnica (§4.2.3).
- Tabla 4. Acceso a internet en el hogar por provincia: provincias extremas (§4.2.5).
- Tabla 5. Estimaciones provinciales de la ENEMDU-TIC frente al Censo 2022 (§4.2.6).
- Tabla 7. Correlación entre el uso de internet y factores socioeconómicos (§4.3.1).
- Tabla 8. Coeficientes del modelo de regresión múltiple (§4.3.2).
- Tabla 9. Robustez del modelo de regresión múltiple del uso de internet (§4.3.2).
- Tabla 10. Error de validación retrospectiva por método y serie (§4.4.2).
- Tabla 11. Proyección al año 2030: contraste entre métodos y escenarios (§4.4.3).
- Tabla 12. Proyección propia del PIB per cápita frente al World Economic Outlook del FMI (§4.4.5).
- Tabla 13. Desempeño de los modelos de clasificación sobre la partición de prueba (§4.5.1).
- Tabla 14. Principales determinantes del acceso a internet del hogar según ambos modelos (§4.5.2).
- Tabla 15. Probabilidad de acceso a internet predicha por el modelo para perfiles de hogar contrastantes (§4.5.2).
- Tabla 16. Perfiles territoriales de brecha digital identificados por K-means (§4.6).
- Tabla 17. Costo de una suscripción de IA como proporción del ingreso per cápita por quintil (§4.7).
- Tabla 18. Posición del Ecuador frente a sus vecinos andinos en difusión y preparación para la IA (§4.7).
- Tabla 19. Descomposición de Fairlie de la brecha de acceso a internet del hogar, 2022–2025 (§4.8).
- Tabla 20. Estrategia de focalización de política según el perfil territorial (§5.3).

## Índice de figuras

> El número de página se asigna al consolidar el documento final.

- Figura 1. Arquitectura de la propuesta: del dato oficial al escenario proyectado (§3.10).
- Figura 2. Evolución del acceso y uso de internet con la brecha urbano-rural (§4.1).
- Figura 3. Brecha digital por provincia y comparación regional (§4.2).
- Figura 4. Validación de las estimaciones provinciales con el Censo 2022 (§4.2.6).
- Figura 5. Uso de internet: contraste entre los métodos de pronóstico y su error de validación (§4.4.2).
- Figura 6. Proyección del acceso a internet al 2030 con banda de escenarios (§4.4.3).
- Figura 7. Curva ROC del modelo de acceso a internet del hogar (§4.5).
- Figura 8. Determinantes socioeconómicos del acceso a internet del hogar según ambos modelos (§4.5).
- Figura 9. Mapa de los perfiles territoriales de brecha digital identificados por K-means (§4.6).
- Figura 10. Descomposición de la brecha de acceso a internet del hogar por grupo de variables (§4.8).

---

## Lista de abreviaturas y siglas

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
| R² | Coeficiente de determinación |
| RF | Bosque Aleatorio (*Random Forest*) |
| ROC | Característica Operativa del Receptor (*Receiver Operating Characteristic*) |
| TIC | Tecnologías de la Información y la Comunicación |
| UIT | Unión Internacional de Telecomunicaciones |
| VIF | Factor de Inflación de la Varianza (*Variance Inflation Factor*) |
| WCAG | Pautas de Accesibilidad para el Contenido Web (*Web Content Accessibility Guidelines*) |

---

## Resumen

La brecha digital se asocia con desigualdades socioeconómicas, pero en el Ecuador los datos para
estudiarla están dispersos en fuentes oficiales heterogéneas. Este trabajo analizó la relación entre
los factores socioeconómicos y el acceso a recursos tecnológicos mediante analítica de datos
aplicada a fuentes del INEC y del Banco Mundial. Con un enfoque cuantitativo, no experimental y longitudinal
(2000–2025), se integraron datos secundarios en un sistema reproducible y se aplicaron tendencias,
regresión, proyecciones validadas por *backtesting*, clasificación supervisada sobre 34 766 hogares de la ENEMDU-TIC
2022–2025, agrupamiento de provincias y una descomposición de Fairlie. El acceso de los hogares a
internet creció de 32,4 % (2014) a 71,3 % (2025), con brechas de 17,9 puntos porcentuales entre las
áreas urbana y rural, de 33,5 entre quintiles de ingreso y de 30,9 entre las provincias extremas con
estimación estable, cuyo nivel es plausible frente al Censo 2022. La asociación agregada del uso de
internet con el PIB per cápita (r = 0,93) permite rechazar la hipótesis nula solo en niveles: no se
sostiene al controlar la tendencia ni en primeras diferencias. A nivel de hogar, las variables
socioeconómicas discriminan el acceso con un AUC cercano a 0,80. La descomposición indica que la
brecha entre quintiles extremos se asocia casi por completo (98 %) con características observadas
de los hogares, en parte de forma mecánica, mientras que cerca del 40 % de la brecha urbano-rural
(9,9 puntos; IC 95 %: 7,4–12,4) permanece sin explicar, lo que es compatible con factores de oferta
territorial, sin demostrarlos. Las proyecciones sitúan el acceso de los hogares en 2030 entre
89,0 % y 94,5 %, por debajo del umbral de 95 % de la UIT, y la brecha urbano-rural no se cerraría
por la sola continuación de la tendencia. Los resultados describen asociaciones, no efectos
causales.

**Palabras clave:** brecha digital, factores socioeconómicos, acceso a internet, descomposición de
Fairlie, Ecuador.

---

## Abstract

The digital divide is associated with socioeconomic inequalities, but in Ecuador the data needed to
study it are scattered across heterogeneous official sources. This work analyzed the relationship
between socioeconomic factors and access to technological resources using data analytics applied to
INEC and World Bank sources. A quantitative approach with descriptive, correlational, and
prospective scope and a non-experimental longitudinal design (2000–2025) was adopted, integrating
secondary data into a reproducible system and applying trend analysis, regression, forecasts
validated through backtesting, supervised classification on 34,766 households from the 2022–2025
ENEMDU-ICT microdata, K-means grouping of provinces (two consolidated profiles and one outlier),
and a Fairlie decomposition. Household internet access grew from 32.4 % (2014) to 71.3 % (2025),
with gaps of 17.9 percentage points between urban and rural areas, 33.5 between income quintiles,
and 30.9 between the extreme provinces with a stable estimate, whose level is plausible against the
2022 Census. The aggregate association of internet use with GDP per capita (r = 0.93) allows
rejecting the null hypothesis only in levels: it does not hold after controlling for a trend or in
first differences. At the household level, socioeconomic variables discriminate access with an AUC
close to 0.80. The decomposition indicates that the gap between the extreme quintiles is almost
entirely associated (98 %) with observed household characteristics, partly mechanically, whereas
about 40 % of the urban-rural gap (9.9 points; 95 % CI: 7.4–12.4) remains unexplained, which is
compatible with, but does not demonstrate, territorial supply factors. Projections place household
access in 2030 between 89.0 % and 94.5 %, below the ITU 95 % threshold, and the urban-rural gap would
not close through the mere continuation of the trend. The results describe associations, not causal
effects.

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie decomposition,
Ecuador.

