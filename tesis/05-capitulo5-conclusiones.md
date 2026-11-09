# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El objetivo de caracterizar la evolución
histórica del acceso y la trayectoria de la brecha urbano-rural se cumplió sobre las series
2014–2025. El acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso de internet por
personas, de 45,6 % a 80,1 %, con pendientes de 3,80 y 3,06 pp por año y R² = 0,96 en ambos casos;
la tenencia de teléfono inteligente y la reducción del analfabetismo digital figuran entre los
indicadores más dinámicos del período. La brecha urbano-rural alcanzó en 2025 su mínimo
(17,9 pp en hogares y 16,8 pp en personas), pero su trayectoria fue irregular y su reducción no
constituye una tendencia lineal robusta (R² = 0,15; *p* = 0,236). Se concluye que el país avanzó
decididamente en el primer nivel de la brecha digital, sin que eso suponga todavía una
convergencia territorial consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** El objetivo de diagnosticar y desagregar la
brecha actual se cumplió sobre la ola de julio de 2025. La brecha sigue fuertemente asociada a
condiciones socioeconómicas: el acceso aumenta con el quintil de ingreso (33,5 pp entre Q1 y
Q5), es menor en el área rural (17,9 pp) y en la población indígena (28,9 pp respecto a la
mestiza), y su eje de mayor desigualdad es el nivel educativo, con hasta 61,3 pp. La desagregación
por sexo se comporta distinto del resto: la brecha es reducida y de sentido variable, favorable a
los hogares de jefatura masculina en el acceso del hogar (5,4 pp) pero favorable a las mujeres en
el uso individual de internet. El perfil del excluido digital corresponde a quienes acumulan
desventajas —hogares rurales, del quintil más pobre, indígenas y con bajo nivel de instrucción—.

En el plano regional, el Ecuador queda rezagado frente a sus pares en uso de internet: con 77,2 %
ocupa el último lugar entre los seis referentes del Banco Mundial (2026) en 2024, aunque se ubica
tercero en suscripciones de banda ancha fija. En el plano territorial, la brecha entre la provincia
más conectada (Azuay) y la menos conectada con estimación estable (Napo) alcanza 30,9 pp en 2025;
una estimación puntual que incluye a Pastaza llega a 66,0 pp, pero descansa en un solo sector
censal que concentra el 61,6 % de su peso de expansión (§4.2.5), y las submuestras provinciales
exigen cautela. El contraste con el Censo 2022 (§4.2.6) respalda que las estimaciones marcadas como
inestables están lejos del nivel censal y cerca del valor sin el sector dominante, aunque el
criterio de inestabilidad no explica todas las estimaciones bajas. La tipología territorial
construida por aprendizaje no supervisado identifica dos perfiles provinciales consolidados: diez
provincias de conectividad alta con área rural integrada y trece de conectividad media, cuyo
problema característico es el rezago de sus zonas rurales internas; Pastaza queda aislada como caso
atípico, pero su perfil depende de una estimación inestable y desaparece al excluirla. Se concluye
que el crecimiento agregado del acceso convive con desigualdades estructurales persistentes y que
la política pública no enfrenta un continuo homogéneo, sino dos problemas territoriales
establecidos (la brecha rural interna y la universalización del acceso) y un caso, Pastaza, que
requiere una mejor medición. La descomposición de Fairlie (§4.8) añade que la brecha entre
quintiles de ingreso (37,3 pp en la muestra agrupada) se asocia casi por completo (98 %) con
diferencias en las características observadas de los hogares, en buena parte de forma mecánica
porque el ingreso define los quintiles, mientras que de la brecha urbano-rural agrupada (24,9 pp)
solo el 60 % se asocia con esas características y 9,9 pp (IC 95 %: 7,4–12,4 pp), alrededor del
40 %, permanecen sin explicar; ese residuo es compatible con un papel de la oferta territorial y de
la infraestructura, pero los datos no permiten demostrarlo.

