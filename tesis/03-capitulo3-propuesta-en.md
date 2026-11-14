# Chapter III — Proposal

The proposal of this degree work has two inseparable components. The first is the **methodological design** with which the evidence is produced: approach, type and scope, design, population and sample, operationalization of variables, and data collection and analysis techniques (§3.1–§3.7). The second is the **technological artifact** that materializes that design: an analytics system made up of an API and a dashboard, for which the purpose and requirements (§3.8), the resources and technological decisions (§3.9), the architecture (§3.10), the development (§3.11), and the validation (§3.12) are described. The integrative project modality requires this.

The artifact does not replace the official sources or Chapter IV: it chains download, cleaning, analysis, prediction, and visualization, so that each figure can be traced to its source, the API service that produces it, and the view that displays it (Annex E).

## 3.1 Research approach and type

The approach is quantitative. The study measures numerical variables —socioeconomic and technological indicators— and analyzes their relationships with statistical techniques, following the theoretical framework of Chapter II (§2.2.3), which underpins each of them. A qualitative or mixed approach was ruled out because the four guiding questions (§1.2) —evolution, current state, statistical relationship, and projection— call for measuring magnitudes, directions, and significance, not interpreting perceptions or discourses.

## 3.2 Type and scope

The scope is descriptive, correlational, explanatory, and prospective, because each specific objective requires a different level of analysis. The descriptive component characterizes the evolution and state of the digital divide and serves SO1 (past) and part of SO2 (present). The correlational component measures the association between socioeconomic factors and ICT access and, together with the explanatory one —the multiple regression model—, answers SO3. The prospective one, based on the projections, corresponds to SO4.

## 3.3 Design

The design is non-experimental, with annual time series and repeated cross-sections (not a panel). It is non-experimental because no variable is manipulated: secondary data produced by official sources are observed.

The time series gather annual national indicators from the World Bank and INEC, whose effective coverage is summarized in Table B1 of Annex B; they make it possible to characterize trends and to project (SO1 and SO4). The July 2025 cross-section disaggregates the gap by area, quintile, sex, ethnicity, and province with the greatest detail available at a single comparable moment (SO2).

To this is added a **micro-level component**: the household microdata from the four waves of the ENEMDU-ICT module (July 2022 to 2025). Each wave is a cross-section of different households; it does not follow the same households and therefore does not constitute a panel. With them, the probability of household internet access is modeled (§3.6.3, SO3) and the model is repeated wave by wave to check whether its determinants hold over time.

## 3.4 Population and sample

**Aggregate level.** The unit of analysis is the year: each observation is the annual value of a national indicator. The target population is Ecuador in the periods covered by the official series. No sampling is applied, because all available observations of each series are used.

**Micro level.** The unit of analysis is the household. The target population is the households of Ecuador represented by the Information and Communication Technologies (ICT) module of the INEC National Survey of Employment, Unemployment, and Underemployment (ENEMDU), conducted in July of each year. No own sampling is applied. Each household carries an expansion factor published by INEC, which is used in all estimates (Annex A).

Table B2 summarizes each wave: households in the module and analyzed, sum of the expansion factors, and percentage with internet. The July 2025 wave, the source of the cross-sectional diagnosis and of the provincial disaggregation, comprises 8,607 households. The national and area figures come from the official tabulations; the provincial ones are an own re-aggregation, with subsamples of 94 to 1,276 households per province in 2025, which are interpreted with caution (§4.2.5). The standard errors and confidence intervals of this study do not incorporate the complex sampling design of the survey.

**Stability criterion for provincial estimates.** For each province and year, the proportion of the expansion weight concentrated in its heaviest sector, identified by the combination of city and cluster, was computed. An estimate was considered **unstable** when a single sector exceeds 40% of that weight, because the value then depends on few households and not on the subsample as a whole.

