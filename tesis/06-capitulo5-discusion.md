# Capítulo VI — Discusión

Este capítulo interpreta los resultados del Capítulo IV —y la propuesta tecnológica del
Capítulo V— a la luz del marco teórico y los antecedentes del Capítulo II. La discusión se
organiza por objetivo específico y culmina con las limitaciones del estudio. El argumento general que recorre el capítulo es que los
hallazgos empíricos del caso ecuatoriano confirman, con matices, el modelo teórico según el
cual la brecha digital es una expresión tecnológica de desigualdades socioeconómicas
estructurales.

## 6.1 Discusión por objetivo

### 6.1.1 Sobre la evolución histórica (OE1)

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

### 6.1.2 Sobre el diagnóstico actual (OE2)

El diagnóstico de 2025 confirma que la brecha digital ecuatoriana reproduce las desigualdades
socioeconómicas, en línea con el marco de Hilbert (2011) y la evidencia regional de la CEPAL
(2018, 2025). Las brechas por quintil de ingreso (33,5 pp en acceso de hogares), por área
(17,9 pp) y por etnia (28,9 pp entre población indígena y mestiza) coinciden, en sentido y
magnitud, con los patrones que la CEPAL documenta para la región —donde las brechas por
quintil llegaban a 20 pp y las urbano-rurales promediaban 27 pp—. El perfil del excluido
digital identificado en §4.2.4 —rural, del quintil más pobre, indígena y con bajo nivel de
instrucción— reproduce casi exactamente el hallazgo de Botello-Peñaloza (2015) para los
hogares ecuatorianos de 2013, lo que sugiere que, pese al fuerte aumento del acceso en una
década, la *estructura* de la exclusión se ha mantenido estable. La preeminencia del nivel
educativo como eje de mayor desigualdad (hasta 61,3 pp en el uso individual) refuerza el papel
del capital humano que Chinn y Fairlie (2007) sitúan entre los principales determinantes.

La dimensión provincial (§4.2.5) amplía la literatura previa, que rara vez desciende a este
nivel de desagregación para el Ecuador: la brecha territorial de 66,0 pp entre Azuay y Pastaza
y, sobre todo, su ampliación entre 2022 y 2025, matizan el optimismo de la mejora nacional y
muestran que el crecimiento agregado puede coexistir con el estancamiento de las provincias más
rezagadas. La tipología territorial obtenida por aprendizaje no supervisado (§4.6) precisa
este diagnóstico: las 24 provincias no forman un continuo homogéneo sino tres perfiles
cualitativamente distintos —conectividad alta con área rural integrada, conectividad media con
rezago rural marcado, y el rezago crítico de Pastaza, que retrocede mientras el resto avanza—.
Este hallazgo dialoga con Vicente y López (2011), quienes advirtieron que la brecha regional no
se reduce a la dicotomía urbano-rural: en efecto, el rasgo que separa a los dos grupos
mayoritarios no es su nivel de acceso urbano —relativamente alto en ambos— sino la integración
o el abandono de sus zonas rurales internas, lo que desplaza el foco de la política desde el
promedio provincial hacia la brecha *dentro* de cada provincia. Finalmente, la posición
rezagada del Ecuador frente a la región (§4.2.6) es consistente con la brecha global descrita
por Norris (2001) y con el diagnóstico del Banco Mundial (2024).

### 6.1.3 Sobre la relación socioeconómica (OE3)

El contraste de hipótesis (§4.3) respalda el modelo teórico de determinantes: la fuerte
correlación del uso de internet con el PIB per cápita (*r* = 0,93) y con la pobreza
(*r* = −0,71), y la significancia global del modelo de regresión (R² = 0,86), confirman que
los factores socioeconómicos se asocian significativamente con el acceso tecnológico, en plena
coincidencia con Chinn y Fairlie (2007) —para quienes el ingreso es el determinante
principal— y con Botello-Peñaloza (2015). No obstante, dos resultados exigen una lectura
cuidadosa. Primero, la pérdida de significancia de la pobreza en el modelo multivariado, pese
a su fuerte correlación bivariada, se explica por la elevada multicolinealidad entre los
predictores (por ejemplo, pobreza y urbanización con *r* = −0,96), un problema metodológico
conocido en este tipo de modelos. Segundo, el signo negativo y significativo del gasto en
educación contradice la expectativa teórica; antes que interpretarlo como un efecto sustantivo
—lo que carecería de respaldo teórico—, se interpreta como un artefacto estadístico derivado
de la multicolinealidad y de la serie corta, máxime cuando el análisis bivariado no halla
asociación significativa. Reportar este resultado de forma transparente, en lugar de omitirlo,
es coherente con la exigencia de honestidad metodológica y con la advertencia, recurrente en
la literatura, de no confundir asociación con causalidad.

