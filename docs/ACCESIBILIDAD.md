# Evaluación de accesibilidad web

Fecha: 26 de septiembre de 2026. Objetivo: [WCAG 2.2 nivel AA](https://www.w3.org/TR/WCAG22/). Referencias de software y proceso: [ISO 9241-171:2025](https://www.iso.org/standard/86308.html) e [ISO/IEC 30071-1:2019](https://www.iso.org/standard/70913.html).

## Alcance

Se evalúa el frontend publicado: las siete rutas del dashboard y la respuesta para URL desconocidas. Se prueban español e inglés, temas claro y oscuro, anchos de 1280, 860, 520, 390 y 320 px, menús expandidos y plegados, tablas abiertas y estados de filtros y botones. La API se ejecuta con los datos reales durante las pruebas. Los componentes `Comparativo.jsx` y `Microdatos.jsx` no están conectados a rutas públicas; se han revisado sus tablas y controles en código, pero no forman parte de una página publicada.

Esta evaluación se realizó el 26 de septiembre de 2026, antes del rediseño de noviembre de 2026 (vista Detalles, modo de defensa y ocho vistas analíticas en total, y 13 pruebas de catálogos de traducción en la versión actual); las cifras que siguen (siete rutas, 238 estados, 9 pruebas de traducción y 84 de backend) corresponden a esa fecha, no a la versión vigente.

## Evidencia por criterio

| Criterios WCAG 2.2 | Verificación realizada |
| --- | --- |
| 1.1.1 y 1.4.1: contenido no textual y uso del color | Cada gráfico visual tiene una tabla de datos disponible en la misma tarjeta; el mapa ofrece una lista provincial con valores. Los gráficos visuales no duplican ejes y leyendas ante el lector de pantalla ni contienen controles ocultos enfocables. Los colores se acompañan de nombres, cifras y leyendas. |
| 1.3.1 y 1.3.2: estructura y secuencia | Un encabezado principal por ruta, jerarquía de títulos que empieza en nivel 1, navegación y contenido principal semánticos, tablas con encabezados de fila y columna, etiquetas de controles y orden DOM legible. |
| 1.4.3 y 1.4.11: contraste | axe-core comprueba el contraste textual detectable. La paleta de series se mide contra la superficie de ambos temas con un mínimo de 3:1 para los colores principales de gráficos. |
| 1.4.10: reajuste | Se comprueba que ni el documento ni el contenido principal tengan desplazamiento horizontal a 1280, 860, 520, 390 y 320 px; las tablas anchas tienen desplazamiento interno accesible por teclado. Se corrigió un desbordamiento del selector de Proyecciones a 320 px. |
| 2.1.1, 2.4.1, 2.4.3 y 2.4.7: teclado y foco | Tab llega primero a «Saltar al contenido»; Enter mueve el foco al contenido. Al cambiar de ruta se mueve el foco al contenido principal. El botón de tema funciona con Espacio; el menú plegado mantiene nombres en sus iconos. En móvil se comprobaron 15 elementos consecutivos con foco visible y dentro de pantalla. |
| 2.4.2: títulos | El título del documento cambia con la ruta y el idioma; la página 404 tiene título y enlace de retorno. |
| 2.5.8: tamaño de objetivo | La auditoría comprueba que botones, selectores, resúmenes y enlaces principales midan al menos 24 × 24 px. |
| 3.1.1 y 3.1.2: idioma | El atributo `lang` cambia entre `es` y `en`; se verifica junto con el título en cada ruta. Se corrigieron etiquetas educativas que quedaban en español en la página inglesa del modelo. |
| 4.1.3: mensajes de estado | Carga y error se exponen con roles de estado/alerta. Los estados probados no deben dejar errores visibles de API. |

Además, se verifica que el menú plegado reduzca el ancho disponible para la navegación, amplíe el dashboard, conserve su estado al recargar y pueda volver a abrirse en móvil. Con `prefers-reduced-motion: reduce` se comprobó que animaciones y transiciones quedan reducidas a `0.01ms`.
Con colores forzados activos se comprobó que la primera pulsación de Tab revela el enlace para saltar al contenido con contorno visible.
En la página del modelo de IA, la lista del mapa se abrió con Enter y presentó las 24 provincias; sus tres gráficos tienen tablas de datos.

## Pruebas repetibles

Con la API y Vite activos, ejecutar `npm run audit:a11y` desde `frontend/`. El script usa Playwright y axe-core para recorrer páginas, temas, idiomas, anchos y cambios de controles. También verifica las alternativas textuales, tablas abiertas, tamaños, títulos, idioma, paleta y ausencia de errores o desbordamiento en el contenido principal. La ejecución del 26 de septiembre de 2026 cubrió **238 estados de páginas y controles, sin fallos**. Las instrucciones completas están en [frontend/README.md](../frontend/README.md).

Verificaciones complementarias aprobadas: `npm run lint`, `npm run build`, 9 pruebas de traducción con `node --test src/i18n/translation.test.js` y 84 pruebas de backend con `.venv/Scripts/python.exe -m pytest backend/tests -q` desde la raíz.

## Límite de la evaluación

Esta evidencia no constituye por sí sola una declaración formal de conformidad WCAG ni una certificación ISO. WCAG exige que todos los criterios aplicables se satisfagan en las páginas completas y en sus variaciones. No se dispone en este entorno de NVDA o VoiceOver ni del texto completo de ISO 9241-171:2025 para una evaluación requisito por requisito. Una validación formal todavía requiere una prueba asistida con lectores de pantalla y el texto de la norma, además de revisión por personas usuarias con discapacidad. La ausencia de infracciones automáticas no sustituye esas pruebas.
