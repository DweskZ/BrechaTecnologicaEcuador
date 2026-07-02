# Plan de redacción y cierre de la tesis

> ⚠️ **Histórico (junio de 2026).** El diagnóstico de la sección 1 quedó desactualizado: los
> capítulos ya están redactados con datos reales. El plan vigente de mejoras y cierre está en
> [`PLAN-MEJORAS.md`](PLAN-MEJORAS.md) (revisión del 1 de julio de 2026).

> **Título:** *Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos tecnológicos en el Ecuador.*
> **Alcance de este plan:** completar el **documento académico** (carpeta `tesis/`). El **sistema** (backend FastAPI + frontend React + datos procesados) ya está construido y es la fuente empírica; su plan de desarrollo está en la raíz (`PLAN.md`) y está prácticamente cumplido.

Este documento es distinto de `../PLAN.md` (que planifica el *software*). Aquí se planifica **qué falta escribir y verificar en la tesis y en qué orden**.

---

## 1. Diagnóstico del estado actual

El andamiaje de la tesis está completo: existen los 10 archivos del documento, con objetivos, hipótesis, metodología y matriz de trazabilidad ya definidos y coherentes. El problema no es de estructura sino de **contenido**: la mayor parte del cuerpo son esqueletos con marcadores `[INSERTAR DATO]` (cifras pendientes) y `[PENDIENTE]` (texto pendiente).

| Capítulo | Archivo | Estado real | Qué bloquea su cierre |
|---|---|---|---|
| Preliminares | `00-portada-preliminares.md` | 🔴 Plantilla | Datos administrativos (facultad, carrera, tutor, ciudad) + redactar resumen/abstract **al final** |
| Introducción | `01-introduccion.md` | 🟡 Esqueleto en viñetas | Convertir el guion en prosa; insertar 2–3 cifras ancla |
| Cap. I — Problema | `02-capitulo1-problema.md` | 🟢 Base sólida | Solo faltan 2 cifras de dimensión del problema |
| Cap. II — Marco teórico | `03-capitulo2-marco-teorico.md` | 🔴 **Vacío crítico** | Antecedentes (int./reg./nac.) y bases teóricas: requiere **investigación bibliográfica verificada** |
| Cap. III — Metodología | `04-capitulo3-metodologia.md` | 🟢 Casi listo | 1 dato (tamaño muestral ENEMDU) + ajuste fino de rangos |
| Cap. IV — Resultados | `05-capitulo4-resultados.md` | 🟡 Estructura + marcadores | **Todas las cifras**: extraer de la API / CSV reales |
| Cap. V — Discusión | `06-capitulo5-discusion.md` | 🟡 Esqueleto | Depende de Cap. IV (cifras) y Cap. II (literatura) |
| Conclusiones | `07-conclusiones-recomendaciones.md` | 🟡 Esqueleto | Depende de Cap. IV |
| Referencias | `08-referencias.md` | 🟡 11 fuentes base | Acumular las del marco teórico a medida que se verifiquen |
| Anexos | `09-anexos.md` | 🟡 Mayoría enlazada | Faltan Anexo F (tablas) y G (capturas del dashboard) |

**Conclusión del diagnóstico:** hay **dos cuellos de botella** que desbloquean todo lo demás:
1. **Cap. IV (Resultados)** — la base empírica. Los datos *existen* y son ricos; solo hay que correr los análisis y volcar las cifras.
2. **Cap. II (Marco teórico)** — la base conceptual. Requiere búsqueda bibliográfica real (no inventar referencias).

Todo lo demás (discusión, conclusiones, resumen, introducción en prosa) **se deriva** de esos dos.

---

## 2. Lo que SÍ está resuelto (no rehacer)

