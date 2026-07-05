# Conclusiones y recomendaciones

## Conclusiones

**C1 (responde a OE1 — evolución histórica).** El acceso a recursos tecnológicos en el
Ecuador creció de manera sostenida y estadísticamente significativa durante 2014–2025: el
acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso de internet por personas de
45,6 % a 80,1 %, con ritmos de crecimiento que sitúan a indicadores como la tenencia de
teléfono inteligente y la reducción del analfabetismo digital entre los más dinámicos. La
brecha urbano-rural alcanzó en 2025 su mínimo del período (17,9 pp en hogares; 16,8 pp en
personas), pero su trayectoria fue irregular y su reducción no constituye una tendencia
lineal estadísticamente robusta. Se concluye que el país ha avanzado decididamente en el
primer nivel de la brecha digital, sin que ello implique todavía una convergencia territorial
consolidada.

**C2 (responde a OE2 — diagnóstico actual).** En 2025 la brecha digital ecuatoriana
permanece fuertemente estructurada por condiciones socioeconómicas: el acceso aumenta con el
quintil de ingreso (brecha de 39,9 pp entre Q1 y Q5), es menor en el área rural (17,9 pp) y
en la población indígena (28,9 pp respecto a la mestiza), y su eje de mayor desigualdad es el
nivel educativo (hasta 61,3 pp). El perfil del excluido digital corresponde a quienes acumulan
desventajas —hogares rurales, del quintil más pobre, indígenas y con bajo nivel de
instrucción— y se reproduce además territorialmente: la brecha entre la provincia más
conectada (Azuay) y la menos conectada (Pastaza) alcanza 66,0 pp e incluso se amplió entre
2022 y 2025. En el plano regional, el Ecuador se ubica rezagado frente a sus pares en uso de
internet. Se concluye que el crecimiento agregado del acceso convive con desigualdades
estructurales persistentes.

**C3 (responde a OE3 — relación socioeconómica).** Se rechaza la hipótesis nula: los factores
socioeconómicos se asocian de manera estadísticamente significativa con el acceso a internet.
El uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita
(*r* = 0,93) y negativa con la pobreza (*r* = −0,71), y el modelo de regresión múltiple es
globalmente significativo (R² = 0,86; *p* < 0,001), con el PIB per cápita como predictor
significativo. El respaldo a la hipótesis de investigación es, no obstante, parcial: se
confirma el papel del ingreso, mientras que el efecto de la pobreza pierde significancia en el
modelo multivariado y el del gasto en educación no se confirma, atribuible a multicolinealidad
y a la brevedad de la serie. Se concluye que los factores socioeconómicos —de manera destacada
el ingreso— condicionan el acceso tecnológico, sin que ello autorice a inferir causalidad.

**C4 (responde a OE4 — futuro).** De mantenerse las tendencias, los principales indicadores de
acceso continuarían creciendo hacia 2030 (uso de internet por encima del 95 % y acceso de
hogares en torno al 91 % en el escenario tendencial). Sin embargo, el horizonte de cierre de
la brecha urbano-rural es lejano e incierto: la tendencia de reducción no es significativa y
su extrapolación sitúa el cierre teórico muy lejos del horizonte de planificación. Se concluye
que la brecha territorial no se cerraría por la sola continuación de la tendencia y que su
cierre depende de intervenciones deliberadas de política pública.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos influyen
de manera significativa en el acceso a recursos tecnológicos en el Ecuador: el ingreso, la
pobreza, el nivel educativo, el área de residencia, la pertenencia étnica y la ubicación
provincial estructuran de forma consistente quién accede y quién queda excluido. La brecha
digital ecuatoriana es, por tanto, la expresión tecnológica de desigualdades socioeconómicas
preexistentes. Aunque el acceso ha crecido de forma notable en la última década, las
desigualdades de fondo persisten, por lo que el cierre de la brecha exige políticas focalizadas
en los grupos y territorios más rezagados, antes que confiar en la difusión espontánea de la
tecnología. El sistema de analítica desarrollado, al integrar fuentes oficiales hasta hoy
dispersas y abordar las dimensiones histórica, actual, explicativa y prospectiva, constituye
un instrumento reproducible para sustentar esas decisiones.

**Conclusión tecnológica del proyecto integrador.** El producto desarrollado cumple con la
finalidad aplicada de la modalidad de proyecto integrador: transformar un problema de análisis
de información dispersa en un sistema funcional compuesto por backend, servicios estadísticos y
dashboard interactivo. La API y las seis vistas del frontend permiten reproducir los resultados
centrales de la tesis, verificar las cifras y comunicar la brecha digital con mayor claridad a
usuarios académicos o técnicos. Se concluye que el artefacto tecnológico no es un complemento
decorativo del documento, sino la implementación que materializa el método de integración,
análisis y visualización de datos propuesto.

## Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en
conectividad en los grupos y territorios identificados como más excluidos: las zonas rurales,
los hogares del quintil de ingresos más bajo, la población indígena y, de forma prioritaria,
las provincias amazónicas y de la sierra central con mayor rezago (en particular Pastaza, Napo
y Morona Santiago). Dado que el nivel educativo es el principal eje de desigualdad, las
políticas de conectividad deben acompañarse de programas de alfabetización y competencias
digitales, abordando así no solo el primer nivel de la brecha, sino también el segundo.

**A la academia.** Profundizar el análisis a nivel de microdato con factores de expansión para
modelar la probabilidad de acceso a escala individual y provincial; incorporar las dimensiones
de habilidades y de resultados del uso (segundo y tercer nivel de la brecha), no capturadas por
los indicadores de acceso; y desarrollar diseños que permitan aproximarse a relaciones causales
más allá de la asociación.

**Técnicas / del sistema.** Mantener actualizado el pipeline de integración de datos a medida
que el INEC y el Banco Mundial publiquen nuevas mediciones; ampliar y consolidar la
desagregación provincial incorporada en este estudio; y robustecer los modelos de proyección
conforme se acumulen más observaciones, reevaluando periódicamente el método recomendado por
backtesting.

**Al producto tecnológico.** Preparar una versión desplegable del dashboard con documentación de
uso, control de versiones de datos, actualización programada de fuentes y pruebas de calidad más
amplias (rendimiento, accesibilidad y seguridad básica). Esto permitiría que el sistema pase de
artefacto académico reproducible a herramienta institucional de consulta y apoyo a decisiones.

## Líneas de investigación futura

- Modelado causal de los determinantes del acceso (más allá de la correlación), aprovechando
  microdatos longitudinales y técnicas de inferencia apropiadas.
- Análisis territorial de mayor resolución (cantonal y parroquial) y de sus brechas internas.
- Incorporación de la calidad del servicio (velocidad, asequibilidad) y de las habilidades y
  usos digitales, para abordar el segundo y tercer nivel de la brecha.
- Evaluación del impacto de las políticas públicas de conectividad sobre el cierre efectivo de
  las brechas identificadas.
