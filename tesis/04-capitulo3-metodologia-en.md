# Chapter III — Investigative Framework (Methodological design)

## 3.1 Focus and type of research

Quantitative. The study measures numerical variables (socioeconomic indicators and
technological) and analyzes their relationships using statistical techniques, in line with the framework
theory of Chapter II (§2.2.3), which substantiates each technique used. An approach is discarded
qualitative or mixed because the four guiding questions (§1.2)—evolution, current state,
statistical relationship and projection—require measuring magnitudes, directions and significance, not
interpret perceptions or discourses.

## 3.2 Type and scope

Descriptive (characterizes the evolution and state of the digital divide), correlational
(measures the association between socioeconomic factors and ICT access) and with a component
explanatory and prospective (multiple regression model and projections). This scope
combined responds directly to the structure of four specific objectives of the
Chapter I: the descriptive scope addresses SO1 (past) and part of SO2 (present); the
correlational and explanatory, to OE3; and the prospective, to OE4.

## 3.3 Design

Non-experimental (variables are not manipulated; secondary data already produced are observed)
and longitudinal (time series: World Bank 2000–2025; INEC TIC 2014–2025; INEC
employment/poverty 2007–2025/2026), with a cross-section for the diagnosis of the most
recent (2025 disaggregations). The longitudinal-transverse combination is not
redundant: the longitudinal series allows trends to be characterized and projected (SO1, SO4),
while the most recent cross section allows the gap to be disaggregated with the greatest
level of detail available—quintile, sex, ethnicity, and province—at a single point in time
comparable (OE2). The design also incorporates a **micro-level component**: the
Household microdata from the four waves of the ENEMDU-TIC module (2022–2025) are used to
model the probability of internet access at the individual household scale (§3.6.3, SO3) and
to replicate the model per wave and examine the temporal stability of its determinants.

## 3.4 Population and sample

The unit of analysis is the official aggregate indicators of Ecuador. The source
primary at the micro level is the National Survey of Employment, Unemployment and Underemployment
(ENEMDU) of INEC, probabilistic sample of households with expansion factors (`fexp`).
When working with official tabulations and secondary microdata, self-sampling is not applied;
The INEC sampling design is assumed. In particular, the Technology module
Information and Communication (ICT) of the ENEMDU corresponding to July 2025 - source of the
cross-section of diagnosis and provincial disaggregation—includes 8,607 households
respondents, weighted by the expansion factor to produce estimates
representative at the national, urban-rural and provincial levels.

**Sample design of the ENEMDU (inherited, not designed by this study).** The ENEMDU is a
household survey of a probabilistic, stratified and cluster type in two stages: in
In the first stage, the primary sampling units are selected (census tracts, both
urban and rural) within geographic strata defined by study domain (national,
urban, rural and major self-represented cities); In the second stage, they are selected
systematically the homes within each selected sector. Each household surveyed receives a
expansion factor (`fexp`)—the inverse of its selection probability, adjusted for no
response and population projection—which allows the sample estimates to represent the population
total household population of Ecuador. This study does not intervene on that design: **consumes**
the tabulations already expanded by INEC for national figures (Chapter IV, §4.1–§4.2) and, for
the provincial disaggregation (§4.2.5), reaggregates the person/household microdata from the ICT module
applying the 'fexp' itself published by INEC - never a simple count of respondents -, such
as documented in the variable dictionary (Annex A, §6.1). Ignore the expansion factor when
reaggregating microdata would have systematically underestimated provinces with rural sectors
oversampled for reasons of statistical precision, an error that was detected and corrected during
the construction of `data/processed/inec_tic_provincias.csv` (see methodological note of the same annex).