Of the 96 province-year estimates from 2022 to 2025, four exceed the threshold: Morona Santiago 2023 (44.9%), Napo 2024 (60.2%), Pastaza 2024 (69.7%), and Pastaza 2025 (61.6%); the highest remaining concentration is 32.6%. Unstable estimates are published with their figure, but are excluded when determining the extreme provinces and the territorial gap. The subsample size is reported as complementary information, not as an exclusion criterion.

**Analytical subsample of the household model.** The household database of the four waves was joined with the persons database through a composite key (city, cluster, panel, dwelling, and household) to derive the characteristics of the head and the household composition. The result is 34,766 households with complete information, between 8,525 and 8,860 per wave (between 98.9% and 99.2% of each sample). The weighted aggregation reproduces the official figures (71.4% of households with internet in 2025, compared with 71.3% in the tabulation), which validates the construction.

## 3.5 Operationalization of variables

Table 1 defines the study variables. The complete dictionary, with the 37 predictors of the household model, is in Annex A.

> **Table 1.** *Operationalization of variables.*

| Variable | Dimension | Indicator | Unit | Source | Coverage |
|---|---|---|---|---|---|
| Internet use (country) | Access; dependent | Individuals using the internet | % of population | World Bank (2026) | 2000–2024 |
| GDP per capita | Economic | GDP per capita | Current USD | World Bank (2026) | 2000–2024 |
| International extreme poverty | Economic | Population below USD 2.15 per day (PPP) | % of population | World Bank (2026) | 2000–2025 |
| Education spending | Educational | Public spending on education | % of GDP | World Bank (2026) | 2000, 2009–2024 |
| Unemployment; urbanization | Context | Total unemployment; urban population | % | World Bank (2026) | 2000–2025; 2000–2024 |
| Household internet access (series) | Access; dependent | Households with internet | % of households | INEC (2025b) | 2014–2025, excluding 2021 |
| ICT use by individuals | Use | Use of internet, cell phone, smartphone; digital illiteracy | % of persons | INEC (2025b) | 2014–2025, excluding 2021 |
| Income poverty | Economic | Poverty and extreme poverty (national line) | % of persons | INEC (2025a) | 2007–2025 |
| Household internet access (micro) | Model dependent | Household with internet service | Binary | INEC (2025b), microdata | 2022–2025 |
| Territory and housing | Predictors | Area, province, owned tenure | Categorical | INEC (2025b), microdata | 2022–2025 |
| Household and head | Predictors | Members, minors, students; head's sex, age, education, occupation, and insurance | Mixed | INEC (2025b), microdata | 2022–2025 |
| Household income | Predictor | Logarithm of per capita income | Monthly USD | INEC (2025b), microdata | 2022–2025 |
| Disaggregation axes | Descriptive | Area, quintile, sex, ethnicity, province | Categorical | INEC (2025b) | July 2025; province 2022–2025 |

*Note.* Own elaboration. The variable codes appear in Annex A.

## 3.6 Techniques and instruments

The process, from the official source to the figure cited in Chapter IV, follows six stages: download, extraction, cleaning, consolidation, analysis, and exposure and visualization. Each stage has its program and its traceability log; the order of execution appears in Table B3.

### 3.6.1 Data collection

All data are secondary and were obtained with automated programs: one consumes the World Bank public API (*World Development Indicators*, nine indicators) and others crawl the INEC web portal, which does not offer an equivalent API. The initial download gathered 46 files: 19 from the World Bank, 17 from the INEC ICT module (2025b), corresponding to the 2017 to 2025 publications (excluding 2021, owing to the pandemic methodological change), and 10 on employment and poverty. The last extraction of compressed packages produced 439 files without errors.

Each download generates a JSON log with the date, the exact address, the size, and the MD5 *hash* of the file, so that another researcher can verify that they obtained the same data. The raw files are kept in the repository (about 791 MB). The effective coverage of each series, which does not always coincide with the requested range, is set out in Table B1.

**Complementary sources and comparisons.** Chapter IV also uses these already-published secondary sources:

