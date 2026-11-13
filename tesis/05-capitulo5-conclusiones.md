# Capítulo V — Conclusiones y recomendaciones

## 5.1 Conclusiones

**C1 (cumplimiento del OE1 — evolución histórica).** El objetivo se cumplió sobre las series
2014–2025. El acceso a internet de los hogares pasó de 32,4 % a 71,3 % y el uso por personas, de
45,6 % a 80,1 %, con pendientes de 3,80 y 3,06 pp por año (R² = 0,96; §4.1.1). La brecha
urbano-rural llegó en 2025 a su mínimo (17,9 pp en hogares), pero su reducción no constituye una
tendencia lineal robusta (R² = 0,15; *p* = 0,236; §4.1.2). Se concluye que el país avanzó en el
primer nivel de la brecha digital sin que ello asegure una convergencia territorial consolidada.

**C2 (cumplimiento del OE2 — diagnóstico actual).** El objetivo de describir la brecha de 2025 se
cumplió con la ola de julio. El acceso aumenta con el ingreso (33,5 pp entre los quintiles Q1 y Q5),
es menor en el área rural (17,9 pp) y en la población indígena (28,9 pp respecto a la mestiza), y
el nivel de instrucción es el eje de mayor desigualdad (hasta 61,3 pp en el uso individual de
internet; §4.2.4). La brecha por sexo es reducida y de sentido variable. El perfil del excluido
digital acumula desventajas: hogar rural, del quintil más pobre, indígena y de baja instrucción.

En el plano regional, el Ecuador ocupa el último lugar entre los seis referentes del Banco Mundial
en uso de internet (77,2 % en 2024; §4.2.7). En el territorial, el acceso de los hogares osciló
30,9 pp entre las provincias extremas con estimación estable (Azuay y Napo), rango observado entre
estimaciones con submuestras pequeñas y no una estimación de la brecha territorial. Napo (55,4 %),
Morona Santiago (61,8 %) y Orellana (62,8 %) figuran entre las de menor acceso estable, y la
tipología de §4.6 distingue provincias de conectividad alta, provincias con rezago rural y un caso
atípico, Pastaza, cuya estimación es inestable (§4.2.5, §4.2.6).

**C3 (cumplimiento del OE3 — asociación socioeconómica).** El objetivo se cumplió con un resultado
más matizado de lo esperado. En el plano agregado (Hi1), el uso de internet correlaciona con el PIB
per cápita (*r* = 0,93) y con la pobreza extrema (*r* = −0,71), y la regresión múltiple es
significativa (R² = 0,86; *p* < 0,001), por lo que H01 se rechaza solo en niveles: con una
tendencia añadida el PIB per cápita deja de ser significativo (*p* = 0,883) y en primeras
diferencias ningún predictor lo es (§4.3). El respaldo a Hi1 es parcial y débil, y la
multicolinealidad y la brevedad de la serie limitan la lectura de los coeficientes.

En el plano de los hogares (Hi2), con 34 766 hogares de la ENEMDU-TIC 2022–2025, el ingreso
per cápita y la instrucción del jefe mantienen signo positivo y orden de magnitud en las cuatro
olas, y las variables socioeconómicas discriminan el acceso con un AUC cercano a 0,80 (§4.5). La
descomposición de Fairlie sobre la muestra agrupada atribuye a las características de los hogares
el 98 % de la brecha entre los quintiles extremos, en parte de forma mecánica porque el ingreso
define los quintiles, y el 60 % de la brecha urbano-rural (§4.8). Hi2 cuenta, por tanto, con
respaldo consistente en signo y estabilidad, aunque sin prueba de significancia por coeficiente
ni errores estándar del diseño muestral (§5.2). Los hallazgos describen asociaciones y no
autorizan a inferir causalidad.

