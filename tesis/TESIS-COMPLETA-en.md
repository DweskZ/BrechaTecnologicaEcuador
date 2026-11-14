# Consolidated thesis document

# Preliminary pages

## Cover

<div align="center">

**UNIVERSIDAD LAICA ELOY ALFARO DE MANABÍ** (Eloy Alfaro Secular University of Manabí)

FACULTAD CIENCIAS DE LA VIDA Y TECNOLOGÍAS (Faculty of Life Sciences and Technologies)
CARRERA DE INGENIERÍA EN SOFTWARE (Software Engineering Program)

---

**DATA ANALYTICS ON SOCIOECONOMIC FACTORS AND THEIR IMPACT ON ACCESS TO TECHNOLOGICAL RESOURCES IN ECUADOR**

Curricular Integration Work — Integrative Project
prior to obtaining the degree of Software Engineer

**Authors:**
Luis Emilio Figueroa Arteaga
Carlos Chile Silva

**Advisor:** Ing. Jorge Sergio Herrera Tapia

Manta — Ecuador
2026

</div>

---

## Certification of the thesis director

As faculty advisor of the Faculty of Life Sciences and Technologies of the
Universidad Laica "Eloy Alfaro" de Manabí, I CERTIFY that I have directed and reviewed the degree
work authored by the students **Luis Emilio Figueroa Arteaga** and **Carlos Chile
Silva**, legally enrolled in the Software Engineering program, academic period 2025-2026, under the
Integrative Project degree option, whose topic is "*Data analytics on socioeconomic
factors and their impact on access to technological resources in Ecuador*". This
research has been carried out in compliance with the academic requirements demanded by the
Academic Regime Regulations, and it has sufficient merit to be submitted to the
evaluation of the degree committee.

Manta, ____ of ____________ 2026.

I certify it,

Ing. Jorge Sergio Herrera Tapia — Faculty advisor

## Defense committee

Degree work, Integrative Project modality, prior to obtaining the degree of
**Software Engineer**. Examining committee that declares the work APPROVED:

- Committee chair: ____________________
- Committee member: ____________________
- Committee member: ____________________

Manta, ____ of ____________ 2026.

## Express declaration of authorship

We, **Luis Emilio Figueroa Arteaga** (C.I.: __________) and **Carlos Chile Silva**
(C.I.: __________), students of the Universidad Laica "Eloy Alfaro" de Manabí, Faculty of
Life Sciences and Technologies, Software Engineering program, freely and voluntarily declare that
the degree work "*Data analytics on socioeconomic factors and their impact on access to
technological resources in Ecuador*" is our exclusive responsibility, except
for those parts that are duly cited.

## Dedication

*(Dedication text to be added by the authors.)*

## Acknowledgments

*(Acknowledgments text to be added by the authors.)*

## Table of contents

> [Generated automatically when the final document is compiled.]

## List of tables

> The page number is assigned when the final document is consolidated.

- Table 1. Operationalization of variables (§3.5).
- Table 2. Functional and non-functional requirements of the system (§3.8.2).
- Table 3. Trend metrics of the main ICT indicators (2014–2025) and context indicators (2000–2024) (§4.1.3).
- Table 4. Technological access by income quintile (§4.2.1).
- Table 5. Technological access by ethnic self-identification (§4.2.3).
- Table 6. Household internet access by province: extreme provinces (§4.2.5).
- Table 7. ENEMDU-ICT estimates for Pastaza, Napo, and Morona Santiago (2022–2025) compared with the 2022 Census level (§4.2.6).
- Table 8. Households with internet access by area and by income quintile: Ecuador and reference countries, latest common year available (§4.2.7).
- Table 9. Correlation (Pearson and Spearman) between internet use and socioeconomic factors, 2000–2024 (§4.3.1).
- Table 10. Coefficients of the multiple regression model of internet use (§4.3.2).
- Table 11. Robustness of the multiple regression model of internet use (World Bank): coefficients by specification (§4.3.2).
- Table 12. Retrospective validation error (hold-out of the last two years) by method and series (§4.4.2).
- Table 13. Projection to 2030 of the access indicators: contrast between methods and scenarios (§4.4.3).
- Table 14. Own projection of GDP per capita compared with the IMF World Economic Outlook, current USD (§4.4.5).
- Table 15. Performance of the classification models on the test partition, July 2025 wave (§4.5.1).
- Table 16. Main determinants of household internet access according to both models, July 2025 wave (§4.5.2).
- Table 17. Internet access probability predicted by the model for contrasting household profiles, July 2025 wave (§4.5.2).
- Table 18. Territorial digital divide profiles identified by K-means, group averages, 2025 (§4.6).
- Table 19. Ecuador's position relative to its Andean neighbors in artificial intelligence diffusion and readiness (§4.7).
- Table 20. Fairlie decomposition of the household internet access gap (percentage points and percentage of the gap), 2022–2025 (§4.8).
- Table 21. Suggested policy targeting strategy by identified territorial profile (§5.3).

## List of figures

> The page number is assigned when the final document is consolidated.

- Figure 1. Architecture of the proposal: from official data to the projected scenario and the dashboard view (§3.10).
- Figure 2. Evolution of internet access and use in Ecuador, 2014–2025, with the urban-rural gap (§4.1.3).
- Figure 3. Validation of the provincial ENEMDU-ICT estimates against the 2022 Census (§4.2.6).
- Figure 4. Digital divide by province and regional comparison, 2024–2025 (§4.2.7).
- Figure 5. Internet use: contrast between forecasting methods and their validation error (§4.4.2).
- Figure 6. Projection of internet access to 2030 with a scenario band (§4.4.3).
- Figure 7. ROC curve of the household internet access model, 2025 (§4.5.1).
- Figure 8. Socioeconomic determinants of household internet access according to logistic regression and Random Forest, 2025 (§4.5.2).
- Figure 9. Map of the territorial digital divide profiles identified by K-means, 2025 (§4.6).
- Figure 10. Decomposition of the household internet access gap: contribution of each group of variables and unexplained component, by contrast and year (§4.8).

---

## List of abbreviations and acronyms

| Acronym | Meaning |
|-------|-------------|
| AIC | Akaike Information Criterion |
| API | Application Programming Interface |
| ARCOTEL | Agencia de Regulación y Control de las Telecomunicaciones (Telecommunications Regulation and Control Agency) |
| ARIMA | AutoRegressive Integrated Moving Average model |
| AUC | Area Under the ROC Curve (*Area Under the Curve*) |
| BM | World Bank (*Banco Mundial*) |
| CAGR | Compound Annual Growth Rate |
| CEPAL | Comisión Económica para América Latina y el Caribe (Economic Commission for Latin America and the Caribbean, ECLAC) |
| ENEMDU | Encuesta Nacional de Empleo, Desempleo y Subempleo (National Survey of Employment, Unemployment, and Underemployment) |
| FMI | International Monetary Fund (*Fondo Monetario Internacional*, IMF) |
| H01, H02 | Null hypotheses of the aggregate level and of the household level |
| Hi1, Hi2 | Research hypotheses of the aggregate level and of the household level |
| IA | Artificial Intelligence (*Inteligencia Artificial*, AI) |
| IC | Confidence Interval (CI) |
| INEC | Instituto Nacional de Estadística y Censos (National Institute of Statistics and Censuses) |
| KPSS | Kwiatkowski, Phillips, Schmidt, and Shin stationarity test |
| MAE | Mean Absolute Error |
| MAPE | Mean Absolute Percentage Error |
| MINTEL | Ministerio de Telecomunicaciones y de la Sociedad de la Información (Ministry of Telecommunications and the Information Society) |
| ML | Machine Learning |
| OE | Specific Objective (*Objetivo Específico*, SO) |
| OLS | Ordinary Least Squares |
| ONU | United Nations (*Organización de las Naciones Unidas*, UN) |
| OR | Odds Ratio |
| PIB | Gross Domestic Product (*Producto Interno Bruto*, GDP) |
| pp | Percentage points |
| Q1 / Q5 | First / fifth income quintile (poorest / richest) |
| R² | Coefficient of determination |
| RF | Random Forest |
| ROC | Receiver Operating Characteristic |
| TIC | Information and Communication Technologies (*Tecnologías de la Información y la Comunicación*, ICT) |
| UIT | International Telecommunication Union (*Unión Internacional de Telecomunicaciones*, ITU) |
| ULEAM | Universidad Laica Eloy Alfaro de Manabí |
| VIF | Variance Inflation Factor |
| WCAG | Web Content Accessibility Guidelines |


---

## Summary

In Ecuador, the data for studying the digital divide and its socioeconomic factors are
scattered across official sources. The relationship between socioeconomic factors and
access to technological resources was analyzed with data from INEC and the World Bank. With a quantitative,
non-experimental, descriptive, correlational, and prospective approach, based on annual series (2000–2025) and
repeated cross-sections, secondary data were integrated into a reproducible system, and trends,
regression, projections validated by *backtesting*, supervised classification on
34,766 households from the 2022–2025 ENEMDU-ICT, clustering of provinces (two consolidated profiles and one
outlier), and a Fairlie decomposition were applied. Household internet access grew from 32.4%
(2014) to 71.3% (2025). In 2025 the gaps were 17.9 percentage points between urban and
rural areas and 33.5 between income quintiles; the range observed between extreme provinces with a
stable estimate was 30.9. At the aggregate level, hypothesis Hi1 holds only in levels
(r = 0.93 with GDP per capita), not after controlling for the trend. Among households, Hi2 receives descriptive
support: income and the household head's education keep their sign across four waves and the model discriminates
access with an AUC close to 0.80. In the pooled 2022–2025 sample, the gap between the extreme quintiles is
associated almost entirely (98%) with observed characteristics, partly mechanically,
whereas about 40% of the urban-rural gap (9.9 of 24.9 points; 95% CI: 7.4–12.4)
remains unexplained, compatible with territorial supply factors that are not demonstrated. In 2030 household
access would stand between 89.0% and 94.5%, below the ITU threshold (95%), and the closure of the
urban-rural gap cannot be estimated. The results describe associations, not causal
effects.

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie
decomposition, Ecuador.

---

## Abstract

In Ecuador, the data needed to study the digital divide and its socioeconomic factors are scattered
across official sources. The relationship between socioeconomic factors and access to technological
resources was analyzed using INEC and World Bank data. With a quantitative, non-experimental,
descriptive, correlational, and prospective approach, based on annual series (2000–2025) and
repeated cross-sections, secondary data were integrated into a reproducible system, and trend
analysis, regression, forecasts validated through backtesting, supervised classification on 34,766
households from the 2022–2025 ENEMDU-ICT microdata, clustering of provinces (two consolidated
profiles and one outlier), and a Fairlie decomposition were applied. Household internet access grew
from 32.4% (2014) to 71.3% (2025). In 2025, the gaps were 17.9 percentage points between urban and
rural areas and 33.5 between income quintiles; the observed range between extreme provinces with a
stable estimate was 30.9. At the aggregate level, hypothesis Hi1 holds only in levels (r = 0.93 with
GDP per capita), not after controlling for the trend. Among households, Hi2 receives descriptive
support: income and the household head's education keep their sign across four waves, and the model
discriminates access with an AUC close to 0.80. In the pooled 2022–2025 sample, the gap between the
extreme quintiles is almost entirely associated (98%) with observed characteristics, partly
mechanically, whereas about 40% of the urban-rural gap (9.9 of 24.9 points; 95% CI: 7.4–12.4)
remains unexplained, compatible with territorial supply factors that are not demonstrated. In 2030,
household access would stand between 89.0% and 94.5%, below the ITU threshold (95%), and the
closure of the urban-rural gap cannot be estimated. The results describe associations, not causal
effects.

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie decomposition,
Ecuador.

# Chapter I — Introduction and Problem Statement

## 1.1 Introduction

Digital transformation has placed information and communication technologies (ICT) at the
center of contemporary socioeconomic development. Internet access has ceased to be an ancillary
service and has become a condition for full participation in education, work, financial
services, and public life. In this scenario, inequality in the access to, use of, and appropriation of
ICT —known as the digital divide— has become established as a determinant of development and an amplifier of
preexisting socioeconomic inequalities (Hilbert, 2011; Norris, 2001).

Ecuador illustrates this tension. Access to technological resources has grown steadily,
but unevenly across geographic areas, income levels, ethnic groups, and provinces,
and the data needed to relate that inequality to socioeconomic conditions are
scattered across institutional sources with different formats and periodicities. The
problem statement (§1.2.1) documents this context with official figures and places it
within the international and regional framework.

This work addresses that gap through a data analytics approach applied to official
sources. Its general objective is to analyze the relationship between socioeconomic factors
and access to technological resources in Ecuador, integrating data from INEC
and the World Bank into a reproducible system that makes it possible to characterize the digital divide in
four dimensions: its historical evolution (past), its current state and its social
and territorial disaggregation (present), its statistical association with socioeconomic factors
(explanatory dimension), and its future projection (prospective dimension). In this way, the study describes
the gap, associates it with socioeconomic factors, and projects it, and it also offers an
analytical instrument —an application programming interface (API) and an interactive dashboard with eight
analytical views— for exploration by researchers, students, and
decision makers.

In this research the dashboard is treated as an instrument supporting empirical
argumentation and not as an end in itself.

The relevance of the work is theoretical, practical, and social. Theoretically, it makes it possible to test whether the
determinants of the digital divide identified by the international and regional literature
are observed in the Ecuadorian case, both in the aggregate trajectory and among households (§1.5). Practically,
it delivers a reproducible system and a reusable analytical instrument, instead of
a static diagnosis that becomes outdated as soon as new data are published. Socially, it
identifies which groups —by area, income quintile, sex, ethnicity, and province— are most
digitally excluded, information useful for targeting the connectivity and digital inclusion
actions of the Digital Transformation Public Policy 2025-2030 (Ministerio de
Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2025; §2.3).

The document is organized into five chapters. Chapter I introduces the topic and sets out the
problem, the research question, the objectives, the justification, the hypotheses, the
delimitation, and the variables of the study. Chapter II develops the theoretical framework, reviewing
the international, regional, and national background, the theoretical foundations, and the legal and
public policy framework. Chapter III sets out the proposal: the methodological design of the
research and, on top of it, the analytics system built —its description, its architecture,
its resources, its development stages, and its functional validation—. Chapter IV presents and
analyzes the results organized according to the four specific objectives —complemented with a
household-level predictive model, a territorial typology, a validation of the provincial
estimates against the 2022 Census, an analysis of artificial intelligence affordability scenarios, and a
decomposition of the gap— and discusses them in light of the theoretical framework. Chapter
V sets out the conclusions anchored to the fulfillment of each objective, the limitations
of the study, the recommendations, and the lines of future research. Finally, the
bibliographic references and the annexes that document the sources, the data processing, and
the architecture of the developed system are included.

## 1.2 Problem statement and formulation

### 1.2.1 Problem statement (macro, meso, and micro analysis)

**Macro level (global context).** On a global scale, the comparative evidence converges: from the
earliest cross-country studies (Norris, 2001; Chinn & Fairlie, 2007) to the most recent
(Močnik & Širec, 2010; Vicente & López, 2011; Cruz-Jesus et al., 2016), income,
education, infrastructure, and area of residence are systematically associated with
access to ICT. Moreover, the digital divide does not close automatically with the expansion
of connectivity, but tends to reproduce in the technological sphere the divisions of
income, education, and territory (van Dijk, 2020; §2.1, §2.2). It is therefore not an
autonomous technological phenomenon, but one closely associated with prior socioeconomic inequalities.

**Meso level (Latin America and the Caribbean).** Latin America is no stranger to this pattern. The
Economic Commission for Latin America and the Caribbean (Comisión Económica para América Latina y el Caribe [CEPAL], 2025b) reports that, within the countries
of the region, access gaps by income and by geographic area exceed 30 percentage points in some cases,
and that Ecuador has the lowest value of nine countries in basic digital skills (24%, compared with an average of 45%, in 2023), which places the Ecuadorian case within a shared structural problem and not as an isolated
anomaly (§2.1.2).

**Micro level (Ecuador).** In Ecuador, internet access has grown steadily but
unevenly. In 2025, 71.3% of households had access and 80.1% of people used it
(Instituto Nacional de Estadística y Censos [INEC], 2025b), compared with 32.4% of
households and 45.6% of people in 2014: an eleven-year advance that nevertheless coexists with
pronounced inequalities. In 2025, while 76.6% of urban households had internet
access, in rural areas the figure fell to 58.7%, a difference of 17.9 percentage
points (INEC, 2025b), and distances persist by income level and ethnic
belonging. At the same time, socioeconomic factors such as income poverty
—whose national incidence was 21.4% in December 2025 (INEC, 2025a)— and an
unemployment rate of 2.6% that coexists with high levels of underemployment remain present, and these would limit the capacity of
households to acquire devices and contract connectivity services.

To this is added a little-explored territorial dimension. The disaggregation by province (§4.2.5)
shows that, in 2025, household access ranged over 30.9 percentage points
between the extreme provinces with a stable estimate (Azuay and Napo). That figure is the observed range
between the extremes of 23 provincial estimates with small subsamples, not an
estimate of the territorial gap, and it is not directly comparable with the urban-rural gap,
which contrasts two groups. Even so, it suggests that geography alone does not explain the phenomenon and
motivates a fundamental question: how much of the gap is associated with the socioeconomic
characteristics of households (income, education of the head, household composition) and how much
persists once those characteristics are equalized (§4.8).

**The specific information problem.** The data needed to study this relationship
are scattered across multiple institutional sources (INEC and the World Bank), in
heterogeneous formats that hinder their integration and the effective correlation between
social variables and technological availability. INEC publishes ICT, employment, and poverty indicators
in separate tabulations, with formats and periodicities that differ
from one another, while the World Bank offers internationally comparable series but
with publication lags of one to two years; no currently available official product
combines both sources into a single analytical dataset. This makes it difficult to answer, with
integrated evidence, to what extent socioeconomic factors are associated with technological
access in the country, and explains why the national background studies reviewed (§2.1.3)
tend to be limited to one year, one source, or one specific sector instead of a long-term,
integrated view.

### 1.2.2 Problem formulation

**Central question:**
How are socioeconomic factors related to access to technological resources
in Ecuador during the study period?

**Sub-questions (guiding questions):**
- How have access to technological resources and the urban-rural digital divide
  evolved historically in Ecuador?
- What is the current state of the digital divide by area, income quintile, sex, and
  ethnicity, and how does Ecuador position itself relative to the region?
