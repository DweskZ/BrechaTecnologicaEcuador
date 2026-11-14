# Thesis — Structure and master guide

**Title:** Data analytics on socioeconomic factors and their impact on access to technological resources in Ecuador

**Institution:** Universidad Laica Eloy Alfaro de Manabí (ULEAM)
**Modality:** Curricular Integration Work — Integrative Project
**Authors:** Luis Emilio Figueroa Arteaga and Carlos Chile Silva

> This folder contains the thesis document written chapter by chapter in
> Markdown (ULEAM undergraduate format, Spanish, APA 7), together with its English version
> (files with the `-en` suffix). It is the **academic document**
> that supports and defends the analytics system developed in this repository.

## Structure (five chapters)

The document follows the five-chapter structure required by the committee: the introduction is
merged with the problem statement (Ch. I), the methodology and the propositive framework are
integrated into the proposal (Ch. III), and the discussion ceases to be an independent chapter —it is
integrated into Ch. IV and its limitations move to Ch. V—.

| File (Spanish) | Section | Status |
|---|---|---|
| `00-portada-preliminares.md` | Cover, summary, abstract, indexes | 🟢 Summary/abstract/indexes ready (administrative data missing) |
| `01-capitulo1-introduccion-problema.md` | Ch. I — Introduction and problem statement (objectives and hypotheses **defined**) | 🟢 Complete |
| `02-capitulo2-marco-teorico.md` | Ch. II — Theoretical framework / state of the art | 🟢 Written with verified literature (includes IEEE literature in §2.2) |
| `03-capitulo3-propuesta.md` | Ch. III — Proposal: methodological design (§3.1–§3.7) and analytics system (§3.8–§3.12) | 🟢 Complete, with the architecture diagram (§3.10, Figure 1) |
| `04-capitulo4-resultados.md` | Ch. IV — Results and discussion (§4.5 ML, §4.6 clustering, §4.9 discussion) | 🟢 Complete with real data; tables 1–21 and figures 1–10; two pairs of hypotheses (Hi1/H01 and Hi2/H02) |
| `05-capitulo5-conclusiones.md` | Ch. V — Conclusions, limitations, recommendations, and future lines | 🟢 Written |
| `06-referencias.md` | References in APA 7 structure | 🟢 References verified against their sources |
| `07-anexos.md` | Annexes | 🟢 Annexes A–H with content (dictionary, reproducibility, cleaning, methods, architecture, provincial ranking, captures, and AI affordability) |
| **`TESIS-COMPLETA.md`** | **Extended consolidated document** (all chapters in order) | 🟢 Generated with `consolidar.py` |
| **`TESIS-APA7-70.md`** | **APA 7 delivery version with a 70-page cap** | 🟢 Body (chapters I to V) of 67 pages; 110 with preliminaries, references, and annexes A–H (Nov-2026) |

### English version

The English version mirrors the Spanish structure one to one (same sections, tables 1–21,
figures 1–10, annexes A–H, and citations), with the same file name plus the `-en` suffix:
`00-portada-preliminares-en.md`, `01-capitulo1-introduccion-problema-en.md`,
`02-capitulo2-marco-teorico-en.md`, `03-capitulo3-propuesta-en.md`,
`04-capitulo4-resultados-en.md`, `05-capitulo5-conclusiones-en.md`, `06-referencias-en.md`,
`07-anexos-en.md`, and the short version `10-version-20paginas-en.md`.
**`TESIS-COMPLETA-en.md`** consolidates them and is also generated with `consolidar.py`. The Spanish
files are the source of truth; the English ones are translated by hand and must be updated
whenever the Spanish chapter changes.

Legend: 🟢 ready to refine · 🟡 structure in place, content/data missing · 🔴 to be done.

> **Figure 1 (proposal diagram).** Ch. III (§3.10) and the delivery version embed
> `figuras/figura1_propuesta.png`, which chains the five blocks of the architecture: data
> *pipeline* → Holt (central method), OLS and ARIMA (contrasts, in parallel) → MAE/MAPE validation →
> projection and scenarios → API and dashboard. It is regenerated with
> `python data/scripts/generar_figura_propuesta.py` and its editable source in Mermaid is
> `figuras/figura1_propuesta.mmd`; both must be updated together. The remaining figures
> (trends, gaps, forecast, ROC, determinants, and profile map) are analytical outputs
> of the system and do not replace that diagram.

### Current deliverables

| File | Purpose |
|---|---|
| **`TESIS-PRIMERA-REVISION-CON-ENLACES.docx` / `.pdf`** | Delivery version to the advisor (generated from `TESIS-APA7-70.md`) |
| `TESIS-APA7-70.docx` / `.pdf` | Identical copy of the previous one under the historical name |
| `latex/main.pdf` | Extended LaTeX version (compiled locally; not versioned) |
| `CAMBIOS-PARA-TUTOR.md` / `.docx` | Summary of changes and queries for the advisor |
| `REVISION-RIGUROSA.md` | Verified review report (corrections applied and committee questions) |
| `GUIA-ESTUDIO.md` / `.docx` | Guide for studying the thesis chapter by chapter |
| `GUIA-DEFENSA.md` / `.docx` | Presentation plan, committee questions, and key figures |

