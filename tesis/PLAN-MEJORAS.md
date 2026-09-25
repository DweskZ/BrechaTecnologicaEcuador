# Plan de mejoras y cierre — Revisión de alineación (1 de julio de 2026)

> **Archivo histórico.** Los puntos B.4–B.7, la ampliación de capítulos, el VIF, el mapa
> provincial y las URL específicas ya se incorporaron posteriormente. Consultar
> `README.md` para el estado actual. Permanecen por cerrar los datos personales,
> firmas y la validación del formato institucional para la entrega.

> **Actualización (5 de julio de 2026) — ampliación con aprendizaje automático.** A partir de
> la recomendación del tutor ("entrenar un modelo y compararlo con predicciones externas"),
> se ejecutó una ampliación mayor, ya integrada en el sistema y en el documento:
>
> - **Modelo predictivo a nivel de hogar** (§4.5): regresión logística + Random Forest sobre
>   34 766 hogares de los microdatos ENEMDU-TIC 2022–2025 (`build_ml_dataset.py`,
>   `MLService`, endpoints `/api/ml/*`, página *Modelo IA* del dashboard). AUC ≈ 0,80 con
>   variables exclusivamente socioeconómicas.
> - **Tipología territorial K-means** (§4.6): tres perfiles provinciales de brecha digital,
>   con mapa coroplético en el dashboard (D.12 ✔).
> - **Validación externa** (§4.4.3): proyección propia del PIB pc contrastada con el WEO
>   abril-2026 del FMI (`download_fmi_weo.py`) y proyecciones de internet contra las metas
>   UIT/ONU 2030.
> - **Documento**: nuevas Tablas 8–11 y Figuras 4–5 (generadas con matplotlib), Cap. II
>   ampliado con las bases teóricas de ML (Breiman, Hosmer, MacQueen, Rousseeuw, James et
>   al.), Cap. III con el diseño del componente micro, Cap. V y conclusiones actualizados,
>   nueve referencias nuevas verificadas, Anexo G con 7 capturas reales (B.4 ✔, B.5 ✔ para
>   las figuras 4–5) y `data/metadata/METODOLOGIA_ML.md`.
> - Los puntos B.5 (Figuras 1–3), B.6 (`generar_word.py` con imágenes y TOC) y B.7 quedaron
>   resueltos en iteraciones anteriores; los bloqueantes de la sección A siguen en manos del
>   estudiante.

> **Veredicto de la revisión:** el proyecto **sí está bien encaminado** al tema
> *"Analítica de datos sobre factores socioeconómicos y su impacto en el acceso a recursos
> tecnológicos en el Ecuador"*. El sistema (backend FastAPI + dashboard React + datos
> INEC/Banco Mundial) implementa exactamente las cuatro dimensiones del objetivo general
> (pasado, presente, relación, futuro), los 47 tests pasan, y el documento de tesis está
> redactado con cifras reales trazables a los CSV/endpoints y referencias verificadas.
>
> Este plan **sustituye el diagnóstico de `PLAN-REDACCION.md` §1**, que quedó desactualizado
> (describía capítulos como esqueletos; hoy están redactados). Lo que sigue es lo que falta,
> lo que hay que cambiar y lo que conviene mejorar, en orden de prioridad.

---

## Evidencia de alineación (no rehacer)

| Elemento del tema | Dónde está cubierto |
|---|---|
| Factores socioeconómicos (VI) | Pobreza, empleo, ingreso, PIB pc, gasto educación, instrucción (§1.7, §3.5, `inec_pobreza.csv`, `inec_empleo_tasas.csv`, Banco Mundial) |
| Acceso a recursos tecnológicos (VD) | Internet hogar/personas, celular, smartphone, analfabetismo digital, equipamiento (`inec_tic_*.csv`) |
| "Impacto" / relación | Correlaciones Pearson/Spearman, regresión múltiple OLS, contraste de H0 (§4.3; `/analisis/matriz-correlaciones`, `/analisis/regresion-multiple`) |
| "Analítica" | Tendencias (CAGR, regresión), brechas (quintil/etnia/área/provincia), proyecciones Holt + lineal con backtesting (§4.1–§4.4) |
| Trazabilidad académica | OE1–OE4 → §4.1–§4.4 → C1–C4; H0 contrastada con *p*; correlación ≠ causalidad respetado |

---

## A. Bloqueantes que solo puede resolver el estudiante

1. **Datos administrativos de portada** (`00-portada-preliminares.md`): facultad, carrera,
   título profesional, nombre del tutor y ciudad (5 marcadores `[INSERTAR]`).
2. **Formatos institucionales ULEAM**: certificación del tutor, declaración de autoría y
   cesión de derechos (plantillas oficiales con firmas; no se redactan aquí).
3. (Opcional) Dedicatoria y agradecimientos.

## B. Faltantes ejecutables (trabajo pendiente concreto)

4. **Anexo G — capturas del dashboard.** Único `[INSERTAR]` de contenido que queda
   (`09-anexos.md:18`). Levantar backend + frontend y capturar las **6 páginas**
   (Dashboard, Brechas, Correlaciones, Tendencias, **Provincias**, Proyecciones).
   Ojo: `PLAN-REDACCION.md` menciona 5 páginas; son 6 desde que existe `/provincias`.