- Regional position (§4.2.7): World Bank (2026) indicators for Colombia, Peru, Bolivia, Chile, and the Latin America and the Caribbean average, and harmonized CEPAL (2025a) indicators of households with internet by area and by quintile.
- Provincial validation (§4.2.6): ICT use tabulation from the 2022 Census (INEC, 2023).
- Internet use by type of service (§4.2.8): tabulation from the July ICT module (INEC, 2025b).
- Contrast of projections (§4.4.5): IMF (2026) *World Economic Outlook* and 2030 connectivity targets of the ITU and the UN (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022).
- Artificial intelligence and affordability (§4.7 and Annex H): Microsoft AI Economy Institute (2026), Soto et al. (2025), the price of a subscription plan (OpenAI, 2026), and the affordability target of the Broadband Commission for Sustainable Development (2018).

### 3.6.2 Processing and cleaning

The raw files presented problems typical of heterogeneous administrative sources: encoding other than UTF-8, semicolons as field separators, decimal commas, headers spread over several rows, and wide format. Dedicated cleaning programs —one general and one for the poverty Excel file— standardize the encoding, detect the separator, rebuild a single header, and restructure the tabulations into long format (*tidy data*; Wickham, 2014), in which each row is an observation, each column a variable, and each cell a value (example in Table C1 of Annex C).

The result is five analytical datasets —World Bank, ICT series and percentages, employment, and poverty— totaling 8,400 records with no null values, validated against a sample of official figures. To these are added the microdata and external comparison datasets of §3.4 and §3.6.1.

### 3.6.3 Analysis

The techniques follow the order of Chapter IV; their hyperparameters appear in Table D1 of Annex D.

#### Descriptive and trends (§4.1)

