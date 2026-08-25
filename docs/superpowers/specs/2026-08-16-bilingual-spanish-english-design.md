# Diseño: versión bilingüe español-inglés

## Objetivo

Permitir que el proyecto de brecha tecnológica del Ecuador se presente íntegramente en español o inglés. La aplicación web tendrá cambio de idioma en tiempo de ejecución; la tesis y la documentación tendrán archivos equivalentes en ambos idiomas.

## Alcance

- Interfaz React completa: navegación, encabezados, textos explicativos, controles, tablas, etiquetas y leyendas de gráficos, estados de carga/error y metadatos visibles.
- Selector `ES / EN`, con español como valor inicial y persistencia en `localStorage`.
- Actualización de `document.documentElement.lang` al cambiar el idioma.
- Traducción de etiquetas derivadas de respuestas del backend mediante funciones de presentación, sin alterar valores, códigos ni nombres técnicos de las fuentes.
- Versiones inglesas paralelas de los documentos Markdown de `tesis/`, sus README/planes relacionados y la documentación pública raíz.
- Regeneración de los artefactos Word/PDF de la tesis cuando el flujo existente lo permita; los archivos fuente serán la referencia editable.

Quedan fuera de la traducción los datos crudos, nombres originales de archivos de fuentes oficiales, identificadores de API, código interno no visible y valores provenientes directamente de fuentes oficiales cuando traducirlos pueda cambiar su significado.

## Arquitectura de la aplicación

Se añadirá un módulo de traducciones con dos catálogos (`es` y `en`) y un contexto/hook `useLanguage`. Los componentes consumirán una función `t(key, fallback)` o equivalentes tipados por convención. Los textos dinámicos usarán interpolación con variables, por ejemplo año, porcentaje o nombre de provincia.

El selector vivirá en `Layout`, será accesible por teclado y tendrá etiquetas explícitas. La elección se inicializará desde `localStorage` y caerá en español si el valor no es válido. Un efecto del proveedor actualizará el atributo `lang` del elemento raíz.

Para no duplicar lógica de visualización, se conservarán las rutas y componentes actuales. Se sustituirán únicamente cadenas visibles y etiquetas de datos construidas en el frontend. Los textos libres del backend se mostrarán mediante un mapa de traducción cuando exista una clave estable; si no existe, se usará el texto original como fallback visible y se documentará para completar la cobertura.

## Arquitectura de documentos

Se conservarán los archivos españoles actuales y se crearán versiones inglesas con nombres paralelos y sufijo `-en`, manteniendo la misma numeración y estructura. Las traducciones cubrirán portada, introducción, problema, marco teórico, metodología, resultados, discusión, propuesta, conclusiones, referencias y anexos cuando el contenido sea textual.

Los README, PRODUCT y planes destinados a lectores también tendrán una versión inglesa. Los documentos generados se volverán a producir a partir de los fuentes traducidos, evitando editar manualmente los binarios como única fuente.

## Pruebas y validación

- Pruebas unitarias del catálogo: claves principales presentes en ambos idiomas e interpolaciones sin errores.
- Prueba del contexto: cambio de idioma, persistencia y actualización de `lang`.
- Prueba de compilación y lint del frontend.
- Búsqueda automatizada de cadenas visibles españolas restantes en la vista inglesa.
- Revisión de paridad estructural entre documentos españoles e ingleses: mismos capítulos, secciones, figuras, tablas y referencias.
- Revisión visual de la aplicación en ambos idiomas para detectar desbordes por textos más largos.

## Criterios de aceptación

1. El usuario puede cambiar entre español e inglés desde cualquier ruta de la aplicación.
2. Al recargar, se conserva el idioma elegido.
3. No quedan controles, títulos, mensajes ni leyendas principales en español cuando está seleccionado inglés.
4. La aplicación compila y pasa lint.
5. Existe una versión inglesa correspondiente para cada documento textual principal de la tesis y la documentación pública.
6. Las versiones española e inglesa conservan la misma estructura académica y referencias.

