# Tesis — Estructura y guía maestra

**Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

**Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
**Modalidad:** Trabajo de Integración Curricular — Proyecto Integrador
**Autor:** Luis Emilio Figueroa Arteaga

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
| `04-capitulo3-metodologia.md` | Cap. III — Metodología | 🟢 Completo |
| `05-capitulo4-resultados.md` | Cap. IV — Resultados | 🟢 Completo con datos reales |
| `06-capitulo5-discusion.md` | Cap. V — Discusión | 🟢 Redactada |
| `07-conclusiones-recomendaciones.md` | Conclusiones y recomendaciones | 🟢 Redactadas |
| `08-referencias.md` | Referencias (APA 7) | 🟢 Acumulada y verificada |
| `09-anexos.md` | Anexos | 🟢 Anexo F con datos; Anexo G pendiente de capturas |
| **`TESIS-COMPLETA.md`** | **Documento consolidado** (todos los capítulos en orden) | 🟢 Generado — ver `consolidar.ps1` |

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

> **Estado general (jun-2026):** documento redactado de extremo a extremo con datos reales y
> referencias verificadas. Pendientes externos (solo aportables por el estudiante / la
> institución): datos administrativos de portada (facultad, carrera, título, tutor, ciudad),
> formatos oficiales de certificación ULEAM y capturas del dashboard (Anexo G).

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
| **OE3** Determinar la relación estadística entre factores socioeconómicos y acceso a internet | Relación / explicativo | Correlaciones (Pearson/Spearman) + regresión múltiple OLS | `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`, `/analisis/regresion-multiple` | §4.3 | C3 |
| **OE4** Proyectar la evolución futura del acceso tecnológico y estimar el cierre de la brecha urbano-rural por escenarios | Futuro | Holt + OLS con backtesting, escenarios, cierre de brecha | `/api/prediccion/{serie}`, `/prediccion/cierre-brecha` | §4.4 | C4 |

## Fuentes de verdad para datos y método

- `data/metadata/FUENTES.md` — origen, licencia y justificación de cada fuente.
- `data/metadata/diccionario_variables.md` — definiciones operativas de cada variable.
- `data/metadata/PROCESO_RECOLECCION.md` y `PROCESO_LIMPIEZA.md` — método de obtención y limpieza.
- `data/metadata/METODOLOGIA_PREDICCION.md` — método estadístico del módulo de proyecciones.
- `data/processed/*.csv` — datos limpios que producen las cifras de resultados.
