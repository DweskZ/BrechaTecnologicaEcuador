# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El acceso a recursos tecnológicos en el
Ecuador creció de manera sostenida y estadísticamente significativa durante 2014–2025: el
acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso de internet por personas de
45,6 % a 80,1 %, con ritmos de crecimiento que sitúan a indicadores como la tenencia de
teléfono inteligente y la reducción del analfabetismo digital entre los más dinámicos. La
brecha urbano-rural alcanzó en 2025 su mínimo del período (17,9 pp en hogares; 16,8 pp en
personas), pero su trayectoria fue irregular y su reducción no constituye una tendencia
lineal estadísticamente robusta. Se concluye que el país ha avanzado decididamente en el
primer nivel de la brecha digital, sin que ello implique todavía una convergencia territorial
consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** En 2025 la brecha digital ecuatoriana
permanece fuertemente estructurada por condiciones socioeconómicas: el acceso aumenta con el
quintil de ingreso (brecha de 33,5 pp entre Q1 y Q5), es menor en el área rural (17,9 pp) y
en la población indígena (28,9 pp respecto a la mestiza), y su eje de mayor desigualdad es el
nivel educativo (hasta 61,3 pp). La desagregación por sexo, en cambio, muestra una brecha reducida y de sentido variable —favorable a los hogares de jefatura masculina en el acceso del hogar (5,4 pp), pero favorable a las mujeres en el uso individual de internet—, lo que la distingue de las demás dimensiones. El perfil del excluido digital corresponde a quienes acumulan
desventajas —hogares rurales, del quintil más pobre, indígenas y con bajo nivel de
instrucción— y se reproduce además territorialmente: la brecha entre la provincia más
conectada (Azuay) y la menos conectada (Pastaza) alcanza 66,0 pp e incluso se amplió entre
2022 y 2025. La tipología territorial construida por aprendizaje no supervisado precisa este
diagnóstico al identificar tres perfiles provinciales cualitativamente distintos: diez
provincias de conectividad alta con área rural integrada, trece de conectividad media cuyo
problema característico es el rezago de sus zonas rurales internas, y el caso crítico de
Pastaza, único territorio que retrocede mientras el resto avanza. En el plano regional, el
Ecuador se ubica rezagado frente a sus pares en uso de internet. Se concluye que el
crecimiento agregado del acceso convive con desigualdades estructurales persistentes y que la
política pública enfrenta tres problemas territoriales distintos, no un continuo homogéneo.

**C3 (cumplimiento del OE3 — relación socioeconómica).** Se rechaza la hipótesis nula: los factores
socioeconómicos se asocian de manera estadísticamente significativa con el acceso a internet.
El uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita
(*r* = 0,93) y negativa con la pobreza (*r* = −0,71), y el modelo de regresión múltiple es
globalmente significativo (R² = 0,86; *p* < 0,001), con el PIB per cápita como predictor
significativo. El respaldo a la hipótesis de investigación es, no obstante, parcial en el plano
agregado: se confirma el papel del ingreso, mientras que el efecto de la pobreza pierde
significancia en el modelo multivariado y el del gasto en educación no se confirma, atribuible
a multicolinealidad y a la brevedad de la serie. El modelo de aprendizaje automático a nivel de
hogar confirma la relación de forma independiente y a otra escala: con variables exclusivamente
socioeconómicas —ingreso per cápita, instrucción del jefe de hogar, composición del hogar—, los
clasificadores anticipan el acceso a internet de un hogar con un AUC cercano a 0,80, y la
jerarquía de esos determinantes se mantiene estable en las cuatro olas analizadas (2022–2025),
aunque su poder de discriminación disminuye a medida que el acceso se masifica. Se concluye que
los factores socioeconómicos —de manera destacada el ingreso y la educación— se asocian de forma significativa con el
acceso tecnológico, sin que ello autorice a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** De mantenerse las tendencias, los principales indicadores de
acceso continuarían creciendo hacia 2030 (uso de internet por encima del 95 % y acceso de
hogares en torno al 94,5 % en el escenario tendencial). La validación externa respalda la
plausibilidad de estas proyecciones —la trayectoria propia del PIB per cápita converge con el
pronóstico independiente del FMI, con una diferencia absoluta promedio de 5,97 %— y, a la vez, califica
su suficiencia frente a las metas de conectividad universal de la UIT y la ONU: el uso
individual alcanzaría el umbral del 95 % en 2030, pero el acceso de los hogares quedaría por
debajo de la meta. Además, el horizonte de cierre de la brecha urbano-rural es lejano e
incierto: la tendencia de reducción no es significativa y su extrapolación sitúa el cierre
teórico muy lejos del horizonte de planificación. Se concluye que la brecha territorial no se
cerraría por la sola continuación de la tendencia y que su cierre depende de intervenciones
deliberadas de política pública.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos se asocian
de manera significativa con el acceso a recursos tecnológicos en el Ecuador: el ingreso, la
pobreza, el nivel educativo, el área de residencia, la pertenencia étnica y la ubicación
provincial estructuran de forma consistente quién accede y quién queda excluido. La brecha
digital ecuatoriana es, por tanto, la expresión tecnológica de desigualdades socioeconómicas
preexistentes. Aunque el acceso ha crecido de forma notable en la última década, las
desigualdades de fondo persisten, por lo que el cierre de la brecha exige políticas focalizadas
en los grupos y territorios más rezagados, antes que confiar en la difusión espontánea de la
tecnología. El sistema de analítica desarrollado, al integrar fuentes oficiales hasta hoy
dispersas y abordar las dimensiones histórica, actual, explicativa y prospectiva —incluido un
componente de aprendizaje automático que modela el acceso a escala de hogar y tipifica los
perfiles territoriales de la brecha—, constituye un instrumento reproducible para sustentar
esas decisiones.