El modelo predictivo a nivel de hogar (§4.5) refuerza esta conclusión desde un diseño que
supera precisamente las dos debilidades del análisis agregado —la serie corta y la
multicolinealidad—, al trabajar con 8 526 hogares individuales de la ola de 2025 (y 34 766 en
el conjunto 2022–2025). Que un clasificador alimentado exclusivamente con variables
socioeconómicas alcance un AUC cercano a 0,80 demuestra que la condición socioeconómica del
hogar contiene información suficiente para anticipar su acceso a internet, lo que constituye
una confirmación independiente —a otra escala y con otra técnica— del rechazo de la hipótesis
nula. Los determinantes identificados (ingreso per cápita, nivel de instrucción del jefe de
hogar, composición del hogar) coinciden con los que Botello-Peñaloza (2015) halló con un
modelo logit sobre los microdatos de 2013, lo que indica que la estructura de la exclusión ha
permanecido estable durante más de una década, y con el peso del ingreso y del capital humano
que Chinn y Fairlie (2007) documentan entre países. La práctica equivalencia entre la
regresión logística y el bosque aleatorio (AUC de 0,795 frente a 0,797) aporta, además, un
matiz metodológico relevante: la relación entre condición socioeconómica y acceso es
esencialmente aditiva y monótona, sin interacciones complejas que el modelo lineal no capture
(James et al., 2021). Finalmente, la caída monótona del AUC entre 2022 y 2025 (de 0,834 a
0,795) admite una lectura sustantiva coherente con Cruz-Jesus et al. (2016), quienes
documentaron la reducción gradual —sin desaparición— de la brecha educativa digital en Europa:
a medida que el acceso se masifica, pierde estratificación socioeconómica; la desigualdad no
desaparece, pero se atenúa en el margen.

### 6.1.4 Sobre las proyecciones (OE4)

Las proyecciones (§4.4) sugieren que, de mantenerse las tendencias, el uso de internet
superaría el 95 % y el acceso de los hogares rondaría el 91 % hacia 2030. Estos escenarios son
plausibles a la luz de la trayectoria histórica y de la experiencia regional, pero deben
leerse como extrapolaciones condicionales, no como pronósticos deterministas. El hallazgo más
relevante para la política es que el horizonte de cierre de la brecha urbano-rural es lejano e
incierto (estimación hacia 2081, no significativa): la brecha no se cerraría por la mera
continuación de la tendencia. Este resultado dialoga directamente con van Dijk (2020) y la
CEPAL (2018, 2025), que insisten en que cerrar la brecha requiere intervención deliberada
—infraestructura, asequibilidad y habilidades— y no la sola difusión espontánea de la
tecnología. En otras palabras, el componente prospectivo del estudio convierte una
observación teórica en una implicación de política concreta.

La validación externa (§4.4.3) fortalece la credibilidad de estas extrapolaciones por dos
vías complementarias. Por un lado, la proyección propia del PIB per cápita converge con el
pronóstico independiente del FMI (diferencia absoluta promedio de 5,97 % en 2025–2030), lo que
indica que el módulo prospectivo no produce artefactos del método sino trayectorias del mismo
orden que las de un organismo especializado; la ligera posición conservadora de la proyección
propia es coherente con su naturaleza puramente extrapolativa. Por otro lado, el contraste con
las metas de conectividad universal al 2030 de la UIT y la ONU arroja un resultado dual que
enriquece la lectura de política: el uso individual de internet alcanzaría el umbral del 95 %
justo en 2030, pero el acceso de los hogares quedaría ligeramente por debajo (94,45 %), y no lo alcanzaría
hasta cerca de 2031. Esta asimetría entre persona y hogar es consistente con el peso de la
brecha territorial y rural documentada en §4.2 y §4.6: las personas pueden conectarse por vías
individuales (datos móviles) antes de que sus hogares dispongan de una conexión fija, de modo
que la meta más exigente —y la que mejor refleja la infraestructura— sigue requiriendo
intervención deliberada.

### 6.1.5 Sobre el producto tecnológico del proyecto integrador

El sistema de analítica desarrollado cumple una función metodológica y aplicada: integra
fuentes oficiales dispersas, automatiza los cálculos principales y presenta los resultados en
un dashboard reproducible. Esto es coherente con la modalidad de proyecto integrador, en la que
la memoria escrita debe evidenciar no solo el diagnóstico del problema, sino también una
propuesta tecnológica vinculada con la formación profesional. En este caso, el producto no
pretende reemplazar los tabulados oficiales del INEC ni los indicadores del Banco Mundial; su
aporte consiste en articularlos en un flujo común de descarga, limpieza, análisis, predicción y
visualización. De esta forma, el artefacto tecnológico fortalece la trazabilidad de la tesis:
cada resultado puede ubicarse en una fuente, un script, un endpoint y una vista del dashboard.

La principal fortaleza del producto es su reproducibilidad. Frente a una problemática cuyos
datos suelen estar dispersos en portales, archivos ZIP, hojas de cálculo y formatos
heterogéneos, la API y el dashboard permiten consultar los hallazgos sin repetir manualmente el
proceso de integración. Su límite, en cambio, es que se trata de una herramienta analítica de
apoyo a la investigación y no de una plataforma institucional en producción; por ello no
incluye autenticación, gestión multiusuario ni actualización automática programada. Esta
delimitación es adecuada para el alcance del estudio, pero marca una línea clara para trabajos
futuros orientados a despliegue institucional.

## 6.2 Limitaciones del estudio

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
  múltiple, como se discutió en §6.1.3.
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
