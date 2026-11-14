# Annexes

- **Annex A — Variable dictionary.** World Bank and INEC variables, microdata fields, and the full list of predictors of the household model.
- **Annex B — Data collection and reproducibility.** Effective coverage of the sources, characteristics of each ENEMDU-ICT wave, and execution order of the processing.
- **Annex C — Cleaning and transformation.** Problems of the raw data, transformations, and example of restructuring to long format.
- **Annex D — Projection and machine learning methods.** Methodological notes and configuration of each technique.
- **Annex E — System architecture, traceability, and verification.** Layer diagram, traceability from objectives to services, tests by requirement, development increments, and software versions.
- **Annex F — Extended results tables.** Internet access by province in 2025.
- **Annex G — Dashboard captures.** Views of the system in operation.
- **Annex H — Affordability of an AI subscription by income quintile.** Scenario analysis summarized in §4.7.

---

## Annex A — Variable dictionary

> **Table A1.** *World Bank variables (World Development Indicators).*

| Variable | Code | Unit | Operational definition | Primary source |
|---|---|---|---|---|
| Internet use | IT.NET.USER.ZS | % of population | Individuals who used the internet in the last three months, from any location and device | ITU |
| Mobile telephone subscriptions | IT.CEL.SETS.P2 | per 100 inhabitants | Active cellular telephone subscriptions, prepaid and postpaid | ITU |
| Fixed broadband subscriptions | IT.NET.BBND.P2 | per 100 inhabitants | Fixed internet accesses with a download speed of at least 256 kbit/s | ITU |
| GDP per capita | NY.GDP.PCAP.CD | Current USD | Gross domestic product divided by mid-year population | World Bank and OECD national accounts |
| International poverty | SI.POV.DDAY | % of population | Population living on less than USD 2.15 per day at 2017 international prices (PPP) | World Bank |
| Adult literacy | SE.ADT.LITR.ZS | % of people aged 15 and over | People who can read and write a short, simple statement | UNESCO (UIS) |
| Public spending on education | SE.XPD.TOTL.GD.ZS | % of GDP | Total public spending, current and capital, on education | UNESCO (UIS) |
| Total unemployment | SL.UEM.TOTL.ZS | % of the labor force | Labor force without employment that seeks work; modeled estimate | ILO |
| Urban population | SP.URB.TOTL.IN.ZS | % of total | Population living in urban areas according to the national definition | United Nations Population Division |

*Note.* Own elaboration based on World Bank (2026). GDP per capita in current USD does not reflect purchasing power. World Bank poverty is not INEC income poverty, which uses a national line.

> **Table A2.** *INEC ICT indicators (ENEMDU-ICT tabulations).*

| Indicator | Operational definition | Reference population |
|---|---|---|
| Households with internet access (%) | Households with internet service in the dwelling, of any type of connection | All households |
| People who use the internet (%) | People who used the internet in the last 12 months, from any location and device | People aged 5 and over |
| People with an activated cell phone (%) | People with a cell phone with an active line | People aged 5 and over |
| People with a smartphone (%) | People with a smartphone | People aged 5 and over |
| Digital illiteracy (%) | People without an activated cell phone, without computer use, and without internet use in the last 12 months | People aged 15 to 49 |
| Household technological equipment (%) | Households with at least one technological device (desktop computer, laptop, or tablet) | All households |

*Note.* Own elaboration based on INEC (2025b). The available disaggregations are national, area (urban and rural), sex, per capita income quintile, level of education, and ethnic self-identification. The historical series from 2014 to 2020 comes from the multipurpose survey (December) and that from 2022 to 2025, from the ICT module (July); there is no data for 2021.

> **Table A3.** *ENEMDU-ICT microdata fields used to build the household model variables.*

| Study variable | Microdata field | Construction |
|---|---|---|
| Household internet access | vi20 | 1 if the household has internet service (value 1); 0 if not (value 2) |
| Expansion factor | fexp | Used as is as the sampling weight |
| Area | area | 1 = urban; 2 = rural |
| Province | ciudad | The first two digits of the six-digit code identify the province |
| Owned dwelling | vi14 | 1 if the dwelling is being paid off (3) or fully paid (4) |
| Members, minors, and students | p03, p07 (persons) | Count of members; count of minors under 18; 1 if any member attends classes |
| Household head | p04 | Person with relationship 1 |
| Head's sex and age | p02, p03 | 1 = male, 2 = female; age in completed years |
| Head's education | nnivins | 1 = none; 2 = literacy; 3 = basic; 4 = secondary or high school; 5 = higher |
| Head's occupation | condact | 1 if the activity status is between 1 and 6 |
| Head's insurance | p05a | 1 if the value is other than 10 ("none") |
| Per capita income | ingpc | Household per capita income; its logarithm is used |
| Household identifier | ciudad, conglomerado, panelm, vivienda, hogar | Composite key that joins the household and persons databases |