- What statistical association exists between socioeconomic factors (GDP per capita,
  poverty, spending on education, household head's income and education) and internet access?
- To what extent are the access gaps by income and by area associated with differences in the
  observed characteristics of households, and how much of them persists once those
  characteristics are equalized? *(Deepening of objectives 2 and 3, §4.8.)*
- How would the technological access indicators evolve and when could the
  urban-rural gap close if current trends continue?

### 1.2.3 Cause-and-effect diagram of the problem

The central problem is formulated as *a persistent digital divide that is poorly characterized with
integrated evidence*. The cause-and-effect (Ishikawa) diagram distinguishes two types of branches: the
associated factors proposed by the literature, which the study examines but does not establish as
causes, and the information limitations, which the study seeks to resolve.

```
 ASSOCIATED FACTORS PROPOSED IN THE LITERATURE          EFFECTS
─────────────────────────────────────┐          ┌─────────────────────────────────
 Socioeconomic                        │          │ Digital exclusion of the
  · poverty and unequal income        │          │  most vulnerable groups
  · low educational level             │          │
 Territorial                          │          │ Reproduction of socioeconomic
  · rural / Amazonian dispersion      │──►       │  inequality in the digital sphere
  · low infrastructure density        │  PROBLEM │
 Institutional / market               │          │ Persistence of the urban-rural
  · non-automatic closure of the      │          │  and territorial gap
    gap by the market                 │          │
─────────────────────────────────────┤          │ Fragmented diagnosis that
 INFORMATION LIMITATIONS              │          │  hinders the targeting of public
 THAT THE STUDY ADDRESSES             │          │  connectivity policy
  · scattered INEC / World Bank data  │──►       │
  · heterogeneous formats             │          │
─────────────────────────────────────┘          └─────────────────────────────────

 CENTRAL PROBLEM: persistent digital divide that is poorly characterized with integrated evidence
```

> **Diagram.** *Cause-and-effect diagram of the central problem.* Note. Own elaboration.

## 1.3 Objectives

### General objective

To analyze the relationship between socioeconomic factors and access to technological
resources in Ecuador, using data analytics techniques applied to official
INEC and World Bank sources, in order to characterize the digital divide in
its historical, current, explanatory, and prospective dimensions.

### Specific objectives

1. **To characterize** the historical evolution of access to technological resources in
   Ecuador, identifying trends, growth rates, and the trajectory of the urban-rural
   digital divide. *(Dimension: past.)*
2. **To describe** the current digital divide, disaggregated by area, income quintile, sex,
   ethnicity, and province, and to compare it with that of the region. *(Dimension: present.)*
3. **To estimate and test** the association between socioeconomic factors and internet
   access, at the aggregate level and at the household level, through correlation analysis,
   multiple regression, a household-level model, and a decomposition of the gap.
   *(Dimension: explanatory.)*
4. **To project** the future evolution of the main technological access indicators
   and assess whether the observed trend allows estimating the horizon for closing the urban-rural
   gap. *(Dimension: future.)*

> **Traceability:** each specific objective is answered one by one in Chapter IV
> (SO1→§4.1, SO2→§4.2, SO3→§4.3, SO4→§4.4) and closed in a conclusion (C1–C4). Sections
> §4.5 (household model) and §4.6 (territorial typology) deepen objectives 3 and 2,
> respectively; §4.8 (Fairlie decomposition) contributes to objectives 2 and 3; and §4.7
> (AI affordability) is prospective and does not answer any specific objective. The
> hypotheses are tested as follows: Hi1 in §4.3 and Hi2 in §4.5 and §4.8.

## 1.4 Justification

- **Theoretical:** It contributes local evidence to the discussion on the socioeconomic
  determinants of the digital divide, contrasting the Ecuadorian case with the international
  conceptual framework (§2.1, §2.2). Unlike the available national background studies
  —cross-sectional, scattered across sources, or limited to one sector (§2.1.3)—,
  this study integrates the historical trajectory, the current diagnosis, the statistical
  relationship, and the projection into a single analytical framework, which makes it possible to assess whether the
  determinants identified in the international literature also hold when
  observed over time and not only in a cross-section.
- **Practical:** It integrates into a single reproducible system data that have so far been scattered between
  INEC and the World Bank, and it offers an analytical instrument (REST API and interactive
  dashboard) for exploring the digital divide without depending on manual spreadsheets;
  this instrument can be reused by researchers, students, or public
  officials to update the diagnosis as new data are published.
- **Social:** It identifies which population groups are most digitally excluded —by
  area, income quintile, sex, ethnicity, and province—, an input for prioritizing the design and
  targeting of public connectivity and digital inclusion policies, in particular with regard to
  the connectivity and digital inclusion actions of the Digital Transformation Public Policy
  2025-2030 (MINTEL, 2025; §2.3).
- **Methodological:** It demonstrates the application of data analytics techniques (integration
  of sources, trend analysis, correlation, multiple regression with multicollinearity diagnostics,
  and projection models with validation by backtesting) on official secondary data,
  with a fully documented and reproducible process (Chapter
  III), which can serve as a methodological reference for similar studies on other
  dimensions of inequality in the country.

### Expected impacts

- **Technological impact.** The delivery of a reproducible analytics system (REST API and
  interactive dashboard) that integrates official sources that have so far been scattered and automates the calculation
  of gaps, correlations, and projections, available as a basis for future extensions (§5.1).
- **Social impact.** The targeted identification of the most digitally excluded groups and territories
  —by area, income quintile, sex, ethnicity, and province—, an input for guiding
  connectivity and digital inclusion policies more equitably (§1.4, §4.2).
- **Economic impact.** An evidence base for prioritizing public investment in
  connectivity toward the areas of greatest lag, instead of a national-only diagnosis that
  hides territorial dispersion; the estimation of the social return on that investment lies outside
  the scope of the study.

## 1.5 Hypotheses

The study is quantitative and of correlational-explanatory scope, so it formulates associational
hypotheses. They are derived from the theoretical framework (§2.2.2): if income, education, and poverty are
the determinants of technological access identified convergently by the international
(Chinn & Fairlie, 2007; Cruz-Jesus et al., 2016), regional (CEPAL, 2018, 2025b), and
national (Botello-Peñaloza, 2015) literature, an analogous association should be observed both in the
aggregate series for Ecuador and among its households. Two pairs of hypotheses are therefore posed, one for each
level of analysis. In both, the significance level is α = 0.05.

**Aggregate level (annual national series).**

- **Research hypothesis 1 (Hi1):** Higher levels of GDP per capita and of public spending
  on education, and lower levels of poverty, are significantly associated with greater
  internet access, measured in the aggregate series by the percentage of people who use it.
- **Null hypothesis 1 (H01):** There is no statistically significant association between these
  socioeconomic factors and internet access in the aggregate series.

**Household level (ENEMDU-ICT microdata).**

- **Research hypothesis 2 (Hi2):** Household per capita income and the household head's
  level of education are positively associated with the probability that the household has
  internet access, controlling for the other household characteristics (composition, occupation and
  affiliation of the head, housing tenure, area, and province).
- **Null hypothesis 2 (H02):** Controlling for those characteristics, per capita income and the
  head's education are not associated with the household's probability of access.

Hi1 is tested in §4.3 through the correlation matrix (Pearson and Spearman) and the
multiple OLS regression model that estimates the joint association between GDP per capita, poverty, and
education spending and internet use (*p* < 0.05; the VIF of each predictor is also reported,
§2.2.3). Hi2 is assessed in §4.5 and §4.8: the penalized logistic regression does not produce standard
errors (§4.5.1), so it is not tested with a per-coefficient significance test,
but by the sign and stability of the coefficients across the four waves and by the 95% confidence
intervals of the Fairlie decomposition. Rejecting a null hypothesis would support the
corresponding research hypothesis, but it would not demonstrate causality: statistical association
does not imply causality, and the findings are always interpreted with that caution (§2.2.3,
§3.7).

## 1.6 Delimitation

- **Temporal:** World Bank (2026), 2000–2024/2025; INEC (2025b), ICT module, 2014–2025 (no 2021 data, owing to the
  methodological change of the survey during the COVID-19 pandemic); INEC employment and
  poverty 2007–2025/2026. The household microdata correspond to the July 2022 to
  2025 waves of the ENEMDU-ICT. The study does not project beyond 2030 nor go back before the
  year 2000, limits that correspond to the range actually covered by the available
  official sources.
- **Spatial:** Ecuador (national, with urban/rural and provincial disaggregation where
  the microdata allow it). Regional comparisons use harmonized indicators already
  published by CEPAL (CEPALSTAT) and the World Bank (§2.1.2, §4.2.7); no
  microdata from other countries are processed and no primary information is collected there.
- **Unit of analysis:** the year, in the aggregate national series; the province-year, in the
  provincial estimates (24 units in four waves); and the household, in the microdata
  models, which bring together 34,766 households from the 2022–2025 ENEMDU-ICT in the pooled sample.
- **Content:** access to and use of ICT and their relationship with socioeconomic factors
  (poverty, employment, income, education) and context factors (GDP, urbanization). Aspects of service quality (speed, latency), cybersecurity, and consumption of
  content are excluded, not because they lack importance, but because INEC and the World Bank do not
  publish comparable historical series on them for the study period; addressing them
  would require a primary source (own survey) outside the scope of this work. The second- and third-level
  gaps —skills and outcomes of use
  (§2.2.1)— are likewise not addressed beyond mentioning them as an interpretive limitation, since the
  available official data fundamentally measure the first level (access).

## 1.7 Variables

- **Independent variables (socioeconomic factors):** income poverty, extreme poverty,
  adequate employment, underemployment, unemployment, per capita income, GDP per capita,
  public spending on education, level of education. At the aggregate level they are approximated by
  GDP per capita, extreme poverty, public spending on education, urbanization, and
  unemployment; at the household level, by per capita income, the head's education, the
  area of residence, and household composition.
- **Dependent variables (access to technological resources):** households with internet
  access, people who use the internet, cell phone and smartphone ownership, digital
  illiteracy, household technological equipment, mobile and broadband subscriptions.
- **Disaggregation variables:** area (urban/rural), income quintile, sex, ethnicity,
  province.

> The detailed operationalization (variable → dimension → indicator → operational definition)
> appears in the variable dictionary (Annex A) and is summarized in Chapter III.

# Chapter II — Theoretical Framework

This chapter sets out the conceptual basis of the study. First, it reviews the international, regional, and national background on the relationship between socioeconomic factors and the digital divide (§2.1). It then presents the theoretical foundations: levels of the divide, determinants, analytical techniques, and indicators (§2.2). Next, it situates the study within the legal and public policy framework (§2.3) and closes with the conclusions that guide the rest of the research (§2.4).

## 2.1 Background / State of the art

### 2.1.1 International background

The systematic study of the digital divide became established at the beginning of the 2000s. Norris (2001) analyzed internet access and use in 179 countries and distinguished three dimensions: a *global divide* between industrialized and developing societies, a *social divide* between rich and poor within each country, and a *democratic divide* between those who do and do not use online resources to participate in public life. That typology moved the problem from a purely technological reading to a socioeconomic and political one.

The first quantitative analyses of the determinants date from that period. Chinn and Fairlie (2007) estimated a panel of 161 countries for 1999–2001, that is, with data from the late 1990s and early 2000s, before the spread of the smartphone and mobile broadband. They concluded that differences in computer and internet penetration are explained mainly, though not exclusively, by income, with telephone density and regulatory quality following. Their data describe a different technological stage and therefore cannot be used to characterize the current divide. The study is retained because it sets the explanatory framework (income, infrastructure, institutions) that later research, using more recent household surveys (§2.1.2), tested with results compatible in the direction of the associations, although not always in the relative weight of each factor.

Other studies refined this line with complementary techniques. Močnik and Širec (2010), using factor analysis and regression on data from several countries, found that ICT infrastructure and the population's capabilities had the greatest positive effect on internet use, followed by income distribution, investment, and international trade, with effects that vary by income group. Vicente and López (2011) studied the gap between the regions of the European Union (EU-27): they found that it partly reflects income inequality, that regional policy appears to favor technology adoption, and that the urban-rural difference is less important than is usually claimed. Cruz-Jesus et al. (2016) analyzed the gaps within EU-28 countries by educational level and showed that even the most advanced countries present internal inequalities that aggregate figures conceal.

Recent global figures confirm that territorial inequality persists. The International Telecommunication Union (ITU) reports that about three quarters of the world's population use the internet, with 85% use in urban areas compared with 58% in rural areas (International Telecommunication Union [ITU], 2025).

### 2.1.2 Regional background (Latin America and the Caribbean)

The Economic Commission for Latin America and the Caribbean (CEPAL) has documented that the digital divide expresses structural inequalities of the region. Its reports offer two cross-sections that are not comparable with each other, because they differ in date, in countries, and in the definition of the indicator. In the 2017 report on the state of broadband, CEPAL (2018) reported that, in the country with the largest urban-rural gap, the difference in internet penetration was 40 percentage points (27 on the regional average) and that the difference between households in the richest and the poorest quintile reached up to 20 points in some countries. In its most recent diagnosis, CEPAL (2025b) notes that within the countries of the region the access gaps by income and by geographic location exceed 30 percentage points in some cases, and that they affect mainly lower-income households and the most remote areas, where the lack of infrastructure and high costs limit the service. The same report places Ecuador at the lowest value of nine countries in the region in basic digital skills in 2023: 24%, compared with an average of 45% and 81% in the Republic of Korea.

These figures establish the regional pattern (gaps by area and income) against which the Ecuadorian findings are contrasted in §4.2. They also suggest that the quality gap and the skills gap may persist when the access gap closes. Since the available data accurately measure only access, the results of this thesis are read as a necessary but not sufficient condition for closing the divide. That Ecuador is below the average in skills while its access grows suggests a possible decoupling between the two dimensions, a hypothesis that these data do not allow testing and that is left as a future line of research.

Since 2019, several studies using household surveys have examined the determinants in the region. Sunkel and Ullmann (2019) estimated logistic regressions of internet use among people aged 60 or older in eight countries, including Ecuador, and found that urban residence and educational level are the factors most systematically associated with use. Martínez-Domínguez and Mora-Rivera (2020), using Mexico's national survey on ICT use, identified the socioeconomic and demographic factors that influence internet adoption in the rural population; the probability of use was higher among those with digital skills, and usage patterns varied by age, education, and type of employment. Humpiri Mamani (2023), using panel data from Peru's household survey for 2016–2019, found that household income, years of education, and the age of the head are positively associated with access, and poverty negatively. Liborio et al. (2020) found, for Brazil from 2002 to 2017, that the economic context affects internet consumption indirectly. These works are compatible, in recent microdata, with the direction of the associations that Chinn and Fairlie (2007) identified with 1999–2001 data.

A recent line extends the problem to generative artificial intelligence (AI). Gmyrek et al. (2024) estimated the exposure of employment to generative AI in Latin America and adjusted the complementarity potential according to the use of digital technologies; they concluded that almost half of the jobs that could benefit from AI are limited by the lack of use of digital technologies, an effect more marked in the poorest countries. The indicators of AI diffusion and readiness place Ecuador below its Andean neighbors (Microsoft AI Economy Institute, 2026; Soto et al., 2025). None of these works measures AI use according to household income or education, and the data in this thesis allow narrowing that gap, not covering it.

### 2.1.3 National background (Ecuador)

In Ecuador the evidence on the determinants of access is less abundant. Botello-Peñaloza (2015) estimated a logit model of the probability of internet use among people over 12 years of age with 2013 INEC microdata. Income and educational level had the greatest positive influence, and significant gender gaps and a rural disadvantage attributed to the lack of infrastructure were observed. The model reached a pseudo-R² of 0.43 and correctly classified 83% of cases; this is a goodness of fit of a probability model, not explained variance.

Other works are more recent and sectoral. Montalbán Román (2025), in an academic essay from ULEAM, argues that the digital divide perpetuates educational and economic inequality and that the COVID-19 pandemic acted as a catalyst of the problem and as an impulse to reduce it. The World Bank (2024) produced a diagnosis of Ecuador's digital economy that assesses, among other pillars, infrastructure and digital skills. Muñoz Olvera et al. (2024) analyzed, with a mixed cross-sectional design in 360 secondary education institutions, access to and use of technological resources: they found differences between public and private institutions and between urban and rural areas. Veintimilla Rojas (2025), in an undergraduate thesis from the Universidad Técnica Particular de Loja, related the e-government index to the technological gap over a decade and concluded that exclusion is more pronounced in rural areas.

Two recent studies come closer to the object of this thesis. Cervantes Díaz and Morales Caluña (2026) analyzed ICT access and use with the ICT module of the 2025 ENEMDU, using descriptive statistics and multiple correspondence analysis. They reported that 71.3% of households had access and that age was the strongest determinant of use. Their study does not include income, a limitation the authors acknowledge, nor ethnic self-identification or province, and it is cross-sectional. Katz et al. (2024) estimated, for Ecuador, the effect of the use of digital technologies on the income and employment of female-headed households and of Indigenous or Afro-descendant people, and found that their long-term impact differs from that of other groups.

**Synthesis and gaps.** The literature consistently associates income, education, area of residence, and infrastructure with ICT access. However, the relative weight of these factors is not uniform: Močnik and Širec (2010) find a greater effect of infrastructure and capabilities than of income, and Vicente and López (2011) find a smaller urban-rural effect than assumed. That tension between scales and specifications justifies the decomposition in §4.8, which separates what is associated with household characteristics from what persists once they are equalized. For Ecuador, moreover, four gaps remain: (1) studies tend to cover a single year and do not integrate the historical trajectory with the current situation and its projection; (2) socioeconomic and technological information is scattered between INEC and the World Bank, in heterogeneous formats; (3) fine territorial disaggregation, by province and with expansion factors, is rarely exploited; and (4) national studies concentrate on one sector or on a single source. The thesis responds to these gaps by integrating official sources into a reproducible system that analyzes the divide in its historical, current, explanatory, and prospective dimensions.

## 2.2 Theoretical foundations

### 2.2.1 Digital divide: definitions and levels

The **digital divide** is defined here as inequality in the access to, use of, and appropriation of ICT between social groups and territories (Hilbert, 2011; van Dijk, 2020). It is not a binary concept. van Dijk (2020) describes four phases of access —motivation, material access, skills, and use— and treats the outcomes of use as their consequence. This thesis groups those phases into three levels, in line with the distinction between access, skills and uses, and outcomes that van Deursen and Helsper (2015) set out. The **first level** is material access to devices and connection. The **second level** covers the skills and differentiated uses among those who already have access; Hargittai (2002) showed, with search tasks assigned to users in a county in the United States, skill differences associated with age and experience. The **third level** corresponds to the outcomes actually obtained: van Deursen and Helsper (2015) found that people of higher social status obtain more benefits from the internet without necessarily using it more. The review by Scheerder et al. (2017) indicates that research on skills, uses, and outcomes has concentrated on sociodemographic and socioeconomic determinants. De La Hoz-Rosales et al. (2019), with a panel of 145 countries, found that individual ICT use is positively associated with human development regardless of the country's level of development, which supports considering use and not only access.

The thesis indicators are placed at those levels as follows. Households with internet correspond to the first level. People who use the internet are a use indicator employed as an approximation, because it does not distinguish the intensity, type, or quality of use. Digital illiteracy, defined by INEC as the simultaneous absence of an activated cell phone and of computer and internet use in the last 12 months among people aged 15 to 49 (Ministerio de Telecomunicaciones y de la Sociedad de la Información [MINTEL], 2025), approximates the lack of basic skills. The third level is not measured.

In the title, "**technological resources**" designates, for this thesis, the availability of an internet connection in the household and the use of the internet, cell phone, and smartphone by individuals, measured with the indicators of Table 1 (§3.5). The quality of the connection, the ownership of other equipment, and skills beyond the aforementioned indicator are excluded. The findings therefore refer to the first level and do not close the discussion on the other two.

### 2.2.2 Socioeconomic factors determining ICT access

The reviewed literature makes it possible to define the explanatory variables of the study. In the reviewed studies income recurrently appears among the main determinants, but its relative weight varies according to the scale and specification of each.

- **Income and level of economic development.** It conditions the capacity to acquire devices and contract services (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023). Močnik and Širec (2010) show that infrastructure and capabilities also weigh. It is approximated by GDP per capita.
- **Poverty.** It is the inverse face of income: it is negatively associated with household access (Humpiri Mamani, 2023), and CEPAL (2018) documents gaps of up to 20 points between extreme quintiles in some countries. GDP per capita captures the aggregate level of development and the poverty incidence, the proportion of people below the threshold. Both are therefore included in a complementary manner in the model of §4.3.2.
- **Education and human capital.** Schooling is positively associated with internet use (Botello-Peñaloza, 2015; Sunkel & Ullmann, 2019; Humpiri Mamani, 2023), and educational gaps persist even in digitally advanced countries (Cruz-Jesus et al., 2016). The aggregate model uses public spending on education (% of GDP), which is a contextual indicator of investment in human capital and does not measure individual schooling; that limitation is acknowledged in interpreting it. The education of the household head is incorporated in the household models.
- **Employment.** Galperin and Arcidiacono (2021) found that employment differences are the largest individual contributor to the gender gap in internet use in four Latin American countries. In the aggregate model, unemployment functions as a context variable, without its own theoretical support, and it is not treated as a main determinant.
- **Urbanization.** It is associated with greater access and underlies the urban-rural gap (CEPAL, 2018; Sunkel & Ullmann, 2019). It is not a purely geographic effect: in European regions the gap partly reflects income and the urban-rural difference turned out to be less important than is usually claimed (Vicente & López, 2011).

On the cost of bringing infrastructure to dispersed areas, CEPAL (2025b) notes that the lack of infrastructure and high costs limit access in the most remote areas. The only technical analysis reviewed comes from a single group of authors and deals with 5G networks: Chiaraviglio et al. (2016, 2017) examine the deployment of 5G networks in rural and low-income areas; the second work notes that capital and operating costs and the scarcity of electricity discourage operator investment, and proposes an alternative architecture that would be viable in three case studies. This evidence is consistent with a cost component in the territorial divide, but it does not quantify it for Ecuador and is not extrapolated to its case. Núñez-Bernal et al. (2022) illustrate, with a case study of a rural Panamanian community (incomes of about 80 dollars a month for more than half of the residents and absence of internet), how infrastructure, income, and capability constraints combine; the case is not generalized to Ecuadorian rural areas.

The hypotheses (§1.5) are derived from this framework: if income, poverty, and education are associated with access at the international and household scales, an analogous association should be observed in the aggregate series for Ecuador (Hi1, versus H01) and among its households (Hi2, versus H02).

### 2.2.3 Data analytics applied to socioeconomic data

The study adopts a **data analytics** approach: integrating, processing, and modeling data to extract actionable knowledge. It employs six families of techniques, presented in the order in which they are used in Chapter IV. The aggregate data are annual time series; the household data are repeated cross-sections (not a panel).

**1. Trend analysis.** It summarizes the historical evolution of a series with the compound annual growth rate (CAGR), which expresses the average annual change between two points, and with a linear regression on time, whose slope and R² describe the pace and the fit (Hyndman & Athanasopoulos, 2021). It is used in §4.1 for SO1.

**2. Correlation analysis.** The Pearson coefficient measures the linear association between two continuous variables, and the Spearman coefficient the monotonic association, appropriate when there are outliers or non-normal data (Schober et al., 2018). Both range from −1 to +1 and do not imply causality. It is used in §4.3.1 for SO3.

**3. Multiple linear regression by ordinary least squares (OLS).** It estimates the joint association of several factors with access (Draper & Smith, 1998; Wooldridge, 2025). It assumes linearity in the parameters, independence and homoscedasticity of the residuals, and absence of severe multicollinearity (Gujarati & Porter, 2009). Since income, poverty, and education tend to move together, the variance inflation factor (VIF) of each predictor is reported. In series with a trend, regression in levels can produce spurious associations (Granger & Newbold, 1974); it is therefore complemented with a specification that controls for the trend and with first differences (Wooldridge, 2025). With small *n*, the power to detect moderate effects is low and the coefficients are sensitive to outliers, so the sample size, the *p* value, and the confidence interval are reported. A significant coefficient does not imply causality; the text therefore uses "is associated with" and not causal relations. It is used in §4.3.2 for SO3.

**4. Projection models.** The series are annual and short: eleven observations in the INEC ICT indicators, up to twenty-six in the World Bank ones, and nineteen in the poverty ones (§3.3). The central method is **Holt's double exponential smoothing**, which models level and trend without a seasonal component, absent in annual data (Holt, 1957/2004; Hyndman & Athanasopoulos, 2021). It is contrasted with linear regression on time and with an ARIMA(*p*, *d*, *q*) model, where *p* is the order of the autoregressive part, *d* the degree of differencing, and *q* the order of the moving-average part (Hyndman & Athanasopoulos, 2021). ARIMA is applied to a stationary series, that is, one whose statistical properties do not depend on the time of observation. The KPSS test tests the hypothesis of stationarity and, if it is rejected, indicates differencing the series (Hyndman & Athanasopoulos, 2021).

The values of the Akaike criterion (AIC) are not comparable between models with different *d* (Hyndman & Athanasopoulos, 2021), so the choice between methods is based on out-of-sample error. A moving average with a window of 3 serves as a minimal benchmark, in line with the recommendation to compare every method with simple alternatives (Hyndman & Athanasopoulos, 2021).

The evaluation uses *backtesting*: the last observed years are withheld, each method is retrained without them, and the projection is compared with the actual value using the mean absolute error (MAE) and the mean absolute percentage error (MAPE) (Hyndman & Athanasopoulos, 2021).

For telecommunications series, the literature applies ARIMA (Nalawade & Pawar, 2015), warns that no model is adequate at all stages of adoption (Krizanovic Cik et al., 2016), and compares methods with a common evaluation (Ferreira et al., 2023).

A specific limitation of these indicators is that they are bounded. The diffusion of an innovation is described as a cumulative S-shaped process, with slow growth, acceleration, and saturation (Rogers, 2003). A percentage of households cannot grow linearly without limit, so a linear trend extrapolated to 2030 may overestimate access if the indicator has already entered the deceleration phase. The projections are read as scenarios conditioned on the continuity of the observed trend, not as predictions. They are used in §4.4 for SO4.

**5. Machine learning.** **Supervised learning** predicts a response variable from predictors and is evaluated with observations not seen during training (James et al., 2021). For binary responses, such as whether or not the household has internet, the reference model is **logistic regression**, whose coefficients, expressible as *odds ratios*, describe the direction and magnitude of each association (Hosmer et al., 2013); it is the technique used by Botello-Peñaloza (2015). As a nonlinear counterpart, the **random forest** is used, an ensemble of decision trees that captures interactions and nonlinearities without specifying them and delivers a relative importance of the predictors (Breiman, 2001); that importance, computed by impurity reduction, tends to favor continuous variables or those with many categories (Strobl et al., 2007), so it is read together with the logistic coefficients.

If the flexible method does not materially outperform the linear one, this is compatible with an approximately additive relationship (James et al., 2021). The evaluation sets aside a test partition and reports threshold-independent metrics, such as the area under the ROC curve (AUC), together with accuracy, precision, sensitivity, specificity, and F1, interpreted against the no-information rate of the majority class (James et al., 2021). It is used in §4.5, as a deepening of SO3.

**Unsupervised learning** discovers structure without a response: the K-means algorithm groups observations by minimizing the distance to the centroid of their group (MacQueen, 1967), and the silhouette coefficient compares the cohesion of each observation with its group and with the nearest neighbor to choose the number of groups (Rousseeuw, 1987). Both are implemented with scikit-learn (Pedregosa et al., 2011). It is used in §4.6 to build provincial profiles, as a deepening of SO2.

**6. Gap decomposition.** It answers how much of the difference in a rate between two groups corresponds to differences in their observed characteristics (explained component) and how much persists once they are equalized (unexplained component). The Blinder (1973) and Oaxaca (1973) decomposition, formulated for continuous outcomes, was extended by Fairlie (2005) to binary outcomes through logit or probit models. Fairlie (2004) applied it to the racial gap in household computer and internet ownership in the United States and found that differences in education, income, and occupation explain a good part of it, while income alone explains only between 10 and 30%. Galperin and Arcidiacono (2021) applied an analogous decomposition to the gender gap in internet use in four Latin American countries. The unexplained component gathers unobserved factors, supply, prices, and differences in coefficients, so it does not identify causal effects (Fairlie, 2005). It is used in §4.8 to contrast the income gap (quintile 5 versus quintile 1) and the urban-rural gap, as a deepening of SO2 and SO3.

### 2.2.4 Indicators and their measurement

The validity of the results depends on the operational definition of each indicator (Hilbert, 2011). The main ones are **households with internet access** (percentage of households with a connection, ENEMDU ICT module), **people who use the internet** (people aged 5 and over who used it in the last 12 months), **digital illiteracy** (defined in §2.2.1), **income poverty** (INEC national line), and the World Bank series: internet use (IT.NET.USER.ZS, whose source is the ITU), GDP per capita, public spending on education (whose source is the UNESCO Institute for Statistics), urbanization, and unemployment. The complete operationalization appears in Table 1 (§3.5) and in Annex A.

The INEC figures come from the ENEMDU. Its microdata are weighted with the expansion factor published by the institute (INEC, 2025b; Annex A); without that weighting, the estimates do not represent the population. The World Bank (2026) series allow comparing countries, but their latest available year may be earlier than that of the national source: internet use reaches 2024, whereas the INEC series reaches 2025 (Table 1). Chapter IV therefore indicates the cutoff year of each figure.

### 2.2.5 Conceptual basis of the system

The problem is one of integration and reproducible analysis of data, not of transactional management; the system is therefore conceived as an analysis service with a visualization interface. It is based on iterative and incremental development (Pressman & Maxim, 2015) and on a layered architecture that separates the analysis logic from *framework* and storage details (Martin, 2017); its concrete form is in §3.8–§3.12.

## 2.3 Conceptual, legal, and public policy framework

The Constitución de la República del Ecuador (2008) recognizes for all persons the right to "universal access to information and communication technologies" (art. 16, no. 2) and provides that the State will facilitate that access (art. 17, no. 2). The stewardship of the sector corresponds to the Ministry of Telecommunications and the Information Society (MINTEL).

The Ley Orgánica de Telecomunicaciones (2015), published in the Third Supplement of Registro Oficial No. 439 of February 18, 2015, aims to develop "the general regime of telecommunications and the radio spectrum as strategic sectors of the State" (art. 1). To grant and renew enabling titles, the regulatory agency must consider, among other needs, "universal access to information and communication technologies" (art. 40). Article 89 defines universal service as the obligation to extend a defined set of telecommunications services to all inhabitants of the national territory, "regardless of the economic, social conditions or geographic location of the population". These provisions make closing the first level of the divide (§2.2.1) a normative obligation and underpin the fact that the recommendations of Chapter V point to the extension of infrastructure in the least connected areas, and not only to awareness-raising.

Two distinct instruments intervene in sector planning, and they should not be confused. The *Ecuador Digital Transformation Agenda 2022-2025* was approved by Ministerial Agreement No. MINTEL-MINTEL-2022-0022 (July 12, 2022, published in Supplement of Registro Oficial No. 114 of July 27, 2022; MINTEL, 2022). The digital transformation *policy* 2022-2025 was issued later, with Agreement No. MINTEL-MINTEL-2022-0031 (November 2, 2022; MINTEL, 2025). Agreement No. MINTEL-MINTEL-2025-0005 issued the *Digital Transformation Public Policy 2025-2030* and repealed the 2022-0031 agreement (art. 3), as recorded in the Registro Oficial, Supplement No. 15, of April 8, 2025 (MINTEL, 2025). That agreement does not mention the repeal of the Agenda, which is cited here as background.

The Agenda organized the policy into seven axes, including digital infrastructure (with the pillar of connectivity and telecommunications services) and digital culture and inclusion (with the pillar of digital culture) (MINTEL, 2025, Table 2). The current policy retains the seven axes. In its objectives and strategies, the digital infrastructure axis is oriented toward public-sector infrastructure and data (data model, data centers, and cloud services). Its digital culture and inclusion axis seeks to develop digital skills and media and information literacy, and sets a target of reducing digital illiteracy from 7.6% in 2023 to 4.6% in 2030. That target is directly linked to one of the indicators of this thesis (§2.2.1); territorial connectivity appears in its alignment with the National Development Plan, as the target of raising from 75.82% to 86.79% the rural parishes and cantonal seats with fixed fiber-optic internet between 2022 and 2025. The lagging territories and groups identified in Chapter IV can serve as an input for targeting these instruments.

## 2.4 Conclusions of the theoretical framework

The review allows four conclusions to be established that guide the rest of the research. First, the digital divide is the expression, in the digital sphere, of structural socioeconomic inequalities of income, education, territory, and ethnicity (Norris, 2001; Hilbert, 2011; van Dijk, 2020), which justifies explaining it with socioeconomic factors and not only with infrastructure. Second, income appears consistently among the main determinants (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015; Humpiri Mamani, 2023), but its relative weight varies by study and scale: Močnik and Širec (2010) assign more weight to infrastructure and capabilities, and Vicente and López (2011) find a smaller urban-rural effect than assumed. That tension is what the decomposition in §4.8 addresses. Third, expanding access does not by itself close the divide, because inequalities shift toward skills and outcomes (van Deursen & Helsper, 2015; Scheerder et al., 2017), so the access findings are a necessary but not sufficient condition. Fourth, for Ecuador there remains a gap in the integration of sources, in the longitudinal view, and in territorial disaggregation (§2.1.3), which the technological proposal seeks to reduce.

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

# Chapter IV — Analysis and Presentation of Results

This chapter presents the results of the analysis of socioeconomic factors and
their relationship with access to technological resources in Ecuador. The presentation follows the
order of the specific objectives: the historical evolution of access (§4.1, SO1), the
diagnosis of the current digital divide and its territorial and social disaggregation, which includes the
validation of the provincial estimates against the 2022 Census (§4.2, SO2), the statistical
relationship between socioeconomic factors and internet access with the test of
hypothesis Hi1 and its robustness checks (§4.3, SO3), and the projection of the indicators with the
estimation of the horizon for closing the gap and its validation against external references
(§4.4, SO4). Four additional sections deepen or extend these results: a
predictive model of internet access at the household level, trained on the survey
microdata (§4.5, deepening of SO3); a typology of territorial profiles built
by unsupervised clustering of the provinces (§4.6, deepening of SO2); a complementary
analysis of Ecuador's regional position in artificial intelligence and of the
affordability of that technology (§4.7), which does not answer any specific objective; and a
Fairlie decomposition of the access gap (§4.8), which contributes to SO2 and SO3 by
separating the part of the gap associated with household characteristics from the part that
these do not explain. All figures come from the INEC tabulations and microdata (2025a,
2025b), the 2022 Population and Housing Census (INEC, 2023), and the World
Bank (2026) and CEPAL (2025a) indicators, processed by the system developed for this
study; the derived calculations (growth rates, correlations, regressions,
projections, machine learning models, and decompositions) are own elaboration.

## 4.1 Historical evolution of technological access (SO1 — Past)

**Data source:** INEC (2025b) and World Bank (2026).

This section answers SO1: it characterizes the historical evolution of access to technological
resources, its growth rates, and the trajectory of the urban-rural gap.

### 4.1.1 Trend in internet access

Internet access in Ecuador recorded sustained growth during the period
2014–2025. The proportion of households with internet access went from 32.4% in 2014 to 71.3%
in 2025, an increase of 38.9 percentage points (hereinafter, pp) that is equivalent to a
compound annual growth rate (CAGR) of 7.4% (see Table 3 and Figure 2). A linear
regression on time yields a slope of 3.80 pp per year with a high coefficient
of determination (R² = 0.96; *p* < 0.001), which indicates a strong and statistically significant
upward trend. In parallel, the percentage of people who
use the internet grew from 45.6% to 80.1% over the same period (CAGR = 5.3%; slope =
3.06 pp/year; R² = 0.96; *p* < 0.001).

This growth is consistent with the World Bank series, according to which the percentage of
individuals using the internet in Ecuador rose from 1.5% in 2000 to 77.2% in 2024
(CAGR = 18.0%), which is consistent with a structural massification of access over the last two decades and not with a short-term rebound.

### 4.1.2 Trajectory of the urban-rural gap

The urban-rural gap in household internet access —measured as the difference in
percentage points between the urban and the rural area— narrowed from 25.8 pp in 2014 (40.4%
urban versus 14.6% rural) to 17.9 pp in 2025 (76.6% versus 58.7%). In internet
use by people, the gap went from 21.0 pp (2014) to 16.8 pp (2025). However, this
reduction did not follow a linear trajectory: the household access gap widened
until it reached 34.5 pp in 2019, contracted abruptly during 2020 (27.0 pp) in the
context of the pandemic, and oscillated again before falling to its historical minimum in 2025.
As a consequence, the linear fit of the gap series has a negative slope
(−0.45 pp/year) but low and non-significant explanatory power (R² = 0.15; *p* = 0.236).
This result should be read with caution: although the current gap is the smallest of the period, its
reduction does not constitute a statistically robust trend, but the result of a
recent jump whose persistence cannot be assumed (this point is taken up again in §4.4.4).

### 4.1.3 Other ICT and context indicators

The remaining technological indicators confirm the expansive trajectory, at
uneven rates (see Table 3). Smartphone ownership was the most dynamic indicator
on the people side: it grew from 13.3% in 2014 to 59.3% in 2025 (CAGR = 14.6%; R² =
0.91), with its largest annual jump in 2016. Digital illiteracy —the percentage of people
who use no cell phone, computer, or internet— fell from 14.4% to 2.1% over the
period (CAGR = −16.1%; R² = 0.86; *p* < 0.001), which evidences a massive
incorporation of the population into basic ICT use. On the infrastructure side,
mobile telephone subscriptions went from 3.8 to 101.6 per 100 inhabitants between 2000 and 2024, and fixed broadband subscriptions from 0.02 (2001) to 17.2 per 100 inhabitants in 2024.

Regarding the year of greatest change, internet use by people recorded its largest
annual increase in 2020 (+11.5 pp), coinciding with the COVID-19 lockdown and the
forced shift of educational and work activities to the digital environment. This pattern —a
jump in adoption associated with the pandemic— is observed across several
indicators and must be considered when interpreting the projections (§4.4).

> **Table 3.** *Trend metrics of the main ICT indicators (2014–2025) and context
> indicators (2000–2024).*

| Indicator | Start | End | Change (pp) | CAGR (%) | Slope (pp/year) | R² | *p* |
|---|---|---|---|---|---|---|---|
| Households with internet access (%) | 32.4 (2014) | 71.3 (2025) | +38.9 | 7.4 | 3.80 | 0.96 | <0.001 |
| People who use the internet (%) | 45.6 (2014) | 80.1 (2025) | +34.5 | 5.3 | 3.06 | 0.96 | <0.001 |
| People with a smartphone (%) | 13.3 (2014) | 59.3 (2025) | +46.0 | 14.6 | 3.92 | 0.91 | <0.001 |
| People with an activated cell phone (%) | 53.9 (2014) | 61.9 (2025) | +8.0 | 1.3 | 0.60 | 0.66 | 0.002 |
| Digital illiteracy (%) | 14.4 (2014) | 2.1 (2025) | −12.3 | −16.1 | −0.85 | 0.86 | <0.001 |
| Mobile subscriptions (per 100 inhab.) | 3.8 (2000) | 101.6 (2024) | +97.8 | 14.7 | 3.75 | 0.66 | <0.001 |
| Fixed broadband (per 100 inhab.) | 0.02 (2001) | 17.2 (2024) | +17.2 | 34.1 | 0.84 | 0.95 | <0.001 |

*Note.* Own elaboration based on INEC (2025b) and World Bank (2026). The slope and
R² come from a linear regression on time. The World Bank series cover 2000–2024 (fixed broadband, 2001–2024). The INEC ICT series has no
data for 2021.

> **Figure 2.** *Evolution of internet access and use in Ecuador, 2014–2025, with the
> urban-rural gap.* *Note. Own elaboration based on INEC (2025b).*

![Figure 2. Evolution of internet access and use in Ecuador, 2014-2025, with the urban-rural gap](figuras/figura1_tendencia.png)

In sum, internet access grew in a sustained and statistically significant manner between 2014 and 2025, whereas the reduction of the urban-rural gap does not constitute a statistically robust trend (SO1).

## 4.2 Diagnosis of the current digital divide (SO2 — Present)

**Data source:** INEC (2025b), INEC (2023), World Bank (2026), and CEPAL (2025a).

This section answers SO2: it diagnoses the digital divide in force in 2025 and its association with income, area of residence, ethnicity, level of education, and province, and contrasts Ecuador's position with that of the region.

The diagnosis is carried out on the most recent data (ENEMDU-ICT, July 2025). In 2025
71.3% of households had internet access and 80.1% of people used it, values that, even
though they are historical maxima, conceal pronounced inequalities
by income level, area of residence, ethnic self-identification, level of
education, and province.

### 4.2.1 Gap by income quintile

Household internet access, equipment, and smartphone ownership
increase from Q1 to Q5. Individual internet use shows a small variation among the
intermediate quintiles, although Q5 exceeds Q1. In household internet access, the
poorest quintile (Q1) recorded 50.8% compared with 84.3%
for the richest quintile (Q5), a gap of 33.5 pp and a ratio of 1.7 times (see Table 4). The
inequality is even more marked in household technological equipment (Q1 = 11.6%; Q5 = 57.8%;
ratio of 5.0 times) and in smartphone ownership (ratio of 2.1 times). Digital
illiteracy shows the inverse pattern: it affects 7.4% of Q1 compared with 0.3% of
Q5. These results support the idea that a household's economic capacity is
closely associated with the acquisition of devices and the contracting of
connectivity services.

> **Table 4.** *Technological access by income quintile (July 2025).*

| Indicator | Q1 (poorest) | Q5 (richest) | Gap (pp) | Q5/Q1 ratio |
|---|---|---|---|---|
| Households with technological equipment (%) | 11.6 | 57.8 | 46.2 | 4.98 |
| Households with internet access (%) | 50.8 | 84.3 | 33.5 | 1.66 |
| People who use the internet (%) | 65.5 | 86.5 | 21.0 | 1.32 |
| People with a smartphone (%) | 36.2 | 77.5 | 41.3 | 2.14 |

*Note.* Own elaboration based on INEC (2025b).

### 4.2.2 Gap by geographic area

In 2025 a territorial gap persists between the urban and the rural area: household
internet access was 76.6% in urban areas compared with 58.7% in rural areas
(a 17.9 pp difference), and internet use by people was 85.3% compared with 68.5%
(16.8 pp). Although these differences are the smallest of the period analyzed (§4.1.2),
they keep the rural population at a clear disadvantage, which is consistent with the lower
density of connectivity infrastructure outside urban centers.

### 4.2.3 Gap by sex and by ethnicity

The disaggregation by sex shows small differences of varying direction: in household
internet access, male-headed households recorded 73.2% compared with 67.8%
for female-headed households (5.4 pp); by contrast, in individual internet use
women slightly exceed men (82.1% compared with 78.0%). The gender gap is
therefore not the main axis of digital exclusion in the country.

The disaggregation by ethnic self-identification reveals a much more marked inequality
(see Table 5). In household internet access, the Indigenous population recorded the
lowest value (46.1%), followed by the Montubio (62.6%) and the Afro-Ecuadorian (64.2%),
compared with 75.0% for the Mestizo population: a gap of 28.9 pp between the most and least
connected group. The same pattern is reproduced in internet use by people (Indigenous 57.3%
compared with Mestizo 83.6%) and, especially sharply, in digital illiteracy, which
affects 10.0% of the Indigenous population compared with 1.0% of the Mestizo.

> **Table 5.** *Technological access by ethnic self-identification (July 2025).*

| Indicator | Indigenous | Afro-Ecuadorian | Montubio | Mestizo |
|---|---|---|---|---|
| Households with internet access (%) | 46.1 | 64.2 | 62.6 | 75.0 |
| People who use the internet (%) | 57.3 | 82.4 | 73.8 | 83.6 |
| People with a smartphone (%) | 37.9 | 57.3 | 61.3 | 62.4 |
| Digital illiteracy (%) | 10.0 | 2.9 | 3.7 | 1.0 |

*Note.* Own elaboration based on INEC (2025b).

### 4.2.4 Profile of the digitally excluded

The combination of the previous disaggregations makes it possible to characterize the group with the
greatest digital exclusion. The most pronounced axis of inequality is the level of education: in
household internet access, the difference between households whose head has no education
(38.0%) and those with higher education (88.5%) reaches 50.5 pp; in individual
internet use the educational gap reaches 61.3 pp (29.7% with no education compared with 91.0% with
higher education). In this way, the profile of the digitally excluded in Ecuador corresponds
to persons and households that **accumulate disadvantages**: residents of rural areas,
belonging to the lowest income quintile, of Indigenous self-identification, and with a low
level of education. Digital exclusion thus does not appear as an isolated phenomenon, but as
closely associated with preexisting structural socioeconomic inequalities.

### 4.2.5 Provincial dimension of the gap

The territorial analysis by province —built from the re-aggregation of the
ENEMDU-ICT microdata with the expansion factor— reveals a considerable spatial inequality
that the national or urban-rural reading does not capture. In 2025, household internet access ranged from 86.3% in Azuay (followed by Pichincha, with 84.7%) to 55.4% in Napo, the lowest among the 23 provinces with a stable estimate (see Table 6). The difference between those extremes, 30.9 pp, is the **observed range between stable estimates** and not an estimate of the territorial gap: it is the maximum minus the minimum of 23 estimates with small subsamples and no confidence interval. As a more stable measure of dispersion, the interquartile range of those 23 estimates runs from 64.0% to 77.4% (median of 69.6%), a spread of 13.4 pp.

Pastaza records an even lower value (20.3%), but its estimate is unstable according to the criterion defined in §3.4, because a single census sector concentrates more than 40% of the provincial expansion weight (detail in the note to Table 6); with it the range would be 66.0 pp, a figure that is not adopted. Napo (55.4%), Morona Santiago (61.8%), and Orellana (62.8%), three Amazonian provinces, are among the five with the lowest access with a stable estimate, together with Esmeraldas (62.6%) and Los Ríos (63.4%); by contrast, Sucumbíos (79.8%) and Zamora Chinchipe (78.7%), also Amazonian, belong to the high-connectivity group (§4.6).

To the inequality between provinces is added a marked **internal** urban-rural inequality in
several of them. Pastaza presents the most extreme intra-provincial gap (urban area 71.9% compared with rural 15.6%; 56.3 pp, a figure affected by the same instability), followed by Chimborazo (39.2 pp) and Morona Santiago
(37.6 pp). This indicates that, in several Amazonian and central highland provinces, the lag is concentrated in rural areas.

> **Table 6.** *Household internet access by province (2025): extreme provinces.*

| Province | Total (%) | Urban (%) | Rural (%) | U-R gap (pp) |
|---|---|---|---|---|
| Azuay | 86.3 | 91.0 | 79.5 | 11.5 |
| Pichincha | 84.7 | 85.7 | 76.5 | 9.2 |
| Sucumbíos | 79.8 | 87.1 | 69.8 | 17.3 |
| … | | | | |
| Napo | 55.4 | 76.3 | 48.5 | 27.8 |
| Morona Santiago | 61.8 | 90.5 | 52.8 | 37.6 |
| Pastaza (unstable estimate) | 20.3 | 71.9 | 15.6 | 56.3 |
| **National average** | **71.3** | **76.6** | **58.7** | **17.9** |

*Note.* Own elaboration based on the re-aggregation of ENEMDU-ICT microdata (INEC,
2025b). The full ranking of the 24 provinces is presented in Annex F. The provincial estimates
are based on smaller subsamples (from 94 to 1,276 households per
province in 2025, and fewer in the rural cut), so they must be interpreted with a larger margin of error than the national figures. A provincial estimate is considered unstable when a single census sector concentrates more than 40% of the province's expansion weight (§3.4). In Pastaza, seven rural households of the same census sector, none with internet, concentrate 67.2% of the rural weight and 61.6% of the provincial weight: unweighted, 62.0% of the sampled rural households have access, and excluding that sector the provincial estimate would be 52.8% instead of 20.3%. The gaps are computed with the unrounded values (for example, 90.45 − 52.81 = 37.64 pp in Morona Santiago), so they may differ by one tenth from the subtraction of the figures shown.

One fact tempers the optimism about the national improvement. Between 2022 and 2025 the national average rose from 60.4% to 71.3%, whereas the range observed between the extreme provinces with a stable estimate was 56.5 pp in 2022 (Pichincha, 79.6%, and Pastaza, 23.1%; no estimate that year exceeds the threshold), 42.9 pp in 2023 (Pichincha and Napo), 46.2 pp in 2024 (Pichincha and Morona Santiago), and 30.9 pp in 2025 (Azuay and Napo).

Since the extreme provinces change from one year to the next and the Amazonian estimates fluctuate widely (Napo went from 29.4% in 2022 to 33.0%, 20.4% —unstable estimate— and 55.4% in 2025), the series does not allow asserting that territorial inequality has widened or narrowed; given the size of the subsamples, these differences do not by themselves prove a statistically significant change. Aggregate growth can coexist with persistent territorial lags.

The instability criterion is necessary but not sufficient to detect unreliable estimates: Pastaza in 2022 (23.1%) and in 2023 (52.0%) point in opposite directions without any sector exceeding the threshold, and the 56.5 pp range of 2022 depends on the first of those figures. The next section contrasts these estimates with the 2022 Census.

### 4.2.6 Validation of the provincial estimates against the 2022 Census

**Data source:** 2022 Population and Housing Census (INEC, 2023) and ENEMDU-ICT microdata (INEC, 2025b).

The provincial estimates of §4.2.5 are an own re-aggregation of the microdata and rest
on small subsamples, so it is advisable to contrast them with an independent source. The
2022 Population and Housing Census (INEC, 2023) offers a full count of households by province and by
canton. According to its tabulation, 60.89% of the country's 5,188,827 households had fixed internet
(68.80% in the urban area and 47.08% in the rural area), a figure close to the 60.4% that the
July 2022 ENEMDU-ICT estimates for the national total.

By province, the 2022 estimates differ from the census level by 7.71 pp on average (mean
absolute error, MAE; mean bias of −2.91 pp, that is, the survey falls somewhat
below the census on average) and their correlation with it is *r* = 0.715 (*n* = 24; Figure 3a). When Pastaza, Napo, and
Morona Santiago, the three Amazonian provinces with the most unstable estimates, are excluded, the MAE
falls to 6.24 pp and the correlation rises to *r* = 0.787 (*n* = 21). The largest difference corresponds to
Pastaza (23.1% in the survey compared with 53.7% in the census; −30.6 pp).

In the four province-year estimates flagged as unstable in §3.4 (Pastaza 2024 and 2025,
Napo 2024, and Morona Santiago 2023; Table 7), the census level is much closer to the estimate
computed without the dominant census sector (mean distance of 6.1 pp) than to the published estimate
(27.4 pp). The clearest case is Pastaza in 2025: the census records 53.7%, the estimate without the
dominant sector is 52.8%, and the published estimate, 20.3%. This result supports the decision
to treat those estimates as unstable and not to base the territorial range on them (§4.2.5).

> **Table 7.** *ENEMDU-ICT estimates for Pastaza, Napo, and Morona Santiago (2022–2025)
> compared with the 2022 Census level (households with internet, %).*

| Province | Year | ENEMDU-ICT (%) | Without dominant sector (%) | 2022 Census (%) | Unstable estimate |
|---|---|---|---|---|---|
| Pastaza | 2022 | 23.1 | 31.2 | 53.7 | No |
| Pastaza | 2023 | 52.0 | 37.5 | 53.7 | No |
| Pastaza | 2024 | 19.8 | 65.4 | 53.7 | Yes |
| Pastaza | 2025 | 20.3 | 52.8 | 53.7 | Yes |
| Napo | 2022 | 29.4 | 42.9 | 47.3 | No |
| Napo | 2023 | 33.0 | 43.1 | 47.3 | No |
| Napo | 2024 | 20.4 | 51.4 | 47.3 | Yes |
| Napo | 2025 | 55.4 | 54.4 | 47.3 | No |
| Morona Santiago | 2022 | 49.2 | 45.5 | 43.6 | No |
| Morona Santiago | 2023 | 28.2 | 51.2 | 43.6 | Yes |
| Morona Santiago | 2024 | 34.6 | 44.3 | 43.6 | No |
| Morona Santiago | 2025 | 61.8 | 59.5 | 43.6 | No |

*Note.* Own elaboration based on INEC (2025b) and INEC (2023). "Without dominant sector" is the
provincial estimate after excluding the census sector with the largest expansion weight (§3.4). The census
records fixed internet in the household (Yes/[Yes + No]); the survey, household internet access.

> **Figure 3.** *Validation of the provincial ENEMDU-ICT estimates against the 2022 Census:
> (a) provincial level in 2022; (b) 2022–2025 trajectory of Pastaza, Napo, and Morona Santiago compared
> with the census level.* *Note. Own elaboration based on INEC (2025b) and INEC (2023).*

![Figure 3. Validation of the provincial estimates against the 2022 Census](figuras/figura_validacion_censo.png)

This comparison is a plausibility check of the level and not a strict validation, for
four reasons. First, the reference moments do not coincide: the census was conducted between
November 2022 and 2023 and the survey in July, and access grew between the two moments (the
ENEMDU-ICT national average went from 60.4% in 2022 to 71.3% in 2025); this is consistent with
the negative mean bias, although it does not demonstrate it. Second, the census measures fixed internet and the survey
measures household internet access, which may include a mobile connection; that difference in definition
would act in the opposite direction to the observed bias and may underestimate census access for households
with mobile-only connections. Third, the instability criterion does not explain all the
low estimates: Pastaza (23.1%) and Napo (29.4%) in 2022 also fall far below the census level
(53.7% and 47.3%) without having been flagged, because no sector exceeds the 40% threshold (25.9% and
31.5%); the criterion is therefore necessary but not sufficient, and the noise of the provincial
subsamples also affects unflagged estimates. Fourth, that the census level comes close to the
value without the dominant sector does not demonstrate that this is the true value, only that it is more
plausible than the published one.

At the local level, the census records that 47.37% of households in Manabí had fixed
internet (the 2022 ENEMDU-ICT estimated 46.7% for the province, a difference of −0.6 pp, among the
smallest in the country). By canton, Manta reached 64.95% (66.56% in its urban area and 33.12% in the
rural area, the latter on 3,901 households) and Portoviejo 58.21% (62.08% urban and 46.09% rural),
both above the provincial average. The distance between the level of the province and that of its
two main cities indicates that the Manabí average conceals a cantonal heterogeneity that
the survey does not allow estimating with its sample sizes, and that census data at the
cantonal level are an appropriate input for targeting connectivity measures in the territory.

### 4.2.7 Ecuador's regional position

In the regional comparison with World Bank (2026) data for 2024, Ecuador is in a
lagging position in internet use: with 77.2% of individuals as users, it ranks last
among the six benchmarks considered, behind Chile (95.6%), Peru (82.0%),
the Latin America and the Caribbean average (81.4% in the WDI query used in this study), Bolivia (79.7%), and Colombia (79.4%).
The position improves in fixed broadband, where the country ranks third (17.2 subscriptions
per 100 inhabitants), above Colombia, Bolivia, and Peru (Figure 4). This comparison suggests that,
despite internal progress, Ecuador has not closed its distance from the leading countries
of the region in individual internet access. The regional figures come from the
world development indicators (World Bank, 2026), a later query of which may update
the regional average; in any case, Ecuador's position does not depend on that revision.

> **Figure 4.** *Digital divide by province and regional comparison (2024–2025).* *Note.
> Own elaboration based on INEC (2025b) and World Bank (2026).*

![Figure 4. Digital divide by province and regional comparison](figuras/figura2_brechas.png)

**Urban-rural and quintile gap compared with the Andean neighbors.** The World Bank figures
describe individual use and do not allow comparing the *internal* inequality of each country. For
this, the harmonized CEPAL (2025a) indicators were used, which apply the same
definition of a household with fixed or mobile internet access on the Household Survey Databank
(BADEHOG) and disaggregate it by zone and by income quintile. Table 8 gathers, for each country, the
latest common year without series breaks.

For Ecuador, the series by zone coincides with the INEC series used in this study (40.4% urban and 14.6% rural in 2014; in 2022, 60.4% in the national total, 70.1% urban and 38.0% rural), which constitutes a consistency check of that series. The series by quintile, by contrast, does not coincide with the own tabulation for 2022: CEPAL records 28.1% in Q1 and 93.1% in Q5 (65.0 pp), whereas the ENEMDU-ICT microdata for that year yield 39.3% and 79.2% (39.9 pp; Table 20). Since the national total and the series by zone do coincide, the difference does not stem from the general level of access but from the way households are ordered into quintiles. The five CEPAL quintiles average 63.7%, above the total of 60.4%, which is incompatible with quintiles of equal numbers of households; the indicator metadata only establish that these are households by income quintile on the BADEHOG, and the procedure for constructing the quintile is not documented in the data obtained, so the discrepancy cannot be attributed to a specific factor. The comparison by quintile is therefore presented only as exploratory.

> **Table 8.** *Households with internet access by zone and by income quintile: Ecuador and reference
> countries (latest common year available).*

| Country | Year | Urban (%) | Rural (%) | Urban-rural gap (pp) | Q1 (%) | Q5 (%) | Q5–Q1 gap (pp) |
|---|---|---|---|---|---|---|---|
| Ecuador | 2022 | 70.1 | 38.0 | 32.1 | 28.1 | 93.1 | 65.0 |
| Colombia | 2022 | 67.2 | 32.2 | 35.0 | 36.2 | 82.2 | 46.0 |
| Peru | 2022 | 64.6 | 20.1 | 44.5 | 24.8 | 79.2 | 54.4 |
| Bolivia | 2021 | 71.1 | 25.0 | 46.1 | 35.0 | 70.7 | 35.7 |
| Chile | 2022 | 95.6 | 85.6 | 10.0 | 93.5 | 98.0 | 4.5 |
| Latin America and the Caribbean | 2022 | 76.7 | 39.3 | 37.4 | 51.3 | 85.5 | 34.1 |

*Note.* Own elaboration based on CEPAL (2025a), indicators 4891 and 4052 (Digital
Development Observatory based on BADEHOG; last update of the indicators: May
2025). The gaps are computed as the difference of percentages without prior rounding, so they may differ by one tenth from the subtraction of the figures shown (for example, 85.48 − 51.34 = 34.13 pp in Latin America and the Caribbean). For Bolivia, 2021 is the latest year
available. Peru presents a series break in 2023 (the total of households goes from 55.2% to
89.6% and the rural area from 20.1% to 76.8%), so that year is excluded.

In 2022, the urban-rural gap in connected households in Ecuador (32.1 pp) was smaller than that of
Colombia (35.0 pp) and Peru (44.5 pp) and, with 2021 as the latest data available, that of
Bolivia (46.1 pp); it was also lower than that of the Latin America and the Caribbean aggregate (37.4 pp),
although much higher than that of Chile (10.0 pp). Ecuador's urban level (70.1%) is similar to that of
Colombia and Bolivia, so the smaller gap is associated mainly with higher rural connectivity
(38.0%, compared with 32.2% in Colombia, 25.0% in Bolivia, and 20.1% in Peru).

In the quintile gap, Ecuador presents the largest of the group (65.0 pp), but that figure is not comparable with the own tabulation for 2022 (39.9 pp), and the CEPAL Ecuadorian series by quintile is more volatile than that by zone (45.2 pp in 2023, with 38.5% in Q1 and 83.7% in Q5); it is therefore interpreted only as exploratory evidence. These comparisons are associative and descriptive: CEPAL harmonizes the
definitions, but national surveys differ in sampling design, questionnaire, reference period, and the criterion for an urban zone, and the survey years do not fully coincide
(Bolivia corresponds to 2021), so differences of a few percentage points,
such as that of Ecuador compared with Colombia, should not be interpreted as an established advantage.

### 4.2.8 Internet use by type of service or activity

The diagnosis is completed with the declared purpose of internet use, which approximates the
dimension of making use of the technology —the *second level* of the digital divide
(van Dijk, 2020)— beyond material access. According to the July 2025 ENEMDU-ICT tabulation, among the population aged 5 and over who used the internet, the first declared
use option is concentrated in communications and social networks (76.8%), followed by
entertainment activities (13.0%); together, almost nine out of ten users
use the internet mainly for communication or recreational purposes. The uses with the greatest
potential for generating capabilities —education and learning (6.9%), work
(1.9%), and obtaining information (1.1%)— barely reach, added together, one tenth of
the responses.

The recent evolution reinforces this reading. Between July 2022 and July 2025, the
share of education and learning as the first reason for use fell from 12.3%
to 6.9%, a decline consistent with the return to in-person education after the COVID-19 pandemic, while
entertainment increased from 9.2% to 13.0% and communications remained above 73%. This pattern indicates that the expansion of access documented
in §4.1 and §4.2 has not translated, to the same extent, into uses oriented to training
or productivity: the closing of the material access gap coexists with a gap in
making use of the technology, which is consistent, for the Ecuadorian case, with the theoretical warning that access is a necessary but not sufficient condition (Scheerder et al., 2017; van Dijk, 2020).
This indicator records only the first use option declared by the respondent, so it
does not rule out secondary educational or work uses; even so, the distribution illustrates well the
predominant hierarchy of uses.

In sum, in 2025 internet access is lower in the poorest quintile, in the rural area, among the Indigenous population, and among household heads with less education, with considerable provincial dispersion and use concentrated in communication and entertainment (SO2).

## 4.3 Relationship between socioeconomic factors and internet access (SO3 — Hypothesis testing)

**Data source:** World Bank (2026).

This section answers SO3 at the aggregate level: it examines the statistical relationship between contextual socioeconomic factors and internet use and tests the aggregate-level research hypothesis (Hi1).

### 4.3.1 Correlation analysis

The Pearson and Spearman correlation coefficients were computed between internet use
(percentage of the population, World Bank) and the main contextual socioeconomic factors, for the period 2000–2024; each coefficient is computed on the years with
simultaneous data for both series, so the number of observations (*n*) differs between pairs and is
reported in Table 9. Internet use shows a very strong and significant
positive correlation with GDP per capita (*r* = 0.93;
*p* < 0.001) and with the degree of urbanization (*r* = 0.85; *p* < 0.001), and a strong and significant
negative correlation with extreme poverty (*r* = −0.71; *p* < 0.001). By
contrast, the relationship with public spending on education (*r* = 0.21; *p* = 0.42) and with
unemployment (*r* = −0.18; *p* = 0.39) was not statistically significant. The Spearman coefficient, which does not assume linearity, coincides in direction and significance for the first three associations and in the absence of significance for the last two; for education spending its sign is negative (ρ = −0.40; *p* = 0.110), opposite to that of Pearson, which illustrates the fragility of that relationship. These correlations are computed in levels, between annual series that grow or decline over time; §4.3.2 examines their robustness against the common trend.

> **Table 9.** *Correlation (Pearson and Spearman) between internet use and socioeconomic factors (2000–2024).*

| Factor (variable X) | *n* | *r* (Pearson) | *p* | ρ (Spearman) | *p* (Spearman) | Interpretation |
|---|---|---|---|---|---|---|
| GDP per capita | 25 | 0.93 | <0.001 | 0.92 | <0.001 | Very strong positive |
| Urban population (%) | 25 | 0.85 | <0.001 | 1.00 | <0.001 | Very strong positive |
| Poverty < $2.15/day (%) | 23 | −0.71 | <0.001 | −0.73 | <0.001 | Strong negative |
| Education spending (% of GDP) | 17 | 0.21 | 0.417 | −0.40 | 0.110 | Not significant |
| Unemployment (%) | 25 | −0.18 | 0.389 | −0.32 | 0.117 | Not significant |

*Note.* Own elaboration based on World Bank (2026). The dependent variable is the
percentage of individuals using the internet. The interpretation is based on the Pearson coefficient; ρ is the Spearman rank correlation coefficient.

### 4.3.2 Multiple regression model

To examine the joint association of the socioeconomic factors, a multiple linear
regression model was fitted by ordinary least squares (OLS), with internet use as the
dependent variable and GDP per capita, extreme poverty, and public spending on education
as explanatory variables (n = 17 years: 2000 and 2009–2024, the years with simultaneous data for the four series). The model is globally significant
and has R² = 0.86 (adjusted R² = 0.83; model *p* < 0.001). This indicates that the
model fits 86% of the observed variation in internet use over the 17 years
analyzed; it does not establish how much of that variation was caused by the predictors (Table 10).

At the level of individual coefficients, GDP per capita turned out positive and significant
(+0.014 pp of internet use for each additional dollar of GDP per capita; *p* = 0.012). Education
spending turned out significant but with a negative sign (*p* = 0.017), a result
counterintuitive with respect to Hi1. Poverty, despite its strong bivariate correlation,
was not significant within the model (*p* = 0.37).

> **Table 10.** *Coefficients of the multiple regression model (dependent variable: internet
> use, %).*

| Variable | Coefficient | *p* | Significant (*p* < 0.05) | VIF |
|---|---|---|---|---|
| Intercept | 44.704 | 0.419 | No | — |
| GDP per capita (USD) | 0.0136 | 0.012 | Yes | 8.46 |
| Poverty < $2.15/day (%) | −1.197 | 0.366 | No | 18.23 |
| Education spending (% of GDP) | −14.866 | 0.017 | Yes | 5.58 |

*Note.* Own elaboration based on World Bank (2026). n = 17; R² = 0.86; adjusted R²
= 0.83; model *p* < 0.001. VIF = variance inflation factor; values > 10
indicate severe multicollinearity and values > 5, moderate (Gujarati & Porter, 2009).

The multicollinearity diagnosis through the **variance inflation factor (VIF)**
—announced in the methodology (§2.2.3, §3.6.3)— shows an important limitation of the model: 
poverty presents a VIF of 18.23, far above the threshold of 10 that signals severe
multicollinearity, and GDP per capita a VIF of 8.46, in the warning zone; only education spending
(VIF = 5.58) remains at a moderate level. Poverty shares so much information with the rest
of the predictors —among them GDP per capita— that its estimated variance
is inflated and its coefficient loses precision and significance, despite its strong
bivariate association (§4.3.1). The negative sign of education spending and the loss of
significance of poverty within the model must therefore be
interpreted with caution and not as evidence of an inverse causal relationship. These results
are consistent with the presence of multicollinearity —the socioeconomic factors are
strongly correlated with each other (for example, poverty and urbanization present
*r* = −0.96)— and with the limitations of a short time series (17 annual observations).
In the bivariate analysis, education spending shows no significant association with internet use
(§4.3.1), so its negative coefficient in the multivariate model
may reflect instability of the estimate and should not be read as a substantive effect: when the temporal
trend is controlled, its sign reverses (+4.44; *p* = 0.050; Table 11), which is consistent with the negative coefficient in levels being unstable and not reflecting a substantive effect.

**Robustness against the common trend and influential observations.** Internet use, GDP
per capita, and poverty are series with a trend: GDP per capita correlates with the year at
*r* = 0.94 (2000–2024), and internet use with the year at *r* = 0.99 in the 17 years of the model. A
regression in levels between series with a trend can yield significant associations even if there is
no substantive relationship (spurious regression; Granger & Newbold, 1974), so
four additional specifications were estimated (Table 11). When the year is added as a trend regressor, the
GDP per capita coefficient goes from 0.0136 (*p* = 0.012) to −0.0002 (*p* = 0.883) and the fit
rises to R² = 0.991, so the association in levels is indistinguishable from a common trend; in that model poverty becomes positive and significant (0.954; *p* = 0.025), which indicates that its coefficient depends on the specification. The
year 2000 is a highly influential observation: its Cook's distance is 30.19 (indicative threshold
4/*n* = 0.24) and its leverage 0.964 (threshold 2*k*/*n* = 0.47); when it is excluded, the poverty
coefficient changes sign (+2.94; *p* = 0.161), the GDP per capita coefficient remains significant
(0.0186; *p* = 0.001), and the education spending coefficient keeps its negative sign (−13.70; *p* = 0.011).
In first differences between consecutive years (*n* = 15 in the multiple model), no
coefficient is significant and GDP per capita even presents a negative sign; the
simple correlations of the annual changes with the change in internet use are *r* = −0.44
(*p* = 0.032; *n* = 24) for GDP per capita, −0.28 (*p* = 0.192; *n* = 24) for urbanization,
+0.55 (*p* = 0.009; *n* = 21) for poverty, +0.28 (*p* = 0.311; *n* = 15) for education
spending, and +0.75 (*p* < 0.001; *n* = 24) for unemployment. The annual changes in poverty and
unemployment coincide in positive sign with those of internet use because in 2020 internet use
jumped (+11.5 pp) while the pandemic raised both indicators, an episode that dominates these
correlations.