**Stability criterion for provincial estimates.** Provincial subsamples are small and, in some cases, the expansion weight is concentrated in a few households. For each province and year, the share of the provincial expansion weight (`fexp`) held by its heaviest census sector—the primary sampling unit, identified by the combination of the `ciudad` and `conglomerado` fields of the microdata—was computed, and an estimate was defined as **unstable** when a single sector holds more than 40 % of that weight, because the weighted value then depends on a few households rather than on the whole subsample (script `data/scripts/concentracion_peso_provincial.py`, output `data/processed/concentracion_peso_provincial.csv`). Of the 96 province-year estimates for 2022 to 2025, four exceed the threshold (Morona Santiago 2023, 44.9 %; Napo 2024, 60.2 %; Pastaza 2024, 69.7 %; and Pastaza 2025, 61.6 %), and the highest remaining concentration is 32.6 %, so the threshold separates clearly different cases. Unstable estimates are published with their figure but are excluded when determining the extreme provinces and the territorial gap. The subsample size (*n*) is reported as complementary information and is not used as an exclusion criterion.

**Analytical subsample of the household level model.** For the learning component
automatic (§3.6.3) a consolidated dataset was built with the four waves of the ICT module
(July 2022, 2023, 2024 and 2025), uniting the base of households with that of people through a
composite identification key (city-cluster-panel-dwelling-home) to derive the
characteristics of the head of the household and the composition of the household. The result is 34,766 homes
with complete information (between 8,525 and 8,860 per wave, more than 99% of each sample), each
with its expansion factor. The weighted aggregation of the dataset reproduces the official figures
from INEC (for example, 71.4% of households with internet in 2025, compared to 71.3% of the tabulated
official), which validates the build (script `data/scripts/build_ml_dataset.py`).

## 3.5 Operationalization of variables

> Summary; the complete detail is in `data/metadata/dictionary_variables.md`.

| Variable | Type | Indicator | Unit | Source |
|---|---|---|---|---|
| Internet access (home) | Dependent | Homes with internet | % | INEC ENEMDU-TIC |
| Internet use (people) | Dependent | People who use the internet | % | INEC ENEMDU-TIC |
| Digital illiteracy | Dependent | % people 15–49 without cell phone/PC/internet | % | INEC ENEMDU-TIC |
| Internet use (country) | Dependent | IT.NET.USER.ZS | % population | World Bank (ITU) |
| Income poverty | Independent | Poverty incidence | % | INEC ENEMDU |
| GDP per capita | Independent | NY.GDP.PCAP.CD | Current USD | World Bank |
| Education spending | Independent | SE.XPD.TOTL.GD.ZS | % GDP | World Bank (UNESCO) |
| Employment / unemployment | Independent | ENEMDU rates | % | INEC ENEMDU |
| Home internet access (micro) | Dependent (ML model) | `vi20` = 1 | Binary (0/1) | INEC ENEMDU-TIC (microdata) |
| Characteristics of the household and its boss | Independent (ML model) | area, province, housing tenure, household size and composition; sex, age, education, occupation, social security and per capita income of the head | Mixed | INEC ENEMDU-TIC (microdata) |

## 3.6 Techniques and instruments

The entire process—from the official source to the figure cited in Chapter IV—follows a
six-stage pipeline, each with its own script and its own traceability record:

```
1. Descarga        →  2. Extracción   →  3. Limpieza      →  4. Consolidación
   (API BM /            (ZIP → CSV/       (codificación,      (datasets
   scraping INEC)         XLSX)            separadores,        analíticos
                                            tidy data)          data/processed/*.csv)

5. Analysis         →  6. Presentation and visualization
   (AnalysisService /     (API REST FastAPI  →  dashboard React:
   ForecastService /      Inicio, Gaps, Correlaciones,
   MLService)             Tendencias, Provincias, Proyecciones,
                          Modelo IA)
```

### 3.6.1 Collection