*Note.* Own elaboration based on the 2022–2025 ENEMDU-ICT microdata (INEC, 2025b) and the dataset-building program. The published household identifier is not reliable in all waves (in 2023 it appears in scientific notation), so the composite key is used.

> **Table A4.** *The 37 predictors of the household internet access model.*

| Family | Predictors | No. |
|---|---|---|
| Territory | Urban area (reference: rural); 23 province indicators (reference: Azuay) | 24 |
| Household head | Female sex (reference: male); education literacy, basic, secondary or high school, and higher (reference: none); age; employed; insured | 8 |
| Household composition | Number of members; number of minors under 18; any member attends classes | 3 |
| Dwelling | Owned dwelling | 1 |
| Income | Logarithm of per capita income | 1 |

*Note.* Own elaboration. Household technological equipment is deliberately excluded to avoid information leakage (§3.6.3). Numerical predictors are standardized only in the logistic regression.

---

## Annex B — Data collection and reproducibility

**Strategy.** The collection was designed at two levels: a macro level, with World Bank indicators for Ecuador obtained from its public API, and a micro level, with INEC household surveys obtained from the web portal through automated crawling and direct download. The automation responds to reproducibility: each program documents the exact address of each file, the date and time of the download, and its MD5 *hash*, and writes a log in JSON format.

**Incidents.** Two World Bank indicators (international poverty and literacy) failed on the first attempt due to a timeout and were obtained by repeating the query with a longer time. INEC does not publish ICT data for 2021. A compressed package of 2024 tabulations could not be extracted because of special characters in an internal name, and the equivalent Excel file was used.

**Update.** In June 2026 the process was extended to detect the most recent employment package (May 2026) and to build a layer of weighted aggregates from microdata. The last extraction of packages produced 439 files without errors.

**Raw data.** The downloaded and extracted files (514 files, about 791 MB) are kept in the project repository, so the processing can be repeated without new downloads. The logs of each process are stored in the repository's logs folder.

> **Table B1.** *Sources, series, and effective coverage.*

| Source | Series or dataset | Effective years | Observations |
|---|---|---|---|
| World Bank | Internet use, GDP per capita, urban population, mobile telephony | 2000–2024 | 25 per indicator |
| World Bank | Fixed broadband | 2001–2024 | 24 |
| World Bank | International poverty (USD 2.15) | 2000–2025, excluding 2001 and 2002 | 24 |
| World Bank | Public spending on education | 2000 and 2009–2024 | 17 |
| World Bank | Adult literacy | 2001–2024, with eight gaps | 16 |
| World Bank | Total unemployment | 2000–2025 | 26 |
| World Bank | Regional comparison (four indicators; Ecuador, Colombia, Peru, Bolivia, Chile, and Latin America and the Caribbean) | 2000–2024 (regional average to 2025) | 593 records |
| INEC | ICT series (six indicators; total, urban, and rural) | 2014–2025, excluding 2021 | 11 years; 198 records |
| INEC | ICT percentages by disaggregation | July 2022 to July 2025 | 432 records |
| INEC | Internet use by type of service | July 2022 to July 2025 | 24 records |
| INEC | Income poverty (national, urban, and rural) | 2007–2025 | 214 records |
| INEC | Employment (14 indicators; not used in Chapter IV) | 2007 to May 2026 | 7,349 records |
| INEC | Provincial estimates (24 provinces, total, urban, and rural) | 2022–2025 | 288 records |
| INEC | Household microdata for the model | July 2022 to 2025 | 34,766 households |
| INEC | 2022 Census, ICT use by province | 2022 | 24 provinces |
| CEPAL | Households with internet by zone (indicator 4891) and by quintile (indicator 4052) | 2000–2023 | 844 records |
| IMF | *World Economic Outlook*, current GDP per capita | 2015–2031 | 17 |

*Note.* Own elaboration based on the processed datasets. The ICT series is taken from the series tabulation of the most recent publication; the downloaded files correspond to the 2017 to 2025 publications. The explanatory model of Chapter IV uses the 17 years in which the four series coincide (2000 and 2009–2024).

> **Table B2.** *ENEMDU-ICT waves: households, expansion factors, and percentage of households with internet.*

| Wave | Households in the module | Households analyzed (%) | Sum of factors, module | With internet, module (%) | With internet, analyzed (%) | Official INEC figure (%) |
|---|---|---|---|---|---|---|
| July 2022 | 8,937 | 8,855 (99.1) | 4,857,175 | 60.4 | 60.5 | 60.4 |
| July 2023 | 8,616 | 8,525 (98.9) | 5,022,207 | 62.2 | 62.4 | 62.2 |
| July 2024 | 8,931 | 8,860 (99.2) | 5,146,753 | 66.0 | 66.2 | 66.0 |
| July 2025 | 8,607 | 8,526 (99.1) | 5,256,715 | 71.3 | 71.4 | 71.3 |
| Total | 35,091 | 34,766 (99.1) | — | — | — | — |

