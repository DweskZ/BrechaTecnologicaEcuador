# Improvement and closure plan — Alignment review (July 1, 2026)

> **Update (July 5, 2026) — extension with machine learning.** As of
> the tutor's recommendation ("train a model and compare it with external predictions"),
> a major expansion was carried out, already integrated into the system and the document:
>
> - **Predictive model at the household level** (§4.5): logistic regression + Random Forest on
> 34,766 households from ENEMDU-TIC microdata 2022–2025 (`build_ml_dataset.py`,
> `MLService`, endpoints `/api/ml/*`, *IA Model* page of the dashboard). AUC ≈ 0.80 with
> exclusively socioeconomic variables.
> - **K-means territorial typology** (§4.6): three provincial profiles of the digital divide,
> with choropleth map on the dashboard (D.12 ✔).
> - **External validation** (§4.4.3): own projection of pc GDP contrasted with the WEO
> IMF April-2026 (`download_fmi_weo.py`) and internet projections against targets
> ITU/UN 2030.
> - **Document**: new Tables 8–11 and Figures 4–5 (generated with matplotlib), Chap. II
> expanded with the theoretical bases of ML (Breiman, Hosmer, MacQueen, Rousseeuw, James et
> al.), Chap. III with the design of the micro component, Chap. V and updated conclusions,
> nine new verified references, Annex G with 7 real captures (B.4 ✔, B.5 ✔ for
> figures 4–5) and `data/metadata/METODOLOGIA_ML.md`.
> - Points B.5 (Figures 1–3), B.6 (`generar_word.py` with images and TOC) and B.7 were left
> resolved in previous iterations; the blockers of section A remain in the hands of the
> student.

> **Verdict of the review:** the project **is well on its way** to the topic
> *"Data analysis on socioeconomic factors and their impact on access to resources
> technological in Ecuador"*. The system (FastAPI backend + React dashboard + data
> INEC/World Bank) exactly implements the four dimensions of the general objective
> (past, present, relationship, future), the 47 tests pass, and the thesis document is
> written with real figures traceable to CSV/endpoints and verified references.
>
> This plan **replaces the diagnosis of `PLAN-REDACCION.md` §1**, which was outdated
> (he described chapters as skeletons; today they are written). What follows is what is missing,
> what needs to be changed and what needs to be improved, in order of priority.

---

## Alignment evidence (do not redo)

| Theme element | Where is covered |
|---|---|
| Socioeconomic factors (VI) | Poverty, employment, income, GDP pc, education expenditure, instruction (§1.7, §3.5, `inec_pobreza.csv`, `inec_empleo_tasas.csv`, World Bank) |
| Access to technological resources (VD) | Home/personal Internet, cell phone, smartphone, digital illiteracy, equipment (`inec_tic_*.csv`) |
| "Impact" / relationship | Pearson/Spearman correlations, OLS multiple regression, H0 test (§4.3; `/analysis/matrix-correlations`, `/analysis/multiple-regression`) |
| "Analytics" | Trends (CAGR, regression), gaps (quintile/ethnicity/area/province), Holt projections + linear with backtesting (§4.1–§4.4) |
| Academic traceability | OE1–OE4 → §4.1–§4.4 → C1–C4; H0 contrasted with *p*; correlation ≠ causation respected |

---

## A. Blockers that only the student can solve

1. **Administrative cover data** (`00-cover-preliminares.md`): faculty, career,
   professional title, name of tutor and city (5 `[INSERT]` markers).
2. **ULEAM institutional formats**: certification of the tutor, declaration of authorship and
   transfer of rights (official templates with signatures; they are not written here).
3. (Optional) Dedication and thanks.

## B. Missing executables (concrete backlog)

4. **Annex G — screenshots of the dashboard.** Only `[INSERT]` content left
   (`09-annexes.md:18`). Raise backend + frontend and capture the **6 pages**
   (Dashboard, Gaps, Correlations, Trends, **Provinces**, Projections).
   Note: `PLAN-REDACCION.md` mentions 5 pages; There are 6 since `/provinces` exists.
5. **Real Figures 1–3.** Today they are only text calls that refer to Annex G. For the
   final document must be embedded images: export them from the dashboard or generate them
   with matplotlib from `data/processed/` (Figure 1: trend + U-R gap; Figure 2:
   provincial/regional gap; Figure 3: projection with stage band).