> **Table 11.** *Robustness of the multiple regression model of internet use (World Bank):
> coefficients (*p* value) by specification.*

| Specification | *n* | GDP per capita | Poverty < $2.15/day | Education spending | Trend (year) | R² |
|---|---|---|---|---|---|---|
| Levels (Table 10) | 17 | 0.0136 (0.012) | −1.197 (0.366) | −14.866 (0.017) | — | 0.862 |
| Levels with linear trend | 17 | −0.0002 (0.883) | 0.954 (0.025) | 4.439 (0.050) | 3.975 (<0.001) | 0.991 |
| Levels without the year 2000 | 16 | 0.0186 (0.001) | 2.937 (0.161) | −13.700 (0.011) | — | 0.858 |
| First differences | 15 | −0.0022 (0.449) | 0.789 (0.235) | 3.012 (0.191) | — | 0.578 |

*Note.* Own elaboration based on World Bank (2026). The 17-year sample comprises 2000 and 2009–2024. In
first differences only pairs of consecutive years are involved; the *p* of the model in differences
is 0.020. *p* values without correction for the design of the series (autocorrelation).

### 4.3.3 Hypothesis test

On the basis of the previous results, the Hi1 and H01 pair posed in §1.5 for the aggregate level is tested. The
null hypothesis (H01) holds that there is no statistically significant association between
socioeconomic factors and access to technological resources. In the levels specification
the multiple regression model is globally significant (*p* < 0.001) and the correlations with
GDP per capita and with poverty are strong and significant (*p* < 0.001), so **H01 is
rejected only in levels**. That rejection, however, does not withstand the tests of §4.3.2: with
a linear trend added, GDP per capita ceases to be significant (*p* = 0.883) and in first
differences no predictor is, so the association in levels is compatible with, but is not
distinguishable from, a common trend of series that grow over time. The aggregate test is therefore considered exploratory and the evidence of the association rests, above all, on the
cross-sectional results at the household level, which correspond to Hi2 (§4.5 and §4.8), which do not depend on a temporal
trend.

