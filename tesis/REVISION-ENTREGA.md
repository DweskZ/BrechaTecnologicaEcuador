# Revisión de entrega — 25 de septiembre de 2026

## Auditoría APA 7 de la entrega vigente (5 de octubre de 2026)

El archivo vigente para la primera revisión es
`TESIS-PRIMERA-REVISION-CON-ENLACES.docx` / `.pdf`, exportado desde
`TESIS-APA7-70.md`. Tiene 70 páginas, 12 tablas, tres figuras y 49 referencias
con URL visible y activa. Los 28 DOI de esta bibliografía se cotejaron con
Crossref y sus títulos coinciden. Se corrigieron las primeras citas de autores
institucionales, se situó el resumen en una página propia y se inspeccionaron
las tablas, notas y referencias tras la paginación final. Véase
`AUDITORIA-APA-7.md` para el alcance y las condiciones pendientes. Las cifras
de versiones anteriores que aparecen más abajo documentan revisiones históricas.

## Primera revisión del tutor (4 de octubre de 2026)

La revisión bibliográfica posterior comprobó que las 49 referencias de la versión
APA y las 54 de la versión extensa tienen URL visible. Se reemplazaron destinos
erróneos y se activaron los enlaces en Word y PDF; véase `AUDITORIA-APA-7.md`.

Se incorporó el nombre **Ing. Jorge Sergio Herrera Tapia** en la portada y la
certificación. La versión `TESIS-PRIMERA-REVISION-CON-ENLACES.docx` / `.pdf` tiene 70 páginas.
Se inspeccionó visualmente la paginación completa y las páginas modificadas de la
exportación final. El cotejo con los CSV procesados y las tablas oficiales INEC-TIC 2025
confirmó las principales series nacionales, desagregaciones por quintil y etnia,
valores provinciales seleccionados y tamaños de la muestra de hogares. También se
recalcularon las correlaciones y la regresión de la Tabla 6 a partir de los datos
procesados. Los promedios de los tres perfiles territoriales se recalcularon desde
el CSV provincial.

El cotejo detectó que **Guayas también tiene una disminución puntual** de acceso a
internet del hogar entre 2022 y 2025 (69,1 % a 68,2 %); Pastaza registra la mayor
(23,1 % a 20,3 %). Se corrigió la interpretación que presentaba a Pastaza como el
único descenso. Estas diferencias provinciales no tienen aquí una prueba de
significación estadística y se interpretan con cautela por el tamaño de las
submuestras. También se matizó la supuesta progresión monotónica del uso
individual de internet en todos los quintiles intermedios.

Este cotejo no equivale a una auditoría exhaustiva de todas las publicaciones
citadas ni a una validación independiente de las métricas de aprendizaje automático
y pronóstico. La revisión académica del tutor sigue siendo necesaria. Para esta
primera lectura se priorizó la coherencia científica del manuscrito; los datos
administrativos restantes pueden completarse después.

## Revisión integral del manuscrito (4 de octubre de 2026)

Se revisaron los cinco capítulos, los preliminares, la versión fuente abreviada y la
trazabilidad entre objetivos, resultados y conclusiones. La revisión detectó y corrigió:

- Lenguaje causal en la pregunta central y el objetivo general, incompatible con el
  diseño observacional. El título indicado por los autores se conserva literalmente:
  «Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos
  tecnológicos en el Ecuador».
- Inferencias excesivas a partir del R², de un *backtesting* de dos años, de la
  comparación entre dos pronósticos y de AUC similares entre clasificadores.
- Comparación de la meta UIT para personas de 15 años o más con un indicador del Banco
  Mundial referido a la población general; el contraste ahora se presenta como orientativo.
- Aplicación indebida del umbral del 2 % para banda ancha a suscripciones de IA; la
  sección §4.7 ahora describe únicamente la carga relativa de dos precios supuestos y
  reconoce que no se observa el uso de IA ni la «doble exclusión» en la ENEMDU.