**C4 (cumplimiento del OE4 — futuro).** El objetivo se cumplió con proyecciones evaluadas por
*backtesting*: Holt como método central, con OLS y ARIMA como contrastes (§4.4.2). De mantenerse las
tendencias, en 2030 el acceso de los hogares se ubicaría entre 89,0 % y 94,5 % según el método,
por debajo del umbral de 95 % de la UIT, y el uso de internet por personas entre 95,4 % y 97,5 %;
con 2021 como dato faltante o interpolado, la proyección de los hogares baja a entre 89,4 % y
89,8 % (§4.4.1, §4.4.3). La tendencia observada no permite estimar el horizonte de cierre de la
brecha urbano-rural (R² = 0,15; *p* = 0,236): el año 2081 de la extrapolación se marca como no
confiable (§4.4.4). Su cierre, por tanto, no puede darse por supuesto.

**Conclusión general (responde a la pregunta central).** Los factores socioeconómicos se asocian
con el acceso a recursos tecnológicos en el Ecuador. El ingreso y la educación lo hacen de forma
consistente en los hogares; la pobreza y la ubicación provincial, con menor solidez, pues la
pobreza pierde significancia en el modelo multivariado (§4.3.2) y las estimaciones provinciales
proceden de submuestras pequeñas (§4.2.5). En la muestra agrupada 2022–2025, las características de
los hogares dan cuenta casi por completo de la brecha entre quintiles extremos, mientras que cerca
del 40 % de la brecha urbano-rural (9,9 de 24,9 pp) persiste entre hogares comparables, lo que es
compatible con un papel de la oferta territorial pero no lo demuestra (§4.8). El acceso creció
con fuerza entre 2014 y 2025, pero las desigualdades de fondo persisten, de modo que reducirlas
parece exigir políticas focalizadas en los grupos y territorios más rezagados y no la confianza en
una difusión espontánea de la tecnología.

**Conclusión tecnológica del proyecto integrador.** El producto cumple la finalidad aplicada de la
modalidad: convierte un problema de análisis de información dispersa en un sistema funcional
formado por un *backend*, los servicios estadísticos y un tablero interactivo de ocho vistas analíticas, que
cubre las cuatro dimensiones del estudio —histórica, actual, explicativa y prospectiva—. Permite
reproducir los resultados centrales de la tesis y verificar las cifras, con el alcance que §3.12
precisa: las pruebas automatizadas acreditan que los servicios funcionan sobre los datos reales,
y la coincidencia con las cifras del Capítulo IV se comprobó consultando los *endpoints*. El
artefacto no acompaña al documento desde fuera: es la implementación del método de integración,
análisis y visualización que la tesis propone.

## 5.2 Limitaciones del estudio

Los hallazgos deben interpretarse considerando las siguientes limitaciones:

- **Series cortas.** La serie TIC del INEC dispone de once observaciones anuales (2014–2025);
  los coeficientes de tendencia y los modelos de proyección son sensibles a valores atípicos y
  a la longitud de la serie, lo que amplía la incertidumbre, especialmente en el módulo
  prospectivo.
- **Diseño del módulo prospectivo.** La validación retrospectiva de §4.4.2 se apoya en una ventana
  de solo dos años, por lo que las diferencias de MAPE entre métodos próximos no deben leerse como
  una jerarquía definitiva; el orden del modelo ARIMA se elige por AIC entre cuatro candidatos con
  órdenes de diferenciación distintos (*d* = 1 y *d* = 2), cuyos AIC no son comparables, y la
  elección final entre métodos descansa en el MAPE fuera de muestra (§4.4.1). Los escenarios
  optimista y pesimista derivan del intervalo de predicción de la regresión lineal, de modo que no
  constituyen una distribución probabilística calibrada alrededor del método recomendado. Los
  cuatro métodos extrapolan la tendencia histórica y ninguno incorpora choques externos ni cambios
  de política.
- **Vacío y quiebre metodológico 2020–2021.** No existe dato TIC para 2021 y el período
  pandémico introduce un quiebre que obliga a interpretar con cautela las comparaciones que lo
  atraviesan. Holt y ARIMA tratan 2020 y 2022 como años consecutivos; al interpolar 2021 en Holt o
  declararlo faltante en ARIMA, la proyección de acceso de los hogares a 2030 baja a 89,4 % y
  89,8 %, respectivamente, frente a 90,8 % y 94,5 % de la especificación original (§4.4.1).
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
  leerse como un instrumento descriptivo de focalización y no como una clasificación definitiva;
  además, el perfil de Pastaza depende de una estimación inestable y desaparece al excluirla.
