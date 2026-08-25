# Proposal for reformulation of objectives (for review with the tutor)

> **What is this.** A proposal to adjust the wording of the objectives of Chapter I. No
> modifies work already done; only aligns the wording of the objectives with the analyzes
> that Chapter IV and Chapter V already contain, to reestablish traceability
> objective → result → conclusion. **Requires tutor approval before applying.**

## 1. Problem it solves

Three blocks of work today lack a specific objective that governs them:

| Developed block | Location | Objective that covers it? |
|---|---|---|
| Predictive model of access at the household level (logistic regression + Random Forest) | §4.5 | **No.** OE3 only mentions "correlation and multiple regression." |
| Territorial typology by K-means | §4.6 | **No.** OE2 mentions disaggregation, not grouping. |
| Analytics system (API + dashboard) | Chap. V | **No.** No OE mentions designing/validating the system. |

A court that reads the objectives and looks for where these analyzes are answered will not find them.
It is the most important structural observation for defense.

## 2. Recommended changes (low risk, just align the wording)

### General objective — no change in background
*Optional consistency adjustment:* since the design is non-causal, "Analyze the
**influence** of socioeconomic factors..." for "Analyze the **relationship** between the factors
socioeconomic and access...". Optional; the rest of the document already uses associative language.

### OE2 — expand to cover §4.6
- **Current:** "Diagnose the current state of the digital divide and its association with the factors
  socioeconomic, disaggregating technological access by area, income quintile, sex and ethnicity,
  and contrasting Ecuador's position vis-à-vis the region."
- **Proposed:** "Diagnose the current state of the digital divide and its association with
  socioeconomic factors, disaggregating technological access by area, income quintile, sex
  and ethnicity, contrasting the position of Ecuador vis-à-vis the region **and constructing a typology
  territorial gap profiles through unsupervised learning**."
- **Covers:** §4.2 + §4.6.

### OE3 — expand to cover §4.5
- **Current:** "Determine the statistical relationship between socioeconomic factors (poverty,
  employment, income, education) and internet access, through correlation analysis and a model
  multiple regression."
- **Proposed:** "Determine the statistical relationship between socioeconomic factors (poverty,
  employment, income, education) and internet access, through correlation analysis, regression
  multiplex **and a household-level predictive model based on supervised classification**."
- **Covers:** §4.3 + §4.5.

### OE1 and OE4 — no changes.

## 3. Optional change (major, tutor decision): system objective

The modality is *Integrating Project*, and the system (API + dashboard) is the engineering product.
Today the introduction presents it as "an instrument... not an autonomous end." Two paths:

- **Option A (recommended if the regulation requires a product objective):** add a
  **SO5 — "Develop a reproducible data analytics system (API and user interface).
  visualization) that integrates official sources and materializes the previous analyzes as
  consultation and targeting instrument."** It implies adding a C5 conclusion and adjusting the
  formulation of the problem (§1.2) and its subquestions.
- **Option B:** maintain the system as a transversal instrument (without its own EO) and declare it
  explicitly so in §1.2, so that it doesn't read as a missing objective.

## 4. §4.7 (AI affordability)

**Recommendation:** keep it as a **prospective complementary** analysis, explicitly unrelated to
the objectives (as already written and noted in the traceability). Alternative: extend OE4
("…and project emerging inequalities in access to artificial intelligence technologies").

## 5. What is updated if approved

- Traceability note from §1.3 → `OE1→§4.1; SO2→§4.2, §4.6; OE3→§4.3, §4.5; OE4→§4.4` (+ OE5→Chap. V if adopted).
- Formulation of the problem (§1.2) and subquestions, if SO5 is adopted.
- Conclusions: add C5 if OE5 is adopted.

## 6. Guardian's required decision

1. Are the extensions of OE2 and OE3 (low risk) approved?
2. Should the system have its own objective (SO5, Option A) or does it remain an instrument (Option B)?
3. Does §4.7 remain complementary or is it integrated into OE4?
4. Does “influence” → “relationship” fit into the overall goal?