*Note.* Own elaboration based on the household files of each wave (INEC, 2025b). The module percentages were computed with the internet access variable and the expansion factor of all households with data; those of the analyzed households, on the set of 34,766 households with complete information. The official figures are those of the INEC tabulations. The difference of up to 0.2 percentage points between columns is due to households without complete information.

> **Table B3.** *Execution order of the processing.*

| Step | Program | Input | Output |
|---|---|---|---|
| 1 | download_banco_mundial.py; download_banco_mundial_regional.py | World Bank API | Raw files and download logs |
| 2 | download_inec_tic.py; download_inec_socio_v2.py | INEC portal | Raw files and download logs |
| 3 | extract_zips.py | Compressed packages | Extracted files and extraction log |
| 4 | clean_all.py (and clean_pobreza_v2.py) | Raw files | World Bank indicators, ICT series and percentages, employment, and poverty |
| 5 | build_microdata_aggregates.py | INEC microdata | Microdata aggregates and inventory |
| 6 | build_provincias_tic.py | ENEMDU-ICT microdata | Provincial estimates |
| 7 | build_ml_dataset.py | ENEMDU-ICT microdata | Set of 34,766 households |
| 8 | concentracion_peso_provincial.py | ENEMDU-ICT microdata | Weight concentration by sector |
| 9 | validacion_censo_2022.py | 2022 Census; steps 6 and 8 | Provincial validation |
| 10 | download_fmi_weo.py; cepal_brecha_andina.py | IMF and CEPALSTAT API | IMF projections and CEPAL indicators |
| 11 | descomposicion_fairlie.py; revision_reestimaciones.py | Steps 7 and 8 | Decomposition and re-estimations |
| 12 | generar_figuras_tesis.py; generar_figura_propuesta.py | Processed datasets | Figures |
| 13 | validate_data_completeness.py | Processed datasets | Completeness report |

*Note.* Own elaboration. There is no master program; the order is derived from the dependencies between inputs and outputs. Steps 5 to 8 and 10 can be run in any order among themselves once the previous ones are complete.

---

## Annex C — Cleaning and transformation

The raw files presented problems that had to be resolved before the analysis.

- **World Bank.** Twenty-seven of 234 records had no value and were removed (207 remain). The values carried up to 15 decimals and were rounded to four. The API delivers the data in descending order by year and they were reordered.
- **INEC, ICT module.** The CSVs use semicolons as field separators and decimal commas. Some files use latin-1 or cp1252 encoding, and the tabulations have headers in two or three rows. Several encodings were tried, the separator was forced, and a row-by-row reader was written that maps each column to its category.
- **INEC, employment.** The periods come as text (for example, dic-25) and with two-digit years; they were converted to numeric year and month.
- **INEC, poverty.** The Excel file has one sheet per area, empty rows at the beginning, the month only in the first row of each group, and annotations next to the years. A reader per sheet skips the empty rows, propagates the month, and cleans the annotations; values marked as not available are ignored.

All processed files use UTF-8, a comma as the field separator and a period as the decimal separator, with a single header row and without null values. The wide-format tabulations were restructured to long format (*tidy data*; Wickham, 2014). For example, the row of an INEC tabulation with the columns Encuesta, Período, Indicador, Total, Urbana, and Rural (ENEMDU, jul-25, Hogares con internet, 71.3; 76.6; 58.7) becomes three rows of the long format of Table C1.

> **Table C1.** *Example of restructuring to long format.*

| indicador | anio | area | valor | fuente |
|---|---|---|---|---|
| Hogares con acceso a internet (%) | 2025 | Total | 71.3 | INEC-ENEMDU-TIC |
| Hogares con acceso a internet (%) | 2025 | Urbana | 76.6 | INEC-ENEMDU-TIC |
| Hogares con acceso a internet (%) | 2025 | Rural | 58.7 | INEC-ENEMDU-TIC |

*Note.* Own elaboration based on INEC (2025b). The column names and the decimal separator are those of the processed files.

**Validation.** After cleaning, figures were contrasted with the official publications: the GDP and internet use values coincide with those of the World Bank; the 71.3% of households with internet in 2025 and the percentages by quintile and area, with the INEC tabulations; and the unemployment rate for December 2025 (2.6%) and the national poverty for December 2025 (21.37%), with the official bulletins.