Consequently, the support for the research hypothesis Hi1 at the aggregate level is partial and
weak. In levels it is observed that higher levels of GDP per capita are associated with greater access and,
in the bivariate analysis, that lower levels of poverty are associated with greater access; by contrast, the
component referring to public spending on education does not hold, since its bivariate relationship is not
significant and it presents an unexpected sign in the multivariate model. It bears repeating that, because it is
a non-experimental design on secondary data, these associations do not authorize inferring causality: they describe a historical covariation, not a demonstrated causal mechanism.

In sum, at the aggregate level Hi1 holds only in levels and does not withstand the control for the common trend; the main support for the association comes from the household-level evidence (Hi2; §4.5 and §4.8).

## 4.4 Projection and closing of the gap (SO4 — Future)

**Data source:** INEC (2025b) and World Bank (2026).

This section answers SO4: it projects the main access indicators to 2030, validates the projections, and estimates the horizon for closing the urban-rural gap.

### 4.4.1 Central method and contrasts

The prospective component was built on **Holt's double exponential smoothing** as the
central method, for the methodological reasons set out in §2.2.3 and §3.6.3: the available
series are annual, short, and with a trend but no seasonality —eleven observations in the
INEC ICT indicators, up to twenty-six in the World Bank ones, and nineteen in the
poverty ones—, conditions in which a level-and-trend model with parameters estimated from the
data (minimizing the one-step-ahead prediction error) is more stable than alternatives of greater
parametric complexity (Hyndman & Athanasopoulos, 2021).