6. **`generar_word.py` does not insert images or generate index.** Extend it to: (a) insert
   the figures in point 5 and the screenshots in Annex G; (b) general index (Word TOC field
   or manual index with heading styles, which you already use); (c) hanging indentations in references.
7. **Repository hygiene:**
   - `thesis/generar_word.py` is uncommitted → commit.
   - `tesis/TESIS.docx` is regenerable binary → add to `.gitignore` (or version it alone
     if the guardian demands deliveries in the repo).
   - **Add `python-docx` to `requirements.txt`** (the script imports it and is not declared).
   - Regenerate `TESIS-COMPLETA.md` (`consolidar.ps1`) and `TESIS.docx` after any editing
     of chapters.

## C. Substantive improvements (academic quality) — most important for defense

8. **Insufficient length compared to the ULEAM format.** The current body is around ~36 pages.
   Comparison against the indicative extensions:

| Section | Current (approx.) | Orientative | Action |
   |---|---|---|---|
| Introduction | 1.5 pages | 3–5 | Expand context and relevance |
   | Chap. I Problem | 2.7 pages | 5–8 | Develop approach and justification |
   | **Chap. II Theoretical framework** | **6 pages** | **12–20** | **Priority: expand** |
   | Chap. III Methodology | 2 pages | 6–10 | Detail pipeline, formulas, sample design |
   | Chap. IV Results | 11.5 pages | 12–20 | Almost good; grows only with figures |
   | Chap. V Discussion | 3.5 pages | 4–8 | Expand limitations and contrasts |

- **Chap. II:** add 2–3 international background information (e.g. recent studies of
     determinants with microdata), 1–2 regional and 1–2 national (UTPL repositories,
     ESPOL, PUCE, FLACSO), all verified with `deep-research` / `/ars-lit-review`.
     Develop further §2.2 (resource and appropriation theory, gap levels) and §2.3
     (legal framework: Organic Telecommunications Law, Digital Transformation Agenda).
   - **Chap. III:** describe the ENEMDU sampling design in more detail, include the formulas
     (CAGR, Pearson/Spearman, OLS, Holt), a data pipeline diagram and an example of
     cleaning transformation.
9. **References with generic URLs** — specify them before the defense:
   - ECLAC (2024): point to `cepal.org/es/publicaciones` (generic) → exact URL of the report.
   - World Bank (2024) *Ecuador digital economy diagnostic*: `documents.worldbank.org`
     (generic) → Exact URL of the document.
   - Verify that the handle of the ULEAM repository of Montalbán Román (2025) resolves.
10. **Update `PLAN-REDACCION.md`** or mark it as historical pointing to this plan,
    so that the outdated diagnosis does not confuse the tutor.

## D. Optional (if there is time)

11. Sensitivity analysis or explicit VIF for the multicollinearity mentioned in C3.
12. Provincial choropleth map on the dashboard (today it is a tabular ranking) — high visual value
    for defense.
13. Short section on future work already exists in recommendations; the line could be added
    of longitudinal microdata (panel) as a natural extension.

---

## Suggested execution order

| Step | Task | It depends on |
|---|---|---|
| 1 | C.8 — Expand Ch. II (verified bibliographic research) | deep-research |
| 2 | C.8 — Expand Ch. III, Chap. I and Introduction | — |
| 3 | B.5 — Generate Figures 1–3 | ready data |
| 4 | B.4 — Screenshots of the dashboard (Annex G) | system ready |
| 5 | B.6 — Extend `generar_word.py` (images, TOC) and regenerate DOCX | 3, 4 |
| 6 | C.9 — Specify generic references | — |
| 7 | B.7 — Repo hygiene (commit, gitignore, requirements) | — |
| 8 | A.1–A.3 — Administrative data and ULEAM formats | student |

**Critical path:** 1 → 2 → 5. Steps 3, 4, 6 and 7 can be done in parallel.

## Legacy rules (still in effect)

1. No invented empirical data: all figures come from `data/processed/` or from the endpoints.
2. No fabricated references: only verified literature.
3. Traceability objective → result → conclusion.
4. Correlation ≠ causation.
5. Academic Spanish, third person, APA 7.
