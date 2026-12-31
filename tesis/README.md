# Tesis — Estructura y guía maestra

**Título:** Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador

**Institución:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
**Modalidad:** Trabajo de Integración Curricular — Proyecto Integrador
**Autores:** Luis Emilio Figueroa Arteaga y Carlos Chile Silva

> Esta carpeta contiene el documento de tesis redactado capítulo a capítulo en
> Markdown (formato pregrado ULEAM, español, APA 7). Es el **documento académico**
> que sustenta y defiende el sistema de analítica desarrollado en este repositorio.

## Estructura (cinco capítulos)

El documento sigue la estructura de cinco capítulos requerida por el tribunal: la introducción se
fusiona con el planteamiento del problema (Cap. I), la metodología y el marco propositivo se
integran en la propuesta (Cap. III), y la discusión deja de ser un capítulo independiente —se
integra en el Cap. IV y sus limitaciones pasan al Cap. V—.

| Archivo | Sección | Estado |
|---|---|---|
| `00-portada-preliminares.md` | Portada, resumen, abstract, índices | 🟢 Resumen/abstract/índices listos (faltan datos administrativos) |
| `01-capitulo1-introduccion-problema.md` | Cap. I — Introducción y planteamiento del problema (objetivos e hipótesis **definidos**) | 🟢 Completo |
| `02-capitulo2-marco-teorico.md` | Cap. II — Marco teórico / estado del arte | 🟢 Redactado con literatura verificada (incluye literatura IEEE en §2.2) |
| `03-capitulo3-propuesta.md` | Cap. III — Propuesta: diseño metodológico (§3.1–§3.7) y sistema de analítica (§3.8–§3.12) | 🟢 Completo, con el diagrama de arquitectura (§3.10, Figura 1) |
| `04-capitulo4-resultados.md` | Cap. IV — Resultados y discusión (§4.5 ML, §4.6 clustering, §4.9 discusión) | 🟢 Completo con datos reales |
| `05-capitulo5-conclusiones.md` | Cap. V — Conclusiones, limitaciones, recomendaciones y líneas futuras | 🟢 Redactado |
| `06-referencias.md` | Referencias con estructura APA 7 | 🟢 Referencias verificadas contra sus fuentes |
| `07-anexos.md` | Anexos | 🟢 Anexo F con datos; Anexo G con 7 capturas |
| **`TESIS-ESTUDIANTES-SOFTWARE.md`** | **Tesis de estudiantes; cuerpo alineado a la izquierda y sección Referencias** | 🟢 Versión conservada |
| **`TESIS-ESTUDIANTES-JUSTIFICADA-BIBLIOGRAFIA.md`** | **Copia con cuerpo justificado y sección Bibliografía** | 🟢 Versión conservada |

Leyenda: 🟢 listo para refinar · 🟡 estructura puesta, falta contenido/datos · 🔴 por hacer.

> **Figura 1 (diagrama de la propuesta).** El Cap. III (§3.10) y la versión de entrega incrustan
> `figuras/figura1_propuesta.png`, que encadena los cinco bloques de la arquitectura: *pipeline* de
> datos → Holt (método central), OLS y ARIMA (contrastes, en paralelo) → validación MAE/MAPE →
> proyección y escenarios → API y tablero. Se regenera con
> `python data/scripts/generar_figura_propuesta.py` y su fuente editable en Mermaid es
> `figuras/figura1_propuesta.mmd`; ambas deben actualizarse juntas. Las figuras restantes
> (tendencias, brechas, pronóstico, ROC, determinantes y mapa de perfiles) son salidas analíticas
> del sistema y no sustituyen ese diagrama.

### Entregables vigentes

| Archivo | Para qué sirve |
|---|---|
| **`entrega-final/Tesis-31-ES.docx` / `.pdf`** | Versión 31 de la tesis, la más reciente |
| **`TESIS-ESTUDIANTES-SOFTWARE.docx` / `.pdf`** | Tesis de estudiantes, con sección Referencias |
| **`TESIS-ESTUDIANTES-JUSTIFICADA-BIBLIOGRAFIA.docx` / `.pdf`** | Tesis de estudiantes con cuerpo justificado y sección Bibliografía |
| `revisiones/CAMBIOS-PARA-TUTOR.md` / `.docx` | Resumen de cambios y consultas para el tutor |
| `revisiones/REVISION-RIGUROSA.md` | Informe de revisión verificado (correcciones aplicadas y preguntas del tribunal) |
| `defensa/GUIA-ESTUDIO.md` / `.docx` | Guía para estudiar la tesis capítulo por capítulo |
| `defensa/GUIA-DEFENSA.md` / `.docx` | Plan de presentación, preguntas del tribunal y números clave |
| `versiones-anteriores/` | Versiones previas de la tesis y de la presentación |

### Generar los documentos

**Alineación de la versión de entrega:** el cuerpo y las listas se alinean a la
izquierda, con borde derecho irregular, como establece APA 7. Las referencias
conservan sangría francesa; títulos, tablas y figuras usan sus estilos propios.