- Sistema funcional: `AnalysisService` y `ForecastService` con endpoints para tendencias, brechas (quintil/etnia/área), matriz de correlaciones, perfil de exclusión, comparación regional, regresión múltiple OLS y proyecciones (Holt + lineal, cierre de brecha). Ver `backend/presentation/api.py`.
- Datos reales y completos en `data/processed/` (INEC TIC 2014–2025, empleo, pobreza; Banco Mundial; comparación regional).
- Metadatos de respaldo metodológico en `data/metadata/` (fuentes, recolección, limpieza, diccionario, metodología de predicción, arquitectura) → ya enlazados como Anexos A–E.
- Objetivos, hipótesis, variables, delimitación y matriz de trazabilidad (OE→§4.x→C) coherentes.

---

## 3. Lo que falta y hay que complementar

### 3.1 Investigación bibliográfica (alimenta Cap. II y Referencias) — *prioridad alta*
- Antecedentes **internacionales** (4–6): determinantes socioeconómicos de la brecha digital; estudios de correlación/regresión ingreso–acceso TIC.
- Antecedentes **regionales** (3–5): CEPAL y banda ancha / desigualdad digital en América Latina.
- Antecedentes **nacionales** (3–5): tesis y diagnósticos sobre brecha digital en Ecuador (repositorios universitarios, diagnóstico de economía digital del Banco Mundial).
- Bases teóricas con cita verificada: definiciones y niveles de brecha digital; cada determinante (ingreso, pobreza, empleo, educación, urbanización); fundamento de las técnicas analíticas.
- (Opcional) Marco legal: Ley Orgánica de Telecomunicaciones, agenda/plan digital del Ecuador.
- **Regla:** usar `deep-research` y/o `/ars-lit-review` y citar **solo** lo verificado. Toda fuente nueva va a `08-referencias.md` en APA 7.

### 3.2 Extracción de resultados reales (alimenta Cap. IV) — *prioridad alta*
Levantar el backend y consultar los endpoints (o calcular directamente desde los CSV) para reemplazar cada `[INSERTAR DATO]`:

| Sección | Necesita | Endpoint / fuente |
|---|---|---|
| §4.1 Tendencias | CAGR, pendiente pp/año, R² del uso de internet; trayectoria de la brecha urbano-rural; año de mayor cambio | `GET /api/analisis/tendencias`; `inec_tic_series.csv`, `banco_mundial_indicadores.csv` |
| §4.2 Diagnóstico | Acceso por quintil (Q1 vs Q5), área, sexo, etnia, educación; perfil del excluido; posición regional | `/analisis/brecha-quintil`, `/brecha-etnia`, `/brecha-urbano-rural`, `/perfil-brecha`, `/banco-mundial/comparacion-regional`; `inec_tic_porcentajes_2025.csv` |
| §4.3 Relación | r de Pearson/Spearman y p; coeficientes, p-values y R² de la regresión múltiple; contraste de H0 | `/analisis/matriz-correlaciones`, `/analisis/correlacion`, `/analisis/regresion-multiple` |
| §4.4 Proyección | Proyección a 2030 por escenarios + MAE/MAPE del backtesting; año de cierre de la brecha (pendiente, R², p) | `/api/prediccion/{serie}`, `/api/prediccion/cierre-brecha` |

> **Verificación rápida de que los datos sostienen la narrativa** (ya visibles en `inec_tic_series.csv`): el uso de internet (Total) pasó de **45,6 % (2014)** a **80,1 % (2025)**; la brecha urbano-rural en uso de internet se redujo de **21,0 pp (2014: 52,3 urbano vs 31,3 rural)** a **16,8 pp (2025: 85,3 vs 68,5)**; el analfabetismo digital cayó de **14,4 %** a **2,1 %**. Estas cifras deben **recalcularse y citarse desde el sistema** en el Cap. IV, no copiarse de aquí.

### 3.3 Datos administrativos del estudiante (Preliminares) — *bloqueante menor*
Facultad, carrera, título profesional, nombre del tutor y ciudad. Los formatos de certificación/declaración son plantillas oficiales de la ULEAM (no se redactan aquí).