**Microdata.** In June 2026 a layer of weighted aggregates by area, province, sex, and age groups from the microdata was added. That layer complements the tabulations, which remain the reference for the published national figures. The initial generic provincial aggregate mixed provinces because it did not preserve the leading zero of the code and computed the proportion on an inadequate variable; it was replaced by a specific re-aggregation of household internet access, which reproduces the INEC national value with a difference of less than 0.1 percentage points.

---

## Annex D — Projection and machine learning methods

**Projections.** The catalog offers 19 annual series: six from INEC-ENEMDU-ICT, nine from the World Bank, and four of INEC poverty. A series requires at least four observations. For each one, a linear regression with prediction intervals and a Holt smoothing are computed, and the API adds ARIMA and a moving average. The validation withholds the last two years; the recommended method is the one with the lowest MAPE. The scenarios start from the recommended projection: the trend is its central value, and the optimistic and pessimistic are the upper and lower limits of the 80% prediction interval of the linear regression.

The urban-rural gap is projected by fitting a linear regression to the urban minus rural series of each indicator. If the slope is negative, the closing year is the crossing of the line with zero, provided it is later than the last data point; if it is positive, the gap is classified as widening. At least four years with simultaneous data for both areas are required.

**Limitations.** The series are short (from 4 to 26 observations), so the R² and the *p* value can be unstable. The methods extrapolate the historical trend without incorporating policies or shocks. The absence of 2021 is treated as one more year. The prediction intervals widen at long horizons.

**Machine learning.** The set of 34,766 households was built with the household and persons microdata of the four waves, joined with a composite key. All phases use the expansion factor as a weight. The logistic regression is trained with standardized numerical predictors; the random forest uses the original values. That both models perform similarly does not allow concluding that the relationship is additive or monotonic. The clustering of the 24 provinces uses four standardized traits, and the selection of k by silhouette yielded k = 3.

**Limitations.** The waves are repeated cross-sections, not a panel, so the coefficients describe associations and not causal effects. With 71.4% of households with access in 2025, there is class imbalance. The clustering gathers only 24 units, with a moderate silhouette.

> **Table D1.** *Configuration of the analysis techniques.*

| Technique | Configuration |
|---|---|
| Linear trend | Least squares (scipy.stats.linregress); Draper and Smith prediction intervals at 80% and 95%; values truncated at zero |
| Holt | statsmodels, estimated initialization and parameters optimized with the library's default criterion |
| ARIMA | Candidate orders (1,1,1), (0,1,1), (1,1,0), and (0,2,1); the one with the lowest AIC is chosen |
| Moving average | Window of 3 years; constant projection equal to the average of the last three years |
| Backtesting | Withholding of the last 2 years; MAE and MAPE; minimum of 4 training observations for Holt |
| Horizon | From 1 to 15 years |
| Logistic regression | L2 penalty with C = 1, maximum of 2,000 iterations, seed 42; standardized numerical predictors; sampling weight |
| Random forest | 300 trees, minimum of 5 observations per leaf, seed 42; sampling weight |
| Partition | 75% training and 25% test, stratified by the target variable; seed 42 |
| Repeated AUC | 30 stratified 75/25 splits with seeds from 0 to 29 |
| Grouped validation | Five folds grouped by sector (city plus cluster), 2025 wave |
| K-means | k-means++ initialization, 10 starts, seed 42; k between 2 and 5 by silhouette |
| Fairlie decomposition | Seed 20260515; 1,000 orderings in the point estimate and 40 per replication; 1,000 cluster *bootstrap* replications |
| Provincial instability criterion | A sector with more than 40% of the provincial expansion weight |

*Note.* Own elaboration based on the system code. The decomposition program uses 1,000 replications by default, those of the result reported in Chapter IV. The L2 penalty with C = 1 is the default configuration of scikit-learn.

---

## Annex E — System architecture, traceability, and verification

**Layer diagram of the *backend*.** The arrows indicate the direction of the dependencies.

```
 React client ──HTTP/JSON──►   presentation/api.py        REST routes, validation, CORS
                                      │ calls
                                      ▼
                               use_cases/                 AnalysisService, ForecastService,
                                      │                   MLService and DataPort port
                                      │ reads through the port
                                      ▼
                               infrastructure/            DataRepository: CSV to memory
                               data_repository.py         (implements DataPort)

                               domain/entities.py         Pydantic entities (not imported
                                                          by the services)

 main.py (composition): creates DataRepository and the three services and injects them into create_router
```

> **Table E1.** *Traceability from objectives to views, API routes, and services.*