```bash
# La versión de estudiantes es la fuente predeterminada.
python tesis/generar_word.py                     # -> tesis/TESIS.docx

# Versión extensa a partir de los capítulos sueltos.
TESIS_APA70=0 TESIS_COMPACTO=0 python tesis/generar_word.py
```

El índice general se inserta como campo TOC nativo: Word lo rellena al abrir el documento. Para
obtener un PDF con el índice ya calculado sin pasar por Word, use el exportador por LibreOffice:

```bash
python tesis/exportar_pdf.py tesis/TESIS-ESTUDIANTES-SOFTWARE.docx tesis/TESIS-ESTUDIANTES-SOFTWARE.pdf
```

Las figuras del Capítulo IV se regeneran desde la API en ejecución con
`python data/scripts/generar_figuras_tesis.py`. La Figura 1 del Capítulo III (diagrama de la
propuesta) no depende de la API y se regenera con
`python data/scripts/generar_figura_propuesta.py`.

El resultado de la última revisión y los pendientes se documentan en `revisiones/REVISION-RIGUROSA.md` y
`revisiones/CAMBIOS-PARA-TUTOR.md`.

> **Estado general (nov-2026):** documento redactado de extremo a extremo con datos reales y
> referencias verificadas, reorganizado en cinco capítulos, con un módulo de aprendizaje
> automático (§4.5 modelo de acceso a nivel de hogar, §4.6 tipología territorial por K-means) y
> contraste externo de las proyecciones (§4.4.5, FMI y metas UIT). El diagrama de arquitectura de
> §3.10 (Figura 1) ya está incorporado. Pendientes: los datos administrativos que solo puede
> aportar el estudiante o la institución (cédulas, fechas, integración del
> tribunal, firmas y confirmación de los formatos oficiales de certificación ULEAM). La facultad,
> carrera, título profesional y ciudad ya constan en la portada.

## Reglas de trabajo (no negociables)

1. **Ningún dato empírico inventado.** Toda cifra de resultados sale de los datasets
   reales en `data/processed/` o de los endpoints de la API. Donde falte el dato exacto,
   queda un marcador `[INSERTAR DATO: ...]` o `[PENDIENTE: ...]`.
2. **Ninguna referencia fabricada.** El marco teórico se construye con literatura
   verificada. Solo se cita lo leído.
3. **Trazabilidad objetivo → resultado → conclusión** (ver matriz abajo).
4. **Correlación ≠ causalidad.** Usar "se asocia con", "coincide con".

## Matriz de trazabilidad (columna vertebral de la tesis)

| Objetivo específico | Dimensión | Análisis del sistema | Endpoint / dato | Resultados (§) | Conclusión |
|---|---|---|---|---|---|
| **OE1** Caracterizar la evolución histórica del acceso TIC e identificar tendencias y la trayectoria de la brecha urbano-rural | Pasado | Tendencias (CAGR, pendiente, R²), evolución de la brecha | `GET /api/analisis/tendencias`; `inec_tic_series.csv`, `banco_mundial_indicadores.csv` | §4.1 | C1 |
| **OE2** Diagnosticar la brecha digital actual y su asociación con factores socioeconómicos, desagregada y con contexto regional | Presente | Brechas por quintil/etnia/área, perfil de exclusión, comparación regional | `/api/analisis/brecha-quintil`, `/brecha-etnia`, `/brecha-urbano-rural`, `/perfil-brecha`, `/banco-mundial/comparacion-regional`; `inec_tic_porcentajes_2025.csv` | §4.2 | C2 |
| **OE3** Determinar la relación estadística entre factores socioeconómicos y acceso a internet | Relación / explicativo | Correlaciones (Pearson/Spearman) + regresión múltiple OLS; modelo predictivo a nivel de hogar (logística + Random Forest) | `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`, `/analisis/regresion-multiple`, `/ml/modelo-acceso`, `/ml/evolucion-determinantes` | §4.3, §4.5 | C3 |
| **OE4** Proyectar la evolución futura del acceso tecnológico y estimar el cierre de la brecha urbano-rural por escenarios | Futuro | Holt como método central, con OLS y ARIMA de contraste (media móvil como referencia mínima); backtesting MAE/MAPE, escenarios, cierre de brecha, contraste externo (FMI/UIT) | `/api/prediccion/{serie}`, `/prediccion/cierre-brecha`, `/prediccion/validacion-externa` | §4.4 | C4 |
| **OE2** (profundización territorial) Tipología de perfiles provinciales de la brecha | Presente | Agrupamiento K-means de las 24 provincias | `/api/ml/clustering-provincias` | §4.6 | C2 |

## Fuentes de verdad para datos y método

- `data/metadata/FUENTES.md` — origen, licencia y justificación de cada fuente.
- `data/metadata/diccionario_variables.md` — definiciones operativas de cada variable.
- `data/metadata/PROCESO_RECOLECCION.md` y `PROCESO_LIMPIEZA.md` — método de obtención y limpieza.
- `data/metadata/METODOLOGIA_PREDICCION.md` — método estadístico del módulo de proyecciones.
- `data/metadata/METODOLOGIA_ML.md` — método del módulo de aprendizaje automático (§4.5, §4.6).
- `data/processed/*.csv` — datos limpios que producen las cifras de resultados.



