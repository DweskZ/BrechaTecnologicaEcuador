# Writing plan and closing of the thesis

> ⚠️ **Historical (June 2026).** The diagnosis in section 1 was outdated: the
> chapters are already written with real data. The current improvement and closure plan is in
> [`IMPROVEMENT-PLAN.md`](IMPROVEMENT-PLAN.md) (revision July 1, 2026).

> **Title:** *Data analysis on socioeconomic factors and their impact on access to technological resources in Ecuador.*
> **Scope of this plan:** complete the **academic document** (`thesis/` folder). The **system** (FastAPI backend + React frontend + processed data) is already built and is the empirical source; Its development plan is in the root (`PLAN.md`) and is practically completed.

This document is different from `../PLAN.md` (which plans *software*). Here you plan **what needs to be written and verified in the thesis and in what order**.

---

## 1. Diagnosis of the current state

The scaffolding of the thesis is complete: there are 10 document files, with objectives, hypotheses, methodology and traceability matrix already defined and coherent. The problem is not one of structure but of **content**: most of the body are skeletons with markers `[INSERT DATA]` (pending figures) and `[PENDING]` (pending text).

| Chapter | Archive | Real status | What blocks your closure |
|---|---|---|---|
| Preliminaries | `00-cover-preliminaries.md` | 🔴 Template | Administrative data (faculty, career, tutor, city) + write summary/abstract **at the end** |
| Introduction | `01-introduction.md` | 🟡 Skeleton in vignettes | Convert the script into prose; insert 2–3 anchor figures |
| Chap. I — Problem | `02-chapter1-problem.md` | 🟢 Solid base | Only 2 figures are missing for the dimension of the problem |
| Chap. II — Theoretical framework | `03-chapter2-theoretical-framework.md` | 🔴 **Critical gap** | Background (int./reg./nac.) and theoretical bases: requires **verified bibliographic research** |
| Chap. III — Methodology | `04-chapter3-methodology.md` | 🟢 Almost ready | 1 data (ENEMDU sample size) + fine adjustment of ranges |
| Chap. IV — Results | `05-chapter4-results.md` | 🟡 Structure + bookmarks | **All figures** - Extract from actual API/CSV |
| Chap. V — Discussion | `06-chapter5-discussion.md` | 🟡 Skeleton | It depends on Cap. IV (figures) and Chap. II (literature) |
| Conclusions | `07-conclusions-recommendations.md` | 🟡 Skeleton | It depends on Cap. IV |
| References | `08-references.md` | 🟡 11 base fonts | Accumulate those of the theoretical framework as they are verified |
| Annexes | `09-annexes.md` | 🟡 Mostly linked | Annex F (tables) and G (dashboard screenshots) are missing |

**Diagnosis Conclusion:** There are **two bottlenecks** that unlock everything else:
1. **Ch. IV (Results)** — the empirical basis. The data *exists* and is rich; You just have to run the analyzes and dump the figures.
2. **Ch. II (Theoretical framework)** — the conceptual basis. Requires real bibliographic search (do not invent references).

Everything else (discussion, conclusions, summary, prose introduction) **is derived** from those two.

---

## 2. What IS resolved (do not redo)

- Functional system: `AnalysisService` and `ForecastService` with endpoints for trends, gaps (quintile/ethnicity/area), correlation matrix, exclusion profile, regional comparison, OLS multiple regression and projections (Holt + linear, gap closure). See `backend/presentation/api.py`.
- Real and complete data in `data/processed/` (INEC ICT 2014–2025, employment, poverty; World Bank; regional comparison).
- Methodological support metadata in `data/metadata/` (sources, collection, cleaning, dictionary, prediction methodology, architecture) → already linked as Annexes A–E.
- Coherent objectives, hypotheses, variables, delimitation and traceability matrix (OE→§4.x→C).

---

## 3. What is missing and needs to be complemented

### 3.1 Bibliographic research (feeds Chapter II and References) — *high priority*
- **International** Background (4–6): socioeconomic determinants of the digital divide; correlation/regression studies of income–ICT access.
- **regional** background (3–5): ECLAC and broadband / digital inequality in Latin America.
- **National** background (3–5): theses and diagnoses on the digital divide in Ecuador (university repositories, World Bank digital economy diagnosis).
- Theoretical bases with verified citation: definitions and levels of digital divide; each determinant (income, poverty, employment, education, urbanization); foundation of analytical techniques.
- (Optional) Legal framework: Organic Telecommunications Law, digital agenda/plan of Ecuador.
- **Rule:** use `deep-research` and/or `/ars-lit-review` and cite **only** what is verified. All new sources go to `08-references.md` in APA 7.

### 3.2 Extraction of real results (feeds Chap. IV) — *high priority*
Pull up the backend and query the endpoints (or calculate directly from the CSVs) to replace each `[INSERT DATA]`:

