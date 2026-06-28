# Anexos

> Instrumentos, tablas extensas, evidencias y código si el reglamento lo pide. Cada anexo
> se referencia en el cuerpo del texto (p. ej. "ver Anexo A").

- **Anexo A — Diccionario de variables.** Ver `data/metadata/diccionario_variables.md`.
- **Anexo B — Proceso de recolección de datos y logs de reproducibilidad.** Ver
  `data/metadata/PROCESO_RECOLECCION.md` y `data/logs/`.
- **Anexo C — Proceso de limpieza y transformación.** Ver `data/metadata/PROCESO_LIMPIEZA.md`.
- **Anexo D — Metodología del módulo de proyecciones.** Ver `data/metadata/METODOLOGIA_PREDICCION.md`.
- **Anexo E — Arquitectura del sistema de analítica.** Ver `data/metadata/ARQUITECTURA.md`.
- **Anexo F — Tablas extensas de resultados.** Ver la Tabla F1 a continuación. Fuente
  reproducible: `data/processed/inec_tic_provincias.csv` y endpoint
  `GET /api/analisis/brecha-provincia`.
- **Anexo G — Capturas del dashboard.** Figuras de las páginas del sistema (Dashboard,
  Brechas, Correlaciones, Tendencias, Proyecciones y Provincias), generadas desde la interfaz
  en ejecución (`frontend`). Estas capturas sustentan las Figuras 1–3 del Capítulo IV.
  [INSERTAR: imágenes exportadas del tablero en ejecución.]

---

## Anexo F — Acceso a internet en el hogar por provincia (2025)

> **Tabla F1.** *Ranking completo de las 24 provincias por acceso a internet en el hogar,
> con desagregación urbano-rural (julio de 2025).*

| # | Provincia | Total (%) | Urbana (%) | Rural (%) | Brecha U-R (pp) |
|---|---|---|---|---|---|
| 1 | Azuay | 86,3 | 91,0 | 79,5 | 11,5 |
| 2 | Pichincha | 84,7 | 85,7 | 76,5 | 9,2 |
| 3 | Sucumbíos | 79,8 | 87,1 | 69,8 | 17,3 |
| 4 | Manabí | 78,7 | 79,6 | 77,5 | 2,1 |
| 5 | Zamora Chinchipe | 78,7 | 81,2 | 75,5 | 5,7 |
| 6 | El Oro | 78,1 | 79,7 | 70,0 | 9,7 |
| 7 | Cañar | 76,6 | 77,1 | 76,2 | 0,9 |
| 8 | Tungurahua | 73,3 | 72,3 | 73,7 | −1,4 |
| 9 | Carchi | 73,3 | 80,4 | 66,5 | 13,9 |
| 10 | Loja | 71,0 | 78,8 | 53,5 | 25,2 |
| 11 | Santo Domingo de los Tsáchilas | 70,2 | 70,2 | 69,6 | 0,6 |
| 12 | Santa Elena | 69,6 | 70,8 | 57,0 | 13,8 |
| 13 | Guayas | 68,2 | 71,1 | 52,9 | 18,1 |
| 14 | Chimborazo | 67,3 | 86,6 | 47,4 | 39,2 |
| 15 | Imbabura | 66,8 | 78,9 | 48,5 | 30,4 |
| 16 | Galápagos | 66,1 | 72,9 | 60,3 | 12,6 |
| 17 | Bolívar | 64,2 | 83,5 | 51,2 | 32,3 |
| 18 | Cotopaxi | 63,7 | 79,3 | 54,9 | 24,4 |
| 19 | Los Ríos | 63,4 | 66,6 | 57,2 | 9,3 |
| 20 | Orellana | 62,8 | 73,5 | 44,2 | 29,4 |
| 21 | Esmeraldas | 62,6 | 67,0 | 55,2 | 11,9 |
| 22 | Morona Santiago | 61,8 | 90,5 | 52,8 | 37,6 |
| 23 | Napo | 55,4 | 76,3 | 48,5 | 27,8 |
| 24 | Pastaza | 20,3 | 71,9 | 15,6 | 56,3 |
| — | **Nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de los microdatos ENEMDU-TIC de julio
de 2025 (INEC, 2025), aplicando el factor de expansión (`fexp`). La muestra del módulo
comprende 8.607 hogares. Las estimaciones del corte rural en provincias con submuestras
reducidas conllevan mayor margen de error.