**Conclusión tecnológica del proyecto integrador.** El producto desarrollado cumple con la
finalidad aplicada de la modalidad de proyecto integrador: transformar un problema de análisis
de información dispersa en un sistema funcional compuesto por backend, servicios estadísticos y
dashboard interactivo. La API y las siete vistas del frontend permiten reproducir los resultados
centrales de la tesis, verificar las cifras y comunicar la brecha digital con mayor claridad a
usuarios académicos o técnicos. Se concluye que el artefacto tecnológico no es un complemento
decorativo del documento, sino la implementación que materializa el método de integración,
análisis y visualización de datos propuesto.

## 5.2 Limitaciones del estudio

Los hallazgos deben interpretarse considerando las siguientes limitaciones:

- **Series cortas.** La serie TIC del INEC dispone de once observaciones anuales (2014–2025);
  los coeficientes de tendencia y los modelos de proyección son sensibles a valores atípicos y
  a la longitud de la serie, lo que amplía la incertidumbre, especialmente en el módulo
  prospectivo.
- **Vacío y quiebre metodológico 2020–2021.** No existe dato TIC para 2021 y el período
  pandémico introduce un quiebre que obliga a interpretar con cautela las comparaciones que lo
  atraviesan.
- **Multicolinealidad en el modelo explicativo.** La alta correlación entre los factores
  socioeconómicos limita la interpretación de los coeficientes individuales de la regresión
  múltiple, como se discutió en §4.8.3.
- **Naturaleza observacional y secundaria de los datos.** Tanto el análisis agregado como el
  modelo de nivel de hogar se basan en datos observacionales oficiales; describen asociaciones,
  no efectos causales, y se asume el diseño muestral del INEC.
- **Inferencia sin corrección por el diseño muestral complejo.** Las estimaciones puntuales se
  ponderan con el factor de expansión de la ENEMDU, pero las pruebas de significancia
  (correlaciones, regresión múltiple y regresión logística) no ajustan los errores estándar por
  la estratificación y la conglomeración del diseño muestral. Ello tiende a subestimar la
  varianza y, por tanto, a sobrestimar la significancia, por lo que los valores *p* deben
  leerse como indicativos.
- **Riesgo de correlación espuria en las series temporales.** Varias asociaciones del análisis
  agregado (§4.3) se calculan entre series anuales que comparten una tendencia común en el
  tiempo —por ejemplo, el aumento del acceso y la reducción de la pobreza—, lo que expone los
  coeficientes al riesgo de correlación espuria; no se aplicaron pruebas de estacionariedad ni
  de diferenciación. Además, la regresión múltiple explicativa se estima con un número reducido
  de observaciones anuales (n = 17), lo que limita la potencia estadística y la robustez de la
  inferencia.
- **Alcance del modelo de aprendizaje automático.** El modelo de hogar es de corte transversal
  repetido (no sigue a los mismos hogares en el tiempo), su capacidad discriminativa es
  satisfactoria pero no alta (AUC ≈ 0,80) y acierta más al identificar hogares conectados que
  excluidos, por el desbalance de clases. La tipología provincial, por su parte, agrupa solo
  24 unidades con una calidad de agrupamiento moderada (silueta = 0,35), por lo que debe
  leerse como un instrumento descriptivo de focalización y no como una clasificación
  definitiva.
