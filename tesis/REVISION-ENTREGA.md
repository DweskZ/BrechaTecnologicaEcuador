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

Los anexos extensos se conservan en la versión amplia. Si ULEAM exige un único
archivo autocontenido, habrá que seleccionar los anexos imprescindibles e
incorporarlos sin superar las 70 páginas.



