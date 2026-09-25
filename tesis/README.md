# Tesis — Estructura y guía maestra

**Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

**Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
**Modalidad:** Trabajo de Integración Curricular — Proyecto Integrador
**Autores:** Luis Emilio Figueroa Arteaga y Carlos Chile Silva

> Esta carpeta contiene el documento de tesis redactado capítulo a capítulo en
> Markdown (formato pregrado ULEAM, español, APA 7). Es el **documento académico**
> que sustenta y defiende el sistema de analítica desarrollado en este repositorio.

## Estado de cada capítulo

| Archivo | Sección | Estado |
|---|---|---|
| `00-portada-preliminares.md` | Portada, resumen, abstract, índices | 🟢 Resumen/abstract/índices listos (faltan datos administrativos) |
| `01-introduccion.md` | Introducción | 🟢 Redactada |
| `02-capitulo1-problema.md` | Cap. I — El problema (objetivos e hipótesis **definidos**) | 🟢 Completo |
| `03-capitulo2-marco-teorico.md` | Cap. II — Marco teórico / estado del arte | 🟢 Redactado con literatura verificada |
| `04-capitulo3-metodologia.md` | Cap. III — Metodología (incluye ML y validación externa) | 🟢 Completo |
| `05-capitulo4-resultados.md` | Cap. IV — Resultados (incluye §4.5 ML y §4.6 clustering) | 🟢 Completo con datos reales |
| `06-marco-propositivo.md` | Cap. V — Marco Propositivo (producto/sistema) | 🟢 Redactado |
| `06-capitulo5-discusion.md` | Cap. VI — Discusión | 🟢 Redactada |
| `07-conclusiones-recomendaciones.md` | Conclusiones y recomendaciones | 🟢 Redactadas |
| `08-referencias.md` | Referencias con estructura APA 7 | Auditoría documentada en `AUDITORIA-APA-7.md` |
| `09-anexos.md` | Anexos | 🟢 Anexo F con datos; Anexo G con 7 capturas |
| **`TESIS-COMPLETA.md`** | **Documento consolidado** (todos los capítulos en orden) | 🟢 Generado — ver `consolidar.ps1` |

La versión APA 7 con límite de 70 páginas está en `TESIS-68-PAGINAS.docx` y
`TESIS-68-PAGINAS.pdf` (**68 páginas**, incluidas portada, resumen, tablas,
figuras y referencias). Su texto editable es `TESIS-APA7-70.md`. El generador
de Word usa esta versión por defecto; `TESIS_APA70=0` permite generar el texto
extenso, y `TESIS_APA70=0` junto con `TESIS_COMPACTO=0` produce su formato amplio.
Los anexos y capturas de la versión extensa se mantienen por separado en el repositorio.
El resultado de las comprobaciones y los pendientes de entrega se documentan en
`REVISION-ENTREGA.md`.

Leyenda: 🟢 listo para refinar · 🟡 estructura puesta, falta contenido/datos · 🔴 por hacer.

### Documento consolidado

Para entregar o imprimir en un solo archivo, use **`TESIS-COMPLETA.md`**. Tras editar cualquier
capítulo individual, regenérelo con:

```powershell
cd tesis
.\consolidar.ps1
```

Para exportar a Word (si tiene [Pandoc](https://pandoc.org/) instalado):

```powershell
pandoc TESIS-COMPLETA.md -o TESIS-COMPLETA.docx
```

> **Estado general (sep-2026):** documento redactado de extremo a extremo con datos reales y
> referencias verificadas, ampliado con un módulo de aprendizaje automático (§4.5 modelo de
> acceso a nivel de hogar, §4.6 tipología territorial por K-means) y validación externa de las
> proyecciones (§4.4.3, FMI y metas UIT). Pendientes externos (solo aportables por el
> estudiantes / la institución): nombre del tutor, cédulas, fechas, integración del tribunal,
> firmas y confirmación de los formatos oficiales de certificación ULEAM. La facultad, carrera,
> título profesional y ciudad ya constan en la portada.

## Reglas de trabajo (no negociables)

1. **Ningún dato empírico inventado.** Toda cifra de resultados sale de los datasets
   reales en `data/processed/` o de los endpoints de la API. Donde falte el dato exacto,
   queda un marcador `[INSERTAR DATO: ...]` o `[PENDIENTE: ...]`.
2. **Ninguna referencia fabricada.** El marco teórico se construye con literatura
   verificada (delegar a `deep-research` / `/ars-lit-review`). Solo se cita lo leído.
3. **Trazabilidad objetivo → resultado → conclusión** (ver matriz abajo).
4. **Correlación ≠ causalidad.** Usar "se asocia con", "coincide con".

## Matriz de trazabilidad (columna vertebral de la tesis)

| Objetivo específico | Dimensión | Análisis del sistema | Endpoint / dato | Resultados (§) | Conclusión |
|---|---|---|---|---|---|
| **OE1** Caracterizar la evolución histórica del acceso TIC e identificar tendencias y la trayectoria de la brecha urbano-rural | Pasado | Tendencias (CAGR, pendiente, R²), evolución de la brecha | `GET /api/analisis/tendencias`; `inec_tic_series.csv`, `banco_mundial_indicadores.csv` | §4.1 | C1 |
| **OE2** Diagnosticar la brecha digital actual y su asociación con factores socioeconómicos, desagregada y con contexto regional | Presente | Brechas por quintil/etnia/área, perfil de exclusión, comparación regional | `/api/analisis/brecha-quintil`, `/brecha-etnia`, `/brecha-urbano-rural`, `/perfil-brecha`, `/banco-mundial/comparacion-regional`; `inec_tic_porcentajes_2025.csv` | §4.2 | C2 |
| **OE3** Determinar la relación estadística entre factores socioeconómicos y acceso a internet | Relación / explicativo | Correlaciones (Pearson/Spearman) + regresión múltiple OLS; modelo predictivo a nivel de hogar (logística + Random Forest) | `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`, `/analisis/regresion-multiple`, `/ml/modelo-acceso`, `/ml/evolucion-determinantes` | §4.3, §4.5 | C3 |
| **OE4** Proyectar la evolución futura del acceso tecnológico y estimar el cierre de la brecha urbano-rural por escenarios | Futuro | OLS, Holt, ARIMA y media móvil con backtesting, escenarios, cierre de brecha, validación externa (FMI/UIT) | `/api/prediccion/{serie}`, `/prediccion/cierre-brecha`, `/prediccion/validacion-externa` | §4.4 | C4 |
| **OE2** (profundización territorial) Tipología de perfiles provinciales de la brecha | Presente | Agrupamiento K-means de las 24 provincias | `/api/ml/clustering-provincias` | §4.6 | C2 |

## Fuentes de verdad para datos y método

- `data/metadata/FUENTES.md` — origen, licencia y justificación de cada fuente.
- `data/metadata/diccionario_variables.md` — definiciones operativas de cada variable.
- `data/metadata/PROCESO_RECOLECCION.md` y `PROCESO_LIMPIEZA.md` — método de obtención y limpieza.
- `data/metadata/METODOLOGIA_PREDICCION.md` — método estadístico del módulo de proyecciones.
- `data/metadata/METODOLOGIA_ML.md` — método del módulo de aprendizaje automático (§4.5, §4.6).
- `data/processed/*.csv` — datos limpios que producen las cifras de resultados.