Secondary data obtained through automated scripts that consume the REST API of the
World Bank (WDI v2, `data/scripts/download_banco_mundial.py`) and crawl the web portal
of the INEC (`data/scripts/download_inec_tic.py`, `download_inec_socio_v2.py`), given that the
INEC does not offer an equivalent public API. In total, 46 files were downloaded — 19 from
World Bank (9 indicators in JSON and CSV, plus a consolidated one), 17 from the ICT module of the
INEC (2017–2025, with 2021 absent due to the methodological change of the pandemic) and 10 of the
socioeconomic modules (employment and poverty)—, from which nearly 384 files were extracted
individual after decompressing the ZIP packages (`data/scripts/extract_zips.py`). Each
download generates a log in JSON format (`data/logs/`) with the date, the exact URL, the
size and the MD5 hash of the file, allowing any researcher to verify that
obtained exactly the same data and at what time it was collected. Full detail in
`data/metadata/PROCESO_COLECCION.md`.

### 3.6.2 Processing and cleaning

The raw files presented problems typical of heterogeneous administrative sources:
mixed encoding (`latin-1`/`cp1252` instead of UTF-8), field separator with dot and
comma instead of comma, decimal separator with comma instead of period, headings distributed in
2–3 rows instead of a standard row, and wide formatting (one column per category) in
long form place. They were resolved with dedicated scripts (`clean_all.py` for Banco
World, ICT and employment; `clean_pobreza_v2.py` for the poverty Excel, with a more structured
complex) that homologate the coding, detect the correct separator, reconstruct a
single heading and restructure tabular data into long format (*tidy data*; Wickham, 2014),
in which each row is an observation, each column a variable and each cell a value. By
For example, an INEC tabulation in wide format such as:

```
Survey | Period | Indicator            | Total | Urban | Rural
ENEMDU   | jul-25  | Households with internet | 71,3  | 64,3   | 48,3
```

is transformed into the long format used by the system:

```
indicador,anio,area,valor,source
Households with internet access (%),2025,Total,71.3,INEC-ENEMDU-TIC
Households with internet access (%),2025,Urban,64.3,INEC-ENEMDU-TIC
Households with internet access (%),2025,Rural,48.3,INEC-ENEMDU-TIC
```

The result is five analytical datasets consolidated in `data/processed/` —indicators
from the World Bank, ICT series and percentages from INEC, employment and poverty rates—, which add up
8,050 records without null values, validated by contrasting a sample of figures (GDP, use of
internet, unemployment, poverty) against the corresponding official publications. Detail
complete in `data/metadata/PROCESO_LIMPIEZA.md`.

### 3.6.3 Analysis

- **Descriptive and trends:** compound annual growth rate,
  `CAGR = (final_value / initial_value)^(1/n) - 1`, where *n* is the number of years between
  both points; absolute variation per period; and linear regression
  simple value over time (`scipy.stats.linregress`), which reports the
  slope (annual rate of change), the coefficient of determination R² and the *p* value.
- **Correlational:** Pearson coefficient (linear association) and Spearman coefficient (linear association)
  monotonic, robust to outliers and non-strictly linear relationships); both
  They are calculated by pairs of variables and consolidated in a correlation matrix with their
  associated statistical significance.
- **Explanatory:** multiple linear regression by ordinary least squares (OLS,
  `statsmodels`), with the specification
  `Internet use (% population) = β₀ + β₁·GDP per capita + β₂·Poverty + β₃·Expenditure on education`,
  estimated over the years in which the four series have simultaneous data; is reported
  coefficient, standard error, *p* value, and variance inflation factor (VIF)
  of each predictor (§2.2.3), in addition to the overall significance of the model (*p* < 0.05).
- **Prospective:** two independent methods per series—linear regression with intervals of
  80% and 95% prediction (Draper and Smith, 1998 formula) and double exponential smoothing
  Holt (`statsmodels.tsa.holtwinters.Holt`)—, among which the one with the lowest error in
  a *backtesting*: each model is retrained omitting the last two observed years,
  those years are projected and compared against the real value using the mean absolute error
  (MAE) and the mean absolute percentage error (MAPE). About the recommended method
  build three scenarios (trend, optimistic and pessimistic) and, for the gap
  urban-rural, the year in which the linear trend would cross zero is estimated. Full detail
  in `data/metadata/METODOLOGIA_PREDICCION.md`.