**C3 (cumplimiento del OE3 — relación socioeconómica).** El objetivo de determinar la relación
estadística se cumplió con un resultado más matizado del esperado. En la especificación en
niveles, el uso de internet correlaciona de forma muy fuerte y positiva con el PIB per cápita
(*r* = 0,93) y negativa con la pobreza extrema (< 2,15 USD/día; *r* = −0,71), y el modelo de
regresión múltiple es globalmente significativo (R² = 0,86; *p* < 0,001), con el PIB per cápita como
único predictor individual significativo en el sentido esperado; la pobreza pierde significancia en
el modelo multivariado, el gasto en educación presenta un signo contrario al esperado y el
desempleo no se asocia de forma significativa con el uso de internet. Por ello **H0 se rechaza
solo en niveles**: con una tendencia lineal añadida el PIB per cápita deja de ser significativo
(*p* = 0,883) y en primeras diferencias ningún predictor lo es, de modo que la asociación agregada
es compatible con una tendencia común y no se distingue de ella. El respaldo a la hipótesis de
investigación en el plano agregado es, por tanto, parcial y débil, y la multicolinealidad, la
brevedad de la serie y la influencia del año 2000 limitan la interpretación de los coeficientes. El
modelo de aprendizaje automático a nivel de hogar aporta evidencia complementaria de corte
transversal, que no depende de una tendencia temporal: con variables exclusivamente
socioeconómicas —ingreso per cápita, instrucción del jefe de hogar y composición del hogar— los
clasificadores anticipan el acceso a internet de un hogar con un AUC cercano a 0,80, aunque su
ganancia en exactitud sobre la clase mayoritaria es modesta (unos 6 pp) y su especificidad es baja
(0,44), y los signos de los coeficientes del tamaño del hogar, el número de menores, el ingreso y
la instrucción del jefe se mantienen en las cuatro olas analizadas (2022–2025). Se concluye que
los factores socioeconómicos —en particular el ingreso y la educación— se asocian con el acceso
tecnológico, con mayor solidez en la evidencia de hogar que en la serie agregada, sin que eso
autorice a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** El objetivo de proyectar la evolución del acceso y estimar
el horizonte de cierre de la brecha se cumplió con un procedimiento evaluado retrospectivamente: el suavizado
exponencial doble de Holt como método central, la regresión lineal (OLS) y ARIMA como contrastes
independientes, y selección del método por serie según el menor MAPE en una validación
retrospectiva de dos años (§4.4.2). De mantenerse las tendencias, los indicadores de acceso
continuarían creciendo hacia 2030: el uso de internet por encima del 95 % y el acceso de los
hogares entre 89,0 % y 94,5 % según el método (94,5 % en el escenario tendencial, que depende de
la segunda diferencia del ARIMA seleccionado; con la diferenciación fijada por KPSS o con el hueco
de 2021 declarado, el ARIMA proyecta entre 89,8 % y 90,8 %). Como contraste externo, la trayectoria
propia del PIB per cápita mantiene la dirección del pronóstico del FMI, con una diferencia
absoluta promedio de 5,97 % que aumenta hacia 2030; esta comparación entre pronósticos no valida
su exactitud. Frente a las metas de conectividad universal de la UIT y la ONU, la serie del Banco
Mundial superaría el umbral numérico del 95 % en 2030, pero su población de referencia difiere de la
meta para personas de 15 años o más; el acceso de los hogares quedaría por debajo en todos los
métodos. El horizonte de cierre de la brecha urbano-rural, en cambio, resulta lejano e incierto,
porque la tendencia de reducción no es significativa y su extrapolación sitúa el cierre teórico muy
lejos de cualquier horizonte de planificación. Se concluye que la brecha territorial no se cerraría
por la sola continuación de la tendencia y que su cierre depende de intervenciones deliberadas de
política pública.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos se asocian
con el acceso a recursos tecnológicos en el Ecuador: el ingreso, la pobreza, el nivel educativo, el
área de residencia, la pertenencia étnica y la ubicación provincial se asocian de forma
consistente con quién accede y quién queda excluido, con mayor solidez en los datos de hogar que en
la serie agregada, donde la asociación en niveles no se distingue de una tendencia común. La
descomposición de Fairlie matiza la lectura puramente socioeconómica: la brecha entre quintiles de
ingreso es, en términos estadísticos, casi por completo una brecha de características de los
hogares (en buena medida mecánica), mientras que alrededor del 40 % de la brecha urbano-rural
permanece entre hogares con características observadas comparables, lo que es compatible con un
papel de la oferta territorial y de la infraestructura pero no está demostrado. El acceso creció de
forma notable en la última década, pero las desigualdades de fondo persisten, de modo que cerrar la
brecha parece exigir políticas focalizadas —sobre las condiciones socioeconómicas de los hogares y,
para la brecha rural, sobre la oferta— en los grupos y territorios más rezagados, y no la confianza
en una difusión espontánea de la tecnología. El sistema de analítica desarrollado aporta a esa
tarea un instrumento reproducible: integra fuentes oficiales hasta hoy dispersas y cubre las cuatro
dimensiones del estudio —histórica, actual, explicativa y prospectiva—, con un componente de
aprendizaje automático que modela el acceso a escala de hogar y tipifica los perfiles territoriales
de la brecha.

