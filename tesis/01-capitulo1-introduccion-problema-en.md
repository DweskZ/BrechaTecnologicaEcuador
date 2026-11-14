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