- **Estimaciones provinciales con submuestras pequeñas.** Las cifras por provincia, en especial
  el corte rural, se basan en muestras reducidas y conllevan mayor margen de error.
- **Diferencias conceptuales entre fuentes.** La pobreza por línea nacional del INEC no es
  directamente comparable con la pobreza internacional del Banco Mundial ($2,15/día), y los
  indicadores del Banco Mundial presentan un rezago de uno a dos años respecto a los del INEC;
  por ello se usan como perspectivas complementarias y no como una serie única.
- **Alcance limitado al primer nivel de la brecha.** El estudio mide acceso y uso (primer
  nivel), pero no las habilidades ni los resultados del uso (segundo y tercer nivel; Hargittai,
  2002; van Dijk, 2020), que requerirían instrumentos distintos.
- **Alcance del producto tecnológico.** El dashboard fue desarrollado como artefacto de
  investigación reproducible, no como sistema institucional en producción. Por ello, su
  evaluación se limita a la consistencia funcional y analítica de sus vistas, endpoints y datos,
  sin incluir pruebas de carga, seguridad o adopción por usuarios finales.

Estas limitaciones no invalidan los hallazgos, pero delimitan su alcance y fundamentan las
líneas de investigación futura propuestas en las conclusiones.

## 5.3 Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en
conectividad en los grupos y territorios identificados como más excluidos: las zonas rurales,
los hogares del quintil de ingresos más bajo, la población indígena y, de forma prioritaria,
las provincias amazónicas y de la sierra central con mayor rezago (en particular Pastaza, Napo
y Morona Santiago). Dado que el nivel educativo es el principal eje de desigualdad, las
políticas de conectividad deben acompañarse de programas de alfabetización y competencias
digitales, abordando así no solo el primer nivel de la brecha, sino también el segundo. La
tipología territorial de §4.6 permite traducir esta recomendación en una **estrategia de
focalización diferenciada por perfil**, que se sintetiza en la Tabla 15: no todas las provincias
enfrentan el mismo problema, por lo que el mismo presupuesto rinde más si se asigna según el
perfil de cada territorio.

> **Tabla 15.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. |
| Rezago crítico | 1 (Pastaza) | Acceso muy bajo y en retroceso; brecha U-R extrema (56 pp) | Intervención integral y prioritaria (infraestructura troncal + última milla + asequibilidad), con seguimiento específico por su tendencia negativa. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La estrategia asume que la
focalización por perfil es más costo-eficiente que una asignación uniforme, dado que el
problema característico difiere entre grupos (universalización vs. brecha rural interna vs.
rezago estructural).

**A la academia.** Extender el modelado a nivel de hogar iniciado en este estudio hacia diseños
longitudinales de panel que sigan a los mismos hogares en el tiempo y permitan aproximarse a
relaciones causales más allá de la asociación; incorporar las dimensiones de habilidades y de
resultados del uso (segundo y tercer nivel de la brecha), no capturadas por los indicadores de
acceso; y refinar la tipología territorial con más rasgos (calidad y asequibilidad del
servicio) y unidades de menor escala (cantones).

**Técnicas / del sistema.** Mantener actualizado el pipeline de integración de datos a medida
que el INEC y el Banco Mundial publiquen nuevas mediciones; ampliar y consolidar la
desagregación provincial incorporada en este estudio; robustecer los modelos de proyección
conforme se acumulen más observaciones, reevaluando periódicamente el método recomendado por
backtesting; y reentrenar los modelos de aprendizaje automático con cada nueva ola de la
ENEMDU-TIC, monitoreando la evolución de su capacidad discriminativa como indicador indirecto
de la desestratificación del acceso.

**Al producto tecnológico.** Preparar una versión desplegable del dashboard con documentación de
uso, control de versiones de datos, actualización programada de fuentes y pruebas de calidad más
amplias (rendimiento, accesibilidad y seguridad básica). Esto permitiría que el sistema pase de
artefacto académico reproducible a herramienta institucional de consulta y apoyo a decisiones.

## 5.4 Líneas de investigación futura

- Modelado causal de los determinantes del acceso (más allá de la correlación), aprovechando
  microdatos longitudinales y técnicas de inferencia apropiadas.
- Análisis territorial de mayor resolución (cantonal y parroquial) y de sus brechas internas.
- Incorporación de la calidad del servicio (velocidad, asequibilidad) y de las habilidades y
  usos digitales, para abordar el segundo y tercer nivel de la brecha.
- Evaluación del impacto de las políticas públicas de conectividad sobre el cierre efectivo de
  las brechas identificadas.
