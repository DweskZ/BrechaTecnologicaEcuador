# Thesis — Structure and master guide

**Title:** Data analysis on socioeconomic factors and their impact on access to technological resources in Ecuador

**Institution:** Eloy Alfaro Secular University of Manabí (ULEAM)
**Modality:** Curriculum Integration Work — Integrative Project
**Author:** Luis Emilio Figueroa Arteaga

> This folder contains the thesis document written chapter by chapter in
> Markdown (ULEAM undergraduate format, Spanish, APA 7). It is the **academic document**
> that supports and defends the analytics system developed in this repository.

## Status of each chapter

| Archive | Section | State |
|---|---|---|
| `00-cover-preliminaries.md` | Cover, summary, abstract, indexes | 🟢 Summary/abstract/indices ready (administrative data missing) |
| `01-introduction.md` | Introduction | 🟢 Redacted |
| `02-chapter1-problem.md` | Chap. I — The problem (objectives and hypotheses **defined**) | 🟢 Complete |
| `03-chapter2-theoretical-framework.md` | Chap. II — Theoretical framework / state of the art | 🟢 Written with verified literature |
| `04-chapter3-methodology.md` | Chap. III — Methodology (includes ML and external validation) | 🟢 Complete |
| `05-chapter4-results.md` | Chap. IV — Results (includes §4.5 ML and §4.6 clustering) | 🟢 Complete with real data |
| `06-propositive-framework.md` | Chap. V — Purposeful Framework (product/system) | 🟢 Redacted |
| `06-chapter5-discussion.md` | Chap. VI — Discussion | 🟢 Redacted |
| `07-conclusions-recommendations.md` | Conclusions and recommendations | 🟢 Redacted |
| `08-references.md` | References (APA 7) | 🟢 Accumulated and verified |
| `09-annexes.md` | Annexes | 🟢 Annex F with data; Annex G with 7 captures |
| **`COMPLETE-THESIS.md`** | **Consolidated document** (all chapters in order) | 🟢 Generated — see `consolidar.py` |

Legend: 🟢 ready to refine · 🟡 structure in place, content/data missing · 🔴 ​​to be done.

### Consolidated document

To submit or print in a single file, use **`THESIS-COMPLETE.md`**. After editing any
individual chapter, regenerate it with:

```powershell
cd tesis
python tesis/consolidar.py
```

To export to Word (if you have [Pandoc](https://pandoc.org/) installed):

```powershell
pandoc TESIS-COMPLETA.md -o TESIS-COMPLETA.docx
```

> **General status (Jul-2026):** document written from end to end with real data and
> verified references, extended with a machine learning module (§4.5 model
> access at the household level, §4.6 territorial typology by K-means) and external validation of the
> projections (§4.4.3, IMF and ITU goals). External slopes (only contributed by the
> student/institution): cover administrative data (faculty, career, title,
> tutor, city) and official ULEAM certification formats.

## Work rules (non-negotiable)

1. **No invented empirical data.** All results figures come from the datasets
   real in `data/processed/` or from the API endpoints. Where the exact data is missing,
   a `[INSERT DATA: ...]` or `[PENDING: ...]` marker remains.
2. **No fabricated reference.** The theoretical framework is built with literature
   verified (delegate to `deep-research` / `/ars-lit-review`). Only what has been read is cited.
3. **Target traceability → result → conclusion** (see matrix below).
4. **Correlation ≠ causation.** Use "is associated with", "coincides with".

## Traceability matrix (backbone of the thesis)

| Specific objective | Dimension | System Analysis | Endpoint / data | Results (§) | Conclusion |
|---|---|---|---|---|---|
| **SO1** Characterize the historical evolution of ICT access and identify trends and the trajectory of the urban-rural gap | Past | Trends (CAGR, slope, R²), evolution of the gap | `GET /api/analysis/trends`; `inec_tic_series.csv`, `world_bank_indicators.csv` | §4.1 | C1 |
| **SO2** Diagnose the current digital divide and its association with socioeconomic factors, disaggregated and with regional context | Present | Gaps by quintile/ethnicity/area, exclusion profile, regional comparison | `/api/analysis/quintile-gap`, `/ethnic-gap`, `/urban-rural-gap`, `/gap-profile`, `/world-bank/regional-comparison`; `inec_tic_percentajes_2025.csv` | §4.2 | C2 |
| **SO3** Determine the statistical relationship between socioeconomic factors and internet access | Relationship / explanatory | Correlations (Pearson/Spearman) + OLS multiple regression; predictive model at household level (logistics + Random Forest) | `/api/analysis/matrix-correlations`, `/analysis/correlation`, `/analysis/multiple-regression`, `/ml/access-model`, `/ml/evolution-determinants` | §4.3, §4.5 | C3 |
| **OE4** Project the future evolution of technological access and estimate the closure of the urban-rural gap by scenarios | Future | Holt + OLS with backtesting, scenarios, gap closure, external validation (IMF/ITU) | `/api/prediction/{series}`, `/prediction/gap-closing`, `/prediction/external-validation` | §4.4 | C4 |
| **SO2** (territorial deepening) Typology of provincial profiles of the gap | Present | K-means clustering of the 24 provinces | `/api/ml/clustering-provinces` | §4.6 | C2 |

## Sources of truth for data and method

- `data/metadata/FUENTES.md` — origin, license and justification of each source.
- `data/metadata/dictionary_variables.md` — operational definitions of each variable.
- `data/metadata/PROCESO_RECOLECCION.md` and `PROCESO_LIMPIEZA.md` — obtaining and cleaning method.
- `data/metadata/METODOLOGIA_PREDICCION.md` — statistical method of the projections module.
- `data/metadata/METODOLOGIA_ML.md` — machine learning module method (§4.5, §4.6).
- `data/processed/*.csv` — clean data that produces the result figures.