**Conclusión tecnológica del proyecto integrador.** El producto cumple la finalidad aplicada de la
modalidad: convierte un problema de análisis de información dispersa en un sistema funcional
formado por un *backend*, los servicios estadísticos y un tablero interactivo. La API y las siete
vistas del *frontend* permiten reproducir los resultados centrales de la tesis, verificar las
cifras y comunicar la brecha digital con mayor claridad a un público académico o técnico, con el
alcance que §3.12 precisa: las pruebas automatizadas acreditan que los servicios funcionan sobre
los datos reales, mientras que la coincidencia con las cifras del Capítulo IV se comprobó
consultando los *endpoints*. Se concluye que el artefacto no acompaña al documento desde fuera: es
la implementación del método de integración, análisis y visualización de datos que la tesis
propone.

## 5.2 Limitaciones del estudio

Los hallazgos deben interpretarse considerando las siguientes limitaciones:

- **Series cortas.** La serie TIC del INEC dispone de once observaciones anuales (2014–2025);
  los coeficientes de tendencia y los modelos de proyección son sensibles a valores atípicos y
  a la longitud de la serie, lo que amplía la incertidumbre, especialmente en el módulo
  prospectivo.
- **Diseño del módulo prospectivo.** La validación retrospectiva de §4.4.2 se apoya en una ventana
  de solo dos años, por lo que las diferencias de MAPE entre métodos próximos no deben leerse como
  una jerarquía definitiva; el orden del modelo ARIMA se elige por AIC entre cuatro candidatos con órdenes de
  diferenciación distintos (*d* = 1 y *d* = 2), cuyos AIC no son comparables, y la elección final
  entre métodos descansa en el MAPE fuera de muestra (§4.4.1); y los escenarios optimista y pesimista derivan del intervalo
  de predicción de la regresión lineal, de modo que no constituyen una distribución probabilística
  calibrada alrededor del método recomendado. Los cuatro métodos extrapolan la tendencia histórica
  y ninguno incorpora choques externos ni cambios de política.
- **Vacío y quiebre metodológico 2020–2021.** No existe dato TIC para 2021 y el período
  pandémico introduce un quiebre que obliga a interpretar con cautela las comparaciones que lo
  atraviesan; Holt y ARIMA tratan 2020 y 2022 como años consecutivos, y las pruebas de sensibilidad
  de §4.4.1 (2021 como dato faltante o interpolado) reducen la proyección de acceso de los hogares
  a 2030 a entre 89,4 % y 89,8 %.
- **Multicolinealidad en el modelo explicativo.** La alta correlación entre los factores
  socioeconómicos limita la interpretación de los coeficientes individuales de la regresión
  múltiple, como se discutió en §4.9.3.