- **Estimaciones provinciales con submuestras pequeñas.** Las cifras por provincia, en especial
  el corte rural, se basan en muestras reducidas y conllevan mayor margen de error. En cuatro de
  las 96 estimaciones provincia-año un solo sector censal concentra más del 40 % del peso de
  expansión (§3.4), por lo que se marcan como inestables. Aun sin marca, las provincias con
  submuestras pequeñas siguen siendo ruidosas: Napo en 2025 se estima con 131 hogares y Morona
  Santiago con 94.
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

Estas limitaciones restringen el respaldo de la evidencia agregada de §4.3 a un nivel parcial y la
lectura de las proyecciones a escenarios condicionales. Dejan en pie los resultados a nivel de
hogar y la descomposición de §4.8, que se apoyan en microdatos y en cuatro olas, aunque sin errores
estándar del diseño muestral. Además, fundamentan las líneas de investigación futura de §5.4.

## 5.3 Recomendaciones

Cada recomendación se dirige a un actor y se deriva de un hallazgo del Capítulo IV.

**Al Ministerio de Telecomunicaciones y de la Sociedad de la Información (MINTEL).** Focalizar la
inversión en conectividad en los grupos con menor acceso en 2025: los hogares rurales (brecha de
17,9 pp), los del quintil de ingreso más bajo (33,5 pp frente al más alto) y la población indígena
(28,9 pp frente a la mestiza; §4.2). En el plano territorial, priorizar las provincias amazónicas
de menor acceso con estimación estable —Napo (55,4 %), Morona Santiago (61,8 %) y Orellana
(62,8 %)—; Pastaza requiere antes una medición más estable (§4.2.5). La tipología de §4.6 permite
diferenciar la estrategia por perfil, como sintetiza la Tabla 21, y los tabulados cantonales del
Censo 2022 (INEC, 2023) permiten afinar la focalización por cantón. Estas acciones pueden
articularse con la Política Pública de Transformación Digital 2025-2030 (MINTEL, 2025).

Puesto que el nivel de instrucción es el eje de mayor desigualdad (§4.2.4), las medidas de
conectividad deberían acompañarse de programas de competencias digitales, de modo que se aborde
también el segundo nivel de la brecha. La descomposición de §4.8 sugiere, además, distinguir el
tipo de medida: las que actúan sobre la demanda (ingreso, educación del jefe, composición del
hogar) se asocian con la brecha entre quintiles, y las que actúan sobre la oferta serían
pertinentes para el 40 % de la brecha urbano-rural agrupada que esas características no explican.
Esta distinción es una hipótesis de trabajo cuya evaluación requiere datos de cobertura de red.

> **Tabla 21.** *Estrategia de focalización de política sugerida según el perfil territorial
> identificado (§4.6).*

| Perfil territorial | Provincias (n) | Diagnóstico dominante | Prioridad de intervención sugerida |
|---|---|---|---|
| Conectividad alta | 10 | Acceso urbano y rural relativamente integrados (brecha U-R ≈ 7 pp) | Universalizar el tramo final y consolidar el segundo nivel de brecha: habilidades y usos digitales, calidad y asequibilidad del servicio. |
| Conectividad media / rezago rural | 13 | Acceso urbano aceptable pero área rural rezagada (brecha U-R ≈ 24 pp) | Extensión de infraestructura de banda ancha fija a las parroquias rurales; subsidio focalizado a hogares rurales de bajo ingreso. Dentro del grupo, priorizar las provincias amazónicas con estimación estable (Napo, Morona Santiago y Orellana). |
| Perfil atípico (estimación inestable) | 1 (Pastaza) | Estimación de 2025 inestable (un sector concentra el 61,6 % del peso); el acceso bajo y la brecha U-R de 56 pp no son concluyentes | Mejorar la medición antes de intervenir (ampliar la submuestra o consolidar varios años) y, mientras tanto, incluirla en la focalización de las provincias amazónicas. |