| Objective | View | API routes | Service |
|---|---|---|---|
| SO1 | Trends (/tendencias) | /api/analisis/pobreza-vs-internet; /api/analisis/empleo-vs-internet; /api/pobreza; /api/tic/series | AnalysisService.evolucion_pobreza_vs_internet, evolucion_empleo_vs_internet |
| SO1 | Story (/) and Details (/detalles) | /api/kpis; /api/tic/series; /api/tic/porcentajes; /api/analisis/brecha-quintil; /api/analisis/brecha-provincia; /api/banco-mundial/comparacion-regional; /api/comparativo/fuentes | AnalysisService.calcular_kpis, brecha_por_quintil, brecha_provincia, comparacion_regional |
| SO1 | No dedicated view | /api/analisis/tendencias | AnalysisService.analizar_tendencias |
| SO2 | Digital gaps (/brechas) | /api/analisis/brecha-urbano-rural; brecha-quintil; brecha-etnia; brecha-desagregaciones; resumen-tic; /api/tic/uso-internet | AnalysisService.brecha_urbano_rural, brecha_por_quintil, brecha_por_etnia, desagregaciones_tic, resumen_tic |
| SO2 | Provinces (/provincias) | /api/analisis/brecha-provincia | AnalysisService.brecha_provincia |
| SO2 | No dedicated view | /api/analisis/perfil-brecha | AnalysisService.perfil_brecha_digital |
| SO2 | AI model (/modelo-ia), typology | /api/ml/clustering-provincias | MLService.clustering_provincias |
| SO3 | Correlations (/correlaciones) | /api/analisis/correlacion | AnalysisService.correlacion_indicadores |
| SO3 | No dedicated view | /api/analisis/matriz-correlaciones | AnalysisService.matriz_correlaciones |
| SO3 | Projections (/proyecciones), explanatory model | /api/analisis/regresion-multiple | ForecastService.regresion_multiple |
| SO3 | AI model, model and determinants | /api/ml/modelo-acceso; /api/ml/evolucion-determinantes | MLService.modelo_acceso, evolucion_determinantes |
| SO3 | AI model, simulator | GET /api/ml/simulador/config; POST /api/ml/simular | MLService.simulador_config, simular |
| SO4 | Projections | /api/prediccion/catalogo; /api/prediccion/{serie_id}; /api/prediccion/cierre-brecha | ForecastService.catalogo, proyectar, cierre_brecha |
| SO4 | Projections, external contrast | /api/prediccion/validacion-externa | ForecastService.validacion_externa |
| Cross-cutting | All (connection status) | /api/status | DataRepository.summary |

*Note.* Own elaboration based on the API routes module and the calls of each dashboard page. The API also exposes data query routes (World Bank, employment, poverty, and microdata) that are not assigned to an objective. There are 40 routes in total.

> **Table E2.** *Requirements, automated tests, and result.*

| Requirement | Test files | Tests | What they verify | Result |
|---|---|---|---|---|
| FR1 | Analysis; API | 8 | KPIs, trends on a perfect series, crossings of poverty and employment with internet | Passing |
| FR2 | Analysis; API | 11 | Gaps by area, quintile, and ethnicity (with the most recent period), profile, disaggregations, and regional comparison | Passing |
| FR3 | Analysis; API | 8 | Provincial structure, territorial summary, flagging of unstable estimates, and invalid year | Passing |
| FR4 | Machine learning | 3 | Structure, order by access, and fixed k | Passing |
| FR5 | Analysis; API | 9 | Pairwise correlation, invalid code, symmetric matrix, and interpretation | Passing |
| FR6 | Forecasting; API | 3 | Structure of the multiple regression and VIF | Passing |
| FR7 | Machine learning | 10 | Structure, metrics, ROC curve, coefficients, invalid year, determinism, evolution, specificity, and repeated AUC | Passing |
| FR8 | Machine learning; API | 9 | Probability in range, monotonicity in income and education, clipping of values, profiles without unstable provinces, and invalid inputs | Passing |
| FR9 | Forecasting; API | 11 | Catalog, projection, three models, horizon limits, error metrics, and nonexistent series | Passing |
| FR10 | Forecasting; Machine learning; API | 5 | Closing of the gap and contrast with the IMF and the ITU target | Passing |
| Security (§3.10.2) | API; package extraction | 18 | CORS, literal and limited filters, paths outside the destination, symbolic links, and package limits | Passing |
| Data and completeness | API; data validation | 8 | Status, internet use, microdata, and detection of missing datasets | Passing |
| Total | Six files | 103 | | 103 passing |

*Note.* Own elaboration. Result of running the *backend* suite with the Python version and libraries of Table E4. The tests do not fix the forecast error metrics or the AUC (they only require an AUC above 0.65). The frontend adds 13 translation catalog tests, also passing. Accessibility (NFR5) is verified with an automated audit of the frontend and not with this suite.

> **Table E3.** *Development increments reconstructed from the version history.*