### 3.4 Evidencias para Anexos
- **Anexo F:** exportar las tablas extensas de resultados (desde endpoints/CSV).
- **Anexo G:** capturas de las 5 páginas del dashboard (Dashboard, Brechas, Correlaciones, Tendencias, Proyecciones).
- Figuras del Cap. IV (Figura 1: tendencia; Figura 2: brechas; Figura 3: proyección con banda de escenarios).

---

## 4. Orden de ejecución recomendado

El orden respeta las dependencias: primero lo que desbloquea, al final lo que solo se puede escribir cuando todo está cerrado.

| Fase | Tarea | Produce | Depende de |
|---|---|---|---|
| **F1** | Extraer todas las cifras reales del sistema y redactar **Cap. IV (Resultados)** completo, con tablas y figuras | §4.1–§4.4 cerrados; Anexo F | Sistema (ya listo) |
| **F2** | Investigación bibliográfica verificada y redacción de **Cap. II (Marco teórico)** | Cap. II + nuevas referencias | `deep-research` / `/ars-lit-review` |
| **F3** | Redactar **Cap. V (Discusión)** contrastando IV con II | Cap. V | F1 + F2 |
| **F4** | Redactar **Conclusiones y recomendaciones** (C1–C4 + general) | Cap. conclusiones | F1 (+ F3) |
| **F5** | Completar **Cap. I** (2 cifras) y **Cap. III** (tamaño muestral, rangos) | Caps. I y III cerrados | F1 |
| **F6** | Convertir **Introducción** a prosa con cifras ancla | Introducción | F1 |
| **F7** | Redactar **Resumen y Abstract**; completar preliminares | `00-...` cerrado | Todo lo anterior |
| **F8** | **Anexo G** (capturas), figuras, y revisión final de coherencia y APA 7 | Documento consolidado | Todo |

**Ruta crítica:** F1 → F3 → F4 → F7. F2 corre en paralelo a F1 y converge en F3.

---

## 5. Reglas no negociables (heredadas de `README.md`)

1. **Ningún dato empírico inventado.** Toda cifra sale de `data/processed/` o de los endpoints; donde falte, queda marcador.
2. **Ninguna referencia fabricada.** Solo se cita literatura verificada.
3. **Trazabilidad** objetivo → resultado → conclusión (matriz del `README.md`).
4. **Correlación ≠ causalidad:** usar "se asocia con", "coincide con".
5. Español académico, tercera persona/impersonal, APA 7.

---

## 6. Criterios de "terminado" (checklist de cierre)

- [x] Cap. IV sin ningún `[INSERTAR DATO]`; cada cifra trazable a un endpoint/CSV.
- [x] Cap. II con antecedentes en los 3 niveles y bases teóricas, todo con cita verificada.
- [x] Cada OE (1–4) tiene resultado (§4.x), discusión (§5.1) y conclusión (C1–C4).
- [x] H0 contrastada explícitamente en §4.3 con su valor *p*.
- [x] Resumen y Abstract sin cifras que no aparezcan en el cuerpo.
- [x] `08-referencias.md` contiene **todo** lo citado y **solo** lo citado, en orden alfabético y APA 7.
- [x] Anexo F incorporado (Tabla F1); figuras 1–3 referenciadas. Anexo G: pendiente de capturas del dashboard en ejecución.
- [ ] Datos administrativos de portada completos (facultad, carrera, título, tutor, ciudad) — los aporta el estudiante.
- [x] Lectura final de coherencia y estilo.

---

### Próximo paso sugerido
Empezar por **F1**: levantar el backend (`uvicorn main:app --reload` desde `backend/`) o calcular desde los CSV, extraer las cifras de §4.1–§4.4 y redactar el Capítulo IV. Es la pieza que desbloquea la discusión, las conclusiones y el resumen.
