# Revisión de entrega — 25 de septiembre de 2026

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

1. Confirmar e incorporar el nombre y grado del tutor, las cédulas de los autores,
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