So as not to depend on a single method, **two independent contrasts** were incorporated. The first
is the **simple linear regression (OLS)** of the indicator on time, which serves a double
function: it provides an interpretable extrapolation —its slope is directly the rate of
annual change— and, through the 80% and 95% prediction intervals of Draper and Smith (1998),
supplies the quantification of uncertainty with which the optimistic and
pessimistic scenarios are built (§4.4.3). The second is an **ARIMA** model whose order is selected by the Akaike
information criterion among the candidates (1,1,1), (0,1,1), (1,1,0), and (0,2,1); in the five
series analyzed the selected order was (0,2,1) —second difference with a moving-average
term—, a result that must be read with the caveat set out below on the
comparability of the AIC. The set of candidates is limited to orders suited to short series,
and the literature applies ARIMA to telecommunications series (Nalawade & Pawar, 2015). Finally, a **moving average with a window of 3** is computed
as a sanity check of the forecasting service: by construction it cannot extrapolate a
trend, so it operates as a minimal benchmark and not as a methodological contrast.

Two models common in forecast comparison —SARIMA and Prophet— were not incorporated, because of
fit to the data: SARIMA models seasonality, absent in an annual series, and Prophet is
designed for long, high-frequency series, conditions that the available series does not meet.
This limitation is taken up again in the limitations of the prospective component (§5.2).

**Sensitivity of the ARIMA order and of the 2021 gap.** The candidates include orders with *d* = 1
and with *d* = 2, whose AIC values are not comparable with each other (Hyndman & Athanasopoulos, 2021),
so the selection of (0,2,1) in the five series is a result of that criterion and not
evidence that the series require two differencings. The fit was repeated fixing *d* with the
KPSS test (*d* = 1 in households, persons, and World Bank use; *d* = 2 in smartphone; 
*d* = 0 in poverty) and comparing the AIC only between models with the same *d*. For household access, the
resulting ARIMA, (0,1,0), projects 90.8% in 2030 compared with 94.5% for the ARIMA (0,2,1)
(validation MAPE of 1.21% compared with 0.76%); for persons, 97.5% compared with 97.4% (MAPE of
0.55% compared with 1.11%); for World Bank use, 96.1% compared with 96.6%; for the smartphone,
67.3% compared with 68.6% (MAPE of 10.07% compared with 2.75%); and for poverty, 25.7%
compared with 17.1%.

In households, persons, and World Bank use, the ARIMA with *d* fixed by KPSS coincides exactly with Holt in the projection to 2030 and in the MAPE (90.8% and 1.21 in households; 97.5% and 0.55 in persons; 96.1% and 0.90 in World Bank use). The coincidence is genuine and not a calculation error: in those series the Holt fit converges to the limits of the parameter space (α = 1 and β = 0 in households and in the World Bank; α = β = 0 in persons), so it is equivalent to a random walk with drift, ARIMA (0,1,0) with drift, or to a linear trend, which the ARIMA (0,1,1) with drift reproduces when its moving-average coefficient is practically −1 (−0.999 in persons). Therefore, in those series the Holt and the KPSS-*d* ARIMA figures are not independent contrasts of each other.

In addition, Holt and ARIMA treat 2020 and 2022 as consecutive years because of the absence
of 2021 in the ICT series. When 2021 is declared as a missing value in the ARIMA (0,2,1), or is linearly interpolated
before fitting Holt, the household access projected to 2030 is 89.8% and
89.4% (compared with 94.5% and 90.8% in the original specification), and that of persons, 95.2% and
95.8% (compared with 97.4% and 97.5%). Taken together, the access projections remain in a
range of 89% to 94.5% for households and 95.2% to 97.5% for persons; the
trend figure of 94.5% for households is the highest of that set and depends on the choice of
*d* = 2. Tables 12 and 13 keep the original specification of the forecasting service, and this
sensitivity is also declared as a limitation (§5.2).

Before moving on to the results, it is worth distinguishing two levels that the chapter uses
from here on. Holt is the **central** method at the methodological level: it is the one the literature supports
for this class of series and the one the system fits on all of them, so a comparable
reference trajectory always exists. The **recommended** method is only an operational
reference: it is the one that, series by series, obtained the lowest MAPE in the *backtesting* of §4.4.2 over a
two-year window, and it is the one that feeds the trend scenario of §4.4.3. The MAPE differences
between methods are small in several series (for example, 0.90% for Holt compared with 0.91% for ARIMA in
World Bank use), so the result that sustains this chapter is the convergence of
the methods in a narrow range (§4.4.3) and not the superiority of any one of them.

### 4.4.2 Validation by backtesting

The four methods were validated over the same evaluation window through *backtesting* with
the last two observed years withheld: each model was retrained without them, those two years were projected,
and the predictions were compared against the actual value using the mean absolute error
(MAE) and the mean absolute percentage error (MAPE). This common partition makes it possible to compare the
methods with a single evaluation, as Ferreira et al. (2023) do, and the validation by series is consistent with the warning of Krizanovic Cik et al.
(2016) that no model is adequate at all stages of adoption. Table 12 reports the complete
result and Figure 5 contrasts the trajectories that each method projects over the same series.

> **Table 12.** *Retrospective validation error (hold-out of the last two years) by method and series.*

| Series (n) | Holt | OLS | ARIMA | Moving average | Recommended |
|---|---|---|---|---|---|
| Households with internet, INEC (11) | 0.86 / 1.21 | 1.36 / 1.94 | 0.52 / 0.76 | 10.05 / 14.51 | ARIMA |
| People who use the internet, INEC (11) | 0.43 / 0.55 | 0.23 / 0.29 | 0.87 / 1.11 | 7.62 / 9.65 | OLS |
| Smartphone, INEC (11) | 5.03 / 8.56 | 8.89 / 15.17 | 1.62 / 2.75 | 5.40 / 9.21 | ARIMA |
| Internet use, World Bank (25) | 0.69 / 0.90 | 2.50 / 3.35 | 0.70 / 0.91 | 5.09 / 6.71 | Holt |
| National poverty, INEC (19) | 2.97 / 12.43 | 3.02 / 11.11 | 3.08 / 13.08 | 3.31 / 14.56 | OLS |

*Note.* Own elaboration; figures obtained from the system's forecasting service based on INEC (2025a, 2025b) and World Bank (2026) series. Each
cell reports MAE / MAPE; *n* is the number of annual observations in the series. The MAE is expressed
in the units of each series and the MAPE as a percentage. The recommended method is the one with the lowest MAPE in a two-year window, so it works as a reference and not as a verdict;
the ARIMA order selected by the Akaike information criterion was (0,2,1) in the five series (see the caveat on the comparability of the AIC in §4.4.1).
The moving average with a window of 3 is reported as a sanity check and not as a methodological
contrast.

> **Figure 5.** *Internet use: contrast between the forecasting methods and their validation error.* *Note. Own elaboration based on INEC (2025b).*

![Figure 5. Internet use: contrast between the forecasting methods](figuras/figura_comparacion_modelos.png)

Three readings emerge from Table 12. First, **no method dominates**: ARIMA obtains the
lowest MAPE in the two ICT series with the greatest recent growth (households with internet and smartphone),
linear regression in the individual internet use series and in the poverty one, and
Holt in the long World Bank series. In this two-year window, the result favors
selecting the method by series; it does not establish which will be superior in future periods. Second,
**Holt is the most stable method of the set**: it never records the highest error and its MAPE stays
below 1.3% in the three internet access series; the exception is the smartphone
series, where the indicator's recent jump favors ARIMA. Third, **the moving average
serves as a minimal benchmark**: its MAPE exceeds that of the recommended method in the five series,
but the difference varies widely, from 14.56% compared with 11.11% in poverty to 9.65% compared with
0.29% in individual internet use. Since the moving average with a window of 3 does not extrapolate the trend,
this comparison helps contextualize the errors; by itself it does not demonstrate the generalization capacity
of the other methods.

The errors of the national poverty series are of a different order of magnitude (MAPE between 11% and 15%
in the four methods). In this window, none predicted the poverty incidence well, whose
trajectory presents oscillations that a simple extrapolation may miss. Two years of
evaluation do not allow attributing the error exclusively to that characteristic of the series. For
that reason the
poverty projections are used only as context and not as a basis for scenarios.

### 4.4.3 Projection of the main indicators and scenarios

On the recommended method by series (Table 12), the main access indicators were projected to
the year 2030, with a five-year horizon within the limit of fifteen established
in §3.6.3. Table 13 presents, for each indicator, the value projected by the three methods
—which makes it possible to assess the sensitivity of the result to the choice of model— and the three derived scenarios (Figure 6 illustrates them for internet access).

> **Table 13.** *Projection to 2030 of the access indicators: contrast between methods and scenarios.*

| Indicator | 2025 | Holt | OLS | ARIMA | Pessim. | Trend | Optim. |
|---|---|---|---|---|---|---|---|
| Households with internet access (%) | 71.3 | 90.8 | 89.0 | 94.5 | 83.5 | 94.5 | 94.5 |
| People who use the internet (%) | 80.1 | 97.5 | 95.4 | 97.4 | 90.5 | 95.4 | 100.0 |
| People with a smartphone (%) | 59.3 | 82.3 | 83.9 | 68.6 | 68.6 | 68.6 | 93.5 |

*Note.* Own elaboration based on INEC (2025b), with a five-year horizon.
The 2025 column is the observed value; Holt, OLS, and ARIMA are the projections of each method to the
year 2030, and the last three are the scenarios for that same year. The trend scenario
corresponds to the method recommended by *backtesting* (Table 12); the optimistic and the pessimistic, to the
limits of the 80% prediction interval of the linear regression, expanded when necessary
to contain the projection of the recommended method, so they do not constitute a calibrated
probability distribution. The percentages are interpreted within the range 0–100%. The bands are not symmetric around the trend scenario: the optimistic coincides with the trend in households and the pessimistic, in the smartphone (see the text).

The contrast between methods is informative in itself. In the two internet access series the
three projections converge in a narrow range —between 89.0% and 94.5% for households, and between
95.4% and 97.5% for persons—, which indicates that the substantive conclusion (access
would continue growing and approach universalization toward the end of the decade) does not
depend on the choice of model. That convergence also explains why, in household
access, the trend and the optimistic scenario appear with the same value in Table 13: the
trend follows ARIMA, the recommended method for that series (94.45%), and the optimistic takes the
upper limit of the 80% prediction interval of the linear regression (94.48%), which barely
exceeds it; both are rounded to 94.5%. The coincidence is an effect of rounding, not a band of
null uncertainty. In smartphone ownership, by contrast, the dispersion is wide
(68.6% according to ARIMA compared with 83.9% according to OLS), because the series shows a recent deceleration
that ARIMA picks up and the global line does not. Since ARIMA is the recommended method and projects the lowest value, the pessimistic scenario coincides with the trend (68.6%); here the prudent reading is the interval between scenarios
(68.6% to 93.5%) and not a point figure.

Digital illiteracy follows a different pattern: it tends toward practical eradication toward the end
of the decade, with a linear projection close to 0% in 2030. Its validation error, however,
is very high (MAPE > 100%), because the series approaches zero and there the percentage error
becomes unstable. That projection is therefore interpreted qualitatively —a trend toward
near-total reduction— and not as a point figure.

> **Figure 6.** *Projection of internet access to 2030 with a scenario band.* *Note. Own elaboration.*

![Figure 6. Projection of internet access to 2030 with a scenario band](figuras/figura3_proyeccion.png)

### 4.4.4 Horizon for closing the urban-rural gap

To estimate the horizon for closing the urban-rural gap, a linear regression was fitted
on the time series of the gap (urban area minus rural) and the year in which it
would reach zero was projected. In household internet access, the estimated slope is
−0.45 pp per year, which would place the theoretical closing of the gap around the year 2081. However,
this fit has very low and non-significant explanatory power (R² = 0.15;
*p* = 0.236), a reflection of the irregular trajectory described in §4.1.2. In fact, the
linear projection of the gap for 2030 (22.8 pp) is higher than the gap observed in 2025
(17.9 pp), precisely because the model is fitted on the entire historical series —with
larger gaps— and does not capture the recent decline.

The same exercise applied to the urban-rural gap in the *use* of internet by people shows
more forcefully why this caution is needed. The linear fit on that series has
practically null explanatory power (slope = −0.05 pp/year; R² = 0.003; *p* = 0.867) and the theoretical
closing year yielded by the extrapolation, 2482, lacks any substantive meaning: it only confirms
that the historical trend is, in this case, indistinguishable from an absence of trend.

For this reason, the dashboard of the system developed for this study presents as "not reliable" any closing year later than 2075, approximately half a century after the last data point, instead of showing it as a point date. With that criterion, the year 2081 of the household gap (56 years after 2025) is also flagged as not reliable: it is the mechanical output of a non-significant slope and not an estimate of closing, and the 2482 of persons is so with even more reason. This prevents a mathematically valid figure without predictive power from being read as a forecast.

From both exercises it follows that the observed trend does not allow estimating a horizon for closing the urban-rural gap, neither in households nor in persons: the slope is not distinguishable from zero and it cannot be reliably estimated when, or whether, it would close. The minimum reached in 2025 is encouraging, but it is not enough as evidence of sustained convergence; what happens to the gap in the coming years remains an open question, which would require longer series and finer territorial data, such as the provincial data of §4.2.5.

### 4.4.5 External contrast of the projections

**Data source:** IMF (2026); ITU and UN connectivity targets (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology, 2022).

To assess the plausibility of the own projections, they were contrasted with two
independent external references. The first is a contrast against an **institutional
forecast**: the GDP per capita projection generated by the system (ARIMA method,
selected by backtesting) was compared with that of the April 2026 *World Economic Outlook* of the
International Monetary Fund, which constitutes the macroeconomic forecast of
reference at the international level. Both trajectories turn out consistent: the average absolute
difference in the 2025–2030 period is 5.97%, with a divergence that grows
gradually from −2.09% in 2025 to −9.09% in 2030 (see Table 14). The own projection
is systematically more conservative than that of the IMF —as expected, given that the
ARIMA method extrapolates the observed historical series without incorporating the economic policy
assumptions that the IMF does model—, but it remains in the same order of magnitude and in the
same direction. This agreement is a contextual plausibility check, not a
validation of accuracy: the IMF forecast is also not an observed result and the
difference between the two increases with the horizon.

> **Table 14.** *Own projection of GDP per capita compared with the IMF World Economic Outlook
> (current USD).*

| Year | System (ARIMA) | IMF WEO (Apr. 2026) | Difference (%) |
|---|---|---|---|
| 2025 | 7,048.1 | 7,198.6 | −2.09 |
| 2026 | 7,221.5 | 7,574.9 | −4.66 |
| 2027 | 7,394.9 | 7,839.4 | −5.67 |
| 2028 | 7,568.3 | 8,102.7 | −6.60 |
| 2029 | 7,741.7 | 8,389.9 | −7.73 |
| 2030 | 7,915.1 | 8,706.5 | −9.09 |

*Note.* Own elaboration based on IMF (2026). The own projection starts from the last
observed World Bank data point (2024); the IMF one incorporates its own estimates and
policy assumptions.

The second reference is a contrast against a **normative target**: the
universal and meaningful connectivity targets for the year 2030 established by the International Telecommunication
Union and the Office of the Secretary-General's Envoy on Technology of the
United Nations, which set as an aspiration the universality of internet use (population
aged 15 and over) and of household access, and consider the target "met or nearly
met" from 95% (International Telecommunication Union & Office of the Secretary-General's Envoy on Technology,
2022). The contrast yields a dual result: in **individual internet use**, the
system's trend scenario for the World Bank series (96.1% in 2030, with Holt as the recommended method; series not included in Table 13) would reach the
numerical threshold of 95% precisely in 2030. The comparison is indicative: the World Bank indicator
refers to the general population and the target to people aged 15 or over,
so it does not allow declaring the target met. In **household access**, the trend scenario
(94.45% in 2030) would fall slightly below the threshold, which would be reached around 2031, and the
pessimistic scenario would place it farther away (83.47% in 2030). The two contrasts are of a different
nature: the comparison with the IMF contextualizes an extrapolation against another forecast,
whereas the ITU target offers a normative benchmark for the pace, that is,
where the country should arrive. That the first turns out favorable and the second only partially
reinforces the caution of §4.4.4: the inertial trajectory is favorable, but in the household dimension it falls slightly below the threshold, where the territorial and rural gap documented in §4.2 weighs.

In sum, the access indicators converge between methods toward values close to universalization in 2030, whereas the observed trend does not allow estimating a horizon for closing the urban-rural gap (SO4).

## 4.5 Predictive model of household-level internet access (deepening of SO3)

**Data source:** ENEMDU-ICT 2022–2025 microdata (INEC, 2025b).

The analysis of §4.3 established the association between socioeconomic factors and internet access on annual aggregate series (n = 17 years), a design that is informative but limited
by the small number of observations, by the multicollinearity among national
aggregates, and by the common trend of the series (§4.3.2). To overcome those limitations, this
section descends to the level of the **individual household**: supervised classification
models were trained that predict whether a household has internet access (according to the ENEMDU-ICT) from
its socioeconomic characteristics, using the microdata of the July 2025 wave
(8,526 households with complete information, 99.1% of the sample) weighted by the
expansion factor.

### 4.5.1 Specification and performance of the models

Two complementary models were trained: a **logistic regression** (interpretable: its
coefficients describe the direction and magnitude of the association of each variable; it is a
penalized regression, L2 with C = 1, and does not produce standard errors) and a **random
forest** (*Random Forest*; able to capture nonlinear relationships and interactions). The
predictors comprise area of residence, province, housing tenure, the
size and composition of the household (number of members, minors, attendance of any
member at classes), and the characteristics of the household head (sex, age, level of education,
occupation, social security affiliation, and household per capita income, in logarithm). The
reference category for education is "None" (head with no education). **Household technological
equipment** (computer,
smartphone, smart television) was deliberately excluded as a predictor, since it forms part of the same
construct as the target variable —access to technological resources— and its inclusion
would have artificially inflated performance (information leakage). The models were evaluated
on a 25% test partition (2,132 households), stratified and never seen during
training.

Both models reach moderate and practically equivalent performance: an area under
the ROC curve (AUC) of 0.795 for the logistic regression and 0.798 for the random forest, with a
weighted accuracy of 78.8% and 78.5% respectively (see Table 15). The AUC of 0.795 of the logistic regression, obtained on a single test partition (seed 42), is the reference figure of this chapter. The other two values that appear later are checks of the same model: 0.811 with a five-fold cross-validation grouped by census sector (1,288 sectors; between 0.787 and 0.854 per fold; accuracy of 77.3%) and 0.819 as the mean of 30 stratified random splits (§4.5.3). Both show that the discriminative capacity does not depend on the partition chosen or on households from the same sector appearing in both training and test.

The accuracy must be read against the no-information rate: since 72.3% of the households in the test partition (weighted)
have access, always predicting "with access" would hit that proportion, so the models
improve accuracy by about 6 pp. In addition, the sensitivity is high (0.92–0.94) but the
specificity is low (0.44 in the logistic regression and 0.39 in the forest): the model correctly identifies
fewer than half of the households without access, and the balanced accuracy is 0.68
and 0.66.

The finding of this section is therefore that **the household's socioeconomic condition
contains information that makes it possible to anticipate its internet access with moderate discrimination**
(AUC close to 0.80), but not that the model by itself serves to detect excluded households
with the 0.5 threshold; for targeting purposes the threshold would have to be adjusted. These results are
descriptive evidence consistent with Hi2, not an independent test of H01 or H02. The
random forest does not appreciably improve discrimination on this test partition, but
that similarity does not allow deducing that the relationship is additive or monotonic.

> **Table 15.** *Performance of the classification models on the test partition
> (2,132 households, July 2025 wave; metrics weighted by expansion factor).*

| Metric | Logistic regression | Random Forest |
|---|---|---|
| AUC (ROC) | 0.795 | 0.798 |
| Accuracy | 0.788 | 0.785 |
| No-information rate (majority class) | 0.723 | 0.723 |
| Precision | 0.810 | 0.800 |
| Sensitivity | 0.923 | 0.937 |
| Specificity | 0.436 | 0.391 |
| Balanced accuracy | 0.680 | 0.664 |
| F1 | 0.863 | 0.863 |
| Brier score | 0.154 | 0.152 |

*Note.* Own elaboration based on ENEMDU-ICT microdata (INEC, 2025b). 75%
training / 25% test split, stratified by the target variable; fixed seed for
reproducibility. The high sensitivity and lower specificity reflect that the
majority class is having access (71.4% weighted in the whole 2025 sample and 72.3% in the
test partition): the models are more accurate at identifying connected households than excluded
households. Classification threshold of 0.5. The Brier score of a constant predictor with the
training access proportion is 0.201.

The receiver operating characteristic (ROC) curve of both models (Figure 7) lies
clearly above the chance diagonal over the whole range, visually confirming the
discriminative capacity reported in Table 15 and the practical equivalence between the logistic regression
and the random forest.

> **Figure 7.** *ROC curve of the household internet access model (2025).* *Note.
> Own elaboration based on ENEMDU-ICT microdata (INEC, 2025b).*

![Figure 7. ROC curve of the household internet access model](figuras/figura4_roc.png)

### 4.5.2 Determinants of household-level access