| Increment | Period | Product | Evidence (commits) |
|---|---|---|---|
| 1 | April 9 to June 28, 2026 | Data download and cleaning; analysis and forecasting service with linear regression and Holt; API; initial dashboard; tests; microdata and provincial gap | 306bdcc, 80aa615, 40ee423, 6ebf059 |
| 2 | July 2 to 6, 2026 | Interface redesign; machine learning service; AI model view and choropleth map; external validation with IMF and ITU; VIF and ROC curve | ded4bab, 6bb4c3f, 42a523c, 6cd2b3b, 890f965 |
| 3 | July 20 to August 25, 2026 | Comparison of projection models; ARIMA and moving average; configurable API base URL; bilingual interface | 82761a5, 73a73d3, 90226ba, dbd7989, 1f33424 |
| 4 | September 13 to 26, 2026 | Visual identity; light and dark themes; accessibility and audit of 238 states; secure CORS and filters; safe package extraction; data port; lazy loading of routes | 4c25a68, 4748329, e05d328, 6cfb0b1, c047e45, 76f38c6 |
| 5 | November 8 and 9, 2026 | Editorial redesign (Story and Details); flagging of unstable estimates; validation with the 2022 Census; Fairlie decomposition; household simulator; re-estimations; defense mode; CEPAL Andean indicators | 50c87dd, 4c40a93, 9c0d5f3, f24b3d6, 7e0bc8b, 6a911f5, fd6c048, 9686519 |

*Note.* Own elaboration based on the repository version history (`git log`). The increments are a later grouping by theme and period.

> **Table E4.** *Software versions.*

| Component | Declared minimum | Verified version |
|---|---|---|
| Python | 3.12 | 3.14.6 |
| FastAPI | 0.135.0 | 0.139.2 |
| Starlette (FastAPI dependency) | — | 1.3.1 |
| Pydantic (FastAPI dependency) | — | 2.13.4 |
| Uvicorn | 0.44.0 | 0.51.0 |
| pandas | 3.0.0 | 3.0.3 |
| NumPy | 2.4.0 | 2.5.1 |
| SciPy | 1.17.0 | 1.18.0 |
| statsmodels | 0.14.0 | 0.14.6 |
| scikit-learn | 1.5.0 | 1.9.0 |
| openpyxl | 3.1.0 | 3.1.5 |
| requests | 2.32.0 | 2.34.2 |
| matplotlib | 3.9.0 | 3.11.1 |
| python-docx | 1.1.0 | 1.2.0 |
| pytest | 8.0.0 | 9.1.1 |
| httpx | 0.27.0 | 0.28.1 |
| Node.js | 18 | 26.0.0 |
| React and React DOM | 19.2.4 | 19.2.5 |
| react-router-dom | 7.14.0 | 7.18.3 |
| Recharts | 3.8.1 | 3.8.1 |
| lucide-react | 1.8.0 | 1.8.0 |
| Vite | 8.0.4 | 8.2.2 |
| React plugin for Vite | 6.0.1 | 6.0.1 |
| ESLint | 9.39.4 | 9.39.4 |
| Playwright | 1.61.1 | 1.61.1 |
| axe-core | 4.10.3 | 4.10.3 |

*Note.* Own elaboration. The Python versions come from the project's virtual environment and the client ones, from the npm lock file. The Python requirements file declares only minimum versions and there is no lock file for Python; the client ones are declared with the npm compatibility prefix (^).

---

## Annex F — Household internet access by province (2025)

> **Table F1.** *Full ranking of the 24 provinces by household internet access,
> with urban-rural disaggregation (July 2025).*