- **Robustness of the aggregate model:** because annual series share a trend, the contrast is accompanied by robustness checks (§4.3.2): the same model with the year as trend regressor, correlations and the model in first differences between consecutive years, influence diagnostics (Cook's distance and leverage) and estimation without the year 2000 (script `data/scripts/revision_reestimaciones.py`). Each correlation uses the years with simultaneous data for the pair, so its *n* varies and is reported in Table 6. ARIMA candidates have different differencing orders (*d* = 1 and *d* = 2), so their AIC values are not strictly comparable (Hyndman & Athanasopoulos, 2021); the final choice among methods rests on out-of-sample MAPE, and §4.4.1 includes a sensitivity test with *d* fixed by the KPSS test and with the 2021 gap declared.
- **Predictive at the household level (supervised learning):** logistic regression with
  standardized numerical predictors (Hosmer et al., 2013) and random forest of 300
  trees (Breiman, 2001), trained on the microdata dataset described in §3.4 to
  predict household internet access (`vi20`) from characteristics exclusively
  socioeconomic—technological equipment is deliberately excluded to avoid leakage of
  information—. Partition 75% training / 25% testing, stratified by variable
  objective and with fixed seed; training and evaluation weighted by the
  expansion. AUC, accuracy, precision, sensitivity, F1 and confusion matrix are reported.
  on the test partition, in addition to the standardized coefficients and *odds ratios*
  (logistics) and the importances of variables (random forest). The model is retrained by
  annual wave (2022–2025) to examine the temporal stability of the determinants.
- **Household model metrics:** the logistic regression is penalized (L2, C = 1), yields no standard errors and its reference categories are rural area, male head and education "None"; AUC, accuracy, precision, sensitivity, specificity, F1, balanced accuracy, the no-information rate and the confusion matrix are reported on the test partition, with the mean and percentile interval of the AUC over 30 stratified partitions per wave, a five-fold cross-validation grouped by sector (GroupKFold) for 2025, and calibration by profiles and by deciles (Brier score).
- **External validation of provincial estimates (2022 Census):** the 2022 ENEMDU-TIC provincial estimates are contrasted with the percentage of households with fixed internet in the 2022 Population and Housing Census (INEC, 2023), computed as Yes/(Yes + No) in the "Use of Information and Communication Technologies" tabulation; MAE, mean bias and Pearson correlation by province are reported and, for province-year estimates flagged as unstable (§3.4), the census level is compared with the published estimate and with the estimate without the dominant census sector. It is a level-plausibility check, not a strict validation: the reference moment (census November 2022–2023; ENEMDU-TIC July) and the definition (fixed internet versus household internet access) differ. Script: `data/scripts/validacion_censo_2022.py`.
- **Territorial typological (unsupervised learning):** K-means clustering
  (MacQueen, 1967; k-means++ initialization, 10 bootstraps, fixed seed) of the 24 provinces
  on four standardized features of their digital divide profile (full access, access
  rural, internal urban-rural gap and variation 2022–2025); the number of groups
  selects by maximizing the silhouette coefficient (Rousseeuw, 1987) in the range k = 2–5.
- **Non-linear gap decomposition (Fairlie, 2005):** extension of the Blinder (1973) and Oaxaca
  (1973) decomposition to binary outcomes, applied to household internet access (§4.8). It
  compares urban versus rural and income-per-capita quintile 5 versus quintile 1 (weighted
  cut-offs by year) in each 2022–2025 wave and in the pooled sample with year fixed effects. A
  logit weighted by the expansion factor is estimated with log income per capita, the head's
  education, age (and its square), sex, employment and social-security affiliation, household
  size, number of minors, presence of students and home ownership, excluding area and province;
  the explained part is computed with pooled coefficients through sequential substitution of one
  group's variables by the other's, matching households by rank of predicted probability and
  averaging 1,000 random orderings of the variables; the unexplained part is the remainder of the
  gap. The 95% intervals are percentiles from a 1,000-replication cluster bootstrap (sector = city
  + cluster). Sensitivity is assessed with other group orderings, excluding unstable
  province-years and using each group's coefficients, and the method is validated against the
  linear Oaxaca-Blinder decomposition (linear probability model). This decomposition describes
  associations and does not identify causal effects.
- **External validation of projections:** the own projection of GDP per capita is
  contrasts with the IMF's *World Economic Outlook* (April 2026, downloaded from its API
public through `data/scripts/download_fmi_weo.py`) and the projections of use and access to
  internet are contrasted with the universal connectivity goals for 2030 of the ITU and the UN
  (95% threshold), distinguishing between method validation (forecast vs. forecast)
  and normative assessment (forecast versus goal).

