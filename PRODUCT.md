# Product

## Register

product

## Users

- **Autor de la tesis** (estudiante de Ingeniería en Software, ULEAM): explora los datos, extrae cifras para el documento, genera capturas para los anexos.
- **Tribunal de defensa** (docentes ULEAM): ve el dashboard en vivo durante la defensa, en proyector; también revisa capturas impresas (papel, a veces en escala de grises).
- **Investigadores/funcionarios** (uso posterior): consultan el diagnóstico de brecha digital sin conocer el código.

## Product Purpose

Dashboard analítico de la tesis *"Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador"*. Expone en ocho vistas analíticas (Inicio, Detalles, Brechas, Correlaciones, Tendencias, Provincias, Proyecciones, Modelo IA) y un modo de defensa los resultados del backend FastAPI: tendencias históricas, brechas por quintil/etnia/área/provincia, correlaciones, regresión múltiple, proyecciones con backtesting y un módulo de aprendizaje automático (modelo predictivo del acceso a internet del hogar y tipología territorial por clustering). El éxito = el tribunal entiende cada hallazgo sin explicación verbal, y cada cifra visible coincide con la citada en el documento.

## Brand Personality

Académico, sobrio, confiable. Evoca rigor estadístico (INEC/Banco Mundial), no marketing. La estética debe decir "instrumento de investigación", no "startup SaaS".

## Anti-references

- Dashboards SaaS con gradientes, glassmorphism o hero-metrics decorativos.
- Paletas de series que colapsan en daltonismo o al imprimir en grises (las capturas van a un documento impreso).
- Jerga en inglés en la UI (todo el producto es en español académico).

## Design Principles

1. **La cifra manda**: cada gráfico existe para sostener una cifra del Capítulo IV; la decoración que no ayude a leerla sobra.
2. **Honestidad estadística visible**: significancia, intervalos, advertencias de no-confiabilidad y n muestral se muestran, no se esconden.
3. **Legible proyectado e impreso**: contraste AA, series distinguibles por forma además de color, tamaños que sobreviven a un proyector de aula.
4. **Consistencia entre páginas**: mismo vocabulario de tarjetas, KPIs, tooltips y leyendas en las ocho vistas.
5. **Trazable**: lo que se ve en pantalla debe poder citarse (fuente, año, unidad siempre visibles).

## Accessibility & Inclusion

- WCAG AA como piso (contraste 4.5:1 texto, 3:1 marcas grandes).
- Paleta de gráficos segura para protanopia/deuteranopia; series distinguibles también por estilo de línea/marcador.
- Capturas deben sobrevivir impresión en blanco y negro (documento de tesis).
