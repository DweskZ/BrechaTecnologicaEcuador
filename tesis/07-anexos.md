# Anexos

- **Anexo A — Diccionario de variables.** Ver `data/metadata/diccionario_variables.md`.
- **Anexo B — Proceso de recolección de datos y logs de reproducibilidad.** Ver
  `data/metadata/PROCESO_RECOLECCION.md` y `data/logs/`.
- **Anexo C — Proceso de limpieza y transformación.** Ver `data/metadata/PROCESO_LIMPIEZA.md`.
- **Anexo D — Metodología de los módulos de proyección y de aprendizaje automático.** Ver
  `data/metadata/METODOLOGIA_PREDICCION.md` y `data/metadata/METODOLOGIA_ML.md`.
- **Anexo E — Arquitectura del sistema de analítica.** Ver `data/metadata/ARQUITECTURA.md`.
- **Anexo F — Tablas extensas de resultados.** Ver la Tabla F1 a continuación. Fuente
  reproducible: `data/processed/inec_tic_provincias.csv` y endpoint
  `GET /api/analisis/brecha-provincia`.
- **Anexo G — Capturas del dashboard.** Figuras de las 7 páginas analíticas del sistema en
  ejecución (`frontend`, backend en `http://127.0.0.1:8000`), capturadas el 2 y el 5 de julio
  de 2026. Estas capturas sustentan las Figuras 2 a 10 del Capítulo IV y muestran los mismos
  valores citados en el cuerpo del documento (p. ej. r = 0,927 en Correlaciones; R² = 0,862 en
  Proyecciones; AUC = 0,795 en Modelo IA).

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
| 24 | Pastaza (estimación inestable) | 20,3 | 71,9 | 15,6 | 56,3 |
| — | **Nacional** | **71,3** | **76,6** | **58,7** | **17,9** |

*Nota.* Elaboración propia a partir de la re-agregación de los microdatos ENEMDU-TIC de julio
de 2025 (INEC, 2025b), aplicando el factor de expansión (`fexp`). La muestra del módulo
comprende 8.607 hogares. Las estimaciones del corte rural en provincias con submuestras
reducidas conllevan mayor margen de error. Se marca como inestable la estimación de Pastaza porque un solo sector censal concentra el 61,6 % de su peso de expansión (umbral: 40 %; §3.4).

---

## Anexo G — Capturas del dashboard en ejecución

> **Figura G1.** *Página Dashboard.* KPIs 2025-2026, evolución de indicadores TIC, brecha
> urbano-rural, quintil 1 vs quintil 5 y contexto regional.

![Anexo G1. Página Dashboard](figuras/anexo_g/dashboard.png)

> **Figura G2.** *Página Brechas.* Comparación urbano-rural, por quintil de ingreso y por
> etnia para los seis indicadores TIC principales.

![Anexo G2. Página Brechas](figuras/anexo_g/brechas.png)

> **Figura G3.** *Página Correlaciones.* Explorador interactivo de correlación de Pearson y
> Spearman entre pares de variables (PIB per cápita vs. uso de internet: r = 0,927; N = 25).

![Anexo G3. Página Correlaciones](figuras/anexo_g/correlaciones.png)

> **Figura G4.** *Página Tendencias.* Cruce de series temporales: pobreza vs. internet,
> empleo adecuado vs. internet, y pobreza por área geográfica (2007–2025).

![Anexo G4. Página Tendencias](figuras/anexo_g/tendencias.png)

> **Figura G5.** *Página Provincias.* Mapa coroplético del acceso a internet en el hogar por
> provincia (2025), ranking de las 24 provincias, KPIs de mayor/menor acceso y brecha
> territorial, y tabla de detalle urbano-rural por provincia.

![Anexo G5. Página Provincias](figuras/anexo_g/provincias.png)

> **Figura G6.** *Página Proyecciones.* Proyección al 2030 con banda de escenarios,
> metodología y validación por backtesting (MAE/MAPE), horizonte de cierre de la brecha
> urbano-rural, modelo explicativo de regresión múltiple (R² = 0,862) y validación externa
> contra el World Economic Outlook del FMI y las metas de conectividad 2030 de la UIT/ONU.

![Anexo G6. Página Proyecciones](figuras/anexo_g/proyecciones.png)

> **Figura G7.** *Página Modelo IA.* Modelo predictivo del acceso a internet del hogar
> (regresión logística y Random Forest sobre microdatos ENEMDU-TIC): métricas de desempeño
> (AUC, exactitud, precisión, sensibilidad, F1), determinantes e importancias de variables,
> matrices de confusión, evolución de los determinantes 2022–2025 y mapa de los perfiles
> territoriales identificados por K-means. El simulador de hogar se describe a continuación.

![Anexo G7. Página Modelo IA](figuras/anexo_g/modelo_ia.png)

*Simulador de hogar (página Modelo IA).* La misma página incluye un simulador que, para un hogar
hipotético, devuelve la probabilidad de acceso a internet según la regresión logística de la ola
2025 y la compara con la línea base nacional (71,4 %). Se alimenta de los *endpoints*
`GET /api/ml/simulador/config` y `POST /api/ml/simular`; recorta las entradas numéricas al rango
observado, ofrece perfiles predefinidos derivados de los datos (que omiten las provincias
inestables) y declara en la interfaz que el resultado es asociativo y no causal. Su diseño se
describe en §3.8.1. No se incluye captura propia del simulador en este anexo.

*Nota.* Elaboración propia. Capturas generadas con el sistema en ejecución (backend FastAPI
en `http://127.0.0.1:8000`, frontend React) el 2 y el 5 de julio de 2026; reproducibles
siguiendo las instrucciones de `README.md`.