### 3.6.4 Tools

Python 3.12 (Pandas for data manipulation; Scipy for statistical and regression testing
simple; statsmodels for OLS, VIF and Holt; scikit-learn for logistic regression, forest
random and K-means; Pedregosa et al., 2011) implements analysis services
(`AnalysisService`, `ForecastService` and `MLService`) exposed via a REST API in FastAPI
under clean architecture (Clean Architecture: domain layers, use cases and presentation), and
consumed by an interactive dashboard in React with seven visualization pages (`Home`,
`Gaps`, `Correlations`, `Trends`, `Provinces`, `Projections` and `IA Model`), which
includes provincial choropleth maps constructed on administrative boundaries of
geoBoundaries (Runfola et al., 2020). This methodological decision responds to the very nature of the
undergraduate degree work: in the institutional collection of Systems Engineering of the
ULEAM predominates applied solutions presented as degree works or projects
integrators, where the technological artifact fulfills an instrumental and demonstrative function
regarding the problem addressed, rather than a functional expansion logic typical of a product
commercial (Secular University "Eloy Alfaro" of Manabí, s. f.). Consequently, the board of this
research is restricted to the views strictly necessary to support the four
specific objectives of the study and their deepening through machine learning (page
`IA Model`). The complete system architecture is documented in `data/metadata/ARCHITECTURE.md`
and the methodology of the machine learning component in `data/metadata/METODOLOGIA_ML.md`.

> The technological product (analytics system: REST API and dashboard) and its validation
> functional are developed as a proposal for the integrative project in Chapter V — Framework
> Propositive. This chapter is limited to the research design that supports the results of the
> Chapter IV.

## 3.7 Methodological and ethical considerations

- Official open access data with CC BY 4.0 license; attribution is respected. I don't know
  collected direct information from people, so informed consent does not apply
  nor are there risks of individual identification: all figures used are
  statistical aggregates already published or reaggregated from anonymized microdata
  by INEC itself.
- ENEMDU 2020–2021 methodological breakdown (COVID-19): comparisons involving that
  period are interpreted with caution; There is no ICT data 2021.
- INEC poverty (national line) is not directly comparable with that of the Bank
  World ($2.15/day PPP); They are used as complementary perspectives.
- The 1–2 year publication lag in World Bank macroeconomic indicators
  implies that, in some recent years, the most up-to-date series available is that of
  INEC; Chapter IV explicitly indicates the cut-off year of each figure to avoid
  comparisons between different periods without warning.
- Statistical association is not interpreted as causality (§2.2.3); the findings of
  Chapter IV are written with expressions such as "is associated with" or "coincides with".
- Reproducibility: the entire process—downloading, cleaning, analysis—is executable again
  from the versioned scripts in `data/scripts/` and the logs in `data/logs/`, so
  that the figures cited in this document can be independently verified.