- Una remisión de §3.9 a §4.5 para el contraste con el FMI y el rótulo sin número del
  esquema causa-efecto, que se distingue de las figuras numeradas.

Comprobaciones estáticas: las referencias a secciones `§x.y` de las dos versiones
consolidadas resuelven; las imágenes locales existen; la fuente abreviada contiene 12
tablas y tres figuras numeradas sin saltos, y la extensa 15 tablas y ocho figuras.
Los cinco CSV analíticos citados en §3.6.2 suman 8.400 filas de datos
(207 + 198 + 432 + 7.349 + 214). Estas comprobaciones no sustituyen el cotejo de
cada cifra de resultados con su fuente oficial ni una lectura del tutor de cada cita.

Pendiente para entrega formal: incorporar los datos y páginas institucionales y
confirmar con ULEAM el formato y el límite de páginas. La versión de primera revisión
del tutor se regeneró y se inspeccionó en PDF desde la fuente actual.

La [página oficial de formatos de titulación de grado de ULEAM](https://departamentos.uleam.edu.ec/gestion-aseguramiento-calidad/2020/06/22/titulacion-de-estudiantes-de-grado-bajo-la-unidad-de-integracion-curricular/)
identifica como vigentes el manual PAT-04 v3 y los formatos PAT-04-F-001 a F-008;
ubica las antiguas directrices PAT-04-F-019 en la sección «formatos no vigentes».
Por ello no se usó esa plantilla antigua como autoridad para modificar la portada o
certificaciones. El [reglamento de evaluación estudiantil de ULEAM](https://www.uleam.edu.ec/wp-content/uploads/2024/08/REGLAMENTO-DEL-SISTEMA-INTERNO-DE-EVALUACION-ESTUDIANTIL-DE-LA-UNIVERDIAD-LAICA-ELOY-ALFARO-DE-MANABI.pdf)
deja a la facultad los criterios específicos de elaboración; el formato aplicable a esta
carrera debe confirmarse con la facultad o el tutor.

## Revisión metodológica del pronóstico (4 de octubre de 2026)

Se corrigió en §4.4.2 una comparación errónea de la media móvil: la Tabla 7 no
respalda que su MAPE sea entre siete y treinta y tres veces el mínimo en todas las
series. Ahora se reportan dos extremos observables (14,56 % frente a 11,11 % en
pobreza y 9,65 % frente a 0,29 % en uso individual de internet). Se moderaron
también las inferencias basadas en un *backtesting* de solo dos años y la explicación
del mayor error en la serie de pobreza. Los cambios se incorporaron al capítulo IV,
a la versión fuente de 70 páginas y al documento consolidado.

Esta corrección está incorporada en los archivos de primera revisión del tutor.

## Resultado

El texto académico está consolidado. La versión que cumple el límite de 70 hojas es
`TESIS-68-PAGINAS.docx` y `TESIS-68-PAGINAS.pdf`, generada desde
`TESIS-APA7-70.md`. El PDF tiene **70 páginas en total**, incluidas portada,
índice, resumen, 11 tablas, tres figuras y referencias. La versión amplia
`TESIS-ACTUALIZADA` (124 páginas)
queda solo como referencia de revisión.
Esta versión es apta para revisión del tutor, pero requiere completar y aprobar los
preliminares institucionales antes de la entrega formal.

## Comprobaciones realizadas

- Las tres figuras de la versión APA están incorporadas en Word y PDF. Los anexos
  extensos y las capturas del dashboard están en la versión amplia y el repositorio.
- El PDF APA tiene 70 páginas, en el límite del máximo de 70.
- Se restauraron de forma breve los antecedentes internacionales y regionales
  y el apartado de técnicas analíticas; se corrigieron referencias internas
  defectuosas y se regeneraron Word y PDF.
- El índice automático incluye introducción, capítulos, conclusiones y
  referencias, con números de página recalculados en Word.
- Se revisó la portada, páginas de resultados y anexos en la exportación PDF.
- `python -m pytest backend/tests -q`: 84 pruebas superadas; 2 avisos de
  obsolescencia de dependencias de terceros, sin fallos (auditoría de código
  del 23 de septiembre de 2026).
- `data/scripts/validate_data_completeness.py`: estado OK para Banco Mundial,
  TIC, empleo, pobreza y microdatos procesados. El reporte queda en
  `data/logs/validacion_completitud.json`.
- Se corrigió el generador de Word para unir líneas de un mismo párrafo,
  eliminar marcas Markdown visibles, conservar los pies con las figuras y
  ajustar la altura de las capturas.

## Pendiente de los autores y la institución

1. Incorporar las cédulas de los autores,
   fechas, nombres y cargos del tribunal, y las firmas.
2. Sustituir o completar las páginas de certificación, autoría y cesión de
   derechos según las plantillas oficiales vigentes de ULEAM. La cesión de
   derechos no consta en el documento actual.
3. Añadir dedicatoria y agradecimientos si los exige el formato de entrega.
4. Confirmar con el tutor la plantilla, paginación, interlineado, portada y
   demás requisitos formales. No se contó con una plantilla oficial aprobada
   para cotejar esta exportación.
5. Revisar con el tutor la interpretación de cada fuente y aprobar la versión
   definitiva. Los 17 DOI se verificaron contra Crossref y se comprobaron
   varias fuentes institucionales primarias; detalles en `AUDITORIA-APA-7.md`.
6. Confirmar si las páginas institucionales de certificación, tribunal y
   autoría deben contarse dentro del máximo de 70. La versión APA actual tiene
   una página de margen; incorporar varias hojas administrativas puede
   requerir reducir más el cuerpo del texto.

Los resultados prospectivos y ambas versiones Word/PDF se sincronizaron con el
código vigente el 25 de septiembre de 2026. El 1 de octubre de 2026 se incorporó
la Figura 1 (diagrama de arquitectura de §3.3/§3.10) y se regeneraron Word y PDF,
que pasaron de 69 a 70 páginas.

## Revisión de redacción de los capítulos III a V (1 de octubre de 2026)

Se revisó la prosa de los capítulos III, IV y V para mejorar su claridad y ajustar
el registro al de un trabajo de titulación de pregrado, sin alterar ninguna cifra.
Los cambios con efecto sobre el contenido fueron:

- **Capítulo III.** Se reescribieron las aperturas telegráficas de §3.1–§3.3 y
  §3.6.1, que eran fragmentos sin verbo. En §3.6.3 se declara ahora la jerarquía
  del módulo prospectivo (Holt como método central; OLS y ARIMA como contrastes;
  media móvil como verificación de cordura) y el horizonte acotado de 1 a 15 años,
  que §4.4.3 ya citaba sin que la sección existiera. En §3.10 el párrafo que
  presenta la Figura 1 pasó a describir la cadena de cinco bloques y su nota se
  redujo a los elementos propios de una nota APA, eliminando la duplicación
  literal entre ambos. En §3.8 se corrigió la enumeración de usuarios, que
  anunciaba tres perfiles y describía dos.
- **Capítulo IV.** Se añadió en §4.4.1 la distinción entre el método *central*
  (Holt) y el *recomendado* por serie según el MAPE del *backtesting*, que el
  capítulo usaba sin explicitar. En §4.4.3 se explica por qué el escenario
  tendencial y el optimista del acceso de los hogares coinciden en la Tabla 8
  (94,45 % y 94,48 %, iguales al redondear) y el párrafo sobre analfabetismo
  digital se movió antes de la Figura 5. §4.4.4 se reordenó para que la conclusión
  cierre la subsección e incorpora los valores de la brecha de uso que ya constaban
  en la versión de entrega (pendiente −0,05 pp/año; R² = 0,003; *p* = 0,867; año
  2482). §4.7 dejó de prometer una continuación en §4.8 que no existía y remite a
  §5.4.
- **Capítulo V.** Las conclusiones C1–C4 declaran explícitamente el cumplimiento
  de cada objetivo específico y C4 detalla el procedimiento validado. §5.2 recoge
  las limitaciones del módulo prospectivo (ventana de dos años, orden ARIMA entre
  cuatro candidatos, escenarios no calibrados) que solo constaban en la versión de
  entrega, y §5.4 incorpora la línea futura sobre acceso a IA que §4.7 anunciaba.

Verificaciones de esta revisión:

- Todas las cifras citadas se contrastaron contra el servicio de pronóstico en
  ejecución (`ForecastService`): MAE/MAPE de la Tabla 7, pendientes, R², valores
  *p* y años de cierre (2081 y 2482) coinciden con la salida del sistema.
- `python -m pytest backend/tests -q`: 84 pruebas superadas.
- Las referencias cruzadas `§x.y` de los tres capítulos y de la versión de entrega
  resuelven a secciones existentes.
- `TESIS-APA7-70.docx` / `.pdf` regenerados: **70 páginas**, dentro del límite.
  `TESIS-68-PAGINAS` se mantiene como copia idéntica de esa compilación.

Los anexos extensos se conservan en la versión amplia. Si ULEAM exige un único
archivo autocontenido, habrá que seleccionar los anexos imprescindibles e
incorporarlos sin superar las 70 páginas.




## Correcciones del revisor académico (1 de octubre de 2026)

- **Conteo de registros unificado.** §3.6.2 declaraba 8.050 registros y §3.9,
  «cerca de 8.600 registros en siete archivos CSV». Ninguna de las dos cifras
  coincidía con los datos. La suma real de los cinco datasets analíticos que
  §3.6.2 enumera —`banco_mundial_indicadores` (207), `inec_tic_series` (198),
  `inec_tic_porcentajes_2025` (432), `inec_empleo_tasas` (7.349) e
  `inec_pobreza` (214)— es de **8.400 registros**, sin valores nulos,
  verificada contra `data/logs/limpieza_datos.json` y contra las filas de los
  archivos en `data/processed/`. Ambas secciones usan ahora esa cifra y el mismo
  alcance («los cinco datasets analíticos de §3.6.2»), con lo que se evita
  introducir una contradicción nueva con §3.11, que también habla de cinco
  conjuntos.
- **Remisión de §4.7 corregida.** El párrafo remitía al «modelo de focalización
  desarrollado en la §4.5», pero §4.5 es el modelo predictivo del acceso a nivel
  de hogar; el criterio de focalización pertenece a §4.6. Como el contenido del
  párrafo describe hogares por ingreso, instrucción y área de residencia —los
  determinantes de §4.5—, se corrigió la etiqueta en lugar del número: ahora
  remite al «modelo predictivo del acceso a nivel de hogar de §4.5».
- **Alcance de la validación automatizada precisado en §3.12.** El texto afirmaba
  que las pruebas confirman que las cifras entregadas coinciden con las del
  Capítulo IV. La revisión de `backend/tests/` muestra que las pruebas verifican
  estructura, claves, longitudes y consistencia interna, y contrastan el cálculo
  de los indicadores de error contra valores conocidos, pero no fijan los valores
  de MAE y MAPE de la Tabla 7, que el servicio recalcula en cada ejecución. §3.12
  lo precisa y aclara que la correspondencia con el Capítulo IV se comprobó
  consultando los *endpoints* de pronóstico. Las afirmaciones dependientes del
  Cap. V y de §3.5 de la versión de entrega se ajustaron en consecuencia.

Verificaciones: 84 pruebas del backend superadas, referencias cruzadas resueltas
y `TESIS-APA7-70.pdf` regenerado en **70 páginas**.