- **Naturaleza observacional y secundaria de los datos.** Tanto el análisis agregado como el
  modelo de nivel de hogar se basan en datos observacionales oficiales; describen asociaciones,
  no efectos causales, y se asume el diseño muestral del INEC.
- **Alcance de la descomposición de Fairlie.** La descomposición de la brecha (§4.8) es
  asociacional y sensible a la especificación: el componente no explicado reúne oferta
  territorial, infraestructura, precios, diferencias de coeficientes y factores no observados, y
  su magnitud cambia según los coeficientes y el ordenamiento empleados.
- **Inferencia sin corrección por el diseño muestral complejo.** Las estimaciones puntuales se
  ponderan con el factor de expansión de la ENEMDU, pero la regresión logística de sklearn no
  produce errores estándar, está penalizada (L2) y sus coeficientes se interpretan como
  asociaciones, no como efectos; las métricas del modelo (AUC, exactitud) son descriptivas. Los
  intervalos de la descomposición de Fairlie provienen de un *bootstrap* por conglomerados que no
  respeta los estratos de la encuesta ni modela la correlación de un mismo sector entre años, por
  lo que podrían ser algo estrechos. Una inferencia con el diseño muestral exigiría un modelo
  lineal generalizado binomial con pesos y errores agrupados (o un paquete de encuestas).
- **Series agregadas con tendencia y observaciones influyentes.** Las asociaciones del análisis
  agregado (§4.3) se calculan entre series anuales que comparten una tendencia común, lo que
  expone los coeficientes al riesgo de correlación espuria (Granger & Newbold, 1974); por ello se
  añadieron un modelo con tendencia y un modelo en primeras diferencias, en los que la asociación
  del PIB per cápita no se sostiene (§4.3.2). No se corrigió la autocorrelación de los residuos, no
  se aplicaron pruebas formales de raíz unitaria a las series explicativas y la regresión múltiple
  se estima con 17 observaciones anuales, en las que el año 2000 es muy influyente, lo que limita
  la potencia estadística y la robustez de la inferencia.
- **Alcance del modelo de aprendizaje automático.** El modelo de hogar es de corte transversal
  repetido (no sigue a los mismos hogares en el tiempo), su capacidad discriminativa es
  moderada (AUC ≈ 0,80), su exactitud supera a la tasa sin información en solo unos 6 pp y su
  especificidad es baja (0,44): detecta a menos de la mitad de los hogares sin acceso con el umbral
  de 0,5. La partición de prueba es aleatoria (la validación agrupada por sector, que se informó
  para 2025, arroja un AUC similar) y la calibración es solo aproximada (diferencia absoluta media
  de 3,5 pp por decil). La tipología provincial, por su parte, agrupa solo
  24 unidades con una calidad de agrupamiento moderada (silueta = 0,35), por lo que debe
  leerse como un instrumento descriptivo de focalización y no como una clasificación definitiva; además, el perfil de Pastaza depende de una estimación inestable y desaparece al excluirla.
- **Estimaciones provinciales con submuestras pequeñas.** Las cifras por provincia, en especial el corte rural, se basan en muestras reducidas y conllevan mayor margen de error; además, en cuatro de las 96 estimaciones provincia-año un solo sector censal concentra más del 40 % del peso de expansión (§3.4), por lo que se marcan como inestables. Aun sin marca, las provincias con submuestras pequeñas siguen siendo ruidosas; por ejemplo, Napo en 2025 se estima con n = 131 hogares y Morona Santiago con n = 94.
- **Transición del marco muestral de la ENEMDU.** El INEC está migrando el marco muestral de la
  ENEMDU del censo de 2010 al censo de 2022, lo que podría afectar la comparabilidad futura de la
  serie (Sánchez Pazmiño, 2026). Además, las estimaciones provinciales de esta tesis no
  son un dominio de diseño de la encuesta (§3.4) y sus totales de peso no se mantienen estables
  entre olas.