The standardized coefficients of the logistic regression —whose magnitudes are comparable
across variables— and the importances of the random forest converge in the
identification of the determinants (see Table 16 and Figure 8). In the logistic regression, the largest
positive associations correspond to household size (β = 1.17; *odds ratio* [OR] = 3.22), to the
higher level of education of the household head (β = 0.73; OR = 2.07 relative to a head with no
education), middle (β = 0.65; OR = 1.91), and basic (β = 0.39; OR = 1.47), to the presence of any
member attending classes (β = 0.60; OR = 1.83), and to household per capita income (β = 0.52;
OR = 1.68). The number of minors under 18 presents the largest negative association (β = −0.84;
OR = 0.43), holding household size constant: with an equal number of members, households with
more children have a lower probability of being connected. The household size coefficient is conditional on the number of minors and does not
therefore contradict the exclusion profile: a larger household with the same number of children
has more adults and more potential sources of income and use. In the random forest, per capita
income is the most important individual variable (22.8% of total importance),
followed by household size (16.3%) and the age of the head (14.5%); this importance by
impurity reduction tends to favor continuous variables or those with many categories (Strobl
et al., 2007), so it is interpreted together with the logistic regression coefficients and
permutation importance was not computed.

> **Table 16.** *Main determinants of household internet access according to both
> models (July 2025 wave).*

| Variable | β (logistic, standardized) | Odds ratio | RF importance |
|---|---|---|---|
| Number of household members | +1.17 | 3.22 | 0.163 |
| Head's education: higher | +0.73 | 2.07 | 0.024 |
| Head's education: secondary/high school | +0.65 | 1.91 | 0.027 |
| Number of minors under 18 | −0.84 | 0.43 | 0.066 |
| Any member attends classes | +0.60 | 1.83 | 0.054 |
| Per capita income (log) | +0.52 | 1.68 | 0.228 |
| Head's education: basic | +0.39 | 1.47 | 0.028 |
| Head affiliated with social security | +0.29 | 1.34 | 0.051 |
| Age of the household head | −0.27 | 0.77 | 0.145 |

*Note.* Own elaboration. The coefficients of the logistic regression (penalized, L2) are
standardized (comparable with each other); the odds ratio indicates how many times the relative probability of access increases (>1) or
decreases (<1) per standard deviation of the variable (or
relative to the reference category). The Random Forest importance is the mean reduction in
impurity (the 37 variables of the model sum to 1). The education categories are compared
against "None" (no education; the "Literacy" category, with 14 households in 2025, is
kept as its own variable and omitted from the table); the province variables are included
as controls and omitted from the table.

These results are consistent, at the micro level, with the determinants pointed out by the literature
(Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) and with the association of GDP per capita in the aggregate
analysis (§4.3): **income**, **education**, and **household composition**. They add
nuances that the aggregate analysis could not reveal: the positive association of having members
studying, consistent with the educational demand for connectivity; the penalty associated with a
larger number of minors, and the negative association of the age of the household head. Because they are
cross-sectional observational data, these coefficients describe associations and not causal
effects.

To translate these coefficients into an interpretable magnitude, Table 17 reports the
**internet access probability that the model predicts** for three contrasting household
profiles, defined on the 2025 microdata and evaluated on the test partition. The
gradient is pronounced: a rural household whose head has low education (none, literacy,
or basic) and is in the first quartile of per capita income has a predicted probability of
access close to 53%, compared with 86% for an urban household with middle education and
intermediate income (quartiles 2 and 3) and 91% for an urban household with a head of higher education and
high income (quartile 4). That the predicted probability rises by about 38 pp between the first and the
third profile illustrates, in concrete terms, how the accumulation of socioeconomic advantages
—area, education, and income— is associated with access. The predicted probabilities approximate the
observed rates in each group, with differences of 2 to 4 pp in the logistic regression, which
slightly overestimates access in the three profiles. By deciles of predicted probability, the
mean absolute difference between the predicted probability and the observed rate is 3.5 pp (maximum
of 6.7 pp in the second decile) and the Brier score is 0.154 compared with 0.201 for a
constant predictor; this indicates an approximate calibration, sufficient for ranking and for sizing
groups, but not a fine calibration.

> **Table 17.** *Internet access probability predicted by the model for contrasting
> household profiles (test partition, July 2025 wave).*

| Household profile | Observed access (%) | Logistic predicted P. (%) | RF predicted P. (%) | n (test) |
|---|---|---|---|---|
| Rural · head with low education · low income (Q1) | 48.7 | 52.8 | 53.0 | 192 |
| Urban · head with middle education · intermediate income (Q2–Q3) | 84.2 | 86.3 | 85.4 | 278 |
| Urban · head with higher education · high income (Q4) | 86.9 | 91.3 | 87.9 | 268 |

*Note.* Own elaboration based on ENEMDU-ICT microdata (INEC, 2025b), weighted by the
expansion factor and computed on the test partition. The predicted probability is the weighted average of the
probability that each model assigns to the households that meet the profile; "low, intermediate,
and high income" corresponds to the first quartile (Q1), the second and third quartiles (Q2–Q3), and the fourth
quartile (Q4) of per capita income of 2025 households (USD 140 and USD 435 at the cutoffs of
Q1 and Q4). In the full 2025 sample the profiles gather 702, 1,152, and 1,044 households, with
observed access of 49.9%, 87.3%, and 90.6%.

> **Figure 8.** *Socioeconomic determinants of household internet access according to
> logistic regression and Random Forest (2025).* (*AI model* page of the system; see Annex
> G.) *Note. Own elaboration based on ENEMDU-ICT microdata (INEC, 2025b).*

![Figure 8. Socioeconomic determinants of household internet access according to both models](figuras/figura5_modelo_ml.png)

### 4.5.3 Evolution of the determinants (2022–2025)

To examine the temporal stability of the determinants, the logistic regression was
retrained independently for each available annual wave (2022, 2023, 2024, and 2025;
between 8,525 and 8,860 households per wave). Two findings stand out. First, the **predictive
capacity does not decline monotonically**. With the single partition used in §4.5.1 (seed
42), the AUC goes from 0.834 in 2022 to 0.829 (2023), 0.818 (2024), and 0.795 (2025), but that sequence
depends on the partition chosen. With 30 stratified splits per wave, the mean AUC is
0.844 in 2022 (percentile interval of the splits: 0.824–0.862), 0.818 in 2023
(0.793–0.842), 0.840 in 2024 (0.821–0.863), and 0.819 in 2025 (0.781–0.850; this is the mean of splits cited in §4.5.1); the intervals
overlap and the series is not monotonic, so these data do not support that the
discrimination power of the socioeconomic variables is reduced systematically as
access becomes widespread (from 60.4% of households in 2022 to 71.3% in 2025). Those intervals measure the
variability by partition and not the sampling uncertainty of the survey. Second, the
**hierarchy of the determinants remains stable**: household size (β between 1.17 and
1.30), the number of minors (β between −0.80 and −0.99), per capita income (β between 0.52 and 0.74),
and the head's education relative to "None" (higher, β between 0.72 and 0.92; middle, between 0.48
and 0.78; basic, between 0.28 and 0.54) retain their sign and order of magnitude in the four waves, which
supports the robustness of the findings of §4.5.2 against the specific year of measurement.

The descriptive evolution of the gap by quintile offers a more direct signal of reduced
stratification than the AUC: the access ratio between the richest quintile (Q5) and the poorest (Q1)
fell from 2.01 in 2022 to 1.66 in 2025, as the poorest quintile gained 11.5 percentage
points of access over the period (from 39.3% to 50.8%) compared with 5.1 for the richest (from 79.2% to
84.3%). It is this ratio, and not the evolution of the AUC, that sustains the reading that, although
inequality persists (§4.2.1), the weight of socioeconomic condition in access may attenuate
as connectivity becomes more widespread.

## 4.6 Territorial profiles of the digital divide (deepening of SO2)

**Data source:** ENEMDU-ICT 2022–2025 microdata (INEC, 2025b).

The provincial analysis of §4.2.5 ordered the provinces in a one-dimensional ranking. This
section complements it with a **multidimensional typology**: the 24 provinces were grouped
with the K-means algorithm (unsupervised learning) on four standardized traits
of their 2025 digital divide profile: total household internet access, access in the
rural area, the internal urban-rural gap, and the change in total access between 2022 and 2025.
The number of groups was selected by maximizing the silhouette coefficient —a measure of the
quality of the clustering— in the range of 2 to 5, with k = 3 turning out optimal (silhouette = 0.35). It should be noted that the clustering uses the 2025 estimate for Pastaza, flagged as unstable according to the criterion of §3.4; its effect is evaluated below.

The clustering reveals two consolidated territorial profiles and a third group that depends on an unstable estimate (see Table 18 and Figure 9):

- **High connectivity** (10 provinces: Azuay, Cañar, Carchi, El Oro, Manabí, Pichincha,
  Tungurahua, Zamora Chinchipe, Sucumbíos, and Santo Domingo de los Tsáchilas): average access
  of 78.0%, with a relatively integrated rural area (73.5%) and, consequently, a
  reduced internal urban-rural gap (6.9 pp). It is also the group that advanced the most in the
  period (+18.7 pp since 2022).
- **Medium connectivity with rural lag** (13 provinces: Bolívar, Cotopaxi, Chimborazo,
  Esmeraldas, Guayas, Imbabura, Loja, Los Ríos, Morona Santiago, Napo, Galápagos, Orellana, and
  Santa Elena): average access of 64.8%, but with a clearly lagging rural area
  (52.6%) and an internal gap of 24.0 pp, more than three times that of the first group. Its progress
  (+15.6 pp) was somewhat smaller.
- **Atypical profile due to an unstable estimate** (1 province: Pastaza): the algorithm isolates it in its own group because of a 2025 estimate with access of 20.3%, rural area of 15.6%, internal gap of 56.3 pp, and a **negative** change (−2.8 pp since 2022). These values rest on a single census sector with a disproportionate expansion weight (§4.2.5). Guayas also records a smaller decline (−0.8 pp), but belongs to the intermediate profile because of its other indicators.

> **Table 18.** *Territorial digital divide profiles identified by K-means
> (group averages, 2025).*

| Profile | Provinces | Total access (%) | Rural access (%) | U-R gap (pp) | Change 2022–2025 (pp) |
|---|---|---|---|---|---|
| High connectivity | 10 | 78.0 | 73.5 | 6.9 | +18.7 |
| Medium connectivity / rural lag | 13 | 64.8 | 52.6 | 24.0 | +15.6 |
| Atypical profile (unstable estimate) | 1 (Pastaza) | 20.3 | 15.6 | 56.3 | −2.8 |

*Note.* Own elaboration based on the re-aggregation of ENEMDU-ICT microdata (INEC,
2025b). K-means on standardized traits (k-means++, 10 initializations); k = 3
selected by silhouette coefficient (0.35) compared with k = 2 (0.34), k = 4 (0.32), and k = 5
(0.33). Non-delimited zones are excluded. Pastaza is grouped with an estimate flagged as unstable (§3.4); see the sensitivity check in the text.

To assess the dependence of the third group on the unstable estimate, the clustering was repeated without Pastaza as a sensitivity check, without modifying the results reported in Table 18. With 23 provinces, the silhouette criterion selects k = 2 (silhouette = 0.42) and the two resulting groups exactly reproduce the composition of the high (10 provinces) and medium (13 provinces) connectivity profiles. The third profile therefore exists solely because of the unstable estimate for Pastaza and does not constitute independent evidence of a critical lag; the province requires a better-measured estimate, for example with a larger subsample or by consolidating several years.

Two implications emerge from the consolidated typology. The first is that **the relevant gap
within most of the territory is the internal urban-rural one**: 13 of the 24 provinces
—including Guayas, the most populous in the country— belong to the intermediate profile, whose characteristic problem is not urban access but the
lag of its rural areas. The second is that public policy does not face a homogeneous continuum but **two established problems**: maintaining and universalizing in the first group and closing the internal rural gap in the second; in Pastaza, by contrast, the decision to intervene must await a better-measured estimate, since its own profile does not hold when the sector that concentrates its weight is excluded. This typology, visualized as a choropleth
map on the *AI model* page of the system, offers a directly actionable targeting criterion
that the national average conceals.

> **Figure 9.** *Map of the territorial digital divide profiles identified by
> K-means (2025).* *Note. Own elaboration based on the re-aggregation of ENEMDU-ICT
> microdata (INEC, 2025b); provincial boundaries from geoBoundaries.*

![Figure 9. Map of the territorial digital divide profiles identified by K-means](figuras/figura6_clusters.png)

## 4.7 The emerging gap: regional position in artificial intelligence and affordability (complementary analysis)

This section does not answer any specific objective: it projects the findings toward an emerging inequality, the use of generative artificial intelligence (AI) tools, placing Ecuador among its Andean neighbors and sizing a possible price barrier. Within the framework of the levels of the digital divide (van Dijk, 2020), the price of paid features can be a material barrier, although free options exist and, therefore, the price of a subscription does not measure total access to AI.

**Ecuador's position relative to its Andean neighbors.** The recent literature makes it possible to place the Ecuadorian case, with the warning that none of its sources is a household survey. The AI diffusion report of Microsoft's *AI Economy Institute* (Microsoft AI Economy Institute, 2026) is based on the company's own aggregated and anonymous telemetry, adjusted by the market share of operating systems and devices, internet penetration, and population; it does not measure households or allow distinguishing income or education. According to that report, the proportion of the population that used generative AI in the second half of 2025 was 22.0% in Colombia, 17.7% in Ecuador, 14.7% in Peru, and 11.6% in Bolivia. The Latin American Artificial Intelligence Index (ILIA) 2025 (Soto et al., 2025), prepared by CEPAL and the National Center for Artificial Intelligence (CENIA) for 19 countries, assigns Ecuador 40.68 points and tenth place, below Colombia (55.84; fourth place) and Peru (51.93; seventh place) and above Bolivia (26.06; eighteenth place) (Table 19). The press release presenting the 2026 edition (Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe, 2026) reports that Ecuador rose to 51.8 points (ninth place), compared with 56.8 for Colombia and 52.7 for Peru; this figure comes from the press release and was not contrasted with the official document of that edition.

> **Table 19.** *Ecuador's position relative to its Andean neighbors in artificial intelligence
> diffusion and readiness.*

| Country | Population that used generative AI, 2nd half of 2025 (%) | ILIA 2025: score (rank among 19 countries) |
|---|---|---|
| Colombia | 22.0 | 55.84 (4th) |
| Ecuador | 17.7 | 40.68 (10th) |
| Peru | 14.7 | 51.93 (7th) |
| Bolivia | 11.6 | 26.06 (18th) |

*Note.* Own elaboration based on Microsoft AI Economy Institute (2026) and Soto et al. (2025).
The first column is based on Microsoft telemetry, not on a household survey; the ILIA is a
composite index of enabling factors, research, and adoption.

The two sources do not coincide on Ecuador's relative position: according to Microsoft telemetry it exceeds Peru (17.7% compared with 14.7%), whereas according to the ILIA it falls below it (40.68 compared with 51.93 points). They only coincide in placing it below Colombia and above Bolivia. The discrepancy is to be expected, since they measure different phenomena (observed use on a platform versus a composite index), and neither allows determining why Ecuador occupies that position.

As for affordability, a hypothetical subscription of USD 20 per month would be equivalent to 29.3% of the mean per capita income of the first quintile compared with 2.9% of the fifth, under a price assumption and not observed use, since the ENEMDU does not measure AI use. The procedure, the distribution by quintile, and its discussion are presented in Annex H; because of its complementary nature, this analysis is not incorporated into the discussion of §4.9 and is taken up again among the lines of future research (§5.4).

## 4.8 Gap decomposition: household characteristics versus unobserved factors (deepening of SO2 and SO3)

**Data source:** ENEMDU-ICT 2022–2025 microdata (INEC, 2025b).

This section contributes to specific objectives 2 and 3: it separates, in the access gap that SO2 diagnoses, the part associated with the socioeconomic characteristics of households that SO3 examines from the part that these do not explain. The models of §4.5 show that income, education, and other household characteristics are associated with internet access, but they do not answer how much of the *difference* in access between two groups corresponds to their households being different in those characteristics and how much persists once they are equalized. This section addresses that question with a nonlinear Fairlie (2005) decomposition, an extension of the Blinder (1973) and Oaxaca (1973) decomposition to binary outcomes. The gap between a higher-access group (A) and a reference group (B) is separated into an **explained** part, attributable to differences in observed characteristics, and an **unexplained** part, which groups territorial supply, infrastructure, prices, differences in coefficients, and unobserved factors. Two contrasts are compared: urban versus rural and quintile 5 versus quintile 1 of per capita income, in each 2022–2025 wave and in the pooled sample with year fixed effects (n = 34,766 households). The procedure is described in §3.6.3.

The results depend on the contrast (Table 20 and Figure 10). Between extreme income quintiles, the observed characteristics account for almost the entire gap: in the pooled sample, 36.7 pp of 37.3 pp (98%; 95% CI: 95–102%), and the unexplained component is not distinguishable from zero in any wave, except for a small value in 2022 (2.9 pp). This result is largely mechanical, because per capita income is the variable that defines the quintiles: the income group contributes 26.4 pp (71% of the pooled gap), the head's education 6.0 pp (16%), and the labor variables 4.7 pp (12%).

The urban-rural contrast, by contrast, leaves a material and significant unexplained component: in the pooled sample, 15.0 pp of 24.9 pp (60%; 95% CI: 54–67%) are associated with differences in household characteristics, and 9.9 pp (95% CI: 7.4–12.4 pp) remain unexplained. That residual part is larger in 2022 (15.4 pp) than in 2025 (6.1 pp; 95% CI: 1.1–10.6 pp), but the intervals of the individual waves overlap, so they do not allow asserting that the reduction is statistically different between years, which is consistent with the decline of the urban-rural gap not being robust (§4.1.2).

> **Table 20.** *Fairlie decomposition of the household internet access gap (percentage
> points and percentage of the gap), 2022–2025.*

| Contrast | Sample | Total gap (pp) | Explained (pp) [95% CI] | Explained (% of the gap) [95% CI] | Unexplained (pp) [95% CI] |
|---|---|---|---|---|---|
| Urban versus rural | 2022 | 32.0 | 16.6 [13.7; 19.9] | 52 [43; 63] | 15.4 [10.8; 20.2] |
| Urban versus rural | 2023 | 25.0 | 15.5 [11.6; 20.0] | 62 [52; 74] | 9.5 [5.7; 13.4] |
| Urban versus rural | 2024 | 25.2 | 15.9 [11.9; 21.2] | 63 [54; 81] | 9.2 [3.6; 13.6] |
| Urban versus rural | 2025 | 17.7 | 11.6 [6.8; 17.7] | 66 [51; 90] | 6.1 [1.1; 10.6] |
| Urban versus rural | Pooled | 24.9 | 15.0 [12.9; 17.4] | 60 [54; 67] | 9.9 [7.4; 12.4] |
| Quintile 5 versus quintile 1 | 2022 | 39.9 | 36.9 [30.8; 43.9] | 93 [88; 98] | 2.9 [0.8; 4.7] |
| Quintile 5 versus quintile 1 | 2023 | 35.8 | 36.0 [27.0; 47.9] | 101 [93; 107] | −0.2 [−2.4; 2.4] |
| Quintile 5 versus quintile 1 | 2024 | 40.3 | 42.0 [31.0; 53.2] | 104 [100; 109] | −1.7 [−3.1; 0.1] |
| Quintile 5 versus quintile 1 | 2025 | 33.4 | 32.4 [21.5; 45.6] | 97 [90; 104] | 1.0 [−1.1; 3.4] |
| Quintile 5 versus quintile 1 | Pooled | 37.3 | 36.7 [31.6; 41.9] | 98 [95; 102] | 0.6 [−0.7; 1.9] |

*Note.* Own elaboration based on the 2022–2025 ENEMDU-ICT microdata (INEC, 2025b), weighted by the expansion factor. Nonlinear Fairlie (2005) decomposition with pooled logit coefficients (with a group indicator in the urban-rural contrast and without it in the quintile one), average of 1,000 random orderings of the variables. 95% percentile confidence intervals by a cluster *bootstrap* of 1,000 replications (sector = city + cluster). The quintile is built by year with the weighted per capita household income; the resulting access in July 2025 (Q1 = 50.8%; Q5 = 84.3%) coincides with the figures published by INEC (Table 4). The 2025 urban-rural gap (17.7 pp) differs from the 17.9 pp tabulated (§4.1.2) because the decomposition uses only households with complete information on the model variables (99.1% of the 2025 sample). Explanatory variables: logarithm of per capita income, level of education, age (and its square), sex, occupation, and insurance affiliation of the head, household size, number of minors, presence of students, and housing tenure; neither area nor province is included.

> **Figure 10.** *Decomposition of the household internet access gap: contribution of each group of variables and unexplained component, by contrast and year.* *Note. Own elaboration based on the 2022–2025 ENEMDU-ICT microdata (INEC, 2025b).*

![Figure 10. Decomposition of the household internet access gap by group of variables](figuras/figura_fairlie.png)

Within the urban-rural contrast, the explained part of the pooled sample is distributed among income (6.7 pp; 27% of the gap), the head's education (3.8 pp; 15%), and the household demographic variables (4.4 pp; 18%), whereas the labor variables (0.6 pp) and housing tenure (−0.7 pp) contribute little. That is, the lag of rural households is associated with lower income and lower education of the head, but also with a different household composition, and not with a single characteristic. The demographic contribution sums contributions of opposite sign (for example, number of minors and household size), which partly offset each other, so it is advisable to read it as a set and not by variable.

The unexplained component should not be interpreted as discrimination or as a causal effect of the territory. It gathers everything that the included variables do not capture: availability and quality of the connectivity supply (network coverage, infrastructure), prices and competition among providers, unmeasured household factors (for example, digital skills or preferences), and differences in how the same characteristics are associated with access in each group. With the available data it is not possible to apportion that residual among those explanations; what the decomposition shows is that, in the urban-rural contrast, a considerable part of the gap persists among households with comparable observed characteristics, which is compatible with a role for territorial supply, but does not demonstrate it. This reading is consistent with the typology of §4.6, which shows an internal rural lag in 13 of the 24 provinces.

**Sensitivity.** The robustness of these results was evaluated on three fronts, with the point estimates of the pooled sample. First, the split among groups depends on the order of substitution of the variables, but the total explained part does not. The main estimate averages 1,000 random orderings of the individual variables (income: 6.7 pp in the urban-rural contrast and 26.4 pp between quintiles). If, instead, the five groups of variables are ordered randomly, fixed, or reversed, income contributes between 7.4 and 7.8 pp in the urban-rural contrast and between 28.1 and 32.5 pp between quintiles, somewhat more than in the main estimate, and the remaining groups vary in magnitude but not in sign. Second, when the four province-year estimates flagged as unstable in §3.4 (554 households) are excluded, the explained part of the urban-rural contrast goes from 60% to 63% and that of the quintile contrast from 98% to 97%.