For each series, the compound annual growth rate is computed, CAGR = (*V*final / *V*initial)^(1/*n*) − 1, where *n* is the number of years between the two points, along with the absolute change per period. The trend is estimated with a simple linear regression of the value on time, from which the annual slope, the R², and the *p* value are reported.

#### Gap diagnosis and territorial validation (§4.2)

The ICT indicators are disaggregated by area, quintile, sex, education, and ethnicity; the gap is the difference in percentage points between two groups. The provincial estimates re-aggregate the microdata with the expansion factor and are evaluated with the stability criterion of §3.4.

They are contrasted with the percentage of households with fixed internet in the 2022 Census (INEC, 2023), computed as Yes/(Yes + No) with no additional weighting, since it is a census count. The mean absolute error, the mean bias, and the Pearson correlation between provinces are reported. For unstable estimates, the census level is also compared with the estimate without the dominant sector.

That comparison verifies the plausibility of the level and is not a strict validation. The reference date differs (the census was conducted between November 2022 and 2023; the survey, in July) and so does the definition (the census records fixed internet; the survey, household access, which may include mobile-only access).

The regional comparison contrasts already-published values, without reprocessing microdata from other countries. Use by type of service is taken from the official tabulation, which records the first option declared.

#### Correlation and multiple regression (§4.3)

The association between internet use and each socioeconomic factor is measured with the Pearson coefficient, which captures the linear association, and with the Spearman coefficient, which captures the monotonic one and is robust to outliers. Each correlation uses the years with simultaneous data for the pair of series, so its *n* varies and is reported in Table 9.

The explanatory model is a multiple linear regression by ordinary least squares (OLS): internet use = β₀ + β₁·GDP per capita + β₂·extreme poverty + β₃·education spending, estimated on the years with simultaneous data for the four series. The coefficient, the standard error, the *p* value, and the variance inflation factor (VIF) of each predictor (§2.2.3), and the overall significance are reported.

Since annual series share a trend, the test is accompanied by robustness checks (§4.3.2). These include the model with the year as a regressor, the correlations and the first-differences model, the influence diagnostics (Cook's distance and leverage), and the estimation without the year 2000.

**Aggregate-level hypotheses.** Hi1 is tested against H01 (§1.5) with a significance level α = 0.05. Hi1 is assessed with the correlations and the multiple model of §4.3. H01 is rejected for a factor when its association is significant (*p* < 0.05), which would support Hi1 without demonstrating causality.

#### Forecasting and external contrast (§4.4)

The central method is Holt's double exponential smoothing, appropriate for annual, short series with a trend but no seasonality (§2.2.3); its parameters are estimated by minimizing the sum of squares of the one-step-ahead prediction errors. It is accompanied by two contrasts. The first is the simple linear regression on time, with 80% and 95% prediction intervals according to Draper and Smith (1998), from which the optimistic and pessimistic scenarios derive. The second is an ARIMA model whose order is chosen by the Akaike information criterion (AIC) among four candidates.

Since the candidates have different orders of differencing, their AICs are not strictly comparable (Hyndman & Athanasopoulos, 2021). The choice between methods is therefore based on the out-of-sample MAPE, and §4.4.1 includes a sensitivity analysis with differencing fixed through the KPSS test. Holt and ARIMA treat 2020 and 2022 as consecutive years, because the ICT series lacks 2021; §4.4.1 evaluates that assumption. A moving average with a window of 3 serves only as a sanity check and minimal benchmark.

The four methods are validated with *backtesting*. The last two observed years are withheld, each model is retrained without them, and the projections are compared with the actual value using the mean absolute error (MAE) and the mean absolute percentage error (MAPE). The method with the lowest MAPE is recommended for each series, and three scenarios —trend, optimistic, and pessimistic— are built on it with a horizon of one to fifteen years. For the urban-rural gap, the year in which the linear trend would cross zero is estimated.

The GDP per capita projection is contrasted with the IMF *World Economic Outlook* of April 2026. The internet use and access projections are contrasted with the 2030 universal connectivity targets of the ITU and the UN (95% threshold). The plausibility contrast (forecast versus forecast) is distinguished from the normative assessment (forecast versus target).

#### Household-level models (§4.5 and §4.6)

The predictive model estimates the probability that a household has internet from exclusively socioeconomic characteristics of the household and its head. Technological equipment is excluded, because it forms part of the same construct as the target variable and would produce information leakage.

A penalized logistic regression (Hosmer et al., 2013) and a random forest (Breiman, 2001) are compared, with a 75% training and 25% test split, stratified, with a fixed seed, and weighted by the expansion factor. The logistic regression does not produce standard errors, so its coefficients describe associations and do not allow hypothesis testing. The reference categories are rural area, male head, and education "None".

The AUC, accuracy, precision, sensitivity, specificity, F1, balanced accuracy, the no-information rate (accuracy of always predicting the majority class), and the confusion matrix are reported. The standardized coefficients and the *odds ratios* are reported; for the forest, the importance by mean impurity reduction, which tends to favor continuous variables (Strobl et al., 2007), without computing permutation importance.

Discrimination by wave is summarized with the mean and the percentile interval of the AUC across 30 stratified splits and, in 2025, with a five-fold cross-validation grouped by sector. Calibration is examined by profiles and by deciles of probability, with the Brier score. The model is retrained in each wave (2022–2025) to examine the stability of the determinants.

**Household-level hypotheses.** Hi2 is assessed against H02 (§1.5) by the sign and stability of the coefficients across the four waves (§4.5) and by the 95% intervals of the decomposition of §4.8. No per-coefficient significance test is applied, because the penalized logistic regression does not provide standard errors.

**Territorial typology.** A K-means clustering (MacQueen, 1967) classifies the 24 provinces according to four standardized traits: total access, rural access, internal urban-rural gap, and 2022–2025 change. The number of groups, between 2 and 5, maximizes the silhouette coefficient (Rousseeuw, 1987).

#### Nonlinear gap decomposition (§4.8)

The Fairlie (2005) decomposition extends that of Blinder (1973) and Oaxaca (1973) to binary outcomes. It is applied to household internet access, comparing urban versus rural and quintile 5 versus quintile 1 of per capita income (cuts weighted by year). It is estimated in each 2022–2025 wave and in the pooled sample with year fixed effects.

A weighted logit is fitted with the logarithm of per capita income, education, age and its square, sex, occupation, and insurance of the head, household size, number of minors, students, and housing tenure. Neither area nor province is included. The explained part is computed with pooled coefficients, sequentially substituting the variables of one group with those of the other. Households are matched by rank of predicted probability and 1,000 random orderings are averaged. The unexplained part is the remainder of the gap.

The 95% intervals are percentiles of a cluster *bootstrap* of 1,000 replications (sector = city plus cluster). Sensitivity is evaluated with other orderings of groups, without the unstable province-years, and with the coefficients of each group, and it is validated with the linear Oaxaca-Blinder decomposition. It describes associations and does not identify causal effects.

#### Complementary analyses (§4.7)

The regional position in artificial intelligence compares figures from secondary sources, none from household surveys. Affordability (Annex H) is a scenario calculation: the monthly price of a subscription divided by the mean monthly per capita income of each quintile, with assumptions of 20 and 5 USD.

### 3.6.4 Tools

The analysis was programmed in Python (3.12 or higher; verified with 3.14.6): pandas for the data, SciPy for the tests and simple regression, statsmodels for OLS, the VIF, Holt, and ARIMA, and scikit-learn for logistic regression, the random forest, and K-means (Pedregosa et al., 2011). Those libraries support three services —analysis, forecasting, and machine learning— that a REST API in FastAPI exposes under a clean architecture (§3.10).

A React dashboard consumes the API and presents eight analytical views and a defense mode (§3.8), with provincial choropleth maps over the geoBoundaries boundaries (Runfola et al., 2020). It is limited to the views that support the four objectives, in line with the instrumental nature of the artifact. The exact versions are recorded in Table E4 of Annex E.

## 3.7 Methodological and ethical considerations

The data are official and openly accessible, under a CC BY 4.0 license, and attribution is respected. No direct information was collected from persons: informed consent does not apply and there are no risks of individual identification, since the figures are published aggregates or re-aggregations of microdata anonymized by INEC.

The methodological break of the ENEMDU in 2020–2021 requires interpreting with caution the comparisons that involve that period; there are no ICT data for 2021. INEC income poverty (national line) is not comparable with that of the World Bank (USD 2.15 per day in PPP), so they are used as complementary perspectives.

Because of the World Bank publication lag, Chapter IV indicates the cutoff year of each figure. Statistical association is not interpreted as causality (§2.2.3).

**Reproducibility.** The download, cleaning, analysis, and figures are executed with versioned programs of the repository, which also keeps the raw data and the download logs, so that the processing can be repeated without new downloads. There is no master program: the order of execution is derived from the dependencies between inputs and outputs (Table B3).

The Python requirements file fixes only minimum versions and there is no lock file; the versions installed during verification are recorded in Table E4. The seeds are fixed: 42 in the machine learning models and 20260515 in the Fairlie decomposition. The World Bank, IMF, and CEPAL APIs may return revised values, and reproduction with other versions of the libraries was not verified.

## 3.8 Description of the proposal

The proposal is a **data analytics system on Ecuador's digital divide**, composed of a **REST API**, which runs the analysis and prediction on the processed official data, and an **interactive web dashboard** that consumes that API and presents the results. It addresses the information problem of §1.2: the INEC and World Bank data are scattered across heterogeneous sources and formats that prevent correlating them. The system brings them together and computes historical series, disaggregations, correlations, and projections on a single validated dataset that keeps the reference to its origin. It is aimed at researchers, students, and decision makers, such as MINTEL.

The dashboard exposes eight analytical views and a defense mode. **Story** presents the research from the problem to the conclusion, with each section headed by its finding and with the figures read from the API, and **Details** offers expandable cards with the full chart, the disaggregation, and the source of each indicator. **Digital gaps** disaggregates access by area, quintile, and ethnicity; **Correlations** explores the association between pairs of indicators; **Trends** crosses poverty and employment with internet access; **Provinces** presents the map and the *ranking* of the 24 provinces; **Projections** shows forecasts, validation, the explanatory model, and the external contrast; and **AI model** presents the household predictive model, the simulator, and the territorial typology. The defense mode is a presentation with live figures.

The interface is bilingual (Spanish and English) and offers a light and a dark theme. Two exploratory pages of the code, a source comparison and a microdata viewer, are not linked to any route.

Each objective has an operational representation: the historical evolution (SO1) in Trends; the current diagnosis (SO2) in Digital gaps and Provinces; the socioeconomic relationship (SO3) in Correlations and AI model; and the projection (SO4) in Projections. The full correspondence with the API routes and services is in Table E1 of Annex E.

### 3.8.1 Household simulator of the AI model view

The simulator returns the predicted probability of internet access for a hypothetical household. It operates on the penalized logistic regression of the 2025 wave (8,526 households, 37 predictors, and an AUC of 0.795 on the test partition), the same as in §4.5. The user sets per capita income, the education, age, and sex of the head, their occupation and insurance affiliation, the number of members and of minors, whether anyone is studying, housing tenure, area, and province. The response includes the household's probability, the wave's national baseline (71.4%), and the difference in percentage points.

It is exposed through two API services: one delivers the default values, the observed ranges, the categories, the provinces, and the predefined profiles, and the other validates the profile and returns the probability (Table E1). Four decisions bound its scope:

1. The model is not retrained on each query: it is fitted once per wave and kept in memory.
2. Numerical values are clipped to the observed range, and the number of minors cannot exceed the number of members, so as not to extrapolate beyond the data.
3. The predefined profiles are derived from the data —weighted median and mode— and are discarded if the group has fewer than 30 households; the rural Amazonian profile excludes the unstable provinces (§3.4), which are also flagged in the selector.
4. The interface warns that the result is associative and not causal.

It therefore illustrates the associations of the model and is not a decision instrument for individual households (§4.9.5).

### 3.8.2 System requirements

The requirements were derived from what the system does. Table 2 links them to objectives, views, and API groups.

> **Table 2.** *Functional and non-functional requirements of the system.*

| Code | Requirement | Objective | View | API group |
|---|---|---|---|---|
| FR1 | Present the evolution of ICT indicators and their crossing with poverty and employment | SO1 | Trends; Story | Analysis; ICT |
| FR2 | Disaggregate access by area, quintile, sex, education, and ethnicity, and compare it with the region | SO2 | Digital gaps; Details | Analysis; World Bank |
| FR3 | Estimate access by province and flag unstable estimates | SO2 | Provinces | Analysis |
| FR4 | Group the provinces into a gap typology | SO2 | AI model | Machine learning |
| FR5 | Measure the correlation between internet use and socioeconomic factors | SO3 | Correlations | Analysis |
| FR6 | Estimate the multiple regression of internet use, with VIF | SO3 | Projections | Analysis |
| FR7 | Train and evaluate the household access model, by wave | SO3 | AI model | Machine learning |
| FR8 | Simulate the access probability of a hypothetical household | SO3 | AI model | Machine learning |
| FR9 | Project the series with three methods, validation, and scenarios | SO4 | Projections | Prediction |
| FR10 | Estimate the closure of the urban-rural gap and contrast it with the IMF and the ITU | SO4 | Projections | Prediction |
| NFR1 | Reproducibility: versioned programs, logs with *hash*, fixed seeds | SO1–SO4 | — | — |
| NFR2 | Response time: less than 20 ms per analytical query; 1.7 s initial load; 0.3 to 0.9 s on the first machine learning computation | SO1–SO4 | — | — |
| NFR3 | Portability: Python 3.12 or higher and Node.js 18 or higher, no database | SO1–SO4 | — | — |
| NFR4 | Maintainability: separate layers and 103 *backend* tests | SO1–SO4 | — | — |
| NFR5 | Accessibility: WCAG 2.2 AA target; automated audit of 238 states with no failures | SO1–SO4 | All | — |

*Note.* Own elaboration. The times in NFR2 are own measurements with the FastAPI test client, without a network, with three repetitions per query on a development machine. The audit in NFR5 is not a conformance certification (§3.12).

## 3.9 Determination of resources

- **Human resources.** The degree team and the assigned advisor.
- **Data resources.** The ENEMDU tabulations and microdata (INEC) and the *World Development Indicators* (World Bank), under an open license with attribution (§3.6.1); a set of 34,766 households built for machine learning; and the IMF projections as an external reference.
- **Technological resources.** Python with pandas, SciPy, statsmodels, and scikit-learn; FastAPI, Uvicorn, and Pydantic for the API; pytest and httpx for testing; React 19 with Vite, Recharts, react-router-dom, and lucide-react for the dashboard; and Playwright and axe-core for accessibility audits. Everything is open source.
- **Hardware resources.** A standard development machine: the processed files consumed by the API take up about 10 MB and are loaded into memory.

### 3.9.1 Technological decisions

**FastAPI as the API *framework*.** The system only needs to serve results as a REST API. Django, considered as an alternative, is a full *framework* with ORM, templates, authentication, and administration, and would have added unnecessary complexity. FastAPI is lighter, generates automatic documentation (OpenAPI), and validates parameter types natively.

**React and Recharts for the dashboard.** The repository does not document a comparison with other libraries. React was chosen for its visualization ecosystem and Recharts because it offers, integrated with React, the line, area (scenario bands), and bar charts that the dashboard needs.

**CSV files in memory, no database.** The processed files are few and small, and the API is read-only; a relational database would have added installation, configuration, and migrations with no real benefit. Pandas offers vectorized filtering and grouping operations that, with pure Python, would require more code and be slower. If the volume grew or concurrent writing were required, a new implementation of the data repository would suffice, without touching the services.

**Clean architecture.** The pattern (Martin, 2017) separates the analysis logic from the details of the *framework* and storage. The repository documentation records four reasons: independence from the *framework* and from the data source, isolated testing of each layer, and ease of locating each functionality. It does not record an alternative architecture that was evaluated.

## 3.10 Architecture of the proposal

Figure 1 summarizes the data and forecast flow, not the software architecture (§3.10.1). It is read in five blocks. The first is the *pipeline* of §3.6.1 and §3.6.2. The second is the forecasting core, with Holt as the central method and linear regression and ARIMA as contrasts (§3.6.3). The third is *backtesting*, which computes the MAE and MAPE of each method and returns the recommended one per series; Table 12 comes from it. The fourth builds the projection and the scenarios, estimates the closure of the urban-rural gap, and contrasts it with the IMF and the ITU 2030 target. The fifth exposes everything in the API and the dashboard.

No block produces a figure that does not come from the previous one. That one-directional dependence is the traceability chain: each projection in Chapter IV can be traced to its method, its validation, and its view.

> **Figure 1.** *Architecture of the proposal: from official data to the projected scenario and the dashboard view.*

![Figure 1. Architecture of the proposal: from official data to the projected scenario and the dashboard view](figuras/figura1_propuesta.png)

*Note.* MAE = mean absolute error; MAPE = mean absolute percentage error; OLS = ordinary least squares; IMF = International Monetary Fund; ITU = International Telecommunication Union. Own elaboration.

### 3.10.1 Layered software architecture

The *backend* follows the clean architecture (Martin, 2017) in five elements that correspond to the code folders (diagram in Annex E). Dependencies point inward: the services do not know the web *framework* or the storage format.

The **domain layer** defines the problem entities —indicator, series, digital gap, correlation result, and key indicator— as models with type validation. The **use case layer** contains the business logic in three services (analysis, forecasting, and machine learning) and defines the data read port, the contract those services expect. The **infrastructure layer** implements that port with a repository that loads the processed files into memory at startup. The **presentation layer** publishes the services as a REST API with automatic documentation. The **composition point**, the main program, instantiates the concrete dependencies and injects them. That separation makes it possible to test the services without starting a server (§3.12).

### 3.10.2 Deployment and security

The system runs on a single machine and the API handles no credentials and stores no personal data.

The origins that CORS allows are read from an environment variable, with those of the local server by default; the service does not start if the list contains a wildcard or an origin without an HTTP or HTTPS scheme, and credentials are not admitted. Only read queries and the simulation are allowed. Text filters are interpreted literally and with a maximum length, and the simulator inputs are validated by type and category. The extraction of compressed packages rejects paths outside the destination, symbolic links, and packages that exceed the limits of count, size, or compression. Table E2 relates these measures to their tests.

The repository's security policy sets as preconditions for publication on the Internet the use of HTTPS behind a reverse proxy, rate limits, and log review; they are not implemented.

### 3.10.3 Scope and limits of the system

The system is a reproducible research artifact, not an institutional platform. It has no authentication, multi-user management, or scheduled updating: the data are renewed by re-running the download and cleaning programs.

The layer separation is only partly exploited: the domain entities are defined, but no service imports them, since they operate on tables and return basic structures, and the presentation layer reads the data port directly in simple catalog queries. The simulator and the models describe associations and are not decision instruments for individual households (§3.8.1). These limits are taken up again as future work (§4.9.5 and §5.4).

## 3.11 Action stages for developing the proposal

Chapter II anticipated an iterative and incremental approach (Pressman & Maxim, 2015). The repository history, with 112 commits between April 9 and November 9, 2026, makes it possible to reconstruct five increments, summarized with their period, product, and evidence in Table E3 of Annex E. The first built the data flow and the analysis and forecasting services; the second added machine learning and the provincial map; the third expanded the model comparison and the bilingual interface; the fourth was devoted to accessibility and security; and the fifth, to analytical deepening, the simulator, and the presentation. The grouping is a later reconstruction by theme and period: the history does not distinguish formal iterations or record prior requirements.

## 3.12 Functional validation of the proposal

Since this is not a deployment with end users, the proposal was validated —in accordance with the degree guide— through functionality tests at three levels.

**Automated verification.** The *backend* suite consists of 103 tests in six files, all passing in the last run: 27 of the analysis service, 12 of the forecasting service, 20 of the machine learning and external contrast, 36 of the end-to-end API, 6 of the safe extraction of packages, and 2 of the data completeness validation. The *frontend* adds 13 tests of the translation catalogs, also passing. The tests use the real data and the same dependencies assembled by the entry point, and verify the structure and consistency of the outputs, the computation on series with a known result, the rejection of invalid inputs, and the reproducibility of the model (Table E2).

They do not fix the forecast errors of Table 12 or the performance figures of the models: they only require the AUC to exceed 0.65. The correspondence with Chapter IV was checked by querying the services, not through the suite.

**Integration and accessibility.** The production *build* of the *frontend* with Vite is generated without errors. An automated audit with Playwright and axe-core, documented in the repository with the date September 26, 2026, covered 238 page and control states with no failures against the WCAG 2.2 AA target; it is not equivalent to a conformance certification and did not include screen readers.

**Evidence of operation.** Annex G presents captures of the views with figures from Chapter IV: *r* = 0.927 (Correlations), R² = 0.862 (Projections), and AUC = 0.795 (AI model).

No usability evaluation with users was carried out. Taken together, the three levels show that the system integrates the sources, runs the analysis on the real data, and makes it possible to verify Chapter IV without repeating the integration by hand; they do not establish its usability or its suitability for institutional use (§3.10.3).
