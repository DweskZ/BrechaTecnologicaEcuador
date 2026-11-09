# Chapter V — Proposal Framework (Preparation of the proposal)

In coherence with the integrative project modality, the research does not conclude in the
statistical analysis of the previous chapters, but is materialized in a product
functional technological. This chapter describes that proposal: what it is and what problem it solves.
(§5.1), the resources with which it was built (§5.2), the stages and methodology of its development
(§5.3) and the presentation and validation of its results (§5.4). The product does not replace the
official sources nor to the results of Chapter IV; Their contribution consists of integrating them into a
reproducible flow of downloading, cleaning, analysis, prediction and visualization, so that
Each figure cited in the thesis can be located in a source, a script, an *endpoint* and a view.

## 5.1 Description of the proposal

The proposal is a **data analysis system on the digital divide in Ecuador**,
composed of two applications that operate in an integrated manner: a **programming interface
REST applications (API)** that execute analysis and prediction logic on the data
processed officials, and an interactive web dashboard that consumes that API and presents
the results in searchable visualizations. The system solves the information problem
raised in §1.1: the dispersion of INEC and World Bank data in sources and formats
heterogeneous that prevent their direct correlation. Faced with this problem, the product offers a
single point where the historical series, the social and territorial disaggregations, the
Socioeconomic correlations and projections are calculated from the same set of
data validated and displayed in a traceable manner.

The system is aimed at three types of users: researchers and students who need
reproduce or extend the diagnosis, and decision makers (for example, from MINTEL) who
They require a focused overview of the gap to prioritize interventions. Each of the
Four specific objectives of the study have an operational representation within the system:
the historical evolution (OE1) is observed in the trend view; the current diagnosis (OE2),
in the views of gaps and provinces; the socioeconomic relationship (OE3), in the view of
correlations; and the projection (OE4), in the projections view. Added to these views is a
seventh —**Model IA**— that deepens the objectives OE2 and OE3 through learning techniques
automatic: a predictive model of internet access at the household level (logistic regression and
random forest on ENEMDU-TIC microdata) and a territorial typology of the digital divide
obtained by clustering (K-means), visualized as a choropleth map (§4.5 and §4.6). In
Consequently, the scope of the product is deliberately delimited to the seven necessary views
to sustain these objectives and their analytical deepening, in line with the instrumental nature
of the artifact discussed in §2.1.3 and §3.6.

### 5.1.1 Household simulator (*AI Model* page)

The *AI Model* page includes a household simulator that returns the predicted probability of
internet access for a hypothetical household. It runs on the penalized logistic regression of the
most recent ENEMDU-TIC wave (2025; 8,526 households and 37 predictors, with a test-partition AUC
of 0.795), the same model reported in §4.5. The user sets the per capita income, the education
level, age and sex of the household head, employment and insurance status, household size and
number of minors, whether anyone attends school, housing tenure, area and province. The response
contains the household probability, the national baseline of the same wave (71.4% of households
with access, weighted by the expansion factor) and the difference between both in percentage
points.

The simulator is exposed through two API endpoints: `GET /api/ml/simulador/config`, which returns
the default values, observed ranges, admissible categories, the province list and the preset
profiles, and `POST /api/ml/simular`, which validates the profile and returns the probability.
Four design decisions bound its scope: (1) the model is not retrained on each request, since the
logistic regression of each wave is fitted once and cached; (2) numeric inputs are clipped to the
observed range, so the simulator does not extrapolate beyond the data; (3) the preset profiles are
derived from the data (weighted medians and modes) and discarded when the group has fewer than 30
households, and the rural Amazonian preset excludes provinces flagged as unstable (§3.4); and (4)
the interface warns that the result is associational and not causal. The simulator is therefore an
illustrative tool for the model's associations, subject to its moderate performance, and not an
instrument for deciding on individual households.

## 5.2 Resource determination

The development of the proposal used the following resources:

- **Human resources.** The degree team in its role of data analysis and development of
  software (architecture design, implementation of the data *pipeline*, services
  of analysis and the *frontend*), with the accompaniment of the assigned tutor.
- **Data resources.** Official free access sources: the tabulations and microdata of the
  ICT module and the employment and poverty modules of the ENEMDU (INEC) and the *World Development
  World Bank Indicators* (§3.6.1), under open license with attribution. For the module
  machine learning, a set of 34,766 homes was additionally constructed from the
  ENEMDU-TIC microdata 2022–2025 and projections from the *World Economic Outlook* were incorporated
  of the International Monetary Fund as an external validation reference (§4.4.3, §4.5).
- **Technological resources (software).** Python 3.12 with the pandas, SciPy and
  statsmodels for statistical processing and analysis; scikit-learn for models
  machine learning (logistic regression, random forest and K-means); FastAPI vs Uvicorn
  for REST API; Pydantic for data validation; pytest and httpx for testing; and
  React 19 with Vite, Recharts, react-router-dom and lucide-react for the *dashboard*. All the
  ecosystem is open source and has no license fee.
