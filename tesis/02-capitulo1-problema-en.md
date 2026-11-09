# Chapter I — The problem

## 1.1 Problem statement (macro, meso and micro analysis)


**Macro level (global context).** The digital divide—understood as inequality in access, use and
appropriation of ICT—has been consolidated as a determinant of development and a
amplifier of pre-existing socioeconomic inequalities (Hilbert, 2011). Since the
first comparative studies between countries (Norris, 2001; Chinn & Fairlie, 2007) until the
most recent panel evidence (Močnik & Širec, 2010; Cruz-Jesus et al., 2016), the
The literature converges on the fact that income, education, and area of residence influence
systematically access to ICT, and that this technological inequality is not corrected
automatically by the mere expansion of the infrastructure (§2.1, §2.2).

**Meso level (Latin America and the Caribbean).** Latin America is no stranger to this pattern. ECLAC (2025b) reports
that the region maintains access gaps by income and geographic area higher than those
30 percentage points, in addition to a sustained lag in digital skills —Ecuador
It is among the countries with the lowest penetration of basic skills in the region (24%,
compared to a regional average of 45%)—which places the Ecuadorian case within a
shared structural problem and not as an isolated anomaly (§2.1.2).

**Micro level (Ecuador).** In Ecuador, access to technological resources is
distributed unevenly across geographic areas, income levels, and groups
ethnic. In 2025, while 76.6% of urban households had internet access,
In rural areas the figure fell to 58.7%, a difference of 17.9 percentage points
(INEC, 2025). Simultaneously, socioeconomic factors such as poverty persist
income—whose national incidence was 21.4% in December 2025 (INEC, 2025)—and a
unemployment rate of 2.6% that coexists with high levels of underemployment, which would limit the
capacity of households to purchase devices and contract connectivity services.
Added to this is a little-explored territorial dimension: disaggregation by province.
(§4.2.5) reveals that the difference between the province with the highest and lowest internet access in
the household reaches dozens of percentage points, a gap considerably larger than the
national urban-rural average, suggesting that geography alone does not explain the
phenomenon and that local socioeconomic factors must intervene (poverty, employment,
ethnic composition)—hypotheses that this study directly tests (§1.5, §4.3).

**The specific information problem.** The data necessary to study this relationship
are dispersed in multiple institutional sources (INEC and World Bank), in
heterogeneous formats that do not facilitate their integration or the effective correlation between
social variables and technological availability. INEC publishes ICT indicators,
employment and poverty in separate tables, with different formats and periodicities
each other, while the World Bank offers internationally comparable series but
with publication delays of one to two years; no official product currently
available unites both sources into a single analytical dataset. This makes it difficult to answer, with
integrated evidence, to what extent socioeconomic factors are associated with access
technological development in the country, and explains why the revised national background (§2.1.3)
are usually limited to a specific year, source, or sector rather than a snapshot
longitudinal and integrated.

## 1.2 Problem formulation

**Central question:**
How do socioeconomic factors influence access to technological resources?
in Ecuador during the study period?

**Sub-questions (directive questions):**
- How has access to technological resources and the gap evolved historically?
  urban-rural digital in Ecuador?
- What is the current state of the digital divide according to area, income quintile, sex and
  ethnicity, and how is Ecuador positioned vis-à-vis the region?
- What statistical relationship exists between socioeconomic factors (poverty, employment,
  income, education) and internet access?
- How would technological access indicators evolve and when could the gap be closed?
  urban-rural divide if current trends continue?

### Cause-effect diagram of the problem

The causes of the central problem —*the unquantified influence of socioeconomic factors
on unequal access to technological resources in Ecuador, aggravated by the dispersion of
information*—and its effects are summarized in the following cause-effect scheme (Ishikawa):

```
        CAUSAS                                              EFECTOS
────────────────────────────────┐              ┌────────────────────────────────
 Socioeconomic                 │              │ Digital exclusion of
  · pobreza e ingreso desigual   │              │  grupos más vulnerables
  · bajo nivel educativo         │              │
 Territorial                   │              │ Reproduction of inequality
  · dispersión rural / amazónica │──►  PROBLEMA │  socioeconomic inequality in the digital sphere
  · baja densidad de infraestr.  │    CENTRAL   │
 Information                   │──►          │ Diagnóstico fragmentado que
  · scattered data INEC / BM    │              │  makes it difficult to target policy
  · formatos heterogéneos        │              │  pública de conectividad
 Institutional/market         │              │ Persistence of the gap
  · non-automatic closure of the   │              │  urbano-rural y territorial
    brecha por el mercado        │              │
────────────────────────────────┘              └────────────────────────────────
```

> **Figure.** *Cause-effect diagram of the central problem.* Note. Own elaboration.

## 1.3 Objectives

### General objective

Analyze the influence of socioeconomic factors on access to resources
technological in Ecuador, through data analysis techniques applied to sources
INEC and World Bank officials, in order to characterize the digital divide in
its historical, current and prospective dimensions.

### Specific objectives

1. **Characterize** the historical evolution of access to technological resources in the
   Ecuador, identifying trends, growth rates and the trajectory of the gap
   urban-rural digital. *(Dimension: past.)*
2. **Diagnose** the current state of the digital divide and its association with the factors
   socioeconomic, disaggregating technological access by area, income quintile, sex
   and ethnicity, and contrasting the position of Ecuador vis-à-vis the region. *(Dimension: present.)*
3. **Determine** the statistical relationship between socioeconomic factors (poverty,
   employment, income, education) and internet access, through correlation analysis and
   a multiple regression model. *(Dimension: relationship/explanatory.)*
4. **Project** the future evolution of the main technological access indicators
   and estimate the horizon for closing the urban-rural gap under different scenarios.
   *(Dimension: future.)*