Third, the choice of coefficients matters more: with those of the reference group (B) the urban-rural explained part is 64% and that of quintiles 97%, and with those of the higher-access group (A) it falls to 48% and 66%, respectively, because the characteristics are associated differently with access in each group. In the quintile contrast, the specification with a group indicator, almost collinear with income by construction, reduces the explained part to 90%, and it is therefore not adopted as the main one. As a validation, the linear Oaxaca-Blinder decomposition (linear probability model) with the same specification yields an explained part of 54% in the urban-rural contrast and 98% between quintiles, so it coincides in direction and magnitude with the nonlinear version. The exact magnitude of the urban-rural residual, between 35% and 52% of the pooled gap depending on the coefficients used, depends on the specification.

In sum, the access gap between income quintiles corresponds almost entirely to differences in household characteristics, whereas, between areas, a considerable part persists among comparable households without the data allowing it to be attributed to a specific cause.

**Assessment of Hi2.** With the evidence of §4.5 and §4.8, the research hypothesis Hi2 receives support that is consistent in sign and stability: per capita income and the head's education keep a positive sign in the four waves, and the Fairlie decomposition attributes to the observed characteristics 98% of the gap between quintiles and 60% of the urban-rural gap, with 95% percentile intervals obtained by cluster *bootstrap*. That support does not rest on per-coefficient significance tests or on standard errors that incorporate the sampling design, so H02 is not formally tested. The evidence is associative and does not authorize inferring causality.

## 4.9 Discussion of the results

This section interprets the previous results —and the technological proposal of Chapter III— in
light of the theoretical framework and the background of Chapter II. The discussion is organized by specific
objective, and the limitations that condition each reading are gathered in §5.2. The general
argument running through the chapter is that the empirical findings for the Ecuadorian case are
compatible, with nuances, with the theoretical model according to which the digital divide is closely
associated with structural socioeconomic inequalities. The decomposition of §4.8 introduces a
central nuance: the access gap between income groups is, in statistical terms, almost entirely
a difference in household characteristics, whereas a considerable part
of the urban-rural gap persists among households with comparable observed characteristics.

### 4.9.1 On the historical evolution (SO1)

The results show a sustained and statistically robust growth of internet
access —from 32.4% to 71.3% of households and from 45.6% to 80.1% of people between 2014 and
2025— accompanied by a reduction of the urban-rural gap that, however, does not constitute a
significant linear trend (§4.1). This pattern is consistent with the central warning of
Norris (2001) and van Dijk (2020): the expansion of access does not automatically translate into the
disappearance of inequalities. The fact that aggregate access grows in a
statistically strong manner (R² = 0.96) while the territorial gap follows an
irregular trajectory (R² = 0.15) empirically illustrates the thesis that gaps shift and
recompose rather than close mechanically. Likewise, the jump in adoption observed in
2020 coincides with what Montalbán Román (2025) points out about the catalytic effect of the
COVID-19 pandemic, which accelerated digital incorporation but on a structure of
preexisting inequality.

### 4.9.2 On the current diagnosis (SO2)

The 2025 diagnosis shows that the Ecuadorian digital divide is associated with socioeconomic inequalities, in line with the framework of Hilbert (2011): access is lower in the poorest quintile, in the rural area, among the Indigenous population, and in households with less education (§4.2). The contrast with CEPAL rests on Table 8, which applies the same definition of a connected household to the countries of the region. In 2022, Ecuador's urban-rural gap (32.1 pp) is smaller than that of the Latin America and the Caribbean aggregate (37.4 pp) and those of Colombia, Peru, and Bolivia, and larger than that of Chile (10.0 pp). This agrees with CEPAL (2025b), which documents area gaps above 30 pp in the region, and is higher than the 27 pp average that CEPAL (2018) reported, although the years and coverages differ. The urban-rural gap of 17.9 pp in 2025 is smaller than that of 2022, a decline whose robustness is not established (§4.1.2). In the quintile gap there is no agreement: the CEPAL series for Ecuador in 2022 (65.0 pp) differs from the own tabulation for that year (39.9 pp), so the contrast with the 20 pp that CEPAL (2018) reported and with the 33.5 pp of 2025 is not conclusive and remains exploratory (§4.2.7).

Regarding other authors, the profile of the digitally excluded identified in §4.2.4 —rural, of the poorest quintile, Indigenous, and with a low level of education— is consistent with the finding of Botello-Peñaloza (2015) for Ecuadorian households in 2013, which suggests that, despite the sharp increase in access over a decade, the *structure* of exclusion has been maintained, although both studies use different indicators and units of analysis. The preeminence of educational level as the axis of greatest inequality (up to 61.3 pp in individual use) agrees with the role of human capital that Chinn and Fairlie (2007) place among the main determinants, although their analysis is between countries and not between households.

Three additional sources qualify the reliability and scope of this diagnosis. The national access figures for 2025 coincide with those of Cervantes Díaz and Morales Caluña (2026), who use the same survey module; this is a consistency confirmation of the source and not an independent validation, and their analysis does not incorporate income, ethnicity, or province, axes to which this thesis contributes. At the provincial level, the 2022 Census (§4.2.6) supports the plausibility of the instability criterion, although it does not fully validate it. Finally, Estacio Corozo (2026) documents, with administrative records of fixed internet subscriptions, that all 24 provinces grew between June 2024 and June 2025 and that Guayas and Pichincha concentrate more than half of the provincial total: this is convergent evidence of territorial inequality in supply, although it measures subscriptions and not household access.

The provincial dimension (§4.2.5) extends the previous literature, which rarely descends to this level of disaggregation for Ecuador: the 30.9 pp range between Azuay and Napo —maximum and minimum of the stable estimates, not an estimate of the gap— and the volatility of the Amazonian provinces' estimates temper the optimism about the national improvement and show that aggregate growth can coexist with persistent territorial lags.

The territorial typology obtained by unsupervised learning (§4.6) refines this diagnosis: the 24 provinces do not form a homogeneous continuum but two consolidated profiles —high connectivity with an integrated rural area and medium connectivity with a marked rural lag— and an atypical case, Pastaza, whose profile depends on an unstable estimate and disappears when it is excluded. This finding dialogues with Vicente and López (2011), who warned that the regional gap is not reduced to the urban-rural dichotomy: the trait that separates the two majority groups is not their level of urban access —relatively high in both— but the integration or abandonment of their internal rural areas, which shifts the focus of policy from the provincial average to the gap *within* each province. Finally, Ecuador's lagging position relative to the region in individual use (§4.2.7) is consistent with the global gap described by Norris (2001) and with the World Bank diagnosis (2024).

### 4.9.3 On the socioeconomic relationship (SO3)

The test of Hi1 (§4.3) offers partial support for the theoretical model of determinants. In
levels, the strong correlation of internet use with GDP per capita (*r* = 0.93) and with
poverty (*r* = −0.71), and the global significance of the regression model (R² = 0.86), are
consistent with Chinn and Fairlie (2007) —for whom income is the main determinant— and with
Botello-Peñaloza (2015). That association, however, does not withstand the control for the trend (the
*p* of GDP per capita goes to 0.883) or the first differences (§4.3.2), so it is
compatible with a common trend of series that grow over time and is not distinguishable from it. The
weight of the argument therefore falls on the cross-sectional household-level evidence (§4.5 and §4.8).

At the aggregate level, two results also require careful reading. The loss of significance of poverty in the multivariate model, despite its strong bivariate correlation, is compatible with the multicollinearity among the predictors (for example, poverty and urbanization with *r* = −0.96) and with the influence of the year 2000, whose exclusion changes the sign of its coefficient; moreover, when the trend is added, its coefficient becomes positive and significant (0.954; *p* = 0.025), which shows that it depends on the specification (Table 11). The negative and significant sign of education spending contradicts the theoretical expectation; rather than interpreting it as a substantive effect, which would lack theoretical support, it is considered an unstable result, compatible with multicollinearity and with the short series, all the more so when the bivariate analysis finds no significant association and its sign reverses when the trend is controlled. Neither result allows inferring causality.

The household-level predictive model (§4.5) provides a complementary perspective to the
aggregate series: it works with 8,526 households from the 2025 wave (and 34,766 in the
2022–2025 set), although its predictors may also be correlated. An AUC close to
0.80 on the test partition indicates a moderate discrimination capacity with socioeconomic
variables; it does not by itself constitute an independent test of the statistical hypothesis
on the aggregate series. Income, education of the household head, and composition
are among the prominent predictors, in line with the factors studied by
Botello-Peñaloza (2015) in 2013 microdata and by Chinn and Fairlie (2007) between countries, although
that coincidence does not demonstrate stability of the effects over a decade. The logistic
regression and the random forest obtain similar AUCs (0.795 and 0.798), and that similarity also
does not allow ruling out interactions or nonlinear relationships. Finally, the mean AUC of the 30
splits per wave does not show a monotonic decline between 2022 and 2025 (§4.5.3), so the
evolution of the AUC is not used to support a lower stratification of access; the descriptive
signal available is the narrowing of the Q5/Q1 ratio (from 2.01 to 1.66).

The Fairlie decomposition (§4.8) clarifies what it means for socioeconomic factors to be
associated with access. Between the extreme income quintiles, the observed characteristics of
households account for almost the entire difference, a result that is largely mechanical because
income defines the quintiles; the income gap is therefore, in statistical terms, a
gap in household characteristics. Between areas, by contrast, about 40% of the pooled
gap remains unexplained (between 35% and 52% depending on the coefficients used). This is
compatible with a role for territorial supply and infrastructure —in line with the
warning of Vicente and López (2011) that the regional gap is not reduced to rurality or to
income, and with the area gaps above 30 pp that CEPAL (2025b) documents—, but does not
demonstrate it: the residual also gathers prices, unobserved factors, and differences in coefficients,
and without network coverage data (for example, from ARCOTEL at the census sector level) it cannot
be apportioned. The policy implications are therefore conditional: measures on demand
(income, education) are associated with the gap between quintiles, and measures on supply in
rural areas would be pertinent for the unexplained urban-rural part, whose relative
contribution requires additional information.

In the regional context, Ecuador's urban-rural gap in 2022 (32.1 pp) is smaller than that of
Colombia, Peru, and Bolivia with indicators harmonized by CEPAL (2025a), according to Table 8. This suggests
that the unexplained urban-rural component (§4.8) occurs in a country whose
urban-rural gap is not among the widest of the subregion, but it does not allow attributing it to supply nor
knowing whether the neighbors present a smaller or larger residual, because the Fairlie decomposition was only
estimated for Ecuador and national surveys differ in design and definition of zone.

### 4.9.4 On the projections (SO4)

The projections (§4.4) suggest that, if trends are maintained, internet use by people would exceed 95% around 2030 (between 95.4% and 97.5% depending on the method in the INEC series, and 96.1% in the trend scenario of the World Bank series) and household access would stand between 89.0% and 94.5% (94.5% in the trend scenario, which depends on the choice of second differencing; §4.4.1). These scenarios are plausible in light of the historical trajectory and regional experience, but must be read as conditional extrapolations, not as deterministic forecasts.

For the urban-rural gap, the observed trend does not allow estimating a closing horizon: the slope is not statistically different from zero (§4.4.4) and the linear extrapolation (2081) is a figure that the system itself flags as not reliable. This result dialogues with van Dijk (2020) and CEPAL (2018, 2025b), who insist that closing the gap requires deliberate intervention —infrastructure, affordability, and skills— and not the mere spontaneous diffusion of technology; the data of this thesis, however, do not allow evaluating the effect of those interventions. The contribution of the prospective component is therefore to show the limits of extrapolating the trend, not to forecast the closing.

The external contrast (§4.4.5) places the extrapolations in two contexts. The own
GDP per capita projection has the same direction as that of the IMF, with an average absolute
difference of 5.97% in 2025–2030; the growing distance prevents treating that coincidence as
a predictive validation. Against the ITU and UN connectivity targets, the World Bank's
general indicator of individual use would exceed 95% in 2030, whereas household access
would stand at 94.45% and would reach that threshold around 2031. The comparison of
individual use is indicative because the target refers to people aged 15 or over. Moreover, the
difference between individual use and household access does not by itself identify the connection
technology or its territorial cause; both require additional data.

### 4.9.5 On the technological product of the integrative project

The analytics system developed integrates scattered official sources, automates the main calculations, and presents the results in a dashboard and a query API, which is consistent with the integrative project modality. It does not replace the INEC tabulations or the World Bank indicators: its contribution is to articulate them in a common flow of download, cleaning, analysis, prediction, and visualization, whose description, resources, stages, and functional validation are documented in Chapter III (§3.8–§3.12) and in Annex G. The traceability described in §3.10 makes it possible to redo the figures of this chapter, with the exception of the ILIA 2026 press release figure noted in §4.7. It is a research support tool and not an institutional platform in production, since it lacks authentication, multi-user management, and scheduled updating; its household simulator (*AI model* page) illustrates the associations of the logistic regression, subject to its moderate performance (AUC close to 0.80), and is not a decision instrument for individual households.

# Chapter V — Conclusions and Recommendations

## 5.1 Conclusions

**C1 (fulfillment of SO1 — historical evolution).** The objective was met on the
2014–2025 series. Household internet access went from 32.4% to 71.3% and use by people, from
45.6% to 80.1%, with slopes of 3.80 and 3.06 pp per year (R² = 0.96; §4.1.1). The urban-rural
gap reached its minimum in 2025 (17.9 pp in households), but its reduction does not constitute a
robust linear trend (R² = 0.15; *p* = 0.236; §4.1.2). It is concluded that the country advanced on the
first level of the digital divide without this ensuring a consolidated territorial convergence.

**C2 (fulfillment of SO2 — current diagnosis).** The objective of describing the 2025 gap was
met with the July wave. Access increases with income (33.5 pp between quintiles Q1 and Q5),
is lower in the rural area (17.9 pp) and among the Indigenous population (28.9 pp relative to the Mestizo), and
the level of education is the axis of greatest inequality (up to 61.3 pp in individual internet
use; §4.2.4). The gender gap is small and of varying direction. The profile of the digitally
excluded accumulates disadvantages: rural household, of the poorest quintile, Indigenous, and with low education.

At the regional level, Ecuador ranks last among the six World Bank benchmarks
in internet use (77.2% in 2024; §4.2.7). At the territorial level, household access ranged over
30.9 pp between the extreme provinces with a stable estimate (Azuay and Napo), a range observed between
estimates with small subsamples and not an estimate of the territorial gap. Napo (55.4%),
Morona Santiago (61.8%), and Orellana (62.8%) are among those with the lowest stable access, and the
typology of §4.6 distinguishes high-connectivity provinces, provinces with rural lag, and an
atypical case, Pastaza, whose estimate is unstable (§4.2.5, §4.2.6).

**C3 (fulfillment of SO3 — socioeconomic association).** The objective was met with a result
more nuanced than expected. At the aggregate level (Hi1), internet use correlates with GDP
per capita (*r* = 0.93) and with extreme poverty (*r* = −0.71), and the multiple regression is
significant (R² = 0.86; *p* < 0.001), so H01 is rejected only in levels: with a
trend added, GDP per capita ceases to be significant (*p* = 0.883) and in first
differences no predictor is (§4.3). The support for Hi1 is partial and weak, and
the multicollinearity and the brevity of the series limit the reading of the coefficients.

At the household level (Hi2), with 34,766 households from the 2022–2025 ENEMDU-ICT, per capita income
and the head's education keep a positive sign and order of magnitude in the four
waves, and the socioeconomic variables discriminate access with an AUC close to 0.80 (§4.5). The
Fairlie decomposition on the pooled sample attributes to household characteristics
98% of the gap between the extreme quintiles, partly mechanically because income
defines the quintiles, and 60% of the urban-rural gap (§4.8). Hi2 thus has
support that is consistent in sign and stability, although without a per-coefficient significance test
or standard errors from the sampling design (§5.2). The findings describe associations and do not
authorize inferring causality.

**C4 (fulfillment of SO4 — future).** The objective was met with projections evaluated by
*backtesting*: Holt as the central method, with OLS and ARIMA as contrasts (§4.4.2). If
trends are maintained, in 2030 household access would stand between 89.0% and 94.5% depending on the method,
below the ITU threshold of 95%, and internet use by people between 95.4% and 97.5%;
with 2021 as a missing or interpolated value, the household projection falls to between 89.4% and
89.8% (§4.4.1, §4.4.3). The observed trend does not allow estimating the closing horizon of the
urban-rural gap (R² = 0.15; *p* = 0.236): the year 2081 from the extrapolation is flagged as not
reliable (§4.4.4). Its closing, therefore, cannot be taken for granted.

**General conclusion (answers the central question).** Socioeconomic factors are associated
with access to technological resources in Ecuador. Income and education do so consistently
among households; poverty and provincial location, less solidly, since
poverty loses significance in the multivariate model (§4.3.2) and the provincial estimates
come from small subsamples (§4.2.5). In the pooled 2022–2025 sample, household
characteristics account almost entirely for the gap between extreme quintiles, whereas about
40% of the urban-rural gap (9.9 of 24.9 pp) persists among comparable households, which is
compatible with a role for territorial supply but does not demonstrate it (§4.8). Access grew
strongly between 2014 and 2025, but the underlying inequalities persist, so that reducing them
appears to require policies targeted at the most lagging groups and territories and not reliance on
a spontaneous diffusion of the technology.

**Technological conclusion of the integrative project.** The product fulfills the applied purpose of the
modality: it converts a problem of analyzing scattered information into a functional system
made up of a *backend*, the statistical services, and an interactive dashboard of eight analytical views, which
covers the four dimensions of the study —historical, current, explanatory, and prospective—. It makes it possible to
reproduce the central results of the thesis and verify the figures, within the scope that §3.12
specifies: the automated tests show that the services work on the real data,
and the agreement with the figures of Chapter IV was checked by querying the *endpoints*. The
artifact does not accompany the document from the outside: it is the implementation of the method of integration,
analysis, and visualization that the thesis proposes.

## 5.2 Limitations of the study

The findings must be interpreted considering the following limitations:

- **Short series.** The INEC ICT series has eleven annual observations (2014–2025);
  the trend coefficients and the projection models are sensitive to outliers and
  to the length of the series, which widens the uncertainty, especially in the
  prospective module.
- **Design of the prospective module.** The retrospective validation of §4.4.2 rests on a window
  of only two years, so the MAPE differences between close methods should not be read as
  a definitive hierarchy; the order of the ARIMA model is chosen by AIC among four candidates with
  different orders of differencing (*d* = 1 and *d* = 2), whose AICs are not comparable, and the
  final choice between methods rests on the out-of-sample MAPE (§4.4.1). The optimistic
  and pessimistic scenarios derive from the prediction interval of the linear regression, so they do not
  constitute a calibrated probability distribution around the recommended method. The four
  methods extrapolate the historical trend and none incorporates external shocks or policy
  changes.
- **2020–2021 gap and methodological break.** There are no ICT data for 2021 and the pandemic
  period introduces a break that requires interpreting with caution the comparisons that cross it. Holt and ARIMA treat 2020 and 2022 as consecutive years; when 2021 is interpolated in Holt or
  declared missing in ARIMA, the household access projection to 2030 falls to 89.4% and
  89.8%, respectively, compared with 90.8% and 94.5% in the original specification (§4.4.1).
- **Multicollinearity in the explanatory model.** The high correlation among the socioeconomic
  factors limits the interpretation of the individual coefficients of the multiple
  regression, as discussed in §4.9.3.
- **Observational and secondary nature of the data.** Both the aggregate analysis and the
  household-level model are based on official observational data; they describe associations,
  not causal effects, and the INEC sampling design is assumed.
- **Scope of the Fairlie decomposition.** The gap decomposition (§4.8) is
  associational and sensitive to the specification: the unexplained component gathers territorial
  supply, infrastructure, prices, differences in coefficients, and unobserved factors, and
  its magnitude changes according to the coefficients and the ordering used.
- **Inference without correction for the complex sampling design.** The point estimates are
  weighted with the ENEMDU expansion factor, but the sklearn logistic regression does not
  produce standard errors, is penalized (L2), and its coefficients are interpreted as
  associations, not as effects; the model metrics (AUC, accuracy) are descriptive. The
  intervals of the Fairlie decomposition come from a cluster *bootstrap* that does not
  respect the survey strata or model the correlation of the same sector across years, so
  they could be somewhat narrow. Inference with the sampling design would require a binomial
  generalized linear model with weights and clustered errors (or a survey package).
- **Aggregate series with a trend and influential observations.** The associations of the aggregate
  analysis (§4.3) are computed between annual series that share a common trend, which
  exposes the coefficients to the risk of spurious correlation (Granger & Newbold, 1974); a model with
  a trend and a first-differences model were therefore added, in which the association
  of GDP per capita does not hold (§4.3.2). The autocorrelation of the residuals was not corrected, no
  formal unit root tests were applied to the explanatory series, and the multiple regression
  is estimated with 17 annual observations, in which the year 2000 is highly influential, which limits
  the statistical power and the robustness of the inference.
- **Scope of the machine learning model.** The household model is a repeated cross-section
  (it does not follow the same households over time), its discriminative capacity is
  moderate (AUC ≈ 0.80), its accuracy exceeds the no-information rate by only about 6 pp, and its
  specificity is low (0.44): it detects fewer than half of the households without access with the 0.5
  threshold. The test partition is random (the sector-grouped validation, which was reported
  for 2025, yields a similar AUC) and the calibration is only approximate (mean absolute difference
  of 3.5 pp per decile). The provincial typology, for its part, groups only
  24 units with a moderate clustering quality (silhouette = 0.35), so it must be
  read as a descriptive targeting instrument and not as a definitive classification;
  moreover, the Pastaza profile depends on an unstable estimate and disappears when it is excluded.
- **Provincial estimates with small subsamples.** The figures by province, especially
  the rural cut, are based on small samples and carry a larger margin of error. In four of
  the 96 province-year estimates a single census sector concentrates more than 40% of the expansion
  weight (§3.4), so they are flagged as unstable. Even without a flag, provinces with
  small subsamples remain noisy: Napo in 2025 is estimated with 131 households and Morona
  Santiago with 94.
- **Transition of the ENEMDU sampling frame.** INEC is migrating the ENEMDU sampling frame
  from the 2010 census to the 2022 census, which could affect the future comparability of the
  series (Sánchez Pazmiño, 2026). In addition, the provincial estimates of this thesis are
  not a design domain of the survey (§3.4) and their weight totals do not remain stable
  across waves.
- **Limited external validation.** The comparison with the 2022 Census (§4.2.6) is a plausibility check of
  level: the reference moment and the definition differ (fixed internet versus household
  internet access), and the instability criterion does not explain all the low provincial
  estimates. The AI sources of §4.7 come from the telemetry of a company and from a composite
  index, not from a household survey, and do not allow disaggregation by income or education.