### Generating the documents

```bash
# APA 7 delivery version (<= 70 pages); this is the default mode.
python tesis/generar_word.py                     # -> tesis/TESIS.docx

# Extended version from the individual chapters.
TESIS_APA70=0 TESIS_COMPACTO=0 python tesis/generar_word.py
```

The table of contents is inserted as a native TOC field: Word fills it in when the document is opened. To
obtain a PDF with the index already computed without going through Word, use the LibreOffice exporter:

```bash
python tesis/exportar_pdf.py tesis/TESIS-APA7-70.docx tesis/TESIS-APA7-70.pdf
```

The figures of Chapter IV are regenerated from the running API with
`python data/scripts/generar_figuras_tesis.py`. Figure 1 of Chapter III (proposal
diagram) does not depend on the API and is regenerated with
`python data/scripts/generar_figura_propuesta.py`.

### Extended consolidated document

To deliver or print the extended version in a single file, use **`TESIS-COMPLETA.md`**. After
editing any individual chapter, regenerate it with:

```bash
python tesis/consolidar.py
```

The result of the last review and the pending items are documented in `REVISION-RIGUROSA.md` and
`CAMBIOS-PARA-TUTOR.md`.

> **General status (Nov 13, 2026, third revision):** document written from end to end with real data and
> verified references, reorganized into five chapters, with two pairs of hypotheses (aggregate Hi1/H01 and household Hi2/H02), tables 1–21, and annexes A–H with content, with a machine
> learning module (§4.5 household-level access model, §4.6 territorial typology by K-means) and
> external contrast of the projections (§4.4.5, IMF and ITU targets). The architecture diagram of
> §3.10 (Figure 1) is already incorporated. Pending: the administrative data that only the student
> or the institution can provide (ID numbers, dates, committee composition, signatures, and confirmation of the official ULEAM certification formats). The faculty,
> program, professional title, and city already appear on the cover.

## Work rules (non-negotiable)

1. **No invented empirical data.** Every results figure comes from the real
   datasets in `data/processed/` or from the API endpoints. Where the exact data is missing,
   an `[INSERT DATA: ...]` or `[PENDING: ...]` marker remains.
2. **No fabricated reference.** The theoretical framework is built with verified
   literature (delegate to `deep-research` / `/ars-lit-review`). Only what has been read is cited.
3. **Traceability objective → result → conclusion** (see matrix below).
4. **Correlation ≠ causation.** Use "is associated with", "coincides with".

## Traceability matrix (backbone of the thesis)

| Specific objective | Dimension | System analysis | Endpoint / data | Results (§) | Conclusion |
|---|---|---|---|---|---|
| **SO1** Characterize the historical evolution of ICT access and identify trends and the trajectory of the urban-rural gap | Past | Trends (CAGR, slope, R²), evolution of the gap | `GET /api/analisis/tendencias`; `inec_tic_series.csv`, `banco_mundial_indicadores.csv` | §4.1 | C1 |
| **SO2** Diagnose the current digital divide and its association with socioeconomic factors, disaggregated and with regional context | Present | Gaps by quintile/ethnicity/area, exclusion profile, regional comparison | `/api/analisis/brecha-quintil`, `/brecha-etnia`, `/brecha-urbano-rural`, `/perfil-brecha`, `/banco-mundial/comparacion-regional`; `inec_tic_porcentajes_2025.csv` | §4.2 | C2 |
| **SO3** Determine the statistical relationship between socioeconomic factors and internet access | Relationship / explanatory | Correlations (Pearson/Spearman) + OLS multiple regression; household-level predictive model (logistic + Random Forest) | `/api/analisis/matriz-correlaciones`, `/analisis/correlacion`, `/analisis/regresion-multiple`, `/ml/modelo-acceso`, `/ml/evolucion-determinantes` | §4.3, §4.5 | C3 |
| **SO4** Project the future evolution of technological access and estimate the closure of the urban-rural gap by scenarios | Future | Holt as the central method, with OLS and ARIMA as contrasts (moving average as a minimal benchmark); MAE/MAPE backtesting, scenarios, gap closure, external contrast (IMF/ITU) | `/api/prediccion/{serie}`, `/prediccion/cierre-brecha`, `/prediccion/validacion-externa` | §4.4 | C4 |
| **SO2** (territorial deepening) Typology of provincial profiles of the gap | Present | K-means clustering of the 24 provinces | `/api/ml/clustering-provincias` | §4.6 | C2 |

## Sources of truth for data and method

- `data/metadata/FUENTES.md` — origin, license, and justification of each source.
- `data/metadata/diccionario_variables.md` — operational definitions of each variable.
- `data/metadata/PROCESO_RECOLECCION.md` and `PROCESO_LIMPIEZA.md` — collection and cleaning method.
- `data/metadata/METODOLOGIA_PREDICCION.md` — statistical method of the projections module.
- `data/metadata/METODOLOGIA_ML.md` — method of the machine learning module (§4.5, §4.6).
- `data/processed/*.csv` — clean data that produces the results figures.