| # | Province | Total (%) | Urban (%) | Rural (%) | U-R gap (pp) |
|---|---|---|---|---|---|
| 1 | Azuay | 86.3 | 91.0 | 79.5 | 11.5 |
| 2 | Pichincha | 84.7 | 85.7 | 76.5 | 9.2 |
| 3 | Sucumbíos | 79.8 | 87.1 | 69.8 | 17.3 |
| 4 | Manabí | 78.7 | 79.6 | 77.5 | 2.1 |
| 5 | Zamora Chinchipe | 78.7 | 81.2 | 75.5 | 5.7 |
| 6 | El Oro | 78.1 | 79.7 | 70.0 | 9.7 |
| 7 | Cañar | 76.6 | 77.1 | 76.2 | 0.9 |
| 8 | Tungurahua | 73.3 | 72.3 | 73.7 | −1.4 |
| 9 | Carchi | 73.3 | 80.4 | 66.5 | 13.9 |
| 10 | Loja | 71.0 | 78.8 | 53.5 | 25.2 |
| 11 | Santo Domingo de los Tsáchilas | 70.2 | 70.2 | 69.6 | 0.6 |
| 12 | Santa Elena | 69.6 | 70.8 | 57.0 | 13.8 |
| 13 | Guayas | 68.2 | 71.1 | 52.9 | 18.1 |
| 14 | Chimborazo | 67.3 | 86.6 | 47.4 | 39.2 |
| 15 | Imbabura | 66.8 | 78.9 | 48.5 | 30.4 |
| 16 | Galápagos | 66.1 | 72.9 | 60.3 | 12.6 |
| 17 | Bolívar | 64.2 | 83.5 | 51.2 | 32.3 |
| 18 | Cotopaxi | 63.7 | 79.3 | 54.9 | 24.4 |
| 19 | Los Ríos | 63.4 | 66.6 | 57.2 | 9.3 |
| 20 | Orellana | 62.8 | 73.5 | 44.2 | 29.4 |
| 21 | Esmeraldas | 62.6 | 67.0 | 55.2 | 11.9 |
| 22 | Morona Santiago | 61.8 | 90.5 | 52.8 | 37.6 |
| 23 | Napo | 55.4 | 76.3 | 48.5 | 27.8 |
| 24 | Pastaza (unstable estimate) | 20.3 | 71.9 | 15.6 | 56.3 |
| — | **National** | **71.3** | **76.6** | **58.7** | **17.9** |

*Note.* Own elaboration based on the re-aggregation of the July 2025 ENEMDU-ICT microdata (INEC, 2025b), with the expansion factor. The module sample comprises 8,607 households. The rural estimates of provinces with small subsamples carry a larger margin of error. The Pastaza estimate is flagged as unstable because a single sector concentrates 61.6% of its expansion weight (threshold: 40%; §3.4).

---

## Annex G — Dashboard captures in operation

The captures were obtained on November 14, 2026 with the system in operation (local API and development client), in Spanish, light theme, and a desktop window 1,440 px wide. Each image shows the most informative region of the view, up to about 1,100 px tall. They correspond to the interface after the editorial review of November 2026 and include the eight analytical views and the household simulator. They show figures cited in the body of the document (for example, 71.3% of households with internet, *r* = 0.927 in Correlations, AUC = 0.795 in AI model, and provincial range of 30.9 pp in Provinces).

> **Figure G1.** *Story view (entry page).* Headline with the main result, introduction to the problem and the data, map of households with internet by province, and heading of the first section (urban and rural access, 2014–2025). The rest of the page covers, with each section headed by its finding, the current gaps, the regional position, the association with socioeconomic factors, the decomposition, the projections, the limits, the implications, and the conclusion.

![Annex G1. Story view (entry page)](figuras/anexo_g/dashboard.png)

> **Figure G2.** *Details view.* Introduction to the view and cards for the six key indicators (households with internet, 71.3%; people who use the internet, 80.1%; smartphone, 59.3%; digital illiteracy, 2.1%; income poverty, 21.4%; unemployment, 3.1%), each with its source and period. Below, the panels on evolution, inequality, territory, regional context, and sources.

![Annex G2. Details view](figuras/anexo_g/detalles.png)

> **Figure G3.** *Digital gaps view.* Introduction to the view and urban-rural comparison of the ICT indicators (initial tab), with tabs for income quintile, ethnicity, sex, and education, 2025 summary, and internet use.

![Annex G3. Digital gaps view](figuras/anexo_g/brechas.png)

> **Figure G4.** *Correlations view.* Introduction and explorer of Pearson and Spearman correlation between pairs of variables (GDP per capita versus internet use: *r* = 0.927; *n* = 25), with the reading of the *p* value and the warning about spurious correlations.

![Annex G4. Correlations view](figuras/anexo_g/correlaciones.png)

> **Figure G5.** *Trends view.* Introduction and crossing of series: smartphone by area, poverty versus internet, adequate employment versus internet, and poverty by area (2007–2025).

![Annex G5. Trends view](figuras/anexo_g/tendencias.png)

> **Figure G6.** *Provinces view.* Range observed between provinces with a stable estimate (30.9 pp; it is not an estimate of the territorial gap), indicators of highest and lowest access, choropleth map of household internet access (2025), and *ranking* of the 24 provinces; further below, the urban-rural detail table.

![Annex G6. Provinces view](figuras/anexo_g/provincias.png)

> **Figure G7.** *Projections view.* Introduction, projection to 2030 with the Holt, OLS, and ARIMA lines and the 80% confidence band, and methodology and retrospective validation panel (*backtesting*; MAE and MAPE). Further below, the closing of the urban-rural gap, the associational multiple regression (R² = 0.86), the external contrast with the IMF *World Economic Outlook*, and the 2030 targets of the ITU and the UN.

![Annex G7. Projections view](figuras/anexo_g/proyecciones.png)