- **Conceptual differences between sources.** INEC national-line poverty is not
  directly comparable with World Bank international poverty ($2.15/day), and the
  World Bank indicators present a lag of one to two years relative to those of INEC;
  they are therefore used as complementary perspectives and not as a single series.
- **Scope limited to the first level of the divide.** The study measures access and use (first
  level), but not the skills or the outcomes of use (second and third level; Hargittai,
  2002; van Dijk, 2020), which would require different instruments.
- **Scope of the technological product.** The dashboard was developed as a reproducible
  research artifact, not as an institutional system in production. Its
  evaluation is therefore limited to the functional and analytical consistency of its views, endpoints, and data,
  without including load, security, or end-user adoption tests.

These limitations restrict the support of the aggregate evidence of §4.3 to a partial level and the
reading of the projections to conditional scenarios. They leave standing the household-level results
and the decomposition of §4.8, which rest on microdata and four waves, although without standard
errors from the sampling design. They also underpin the lines of future research of §5.4.

## 5.3 Recommendations

Each recommendation is addressed to an actor and derives from a finding of Chapter IV.

**To the Ministry of Telecommunications and the Information Society (MINTEL).** Target connectivity
investment at the groups with the lowest access in 2025: rural households (gap of
17.9 pp), those in the lowest income quintile (33.5 pp compared with the highest), and the Indigenous population
(28.9 pp compared with the Mestizo; §4.2). At the territorial level, prioritize the Amazonian provinces
with the lowest access with a stable estimate —Napo (55.4%), Morona Santiago (61.8%), and Orellana
(62.8%)—; Pastaza first requires a more stable measurement (§4.2.5). The typology of §4.6 makes it possible to
differentiate the strategy by profile, as Table 21 summarizes, and the cantonal tabulations of the
2022 Census (INEC, 2023) make it possible to refine targeting by canton. These actions can be
articulated with the Digital Transformation Public Policy 2025-2030 (MINTEL, 2025).

Since the level of education is the axis of greatest inequality (§4.2.4), connectivity measures
should be accompanied by digital skills programs, so that the second level of the divide is also addressed. The decomposition of §4.8 further suggests distinguishing the
type of measure: those that act on demand (income, education of the head, household
composition) are associated with the gap between quintiles, and those that act on supply would be
pertinent for the 40% of the pooled urban-rural gap that those characteristics do not explain.
This distinction is a working hypothesis whose evaluation requires network coverage data.

> **Table 21.** *Suggested policy targeting strategy by identified territorial profile (§4.6).*

| Territorial profile | Provinces (n) | Dominant diagnosis | Suggested intervention priority |
|---|---|---|---|
| High connectivity | 10 | Relatively integrated urban and rural access (U-R gap ≈ 7 pp) | Universalize the last stretch and consolidate the second level of the gap: digital skills and uses, service quality and affordability. |
| Medium connectivity / rural lag | 13 | Acceptable urban access but lagging rural area (U-R gap ≈ 24 pp) | Extension of fixed broadband infrastructure to rural parishes; targeted subsidy to low-income rural households. Within the group, prioritize the Amazonian provinces with a stable estimate (Napo, Morona Santiago, and Orellana). |
| Atypical profile (unstable estimate) | 1 (Pastaza) | Unstable 2025 estimate (one sector concentrates 61.6% of the weight); the low access and the U-R gap of 56 pp are not conclusive | Improve the measurement before intervening (expand the subsample or consolidate several years) and, in the meantime, include it in the targeting of the Amazonian provinces. |

*Note.* Own elaboration based on the profiles of §4.6. Targeting by
profile responds to observed differences between groups; its cost-effectiveness must be
evaluated before applying it.

**To the Instituto Nacional de Estadística y Censos (INEC).** Expand the provincial subsample of
the ENEMDU-ICT, consolidate several years, or produce small-area estimates for the
provinces with unstable estimates or with small subsamples (Pastaza; Napo with 131 households
and Morona Santiago with 94 in 2025). With the current figures it is not possible to rank them with
confidence, as the validation against the 2022 Census and the year-to-year volatility of their
estimates show (§4.2.5, §4.2.6).

**To the Agencia de Regulación y Control de las Telecomunicaciones (ARCOTEL).** Make available
network coverage data by census sector, prices, and fixed internet subscriptions. Those data
would make it possible to test whether the unexplained component of the urban-rural gap (9.9 pp in the
pooled sample; §4.8) is associated with supply (Estacio Corozo, 2026).

**To the institution and the team responsible for the system (ULEAM).** Prepare a deployable
version of the dashboard, with usage documentation, data version control, scheduled updating of
sources, and broader performance, accessibility, and basic security tests, so that it moves from
research artifact to institutional query tool (§5.2). With each new ENEMDU-ICT wave
it is advisable to update the integration pipeline, retrain the household models, and
reassess by *backtesting* the recommended projection method. To track the stratification of
access, it is proposed to monitor the ratio between the access of the richest quintile and that of the poorest in
each wave (2.01 in 2022 and 1.66 in 2025; §4.5.3).

## 5.4 Lines of future research

The following lines are addressed above all to the academic community.

- Longitudinal panel designs that follow the same households over time and appropriate causal
  inference techniques, to go beyond the association estimated in this study.
- Higher-resolution territorial analysis (cantonal and parish) and of their internal gaps, with
  a provincial typology refined through more traits and smaller-scale units.
- Incorporation of service quality and affordability, of skills, and of
  digital uses, to address the second and third level of the divide.
- Measurement of effective access to generative artificial intelligence tools. The ENEMDU
  does not measure AI use, so the affordability analysis of §4.7 and Annex H rests on a
  hypothetical price; future surveys should include questions on use, free or
  paid option, and spending. As far as the review carried out for this thesis went, no study measures
  AI use by household income or education in the Andean countries; the access data
  of this work can serve as a basis for that design (Microsoft AI Economy Institute,
  2026; Soto et al., 2025).
- Supply data (network coverage by census sector, prices, fixed internet subscriptions from
  ARCOTEL; Estacio Corozo, 2026) to apportion the urban-rural residual of the Fairlie
  decomposition among supply, prices, and unobserved factors.
- Small-area estimation (Fay-Herriot or Bayesian models; Fúquene-Patiño, 2025,
  preprint without peer review) to stabilize the provincial and cantonal estimates,
  together with the use of the cantonal tabulations of the 2022 Census.
- Evaluation of the impact of public connectivity policies on the effective closing of
  the identified gaps.

# References

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Botello-Peñaloza, H. A. (2015). Determinantes del acceso al internet: Evidencia de los hogares del Ecuador. *Entramado, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Broadband Commission for Sustainable Development. (2018). *Advocacy target 2: Affordability* [Target 2: affordability]. International Telecommunication Union & UNESCO. https://www.broadbandcommission.org/advocacy-targets/2-affordability/

Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe. (2026, October 20). *ILIA 2026: 4ta edición revela que América Latina y el Caribe se juegan su futuro en IA en la colaboración regional para datos, talento y cómputo* [Press release]. CENIA. https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/

Cervantes Díaz, D. J., & Morales Caluña, E. R. (2026). Digital inequality in Ecuador: A multivariate analysis of ICT access and use using multiple correspondence analysis (MCA) and ENEMDU 2025 data. *Frontiers in Sociology, 11*, Article 1770327. https://doi.org/10.3389/fsoc.2026.1770327

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., & Wu, J. (2016). 5G in rural and low-income areas: Are we ready? In *2016 ITU Kaleidoscope: ICTs for a Sustainable World (ITU WT)* (pp. 1–8). IEEE. https://doi.org/10.1109/ITU-WT.2016.7805720

Chiaraviglio, L., Blefari-Melazzi, N., Liu, W., Gutierrez, J. A., van de Beek, J., Birke, R., Chen, L., Idzikowski, F., Kilper, D., Monti, P., Bagula, A., & Wu, J. (2017). Bringing 5G into rural and low-income areas: Is it feasible? *IEEE Communications Standards Magazine, 1*(3), 50–57. https://doi.org/10.1109/MCOMSTD.2017.1700023

Chinn, M. D., & Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Comisión Económica para América Latina y el Caribe. (2018). *Estado de la banda ancha en América Latina y el Caribe 2017* (LC/TS.2018/11). Naciones Unidas. https://www.cepal.org/es/publicaciones/43365-estado-la-banda-ancha-america-latina-caribe-2017

Comisión Económica para América Latina y el Caribe. (2025a). *Hogares con acceso a Internet (banda ancha fija y/o móvil), por zona geográfica y por quintil de ingreso* [Data set; indicators 4891 and 4052]. CEPALSTAT. Retrieved November 9, 2026, from https://statistics.cepal.org/portal/cepalstat/

Comisión Económica para América Latina y el Caribe. (2025b). *Superar las trampas del desarrollo de América Latina y el Caribe en la era digital: El potencial transformador de las tecnologías digitales y la inteligencia artificial* (LC/CMSI.9/3/Rev.1). Naciones Unidas. https://www.cepal.org/es/publicaciones/80841-superar-trampas-desarrollo-america-latina-caribe-la-era-digital-potencial

Constitución de la República del Ecuador. (2008). Registro Oficial No. 449, October 20, 2008. https://www.asambleanacional.gob.ec/sites/default/files/constituciondelarepublicadelecuador-incluyereformas-consultapopular7demayo.pdf

Cruz-Jesus, F., Vicente, M. R., Bacao, F., & Oliveira, T. (2016). The education-related digital divide: An analysis for the EU-28. *Computers in Human Behavior, 56*, 72–82. https://doi.org/10.1016/j.chb.2015.11.027

De La Hoz-Rosales, B., Camacho Ballesta, J. A., Tamayo-Torres, I., & Buelvas-Ferreira, K. (2019). Effects of information and communication technology usage by individuals, businesses, and government on human development: An international analysis. *IEEE Access, 7*, 129225–129243. https://doi.org/10.1109/ACCESS.2019.2939404

Draper, N. R., & Smith, H. (1998). *Applied regression analysis* (3rd ed.). Wiley. https://doi.org/10.1002/9781118625590

Estacio Corozo, K. L. (2026). Crecimiento y concentración territorial del internet fijo en Ecuador: Comparación provincial 2024-2025. *Revista InGenio, 9*(2), 96–106. https://doi.org/10.18779/ingenio.v9i2.1292

Fairlie, R. W. (2004). Race and the digital divide. *Contributions in Economic Analysis & Policy, 3*(1), 1–38. https://doi.org/10.2202/1538-0645.1263

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Ferreira, G. O., Ravazzi, C., Dabbene, F., Calafiore, G. C., & Fiore, M. (2023). Forecasting network traffic: A survey and tutorial with open-source comparative evaluation. *IEEE Access, 11*, 6018–6044. https://doi.org/10.1109/ACCESS.2023.3236261

Fúquene-Patiño, J. (2025). *Fully Bayesian spectral clustering and benchmarking with uncertainty quantification for small area estimation* [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2512.15643

Galperin, H., & Arcidiacono, M. (2021). Employment and the gender digital divide in Latin America: A decomposition analysis. *Telecommunications Policy, 45*(7), Article 102166. https://doi.org/10.1016/j.telpol.2021.102166

Gmyrek, P., Winkler, H., & Garganta, S. (2024). *Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America* (ILO Working Paper 121). International Labour Office; The World Bank. https://doi.org/10.54394/TFZY7681

Granger, C. W. J., & Newbold, P. (1974). Spurious regressions in econometrics. *Journal of Econometrics, 2*(2), 111–120. https://doi.org/10.1016/0304-4076(74)90034-7

Gujarati, D. N., & Porter, D. C. (2009). *Basic econometrics* (5th ed.). McGraw-Hill/Irwin.

Hargittai, E. (2002). Second-level digital divide: Differences in people's online skills. *First Monday, 7*(4). https://doi.org/10.5210/fm.v7i4.942

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Holt, C. C. (2004). Forecasting seasonals and trends by exponentially weighted moving averages. *International Journal of Forecasting, 20*(1), 5–10. https://doi.org/10.1016/j.ijforecast.2003.09.015 (Original work published 1957)

Hosmer, D. W., Lemeshow, S., & Sturdivant, R. X. (2013). *Applied logistic regression* (3rd ed.). Wiley. https://doi.org/10.1002/9781118548387

Humpiri Mamani, H. E. (2023). El acceso a Internet y los determinantes socioeconómicos en el Perú, período 2016-2019. *Semestre Económico, 12*(1), 39–49. https://doi.org/10.26867/se.2023.v12i1.143

Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3rd ed.). OTexts. https://otexts.com/fpp3/

Instituto Nacional de Estadística y Censos. (2023). *Censo de Población y Vivienda 2022: Uso de las Tecnologías de la Información y Comunicación* [Tabulation]. Retrieved November 8, 2026, from https://www.censoecuador.gob.ec/resultados-censo/

Instituto Nacional de Estadística y Censos. (2025a). *Pobreza por ingresos: Resultados diciembre 2025* [Data set]. Retrieved June 22, 2026, from https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Data set]. Retrieved April 9, 2026, from https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

International Monetary Fund. (2026). *World Economic Outlook database: April 2026* [Data set]. Retrieved July 5, 2026, from https://data.imf.org/Datasets/WEO

International Telecommunication Union. (2025). *Measuring digital development: Facts and figures 2025*. https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/

International Telecommunication Union & Office of the Secretary-General's Envoy on Technology. (2022). *Achieving universal and meaningful digital connectivity: Setting a baseline and targets for 2030*. https://www.itu.int/itu-d/meetings/statistics/wp-content/uploads/sites/8/2022/04/UniversalMeaningfulDigitalConnectivityTargets2030_BackgroundPaper.pdf

James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). *An introduction to statistical learning: With applications in R* (2nd ed.). Springer. https://doi.org/10.1007/978-1-0716-1418-1

Katz, R., Valencia, R., Callorda, F., Puig Gabarró, P., García Zaballos, A., Iglesias Rodríguez, E., & Dalio, M. (2024). *Impacto de la conectividad digital en hogares liderados por mujeres, individuos de pueblos indígenas o afrodescendientes en Ecuador* (Monograph IDB-MG-01177). Banco Interamericano de Desarrollo. https://doi.org/10.18235/0012873

Krizanovic Cik, V., Zagar, D., & Kordic, K. (2016). Comparison of models for prediction and forecast of broadband services adoption. In *2016 39th International Conference on Telecommunications and Signal Processing (TSP)* (pp. 33–39). IEEE. https://doi.org/10.1109/TSP.2016.7760824

Ley Orgánica de Telecomunicaciones. (2015). Registro Oficial, Third Supplement No. 439, February 18, 2015. https://www.telecomunicaciones.gob.ec/wp-content/uploads/downloads/2016/05/Ley-Org%C3%A1nica-de-Telecomunicaciones.pdf

Liborio, M. P., Ekel, P. Y., De Mello Lyrio, R., Bernardes, P., Soares, G. L., & Machado-Coelho, T. M. (2020). Structural equation modeling applied to internet consumption forecast in Brazil. *IEEE Access, 8*, 161816–161824. https://doi.org/10.1109/ACCESS.2020.3016286

MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. In L. M. Le Cam & J. Neyman (Eds.), *Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability* (Vol. 1, pp. 281–297). University of California Press. https://projecteuclid.org/euclid.bsmsp/1200512992

Martin, R. C. (2017). *Clean architecture: A craftsman's guide to software structure and design*. Prentice Hall. https://www.pearson.com/en-us/subject-catalog/p/Martin-Clean-Architecture-A-Craftsman-s-Guide-to-Software-Structure-and-Design/P200000009528

Martínez-Domínguez, M., & Mora-Rivera, J. (2020). Internet adoption and usage patterns in rural Mexico. *Technology in Society, 60*, Article 101226. https://doi.org/10.1016/j.techsoc.2019.101226

Microsoft AI Economy Institute. (2026). *Global AI adoption in 2025: A widening digital divide* [Report]. Microsoft. https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2022). *Agenda de Transformación Digital del Ecuador 2022–2025* (Acuerdo Ministerial No. MINTEL-MINTEL-2022-0022). https://dnpse.gobiernoelectronico.gob.ec/tipologias/observatorio/wp-content/uploads/2022/09/Agenda-transformacion-digital-2022-2025.pdf

Ministerio de Telecomunicaciones y de la Sociedad de la Información. (2025). *Política Pública de Transformación Digital 2025-2030* (Acuerdo Ministerial No. MINTEL-MINTEL-2025-0005). Registro Oficial, Supplement No. 15, April 8, 2025. https://strapi.lexis.com.ec/uploads/SRO_15_20250408_54e3378d79.pdf

Močnik, D., & Širec, K. (2010). The determinants of Internet use controlling for income level: Cross-country empirical evidence. *Information Economics and Policy, 22*(3), 243–256. https://doi.org/10.1016/j.infoecopol.2010.01.002

Montalbán Román, E. O. (2025). *La brecha digital y su impacto en la desigualdad social* [Academic essay, Universidad Laica Eloy Alfaro de Manabí]. Repositorio Digital ULEAM. https://repositorio.uleam.edu.ec/handle/123456789/8611

Muñoz Olvera, E. Y., Jácome Bastidas, E. G., & Medina Espinoza, G. J. (2024). Análisis de la brecha digital y el acceso a recursos tecnológicos en las instituciones de educación secundaria en Ecuador. *Ciencia Latina Revista Científica Multidisciplinar, 8*(2), 6698–6719. https://doi.org/10.37811/cl_rcm.v8i2.11086

Nalawade, N. S., & Pawar, M. M. (2015). Forecasting telecommunications data with autoregressive integrated moving average models. In *2015 2nd International Conference on Recent Advances in Engineering & Computational Sciences (RAECS)* (pp. 1–6). IEEE. https://doi.org/10.1109/RAECS.2015.7453427

Norris, P. (2001). *Digital divide: Civic engagement, information poverty, and the Internet worldwide*. Cambridge University Press. https://doi.org/10.1017/CBO9781139164887

Núñez-Bernal, Y., Camargo-Henríquez, I., Isaza-Gonzalez, J., & Castillo, J. (2022). Availability and use of ICTs in rural areas in Panamá: Tulú case study. In *2022 8th International Engineering, Sciences and Technology Conference (IESTEC)* (pp. 273–278). IEEE. https://doi.org/10.1109/IESTEC54539.2022.00048

Oaxaca, R. (1973). Male-female wage differentials in urban labor markets. *International Economic Review, 14*(3), 693–709. https://doi.org/10.2307/2525981

OpenAI. (2026). *ChatGPT pricing* [Pricing web page for the ChatGPT Plus plan]. Retrieved September 24, 2026, from https://openai.com/chatgpt/pricing/

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., & Duchesnay, É. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830. https://jmlr.org/papers/v12/pedregosa11a.html

Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8th ed.). McGraw-Hill Education. https://glencoe.mheducation.com/sites/0078022126/information_center_view0/table_of_contents.html

Rogers, E. M. (2003). *Diffusion of innovations* (5th ed.). Free Press.

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Runfola, D., Anderson, A., Baier, H., Crittenden, M., Dowker, E., Fuhrig, S., Goodman, S., Grimsley, G., Layko, R., Melville, G., Mulder, M., Oberman, R., Panganiban, J., Peck, A., Seitz, L., Shea, S., Slevin, H., Youngerman, R., & Hobbs, L. (2020). geoBoundaries: A global database of political administrative boundaries. *PLOS ONE, 15*(4), Article e0231866. https://doi.org/10.1371/journal.pone.0231866

Sánchez Pazmiño, D. (2026, October 9). *Apagón estadístico: ¿qué está pasando en el INEC en 2026?* El Quantificador. https://elquantificador.org/post/economia/2026-10-09-apagon-estadistico-inec/

Scheerder, A., van Deursen, A. J. A. M., & van Dijk, J. A. G. M. (2017). Determinants of Internet skills, uses and outcomes. A systematic review of the second- and third-level digital divide. *Telematics and Informatics, 34*(8), 1607–1624. https://doi.org/10.1016/j.tele.2017.07.007

Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia, 126*(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864

Soto, Á., Durán, R., Moreno, A., Adasme, S., Rovira, S., Jordán, V., & Poveda, L. (Coords.). (2025). *Índice Latinoamericano de Inteligencia Artificial (ILIA) 2025* (Project Documents LC/TS.2025/68). Comisión Económica para América Latina y el Caribe; Centro Nacional de Inteligencia Artificial. https://indicelatam.cl/wp-content/uploads/2025/10/Documento_ILIA_2025.pdf

Strobl, C., Boulesteix, A.-L., Zeileis, A., & Hothorn, T. (2007). Bias in random forest variable importance measures: Illustrations, sources and a solution. *BMC Bioinformatics, 8*, Article 25. https://doi.org/10.1186/1471-2105-8-25

Sunkel, G., & Ullmann, H. (2019). Las personas mayores de América Latina en la era digital: Superación de la brecha digital. *Revista CEPAL*, (127), 243–268. https://repositorio.cepal.org/handle/11362/44580

van Deursen, A. J. A. M., & Helsper, E. J. (2015). The third-level digital divide: Who benefits most from being online? In L. Robinson, S. R. Cotten, J. Schulz, T. M. Hale, & A. Williams (Eds.), *Communication and information technologies annual* (Vol. 10, pp. 29–52). Emerald. https://doi.org/10.1108/S2050-206020150000010002

van Dijk, J. A. G. M. (2020). *The digital divide*. Polity Press.

Veintimilla Rojas, C. M. (2025). *Análisis del gobierno electrónico y la brecha tecnológica en el Ecuador* [Undergraduate thesis, Universidad Técnica Particular de Loja]. Repositorio Institucional UTPL. https://dspace.utpl.edu.ec/handle/29.500.19856/73447

Vicente, M. R., & López, A. J. (2011). Assessing the regional digital divide across the European Union-27. *Telecommunications Policy, 35*(3), 220–237. https://doi.org/10.1016/j.telpol.2010.12.013

Wickham, H. (2014). Tidy data. *Journal of Statistical Software, 59*(10), 1–23. https://doi.org/10.18637/jss.v059.i10

Wooldridge, J. M. (2025). *Introductory econometrics: A modern approach* (8th ed.). Cengage Learning. https://www.cengage.com/c/introductory-econometrics-a-modern-approach-8e-wooldridge/9780357900161

World Bank. (2024). *Economía digital para América Latina y el Caribe: Diagnóstico de país, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

World Bank. (2026). *World Development Indicators* [Data set]. Retrieved April 9, 2026 (regional comparison: June 12, 2026), from https://data.worldbank.org/indicator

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