| Section | Need | Endpoint / source |
|---|---|---|
| §4.1 Trends | CAGR, slope pp/year, R² of internet use; trajectory of the urban-rural gap; year of greatest change | `GET /api/analysis/trends`; `inec_tic_series.csv`, `world_bank_indicators.csv` |
| §4.2 Diagnosis | Access by quintile (Q1 vs Q5), area, sex, ethnicity, education; profile of the excluded; regional position | `/analysis/quintile-gap`, `/ethnic-gap`, `/urban-rural-gap`, `/gap-profile`, `/world-bank/regional-comparison`; `inec_tic_percentajes_2025.csv` |
| §4.3 Relationship | Pearson/Spearman r and p; coefficients, p-values ​​and R² of the multiple regression; H0 contrast | `/analysis/matrix-correlations`, `/analysis/correlation`, `/analysis/multiple-regression` |
| §4.4 Projection | Projection to 2030 by scenarios + MAE/MAPE from backtesting; year of gap closure (slope, R², p) | `/api/prediction/{series}`, `/api/prediction/gap-closing` |

> **Quick check that the data supports the narrative** (already visible in `inec_tic_series.csv`): internet use (Total) went from **45.6% (2014)** to **80.1% (2025)**; the urban-rural gap in internet use was reduced from **21.0 pp (2014: 52.3 urban vs 31.3 rural)** to **16.8 pp (2025: 85.3 vs 68.5)**; Digital illiteracy fell from **14.4%** to **2.1%**. These figures must be **recalculated and quoted from the system** in Chap. IV, do not copy from here.

### 3.3 Student Administrative Data (Preliminary) — *minor blocker*
Faculty, major, professional title, name of tutor and city. The certification/declaration formats are official ULEAM templates (they are not written here).

### 3.4 Evidence for Annexes
- **Annex F:** export the extensive results tables (from endpoints/CSV).
- **Annex G:** screenshots of the 5 dashboard pages (Dashboard, Gaps, Correlations, Trends, Projections).
- Figures from Chap. IV (Figure 1: trend; Figure 2: gaps; Figure 3: projection with scenario band).

---

## 4. Recommended execution order

The order respects dependencies: first what unlocks, last what can only be written when everything is closed.

| Phase | Task | Produces | It depends on |
|---|---|---|---|
| **F1** | Extract all the real figures from the system and write **Ch. IV (Results)** complete, with tables and figures | §4.1–§4.4 closed; Annex F | System (already ready) |
| **F2** | Verified bibliographic research and writing of **Chap. II (Theoretical framework)** | Chap. II + new references | `deep-research` / `/ars-lit-review` |
| **F3** | Write **Chap. V (Discussion)** contrasting IV with II | Chap. V | F1 + F2 |
| **F4** | Write **Conclusions and recommendations** (C1–C4 + general) | Chap. conclusions | F1 (+F3) |
| **F5** | Complete **Chap. I** (2 figures) and **Cap. III** (sample size, ranges) | Chaps. I and III closed | F1 |
| **F6** | Convert **Introduction** to prose with anchor figures | Introduction | F1 |
| **F7** | Write **Summary and Abstract**; complete preliminaries | `00-...` closed | All of the above |
| **F8** | **Annex G** (captures), figures, and final review for coherence and APA 7 | Consolidated document | Everything |

**Critical path:** F1 → F3 → F4 → F7. F2 runs parallel to F1 and converges at F3.

---

## 5. Non-negotiable rules (inherited from `README.md`)

1. **No invented empirical data.** All figures come from `data/processed/` or from the endpoints; Where it is missing, there is a marker.
2. **No fabricated references.** Only verified literature is cited.
3. **Traceability** objective → result → conclusion (`README.md` matrix).
4. **Correlation ≠ causation:** use "is associated with", "coincides with".
5. Academic Spanish, third person/impersonal, APA 7.

---

## 6. "Finished" criteria (closing checklist)

- [x] Ch. IV without any `[INSERT DATA]`; each figure traceable to an endpoint/CSV.
- [x] Ch. II with background in the 3 levels and theoretical bases, all with a verified appointment.
- [x] Each SO (1–4) has result (§4.x), discussion (§5.1) and conclusion (C1–C4).
- [x] H0 explicitly tested in §4.3 with its *p* value.
- [x] Summary and Abstract without figures that do not appear in the body.
- [x] `08-references.md` contains **everything** cited and **only** what is cited, in alphabetical order and APA 7.
- [x] Annex F incorporated (Table F1); Figures 1–3 referenced. Annex G: pending screenshots of the running dashboard.
- [ ] Complete administrative cover information (faculty, major, title, tutor, city) — provided by the student.
- [x] Final reading of coherence and style.

---

### Suggested next step
Start with **F1**: raise the backend (`uvicorn main:app --reload` from `backend/`) or calculate from the CSVs, extract the figures from §4.1–§4.4 and write Chapter IV. It is the piece that unlocks the discussion, conclusions and summary.
