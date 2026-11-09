# Annexes

- **Annex A — Dictionary of variables.** See `data/metadata/dictionary_variables.md`.
- **Annex B — Data collection process and reproducibility logs.** See
  `data/metadata/PROCESO_RECOLECCION.md` and `data/logs/`.
- **Annex C — Cleaning and transformation process.** See `data/metadata/PROCESO_LIMPIEZA.md`.
- **Annex D — Methodology of the projection and machine learning modules.** See
  `data/metadata/METODOLOGIA_PREDICCION.md` and `data/metadata/METODOLOGIA_ML.md`.
- **Annex E — Architecture of the analytics system.** See `data/metadata/ARCHITECTURE.md`.
- **Annex F — Extensive tables of results.** See Table F1 below. Source
  reproducible: `data/processed/inec_tic_provincias.csv` and endpoint
  `GET /api/analysis/province-gap`.
- **Annex G — Screenshots of the dashboard.** Figures of the 7 analytical pages of the system in
  execution (`frontend`, backend at `http://127.0.0.1:8000`), captured on July 2 and 5
  2026. These screenshots support Figures 1–6 in Chapter IV and show the same
  values cited in the body of the document (e.g. r = 0.927 in Correlations; R² = 0.862 in
  Projections; AUC = 0.795 in Model IA).

---

## Annex F — Home internet access by province (2025)

> **Table F1.** *Complete ranking of the 24 provinces by home internet access,
> with urban-rural disaggregation (July 2025).*

| # | Province | Total (%) | Urban (%) | Rural (%) | U-R gap (pp) |
|---|---|---|---|---|---|
| 1 | Azuay | 86.3 | 91.0 | 79.5 | 11.5 |
| 2 | Pichincha | 84.7 | 85.7 | 76.5 | 9.2 |
| 3 | Succumb yourselves | 79.8 | 87.1 | 69.8 | 17.3 |
| 4 | Manabi | 78.7 | 79.6 | 77.5 | 2.1 |
| 5 | Zamora Chinchipe | 78.7 | 81.2 | 75.5 | 5.7 |
| 6 | The Gold | 78.1 | 79.7 | 70.0 | 9.7 |
| 7 | Cañar | 76.6 | 77.1 | 76.2 | 0.9 |
| 8 | Tungurahua | 73.3 | 72.3 | 73.7 | −1.4 |
| 9 | Carchi | 73.3 | 80.4 | 66.5 | 13.9 |
| 10 | Loja | 71.0 | 78.8 | 53.5 | 25.2 |
| 11 | Santo Domingo de los Tsáchilas | 70.2 | 70.2 | 69.6 | 0.6 |
| 12 | Saint Helena | 69.6 | 70.8 | 57.0 | 13.8 |
| 13 | Guayas | 68.2 | 71.1 | 52.9 | 18.1 |
| 14 | Chimborazo 67.3 | 86.6 | 47.4 | 39.2 |
| 15 | Imbabura | 66.8 | 78.9 | 48.5 | 30.4 |
| 16 | Galapagos | 66.1 | 72.9 | 60.3 | 12.6 |
| 17 | Bolivar | 64.2 | 83.5 | 51.2 | 32.3 |
| 18 | Cotopaxi | 63.7 | 79.3 | 54.9 | 24.4 |
| 19 | The Rivers | 63.4 | 66.6 | 57.2 | 9.3 |
| 20 | Orellana | 62.8 | 73.5 | 44.2 | 29.4 |
| 21 | Emeralds | 62.6 | 67.0 | 55.2 | 11.9 |
| 22 | Morona Santiago | 61.8 | 90.5 | 52.8 | 37.6 |
| 23 | Napo | 55.4 | 76.3 | 48.5 | 27.8 |
| 24 | Pastaza (unstable estimate) | 20.3 | 71.9 | 15.6 | 56.3 |
| — | **National** | **71.3** | **76.6** | **58.7** | **17.9** |

*Note.* Own elaboration based on the re-aggregation of the ENEMDU-TIC microdata for July
2025 (INEC, 2025), applying the expansion factor (`fexp`). The module sample
It includes 8,607 homes. Estimates of the rural cut in provinces with subsamples
Smaller ones carry a greater margin of error.

---

## Annex G — Screenshots of the running dashboard

> **Figure G1.** *Dashboard page.* KPIs 2025-2026, evolution of ICT indicators, gap
> urban-rural, quintile 1 vs quintile 5 and regional context.

![Annex G1. Dashboard Page](figures/annex_g/dashboard.png)

> **Figure G2.** *Gaps Page.* Urban-rural comparison, by income quintile and by
> ethnicity for the six main ICT indicators.

![Annex G2. Gaps Page](figures/annex_g/brechas.png)

> **Figure G3.** *Correlations page.* Interactive Pearson correlation explorer and
> Spearman between pairs of variables (GDP per capita vs. internet use: r = 0.927; N = 25).

![Annex G3. Correlations Page](figures/annex_g/correlaciones.png)

> **Figure G4.** *Trends Page.* Crossover of time series: poverty vs. internet,
> suitable employment vs. internet, and poverty by geographic area (2007–2025).

![Annex G4. Trends Page](figures/annex_g/tendencias.png)

> **Figure G5.** *Provinces Page.* Choropleth map of home internet access by
> province (2025), ranking of the 24 provinces, KPIs of greatest/lowest access and gap
> territorial, and urban-rural detail table by province.

![Annex G5. Provinces Page](figures/annex_g/provinces.png)

> **Figure G6.** *Projections Page.* Projection to 2030 with band of scenarios,
> methodology and validation by backtesting (MAE/MAPE), gap closing horizon
> urban-rural, multiple regression explanatory model (R² = 0.862) and external validation
> against the IMF's World Economic Outlook and the ITU/UN 2030 connectivity goals.

![Annex G6. Projections Page](figures/annex_g/projections.png)

> **Figure G7.** *AI Model Page.* Predictive model of home internet access
> (logistic regression and Random Forest on ENEMDU-TIC microdata): performance metrics
> (AUC, accuracy, precision, sensitivity, F1), determinants and importance of variables,
> confusion matrices, evolution of determinants 2022–2025 and profile map
> territorial areas identified by K-means.

![Annex G7. IA Model Page](figures/annex_g/ia_model.png)

*Household simulator (AI Model page).* The same page includes a simulator that, for a hypothetical
household, returns the probability of internet access according to the 2025 logistic regression
and compares it with the national baseline (71.4%). It is fed by the endpoints
`GET /api/ml/simulador/config` and `POST /api/ml/simular`; it clips numeric inputs to the observed
range, offers data-derived preset profiles (which omit unstable provinces) and states in the
interface that the result is associational and not causal. Its design is described in §5.1.1. No
dedicated screenshot of the simulator is included in this annex.

*Note.* Own elaboration. Captures generated with the system running (FastAPI backend
at `http://127.0.0.1:8000`, React frontend) on July 2 and 5, 2026; reproducible
following the instructions in `README.md`.