- **Validación externa limitada.** La comparación con el Censo 2022 (§4.2.6) es de plausibilidad de
  nivel: difieren el momento de referencia y la definición (internet fijo frente a acceso a
  internet del hogar), y el criterio de inestabilidad no explica todas las estimaciones provinciales
  bajas. Las fuentes sobre IA de §4.7 provienen de telemetría de una empresa y de un índice
  compuesto, no de una encuesta de hogares, y no permiten desagregar por ingreso o educación.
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
líneas de investigación futura propuestas en §5.4.

## 5.3 Recomendaciones

**A la política pública (MINTEL y entidades de conectividad).** Focalizar la inversión en
conectividad en los grupos y territorios identificados como más excluidos: las zonas rurales,
los hogares del quintil de ingresos más bajo, la población indígena y, de forma prioritaria,
las provincias amazónicas y de la sierra central con mayor rezago (en particular Napo y Morona Santiago, rezagadas con estimaciones estables, y las demás provincias amazónicas; Pastaza requiere antes una estimación mejor medida). Dado que el nivel educativo es el principal eje de desigualdad, las
políticas de conectividad deben acompañarse de programas de alfabetización y competencias
digitales, abordando así no solo el primer nivel de la brecha, sino también el segundo. La
tipología territorial de §4.6 permite traducir esta recomendación en una **estrategia de
focalización diferenciada por perfil**, que se sintetiza en la Tabla 19: no todas las provincias
enfrentan el mismo problema, por lo que el mismo presupuesto rinde más si se asigna según el
perfil de cada territorio. La descomposición de §4.8 sugiere además distinguir el tipo de
medida: las asociadas con la demanda (ingreso, educación del jefe, composición del hogar) se
vinculan con la brecha entre quintiles, mientras que las medidas sobre la oferta en las zonas
rurales serían pertinentes para la parte urbano-rural que las características de los hogares no
explican; esta lectura es una hipótesis compatible con los datos, no un resultado demostrado, y su
evaluación requiere datos de cobertura de red. Las recomendaciones se formulan frente a la
Política Pública de Transformación Digital 2025-2030 (MINTEL, 2025), y los tabulados cantonales
del Censo 2022 (INEC, 2023) permiten afinar la focalización por cantón.

> **Tabla 19.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. Dentro del grupo, priorizar las provincias amazónicas con estimación estable (Napo, Morona Santiago y Orellana). |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | Estimación de 2025 inestable (un sector concentra el 61,6 % del peso); el acceso bajo y la brecha U-R de 56 pp no son concluyentes | Mejorar la medición antes de intervenir (ampliar la submuestra o consolidar varios años) y, mientras tanto, incluirla en la focalización de las provincias amazónicas. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La focalización por
perfil responde a diferencias observadas entre grupos; su costo-eficiencia debe
evaluarse antes de aplicarla.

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
- Medición del acceso efectivo a las herramientas de inteligencia artificial generativa. El
  análisis de escenarios de §4.7 muestra que una suscripción hipotética de 20 USD mensuales
  equivaldría al 29,3 % del ingreso per cápita medio del quintil más pobre y al 2,9 % del más
  rico. La ENEMDU no permite medir uso de IA ni establecer si ese costo impide su adopción;
  futuras encuestas deberían incluir preguntas sobre uso, modalidad gratuita o de pago y gasto.
  Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide el uso de IA según
  el ingreso o la educación de los hogares en los países andinos; los datos de acceso de este
  trabajo pueden servir de base para ese diseño (Microsoft AI Economy Institute, 2026; Soto et al.,
  2025).
- Datos de oferta (cobertura de red por sector censal, precios, suscripciones de internet fijo de
  la ARCOTEL; Estacio Corozo, 2026) para repartir el residuo urbano-rural de la descomposición de
  Fairlie entre oferta, precios y factores no observados.
- Estimación en áreas pequeñas (modelos de Fay-Herriot o bayesianos; Fúquene-Patiño, 2025,
  preprint sin revisión por pares) para estabilizar las estimaciones provinciales y cantonales,
  junto con el uso de los tabulados cantonales del Censo 2022.
- Evaluación del impacto de las políticas públicas de conectividad sobre el cierre efectivo de
  las brechas identificadas.
