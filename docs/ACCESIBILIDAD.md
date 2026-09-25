# Revisión de accesibilidad (25-09-2026)

## Referencias y alcance

- Objetivo web: WCAG 2.2, nivel AA: https://www.w3.org/TR/WCAG22/
- Referencia de accesibilidad de software: ISO 9241-171:2025: https://www.iso.org/standard/86308.html
- Proceso de mantenimiento de accesibilidad: ISO/IEC 30071-1:2019: https://www.iso.org/standard/70913.html

Esta revisión del código no constituye una declaración de conformidad ni una certificación ISO. La norma ISO completa requiere consulta de su texto y una evaluación formal. Una declaración WCAG para todo el producto requiere pruebas de todas las páginas y estados con tecnologías de asistencia.

## Implementado

- Temas claro y oscuro; el inicio respeta `prefers-color-scheme`, el control permite cambiar de tema y la elección se conserva localmente.
- Navegación por teclado: enlace para saltar al contenido, foco visible, controles con tamaño mínimo de 44 px y reducción de movimiento.
- Idioma del documento, etiquetas de los controles, estados de carga y error anunciados, títulos y tablas de datos para los gráficos.
- Colores semánticos para texto, superficies, bordes, controles y estados en ambos temas.

## Validación pendiente para afirmar conformidad

1. Medir contraste de texto, controles, mapas y todas las series de gráficos en ambos temas, incluidos estados de selección y error (WCAG 1.4.3 y 1.4.11).
2. Recorrer todas las rutas a 200 % y 400 % de zoom y en móvil, solo con teclado y con lector de pantalla (WCAG 1.4.10, 2.1.1, 2.4.7, 2.4.11).
3. Comprobar que cada visualización tiene un resumen útil y que la tabla accesible expone los mismos datos; revisar que el color no sea el único medio para transmitir información (WCAG 1.1.1 y 1.4.1).
4. Ejecutar una auditoría automática y registrar correcciones; las herramientas automáticas no sustituyen la prueba manual.