> **Traceability:** each specific objective is answered one by one in Chapter IV
> (OE1→§4.1, OE2→§4.2, OE3→§4.3, OE4→§4.4) and closes in a conclusion (C1–C4).

## 1.4 Justification

- **Theoretical:** Provides local evidence to the discussion on the determinants
  socioeconomic aspects of the digital divide, contrasting the Ecuadorian case with the framework
  international conceptual (§2.1, §2.2). Unlike the national background
  available—transverse, dispersed among sources or limited to a sector (§2.1.3)—,
  This study integrates the historical trajectory, the current diagnosis, the relationship
  statistics and projection in the same analytical framework, which allows us to assess whether the
  determinants identified in the international literature are also supported when
  They are observed over time and not just in a cross section.
- **Practice:** Integrates into a single reproducible system data until now scattered among the
  INEC and the World Bank, and offers an analytical instrument (REST API + dashboard
  interactive) to explore the digital divide without relying on manual spreadsheets;
  This instrument can be reused by researchers, students or officials
  public to update the diagnosis as new data is published.
- **Social:** Identifies which population groups are most digitally excluded —for example
  area, income quintile, sex, ethnicity and province—a direct input to prioritize the
  design and targeting of public policies for connectivity and digital inclusion, in
  particularly regarding the axes of digital infrastructure and culture and digital inclusion
  of the Digital Transformation Agenda of Ecuador 2022-2025 (§2.3).
- **Methodological:** Demonstrates the application of data analytics techniques (integration
  of sources, trend analysis, correlation, multiple regression with diagnosis of
  multicollinearity, and projection models with validation by backtesting) on data
  official secondary schools, with a fully documented and reproducible process (Chapter
  III), which can serve as a methodological reference for similar studies on other
  dimensions of inequality in the country.

### Expected impacts

- **Technological impact.** The delivery of a reproducible analytics system (REST API and
  *dashboard*) that integrates official sources until now dispersed and automates the calculation of
  gaps, correlations and projections, available as a basis for future extensions (§5.1).
- **Social impact.** The targeted identification of the most excluded groups and territories
  digitally —by area, income quintile, sex, ethnicity and province—, input to guide
  connectivity and digital inclusion policies with greater equity (§1.4, §4.2).
- **Economic impact.** An evidence base to prioritize public investment in
  connectivity to the most lagging areas, where the social return of expanding access is
  greater, avoiding the dispersion of resources that a solely national diagnosis entails.

## 1.5 Hypotheses

> Applies because it is a quantitative study of correlational-explanatory scope.

This hypothesis is derived directly from the theoretical framework (§2.2.2): if income,
Education and poverty are the determinants of technological access identified in a way
convergent by international literature (Chinn & Fairlie, 2007; Cruz-Jesus et al., 2016),
regional (ECLAC, 2018, 2025b) and national (Botello-Peñaloza, 2015), then an association
Analogous situation should also be observed in the aggregate series of Ecuador during the period of
study.

- **Research hypothesis (Hi):** Socioeconomic factors are associated
  significantly with access to technological resources in Ecuador; in particular,
  higher levels of GDP per capita and public spending on education, and lower levels of
  poverty, are associated with greater access to the internet.
- **Null hypothesis (H0):** There is no statistically significant association between the
  socioeconomic factors and access to technological resources.

> The contrast is carried out in §4.3 using the correlation matrix (Pearson and Spearman)
> and the OLS multiple regression model that estimates the joint effect of GDP per capita, the
> poverty and spending on education on Internet use (significance *p* < 0.05;
> also reports the VIF of each predictor, §2.2.3). Rejecting H0 would support Hi, but not
> would demonstrate causality: statistical association does not imply causality, and the findings
> are always interpreted with that caution (§2.2.3, §3.7).

## 1.6 Delimitation

- **Temporary:** World Bank 2000–2024/2025; INEC ICT 2014–2025 (without data 2021, for the
  methodological change of the survey during the COVID-19 pandemic); INEC employment and
  poverty 2007–2025/2026. The study does not project beyond 2030 nor does it go back before
  year 2000, limits that correspond to the range effectively covered by the sources
  officers available.
- **Spatial:** Ecuador (national, with urban/rural disaggregation and by province where
  microdata allows it). Comparisons with other countries beyond
  the regional context figures already published by ECLAC and the World Bank (§2.1.2);
  The study does not collect primary data in other countries.
- **Content:** access and use of ICT and its relationship with socioeconomic factors
  (poverty, employment, income, education) and context (GDP, urbanization). are excluded
  aspects of quality of service (speed, latency), cybersecurity and consumption of
  contents, not because they are unimportant, but because INEC and the World Bank do not
  they publish comparable historical series on them for the study period; address them
  would require a primary source (own survey) outside the scope of this work. Neither
  second and third level gaps are addressed—skills and outcomes of use
  (§2.2.1)—beyond mentioning them as an interpretative limitation, given that the data
  available official data fundamentally measure the first level (access).

## 1.7 Variables

- **Independent variables (socioeconomic factors):** income poverty, poverty
  extreme, adequate employment, underemployment, unemployment, per capita income, GDP per capita,
  public spending on education, level of instruction.
- **Dependent variables (access to technological resources):** households with access to
  internet, people who use the internet, possession of cell phones and smartphones, illiteracy
  digital, home technological equipment, mobile and broadband subscriptions.
- **Disaggregation variables:** area (urban/rural), income quintile, sex, ethnicity,
  province.

> Detailed operationalization (variable → dimension → indicator → operational definition)
> is in `data/metadata/dictionary_variables.md` and is summarized in Chapter III.