5. **Figuras 1–3 reales.** Hoy son solo llamadas en texto que remiten al Anexo G. Para el
   documento final deben ser imágenes incrustadas: exportarlas del dashboard o generarlas
   con matplotlib desde `data/processed/` (Figura 1: tendencia + brecha U-R; Figura 2:
   brecha provincial/regional; Figura 3: proyección con banda de escenarios).
6. **`generar_word.py` no inserta imágenes ni genera índice.** Extenderlo para: (a) insertar
   las figuras del punto 5 y las capturas del Anexo G; (b) índice general (campo TOC de Word
   o índice manual con estilos de título, que ya usa); (c) sangría francesa en referencias.
7. **Higiene del repositorio:**
   - `tesis/generar_word.py` está sin commitear → commitear.
   - `tesis/TESIS.docx` es binario regenerable → añadir a `.gitignore` (o versionarlo solo
     si el tutor exige entregas en el repo).
   - **Añadir `python-docx` a `requirements.txt`** (el script lo importa y no está declarado).
   - Regenerar `TESIS-COMPLETA.md` (`consolidar.ps1`) y `TESIS.docx` tras cualquier edición
     de capítulos.

## C. Mejoras de fondo (calidad académica) — lo más importante para la defensa

8. **Extensión insuficiente frente al formato ULEAM.** El cuerpo actual ronda ~36 páginas.
   Comparación contra las extensiones orientativas:

   | Sección | Actual (aprox.) | Orientativo | Acción |
   |---|---|---|---|
   | Introducción | 1,5 págs. | 3–5 | Ampliar contexto y relevancia |
   | Cap. I Problema | 2,7 págs. | 5–8 | Desarrollar planteamiento y justificación |
   | **Cap. II Marco teórico** | **6 págs.** | **12–20** | **Prioridad: ampliar** |
   | Cap. III Metodología | 2 págs. | 6–10 | Detallar pipeline, fórmulas, diseño muestral |
   | Cap. IV Resultados | 11,5 págs. | 12–20 | Casi bien; crece solo con figuras |
   | Cap. V Discusión | 3,5 págs. | 4–8 | Ampliar limitaciones y contrastes |

   - **Cap. II:** sumar 2–3 antecedentes internacionales (p. ej. estudios recientes de
     determinantes con microdatos), 1–2 regionales y 1–2 nacionales (repositorios UTPL,
     ESPOL, PUCE, FLACSO), todos verificados con `deep-research` / `/ars-lit-review`.
     Desarrollar más §2.2 (teoría de recursos y apropiación, niveles de brecha) y §2.3
     (marco legal: Ley Orgánica de Telecomunicaciones, Agenda de Transformación Digital).
   - **Cap. III:** describir el diseño muestral ENEMDU con más detalle, incluir las fórmulas
     (CAGR, Pearson/Spearman, OLS, Holt), un diagrama del pipeline de datos y un ejemplo de
     transformación de limpieza.
9. **Referencias con URL genéricas** — precisarlas antes de la defensa:
   - CEPAL (2024): apunta a `cepal.org/es/publicaciones` (genérico) → URL exacta del informe.
   - World Bank (2024) *Ecuador digital economy diagnostic*: `documents.worldbank.org`
     (genérico) → URL exacta del documento.
   - Verificar que el handle del repositorio ULEAM de Montalbán Román (2025) resuelva.
10. **Actualizar `PLAN-REDACCION.md`** o marcarlo como histórico apuntando a este plan,
    para que el diagnóstico obsoleto no confunda al tutor.

## D. Opcionales (si hay tiempo)

11. Análisis de sensibilidad o VIF explícito para la multicolinealidad mencionada en C3.
12. Mapa coroplético provincial en el dashboard (hoy es ranking tabular) — alto valor visual
    para la defensa.
13. Sección breve de trabajos futuros ya existe en recomendaciones; podría añadirse la línea
    de microdatos longitudinales (panel) como extensión natural.

---

## Orden de ejecución sugerido

| Paso | Tarea | Depende de |
|---|---|---|
| 1 | C.8 — Ampliar Cap. II (investigación bibliográfica verificada) | deep-research |
| 2 | C.8 — Ampliar Cap. III, Cap. I e Introducción | — |
| 3 | B.5 — Generar Figuras 1–3 | datos ya listos |
| 4 | B.4 — Capturas del dashboard (Anexo G) | sistema ya listo |
| 5 | B.6 — Extender `generar_word.py` (imágenes, TOC) y regenerar DOCX | 3, 4 |
| 6 | C.9 — Precisar referencias genéricas | — |
| 7 | B.7 — Higiene de repo (commit, gitignore, requirements) | — |
| 8 | A.1–A.3 — Datos administrativos y formatos ULEAM | estudiante |

**Ruta crítica:** 1 → 2 → 5. Los pasos 3, 4, 6 y 7 pueden hacerse en paralelo.

## Reglas heredadas (siguen vigentes)

1. Ningún dato empírico inventado: toda cifra sale de `data/processed/` o de los endpoints.
2. Ninguna referencia fabricada: solo literatura verificada.
3. Trazabilidad objetivo → resultado → conclusión.
4. Correlación ≠ causalidad.
5. Español académico, tercera persona, APA 7.