*Nota.* Elaboración propia a partir de los perfiles de §4.6. La focalización por
perfil responde a diferencias observadas entre grupos; su costo-eficiencia debe
evaluarse antes de aplicarla.

**Al Instituto Nacional de Estadística y Censos (INEC).** Ampliar la submuestra provincial de
la ENEMDU-TIC, consolidar varios años o producir estimaciones en áreas pequeñas para las
provincias con estimaciones inestables o con submuestras reducidas (Pastaza; Napo con 131 hogares
y Morona Santiago con 94 en 2025). Con las cifras actuales no es posible ordenarlas con
confianza, como muestran la validación con el Censo 2022 y la volatilidad interanual de sus
estimaciones (§4.2.5, §4.2.6).

**A la Agencia de Regulación y Control de las Telecomunicaciones (ARCOTEL).** Poner a disposición
datos de cobertura de red por sector censal, precios y suscripciones de internet fijo. Esos datos
permitirían contrastar si el componente no explicado de la brecha urbano-rural (9,9 pp en la
muestra agrupada; §4.8) se asocia con la oferta (Estacio Corozo, 2026).

**A la institución y al equipo responsable del sistema (ULEAM).** Preparar una versión desplegable
del tablero, con documentación de uso, control de versiones de datos, actualización programada de
fuentes y pruebas más amplias de rendimiento, accesibilidad y seguridad básica, para que pase de
artefacto de investigación a herramienta institucional de consulta (§5.2). Con cada nueva ola de
la ENEMDU-TIC conviene actualizar el pipeline de integración, reentrenar los modelos de hogar y
reevaluar por *backtesting* el método de proyección recomendado. Para seguir la estratificación del
acceso se propone monitorear la razón entre el acceso del quintil más rico y el del más pobre en
cada ola (2,01 en 2022 y 1,66 en 2025; §4.5.3).

## 5.4 Líneas de investigación futura

Las siguientes líneas se dirigen sobre todo a la comunidad académica.

- Diseños longitudinales de panel que sigan a los mismos hogares en el tiempo y técnicas de
  inferencia causal apropiadas, para ir más allá de la asociación estimada en este estudio.
- Análisis territorial de mayor resolución (cantonal y parroquial) y de sus brechas internas, con
  una tipología provincial refinada mediante más rasgos y unidades de menor escala.
- Incorporación de la calidad y la asequibilidad del servicio, de las habilidades y de los
  usos digitales, para abordar el segundo y tercer nivel de la brecha.
- Medición del acceso efectivo a las herramientas de inteligencia artificial generativa. La ENEMDU
  no mide uso de IA, de modo que el análisis de asequibilidad de §4.7 y del Anexo H descansa en un
  precio hipotético; futuras encuestas deberían incluir preguntas sobre uso, modalidad gratuita o
  de pago y gasto. Hasta donde alcanzó la revisión realizada para esta tesis, ningún estudio mide
  el uso de IA según el ingreso o la educación de los hogares en los países andinos; los datos de
  acceso de este trabajo pueden servir de base para ese diseño (Microsoft AI Economy Institute,
  2026; Soto et al., 2025).
- Datos de oferta (cobertura de red por sector censal, precios, suscripciones de internet fijo de
  la ARCOTEL; Estacio Corozo, 2026) para repartir el residuo urbano-rural de la descomposición de
  Fairlie entre oferta, precios y factores no observados.
- Estimación en áreas pequeñas (modelos de Fay-Herriot o bayesianos; Fúquene-Patiño, 2025,
  preprint sin revisión por pares) para estabilizar las estimaciones provinciales y cantonales,
  junto con el uso de los tabulados cantonales del Censo 2022.
- Evaluación del impacto de las políticas públicas de conectividad sobre el cierre efectivo de
  las brechas identificadas.