- **Hardware resources.** A standard development team; the system does not require
  specialized infrastructure, since the processed data (about 8,600 records in seven
  CSV files) are kept in memory without the need for a database (§5.3).

## 5.3 Action stages for the development of the proposal

The product was built following an iterative and incremental development model with
prototyping** (Pressman & Maxim, 2015), suitable for a project in which the
Analytical requirements are specified as the data is explored: each dimension of the analysis
(trends, gaps, correlations, projections) was implemented as a functional increase
—first in the analytics service, then exposed by the API, and finally displayed in the
*dashboard*—and was refined after testing it with real data. On this incremental logic, the
system architecture adopts the **Clean Architecture** pattern (Martin, 2017), which separates the
business logic of the framework and storage details, so that the rules of
Analysis does not depend on FastAPI or the CSV format and can be tested in isolation.

The development was organized in the following stages, which correspond to the *pipeline* of six phases
described in §3.6:

1. **Collection and ingestion.** Automated scripts download the data from the Bank's API
   World and from the INEC portal, recording the date, URL, size of each download
   and the *hash* of the file to ensure reproducibility (§3.6.1).
2. **Processing and cleaning.** The raw files are approved (encoding, separators,
   headings) and restructured to long format (*tidy data*), producing five sets of
   analytical data consolidated in `data/processed/` (§3.6.2).
3. **Architecture design.** The four layers of the *backend* -domain (the
   entities `Indicator`, `Digital Gap`, `ResultCorrelacion`, `KPI`, among others),
   use cases, infrastructure and presentation—with dependencies that always point towards the
   innermost layer (Martin, 2017).
4. **Implementation of analysis services.** Three use cases concentrate the logic of
   business: `AnalysisService` (Pearson and Spearman correlations, urban-rural gaps, by
   quintile and by ethnicity, historical trends, correlation matrix, gap profile and
   regional comparison); `ForecastService` (forecasts with linear regression and smoothing of
   Holt, *backtesting*, closing the urban-rural gap, explanatory multiple regression and
   external validation against IMF and ITU targets); and `MLService` (access model
   logistic regression and random forest, annual evolution of the determinants and clustering
   provincial by K-means). All three are supported by the data repository and SciPy, statsmodels
   and scikit-learn.
5. **Exhibition using the REST API.** The presentation layer publishes the results to
   *endpoints* organized by functional domain (state, World Bank, ICT, employment, poverty,
   analysis, prediction and machine learning), which return data in JSON format and
   They have automatic documentation (OpenAPI/Swagger).
6. **Construction of the dashboard.** The *frontend* in React consumes the API through a single layer
   access (`services/api.js`) and the *hook* `useApi`, and presents the results in seven views
   with reusable components and graphics from Recharts, including *AI Model* view and maps
   provincial choropleths built on the administrative boundaries of geoBoundaries. Each
   view corresponds to a specific objective of the study or to its deepening through
   machine learning.

The decision not to use a relational database responds to the reduced volume of data
processed, which are loaded only once into memory when the server starts; to scale the system,
The layered architecture would allow migrating to PostgreSQL by modifying only the
infrastructure, without altering the logic of analysis (Martin, 2017). The complete detail of the
architecture is documented in Annex E.

## 5.4 Presentation and analysis of product results

As this is not a production deployment with end users, the proposal was evaluated
—in accordance with the degree guide— through **functionality experiments**, at three levels.

First, **automated functional verification**: the `pytest` test suite
(`backend/tests/`) exercises each public method of the analysis and prediction services and
each *endpoint* of the end-to-end API, using the actual data from `data/processed/` with
the same dependencies that assemble the system entry point. The tests confirm that
The figures that the product delivers (correlations, gaps, trends, projections) coincide
with the values reported in Chapter IV.

Second, the **integration and compilation verification**: the production *build* of the
*frontend* with Vite to check that the interface compiles without errors and that it consumes
correctly *endpoints* of the API.

Third, the **evidence of operation**: all seven views of the system were captured in
execution (Annex G). Each capture demonstrates that the *dashboard* exposes the same results of the
Chapter IV in an interactive and traceable way: national KPIs and the evolution of the
ICT indicators (Figure G1), the gaps by area, quintile and ethnicity (Figure G2), the
correlations —where, for example, GDP per capita versus Internet use reproduces
*r* = 0.927 (Figure G3)—, the intersection of socioeconomic and connectivity series (Figure G4), the
map and the *ranking* of the 24 provinces with the territorial gap (Figure G5), the projections
to 2030 with validation by *backtesting* and the multiple regression explanatory model, with
R² = 0.862 (Figure G6), and the predictive model of home Internet access with its
determinants, confusion matrices and map of territorial profiles, with an AUC of 0.795
(Figure G7).

Together, these experiments show that the product fulfills its purpose: it is not a
decorative complement of the document, but the implementation that operationalizes the method of
integration, analysis and visualization of data and that allows independent verification
the research results. Its limits—absence of authentication, management
multi-user and scheduled automatic update—are consistent with its nature of
reproducible research artifact and not an institutional platform in production, and is
are taken up again as lines of future work (Chapter VI, §6.1.5).
