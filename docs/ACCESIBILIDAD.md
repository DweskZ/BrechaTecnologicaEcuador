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

## Verificación realizada

- Navegador real con la API y el frontend locales: siete rutas en temas claro y oscuro, a 1280, 640, 390 y 320 px de ancho (56 combinaciones).
- Auditoría automática con axe-core para reglas WCAG 2 A/AA, 2.1 A/AA y 2.2 AA. Se corrigieron el contraste de texto secundario en proyecciones y las regiones con desplazamiento inaccesibles por teclado. La pasada final registró **0 infracciones en 56 combinaciones**.
- Navegación con teclado: Tab enfoca primero «Saltar al contenido» y Enter mueve el foco a `main`. El selector de tema recibe foco con Tab, se activa con Espacio y conserva el tema tras recargar.
- Comprobación de ausencia de desbordamiento horizontal del documento en los anchos indicados. Las tablas anchas conservan desplazamiento interno y foco de teclado.

## Límites de la verificación

La auditoría automática cubre reglas detectables por código. No equivale a una prueba con personas usuarias de lectores de pantalla ni acredita todos los criterios WCAG o los requisitos de ISO 9241-171:2025. No se emite una declaración formal de conformidad o certificación ISO.

## Validación pendiente para afirmar conformidad formal

1. Probar todas las rutas y estados interactivos con NVDA o VoiceOver y usuarios de tecnologías de asistencia.
2. Revisar manualmente que cada visualización y su tabla accesible transmiten la misma información y que el color no es el único medio para interpretarla.
3. Evaluar con el texto completo de ISO 9241-171:2025 y documentar evidencia de cada requisito aplicable, junto con el proceso de ISO/IEC 30071-1:2019.