> **Figure G8.** *AI model view.* Wave selector, sample size, AUC of the logistic regression and of the random forest (0.795 and 0.798), comparative table of metrics, and determinants and importances. Further up, the simulator; further down, the confusion matrices, the 2022–2025 evolution, and the K-means territorial profiles.

![Annex G8. AI model view](figuras/anexo_g/modelo_ia.png)

> **Figure G9.** *Household simulator view (AI model view).* Typical household of the sample (head with basic education, urban area, Guayas), with the estimated probability of having internet (76.3%) compared with the national average of the 2025 wave (71.4%, households with complete information), 4.9 pp above; the result is associative and not causal (§3.8.1).

![Annex G9. Household simulator view (AI model view)](figuras/anexo_g/simulador.png)

*Household simulator.* The simulator returns, for a hypothetical household, the probability of internet access according to the logistic regression of the 2025 wave and compares it with the national baseline (71.4%). It is fed by the routes GET /api/ml/simulador/config and POST /api/ml/simular, clips the numerical inputs to the observed range, offers predefined profiles that omit the unstable provinces, and declares in the interface that the result is associative and not causal (§3.8.1). Figure G9 shows one of those profiles.


*Note.* Own elaboration. Captures of the system in operation; reproducible with the instructions in the repository's readme file.

---

## Annex H — Affordability of an artificial intelligence subscription by income quintile

This annex develops the scenario analysis that §4.7 summarizes. Unlike the sections of Chapter IV, it does not measure the observed use of artificial intelligence (AI) —a variable not available in the ENEMDU—, but the economic burden that its adoption would represent. The actual monthly per capita income of households was used (ENEMDU-ICT microdata of July 2025, n = 8,526 households, weighted by the expansion factor) and was contrasted with the cost of a monthly subscription to a generative AI service in two price scenarios: USD 20, corresponding to the reference individual plan ChatGPT Plus (OpenAI, 2026), and USD 5, as a hypothetical reduced-plan scenario. The 2% target of the Broadband Commission corresponds to the price of an entry-level broadband service as a proportion of gross national income per capita; it does not define the affordability of an AI subscription according to the income of each quintile (Broadband Commission for Sustainable Development, 2018).

> **Table H1.** *Cost of an AI subscription as a proportion of monthly per capita income,
> by income quintile (Ecuador, 2025).*

| Income quintile | Per capita income (USD/month) | AI at USD 20/month (% of income) | AI at USD 5/month (% of income) |
|---|---|---|---|
| Q1 (poorest) | 68.3 | 29.3 | 7.3 |
| Q2 | 131.0 | 15.3 | 3.8 |
| Q3 | 192.6 | 10.4 | 2.6 |
| Q4 | 291.7 | 6.9 | 1.7 |
| Q5 (richest) | 683.5 | 2.9 | 0.7 |

*Note.* Own elaboration based on the July 2025 ENEMDU-ICT microdata (INEC, 2025b; per capita income weighted by the expansion factor). The AI prices are scenario assumptions, not observed values.

The exercise shows a difference in relative burden of nearly ten to one: for the poorest quintile, a subscription of USD 20 per month is equivalent to 29.3% of its per capita income, compared with 2.9% for the richest quintile. In the USD 5 scenario, the proportions would be 7.3% and 0.7%, respectively. These ratios compare an individual price with the mean per capita income of each quintile; they do not allow stating what proportion of households could pay for the service or establishing an official affordability threshold for AI.

The model of §4.5 identifies associations between income, education, residence, and internet access. It is plausible that those conditions also influence the contracting of paid AI services, but the ENEMDU does not ask about AI use or spending, so these data do not allow identifying households with both forms of exclusion or quantifying a possible double exclusion.

The access gaps documented in §4.2 —33.5 pp between quintiles, 28.9 pp between the Indigenous and the Mestizo population, and 17.9 pp between the urban and the rural area— bound from the outset who can use online AI services, since a household without a connection cannot use them. Gmyrek et al. (2024) reach an analogous conclusion with labor data from Latin America, including Ecuador: almost half of the jobs that could benefit from complementarity with generative AI are limited by the lack of use of digital technologies, an effect more marked in the poorest countries, so the digital divide works as a bottleneck for the potential benefits of AI. As far as the review carried out for this thesis went, no study measures AI use by household income or education in the Andean countries, which prevents empirically verifying that double exclusion (§5.4).

This analysis is prospective and scenario-based: its results depend on price assumptions that may vary —the downward trend in costs could attenuate the gap— and compare the cost of an individual subscription with household per capita income. The existence and magnitude of an AI use gap remain open empirical questions.

---

**Repository.** The project repository contains the complete metadata files (sources, collection and cleaning processes, methodologies, architecture, and variable dictionary), the programs, the raw and processed data, and the download logs that are summarized in these annexes.
