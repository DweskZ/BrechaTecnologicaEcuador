# Consolidated thesis document

# Preliminary pages

## Front page

<div align="center">

**ELOY ALFARO LAY UNIVERSITY OF MANABÍ**

FACULTY OF LIFE SCIENCES AND TECHNOLOGIES
SOFTWARE ENGINEERING CAREER

---

**ANALYTICS OF DATA ON SOCIOECONOMIC FACTORS AND THEIR IMPACT ON ACCESS TO TECHNOLOGICAL RESOURCES IN ECUADOR**

Curriculum Integration Work — Integrative Project
prior to obtaining the title of Software Engineer

**Authors:**
Luis Emilio Figueroa Arteaga
Carlos Chile Silva

**Tutor:** To be confirmed

Manta — Ecuador
2026

</div>

---

## Certification of the degree work director

As a tutor teacher of the Faculty of Life Sciences and Technologies of the
"Eloy Alfaro" Secular University of Manabí, I CERTIFY: having directed and reviewed the work of
degree under the authorship of the students **Luis Emilio Figueroa Arteaga** and **Carlos Chile
Silva**, legally enrolled in the Software career, academic period 2025-2026, under the
Integrative Project degree option, whose topic is "*Data analysis on factors
socioeconomic conditions and their impact on access to technological resources in Ecuador*". The present
research has been developed in accordance with the academic requirements demanded by the
Academic Regime Regulations, meeting sufficient merits to be submitted to the
evaluation of the titling court.

Manta, ____ of ____________ 2026.

I certify it,

Eng. ____________________ — Teacher Tutor *(to be confirmed)*

## Support court

Degree work in the Integrative Project modality, prior to obtaining the degree
**Software Engineer**. Examining board that declares the work APPROVED:

- President of the court: ____________________
- Member of the court: ____________________
- Member of the court: ____________________

Manta, ____ of ____________ 2026.

## Express declaration of authorship

We, **Luis Emilio Figueroa Arteaga** (C.I.: __________) and **Carlos Chile Silva**
(C.I.: __________), students of the "Eloy Alfaro" Secular University of Manabí, Faculty of
Life Sciences and Technologies, Software career, we freely and voluntarily declare that
the degree work "*Data analysis on socioeconomic factors and their impact on the
access to technological resources in Ecuador*" is our exclusive responsibility, except
those parts that are duly cited.

## Dedication

*(Dedication text to be incorporated by the authors.)*

## Gratitude

*(Text of thanks to be incorporated by the authors.)*

## General index

> [It is generated automatically when compiling the final document.]

## Table index

> The page number is assigned when consolidating the final document.

- Table 1. Trend metrics of the main ICT and context indicators (§4.1).
- Table 2. Technological access by income quintile (§4.2.1).
- Table 3. Technological access by ethnic self-identification (§4.2.3).
- Table 4. Internet access at home by province: extreme provinces (§4.2.5).
- Table 5. Provincial ENEMDU-TIC estimates versus the 2022 Census (§4.2.6).
- Table 7. Correlation between Internet use and socioeconomic factors (§4.3.1).
- Table 8. Coefficients of the multiple regression model (§4.3.2).
- Table 9. Robustness of the multiple regression model of internet use (§4.3.2).
- Table 10. Projection of access indicators to the year 2030 (§4.4.1).
- Table 11. Own projection of GDP per capita compared to the IMF's World Economic Outlook (§4.4.3).
- Table 12. Comparison of Internet use projection models (§4.4.4).
- Table 13. Performance of the classification models on the test partition (§4.5.1).
- Table 14. Main determinants of home Internet access according to both models (§4.5.2).
- Table 15. Probability of internet access predicted by the model for contrasting household profiles (§4.5.2).
- Table 16. Territorial profiles of digital divide identified by K-means (§4.6).
- Table 17. Cost of an AI subscription as a proportion of per capita income by quintile (§4.7).
- Table 18. Ecuador's position relative to its Andean neighbours in AI diffusion and readiness (§4.7).
- Table 19. Fairlie decomposition of the household internet access gap, 2022–2025 (§4.8).
- Table 20. Policy targeting strategy according to the territorial profile (Recommendations).

## Index of figures

> The page number is assigned when consolidating the final document.

- Figure 1. Evolution of Internet access and use with the urban-rural divide (§4.1).
- Figure 2. Digital divide by province and regional comparison (§4.2).
- Figure 4. Projection of internet access to 2030 with scenario band (§4.4).
- Figure 5. Projection of internet use to 2030: comparison of models (§4.4.4).
- Figure 6. ROC curve of the home internet access model (§4.5).
- Figure 7. Socioeconomic determinants of home Internet access according to both models (§4.5).
- Figure 8. Map of the territorial profiles of the digital divide identified by K-means (§4.6).
- Figure 9. Decomposition of the household internet access gap by variable group (§4.8).

---

## List of abbreviations and acronyms

| Acronym | Meaning |
|-------|-------------|
| API | Application Programming Interface (*Application Programming Interface*) |
| AUC | Area Under the ROC Curve (*Area Under the Curve*) |
| BM | World Bank |
| CAGR | Compound Annual Growth Rate (*Compound Annual Growth Rate*) |
| ECLAC | Economic Commission for Latin America and the Caribbean |
| ENEMDU | National Survey of Employment, Unemployment and Underemployment |
| IMF | International Monetary Fund |
| IC | Confidence Interval |
| INEC | National Institute of Statistics and Censuses |
| MAE | Mean Absolute Error (*Mean Absolute Error*) |
| MAPE | Mean Absolute Percentage Error (*Mean Absolute Percentage Error*) |
| ML | Automatic Learning (*Machine Learning*) |
| OE | Specific Objective |
| OLS | Ordinary Least Squares (*Ordinary Least Squares*) |
| OR | Odds Ratio (*Odds Ratio*) |
| GDP | Gross Domestic Product |
| pp | Percentage points |
| Q1/Q5 | First/fifth income quintile (poorest/richest) |
| R² | Determination coefficient |
| RF | Random Forest (*Random Forest*) |
| ROC | Receiver Operating Characteristic (*Receiver Operating Characteristic*) |
| ICT | Information and Communication Technologies |
| ITU | International Telecommunications Union |
| VIF | Variance Inflation Factor (*Variance Inflation Factor*) |
| WCAG | Web Content Accessibility Guidelines (*Web Content Accessibility Guidelines*) |

---

## Summary

The digital divide constitutes a technological manifestation of inequalities
socioeconomic and a determinant of development. In Ecuador, the information necessary to
analyzing the relationship between socioeconomic conditions and technological access is found
dispersed in heterogeneous official sources, which makes its integrated study difficult. The present
work aimed to analyze the influence of socioeconomic factors on access
to technological resources in Ecuador through data analytics techniques applied to
sources from INEC and the World Bank. A quantitative scoping approach was adopted
descriptive, correlational and prospective, with longitudinal non-experimental design (2000–2025),
integrating secondary data into a reproducible system and applying trend analysis,
correlation, multiple linear regression, projection models validated by backtesting and
machine learning techniques (supervised classification on 34,766 households in the
ENEMDU-TIC microdata 2022–2025 and K-means clustering of the 24 provinces). The
Results show that household internet access grew from 32.4% (2014) to 71.3%
(2025) and individual use from 45.6% to 80.1%, although pronounced inequalities persist: a
urban-rural gap of 17.9 percentage points, a gap by income quintile of 33.5
points and a territorial gap of 30.9 points between the most and least connected province with a stable estimate (Azuay and Napo; a point estimate that includes Pastaza reaches 66.0 points but rests on a single census sector holding 61.6 % of its expansion weight). The
Internet use is very strongly associated with GDP per capita (r = 0.93) and negatively associated with
poverty (r = −0.71); the multiple regression model was significant (R² = 0.86;
p < 0.001), so the null hypothesis was rejected. At the household level, the variables
Socioeconomic variables alone predict Internet access with an AUC close to 0.80, with the
per capita income, the education of the head of the household and the composition of the household as
main determinants, and the territorial grouping identifies two consolidated provincial profiles of the digital divide and one atypical case (Pastaza) that depends on an unstable estimate; own projections are consistent with the IMF forecast and
with the ITU 2030 connectivity goals. It is concluded that the socioeconomic factors
—especially income, education and territory— are significantly associated with the
technological access, and that closing the urban-rural gap requires focused policies,
since it would not occur by the mere continuation of current trends.

**Keywords:** digital divide, socioeconomic factors, internet access,
data analytics, machine learning, Ecuador.

---

## Abstract

The digital divide is associated with socioeconomic inequalities, but in Ecuador the data needed to study it are scattered across heterogeneous official sources. This work analyzed the relationship between socioeconomic factors and access to technological resources using data analytics applied to INEC and World Bank sources. A quantitative approach with descriptive, correlational, and prospective scope and a non-experimental longitudinal design (2000–2025) was adopted, integrating secondary data into a reproducible system and applying trend analysis, regression, forecasts validated through backtesting, supervised classification on 34,766 households from the 2022–2025 ENEMDU-ICT microdata, K-means grouping of provinces (two consolidated profiles and one outlier), and a Fairlie decomposition. Household internet access grew from 32.4 % (2014) to 71.3 % (2025), with gaps of 17.9 percentage points between urban and rural areas, 33.5 between income quintiles, and 30.9 between the extreme provinces with a stable estimate, whose level is plausible against the 2022 Census. The aggregate association of internet use with GDP per capita (r = 0.93) allows rejecting the null hypothesis only in levels: it does not hold after controlling for a trend or in first differences. At the household level, socioeconomic variables discriminate access with an AUC close to 0.80. The decomposition indicates that the gap between the extreme quintiles is almost entirely associated (98 %) with observed household characteristics, partly mechanically, whereas about 40 % of the urban-rural gap (9.9 points; 95 % CI: 7.4–12.4) remains unexplained, which is compatible with, but does not demonstrate, territorial supply factors. Projections place household access in 2030 between 89.0 % and 94.5 %, below the ITU 95 % threshold, and the urban-rural gap would not close through the mere continuation of the trend. The results describe associations, not causal effects.

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie decomposition, Ecuador.

# Introduction

The digital transformation has placed information and communication technologies
(ICT) at the center of contemporary socioeconomic development. Internet access stopped
be an accessory service to become a condition of full participation in the
education, work, financial services and public life. In this scenario, the
inequality in the access, use and appropriation of ICTs—known as the digital divide—
has been consolidated as a determinant of development and an amplifier of inequalities
pre-existing socioeconomic conditions (Hilbert, 2011; Norris, 2001). Far from closing so
automatic with the expansion of connectivity, the digital divide tends to reproduce, in the
technological plane, the divisions of income, education and territory (van Dijk, 2020). The
International evidence is convergent on this point: from the pioneering studies that
compared countries (Norris, 2001; Chinn & Fairlie, 2007) to more panel analyzes
recent (Močnik & Širec, 2010; Vicente & López, 2011; Cruz-Jesus et al., 2016), income,
education and geographic location systematically appear as the determinants of
greater weight, which suggests that the digital divide is not an autonomous technological phenomenon, but
the expression, on the digital level, of already existing socioeconomic inequalities.

Latin America and the Caribbean do not escape this pattern. The Economic Commission for America
Latin America and the Caribbean (ECLAC, 2025b) documents that, despite the sustained growth of access in
region, access gaps persist by income and geographic area greater than 30
percentage points, in addition to a marked lag in digital skills—Ecuador figures
among the countries in the region with the lowest penetration of basic skills. This frame
regional is relevant because it places the Ecuadorian case within a structural problem
shared, and not as an isolated particularity of the country.

In Ecuador, access to technological resources has grown steadily but unevenly.
By 2025, 71.3% of households had internet access and 80.1% of people
used it (INEC, 2025), figures that represent historical maximums compared to the 45.6% use of
internet registered just a decade earlier, in 2014. However, this national average coexists
with pronounced inequalities: in the same year, the access of urban households (76.6%)
was almost 18 percentage points higher than that of rural households (58.7%), and they persist
considerable distances depending on income level, ethnicity and province of
residence —this last disaggregation reveals differences that, between the best and worst province
connected, far exceed the national urban-rural average. The digital divide
Ecuador is, therefore, as real as its progress: the country has managed to expand access to
notable way in a decade, but that aggregate progress coexists with a geography of
inequality that a national figure, alone, does not allow us to see.

The study of this inequality also faces an information obstacle. The data
necessary to analyze the relationship between socioeconomic conditions and access
technology are dispersed in multiple institutional sources—mainly the
National Institute of Statistics and Censuses (INEC) and the World Bank—, in formats
heterogeneous that hinder their integration and the effective correlation between social variables and
technological. INEC publishes its technology, employment and poverty indicators in tables
independent, with different periodicities from each other, while the World Bank offers
internationally comparable series but with one or two years behind the source
national. This fragmentation prevents us from answering, with integrated evidence, to what extent the
Socioeconomic factors are associated with access to ICT in the country, and explain why good
Some of the available Ecuadorian literature is limited to one year, one source, or one sector.
specific (§2.1.3), without offering a longitudinal and integrated look at the digital divide.

The present work addresses this gap through a data analytics approach applied to
official sources. Its general objective is to analyze the influence of the factors
socioeconomics in access to technological resources in Ecuador, integrating data from INEC
and the World Bank in a reproducible system that allows characterizing the digital divide in
four dimensions: its historical evolution (past), its current state and its social disaggregation
and territorial (present), its statistical relationship with socioeconomic factors (dimension
explanatory) and its future projection (prospective dimension). In this way, the study not only
describes the gap, but explains and projects it, also offering an instrument
analytics—an application programming interface (API) and an interactive dashboard with six
viewing pages—for exploration by researchers, students, and
decision makers. This design decision is consistent with the institutional context of the
degree work at the Eloy Alfaro Lay University of Manabí (ULEAM): in the collection
of Systems Engineering from the institutional repository, work oriented towards
solve a specific problem using a technological artifact, including those presented under
the integrative project modality, so in this research the dashboard is assumed
as an instrument to support empirical argumentation and not as an autonomous end in itself
(Secular University "Eloy Alfaro" of Manabí, s. f.).

The relevance of this work is, at the same time, theoretical, practical and social. In theory, it allows
contrast whether the determinants of the digital divide identified by the literature
International and regional are supported by the Ecuadorian historical trajectory (§1.4). In what
practical, delivers a reproducible system and a reusable analytical instrument, rather than
a static diagnosis that becomes outdated as soon as new data is published. In the social,
precisely identifies which groups—by area, income quintile, sex, ethnicity and province—
are more digitally excluded, a direct input for the Digital Transformation Agenda
of Ecuador 2022-2025 (§2.3), whose infrastructure and digital inclusion axes depend on
a focused diagnosis to allocate resources effectively.

This work is organized into six chapters. Chapter I raises the problem—with its
macro, meso and micro analysis, the research question, the objectives, the justification,
the expected impacts, hypothesis and delimitation of the study; Chapter II develops the
theoretical framework, reviewing the international, regional and national background, the bases
theoretical and legal and public policy framework that support the research; Chapter III
—research framework—describes the methodological design, with the approach, design, population and
sample, and the collection and analysis techniques used; Chapter IV presents the analysis
and the results organized according to the four specific objectives; Chapter V—framework
propositional—prepares the technological proposal of the integrative project (the analytics system),
describing its resources, its development stages and its functional validation; and Chapter VI
discusses the findings in light of the theoretical framework and acknowledges the limitations of the study.
Finally, the conclusions and recommendations, the bibliographic references and the
annexes documenting sources, data processing, and system architecture
developed.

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

# Chapter II — Theoretical framework

This chapter establishes the conceptual basis of the study. Background is checked first.
—international, regional and national— that have addressed the relationship between the factors
socioeconomics and the digital divide (§2.1); Then the theoretical bases are developed that
they define the phenomenon, its determinants and the analytical techniques used (§2.2); and,
Finally, the study is situated in the relevant conceptual and public policy framework.
(§23). The purpose is not to juxtapose quotes, but to build an argument: the digital divide
It is a technological manifestation of structural socioeconomic inequalities and, therefore,
Therefore, its analysis requires integrating social and technological data over time.

The background check covers three scales—international, regional and national—because each
one provides a different type of evidence: international studies (§2.1.1) establish, with
large samples of countries, what factors explain the gap in general; regional studies
(§2.1.2) place Latin America and Ecuador within a shared pattern of inequality due to
income and geographic area; and national studies (§2.1.3) show how this pattern is expressed
in Ecuadorian microdata, although in a fragmented way by year, sector or methodology. The bases
theoretical approaches (§2.2) translate that evidence into an operational conceptual apparatus—gap levels,
determinants, analytical techniques and indicators—which Chapter III takes up to design the
methodology and Chapter IV to interpret the results. The public policy framework (§2.3),
Finally, it is not a protocol addition: it sets the regulatory standard (universal access) compared to the
which is evaluated, in the conclusions, if the trajectory observed in Ecuador is approaching or moving away
of that standard.

## 2.1 Background / State of the art

### 2.1.1 International background

The systematic study of the digital divide was consolidated in the early 2000s.
Norris (2001), in a comparative analysis of 179 countries, distinguished three dimensions of
inequality associated with the internet: a *global gap* between industrialized societies and in
development, a *social gap* between rich and poor within each country, and a *gap
democratic* between those who do or do not use online resources to participate in life
public. This typology was decisive because it transferred the problem from a reading
purely technological towards a socioeconomic and political reading, and because he anticipated that
Mere expansion of connectivity would not by itself eliminate inequalities.

That intuition was formalized by van Dijk (2020), whose *Theory of Resources and
Appropriation* (Resources and Appropriation Theory) models access as a sequential process
of four phases—motivation, material or physical access, digital skills and use—in the
that inequalities of personal and positional resources translate into inequalities of
technological appropriation. This is where the distinction, now standard, between levels of
gap: the *first level* (material access to devices and connection), the *second level*
(differentiated skills and uses) and a *third level* (results or benefits derived from the
use). Hargittai (2002) provided early empirical evidence of the second level by demonstrating,
through search tasks assigned to a sample of users, which among those who already have
access, substantial differences in ability associated with age and
experience; That is, equalizing access does not equal the ability to take advantage of it.

At the level of quantitative determinants, the reference study is that of Chinn and
Fairlie (2007), who analyzed a panel of 161 countries (1999–2001) to identify the
factors that explain the disparities in computer and internet penetration.
They found that the global digital divide is *mainly explained—although not
exclusively—by differences in per capita income*, followed by human capital
(schooling and literacy), telecommunications infrastructure and quality
regulatory. Its policy conclusion—that public investment in human capital and
infrastructure can mitigate the gap—is directly relevant to the Ecuadorian case
and guides the selection of explanatory variables of the present research (GDP per
capita, poverty, education, urbanization). Hilbert (2011), for his part, systematized the
multiple definitions of the digital divide and stressed the importance of precisely defining
what is measured before proposing policies; This study takes up that warning by operationalizing
each indicator (§2.2.4). Finally, the International Telecommunications Union (ITU, 2023)
provides the measurement framework and global figures that allow comparing the position of each
country.

Later studies refined this explanatory line with larger samples and techniques.
complementary, tracing a pertinent methodological progression for the design of the present
study. Močnik and Širec (2010), using factor analysis and regression on cross-country data, examined the determinants of internet use controlling for income level and found that ICT infrastructure and people's capabilities had the strongest positive effect, followed by income distribution, investment and international trade, with effects that differ by income group; the finding complements the evidence of Chinn and Fairlie (2007) by showing that, besides income, infrastructure and population capabilities condition internet use. On one level
For finer analysis, Vicente and López (2011) evaluated the digital divide between the regions of
the 27 countries of the European Union and found that, although the regional gap largely reflects
As income inequality was measured, the urban-rural difference was less decisive than
usually assumed, while institutional and cultural factors explained a part
relevant variance; This result qualifies the simplified reading of "more city, more
access" and anticipates the need to examine the Ecuadorian territorial gap without assuming
automatically that rurality explains everything (§4.2.5). For their part, Cruz-Jesus et al. (2016) analyzed digital divides among and within the European Union member states (EU-28) according to the population's educational level and concluded that even the most digitally advanced countries show internal gaps that aggregate figures tend to hide; this reaffirms the relevance of education as an explanatory variable (§2.2.2) and justifies examining the Ecuadorian territorial gap in a disaggregated way, as done in Chapter IV. Together, these three studies illustrate a methodological shift—from cross-country comparison to the examination of inequalities within countries and, from this, to subnational disaggregation—which the present work also follows by combining the
aggregate historical analysis (§4.1), the disaggregation by quintile, ethnicity and province (§4.2) and the
explanatory modeling (§4.3).

### 2.1.2 Regional background (Latin America and the Caribbean)

In Latin America, the Economic Commission for Latin America and the Caribbean (ECLAC) has
sustainedly documented that the digital divide is an expression of inequalities
structural socioeconomic conditions of the region. In its report on the state of broadband,
ECLAC (2018) reported that marked differences persist in internet access depending on the
geographical location and income level: in the country with the largest urban-rural gap,
penetration difference reached 40 percentage points, with a regional average of
27 points, while the gaps between the richest and poorest quintile reached up to
20 percentage points in some countries. Subsequent reports (ECLAC, 2025b) confirm that,
Despite the growth in access, the region maintains quality lags—the speed of
mobile broadband is below the world average—and digital skills,
where Ecuador is among the countries in the region with the lowest skills penetration
basics (24%, compared to a regional average of 45% and Korea with 81%); Furthermore, the
Access gaps by income level and geographic area exceed 30 points
percentages, partly because high connection costs particularly limit the
access for lower-income households and the most remote areas. This literature
regional is relevant because it offers a standard of comparison—gaps by area and income—
against which to contrast the Ecuadorian findings (§4.2) and because it frames the lag of the
Ecuador compared to its peers (§4.2.6).

Two elements of this regional diagnosis directly guide the design of this study.
First, ECLAC insists that the gap in *quality* (speed and stability of the connection) and
the *skills* gap can persist even when the *access* gap closes; by
This, although the data available for Ecuador allow the first level to be accurately measured.
(accession, §2.2.1), the findings of this study should be read as a necessary condition, but not
sufficient, for the full closure of the digital divide, a nuance that is explicitly taken up in the
limitations of the discussion (Chapter VI). Second, the fact that ECLAC itself places Ecuador
below the regional average in digital skills, despite the fact that—as shown in the
Chapter IV—Internet access has grown steadily, suggests that the country could be
traveling faster through the first level of gap than through the second; this hypothesis of
decoupling between access and skills cannot be contrasted with the data available here, but it is
identified as a line of future research in the recommendations.

### 2.1.3 National background (Ecuador)

In Ecuador, empirical evidence on the determinants of internet access, although
less abundant, it is convergent. Botello-Peñaloza (2015), using INEC microdata
and a logit model on the probability that a household uses the Internet, found that income and
The educational level of individuals exerts the greatest positive influences on the use
of the internet, along with significant gender gaps and a clear disadvantage in rural areas
attributable to lack of infrastructure; Their model explained about 42% of the
variance. This background is central to the present study because it confirms, at the level of
microdata and for one year (2013), the direction of the associations examined here at the level
aggregate and longitudinal.

From a more recent and qualitative perspective, Montalbán Román (2025), in an essay
academic from the Eloy Alfaro Lay University of Manabí, argues that the gap
Digital technology perpetuates educational and economic inequality, affecting the most intensely
vulnerable communities, and points to the COVID-19 pandemic as a catalyst for the problem and,
at the same time, as an impulse to reduce it. At the level of policy and diagnosis
institutional, the World Bank (2024) prepared a diagnosis of the digital economy of the
Ecuador that identifies infrastructure and skills gaps as obstacles to
the development.

More recent research deepens the diagnosis from specific sectors. In the
educational field, Muñoz Olvera et al. (2024) analyzed, using a mixed cutting design
transversal applied in 360 Ecuadorian secondary education institutions, access and use
of technological resources, and documented significant differences between public institutions
and private and between urban and rural areas, along with gaps in teacher training and
curricular integration of technology; Their findings are consistent with the gap
urban-rural that this study quantifies at the national and provincial scale (§4.2). In the area of
electronic government, Veintimilla Rojas (2025), in a degree project at the University
Particular Technique of Loja, examined the relationship between the government's development index
electronic and the technological gap in Ecuador with a decade of official data, and concluded
that technological exclusion is more pronounced in rural areas, which reinforces the
need for digital literacy to improve the citizen-State relationship. Both studies
However, they concentrate on one sector—education or e-government—without integrating the
broad set of socioeconomic factors (poverty, employment, GDP per capita) that are discussed here
contrasts with access to ICT in an aggregate and longitudinal manner. Together, the
reviewed national records agree on the diagnosis, but are mostly based on
a single year, in a single source, in a qualitative approach or in a specific sector.

From the institutional perspective in which this research is part, it is worth adding that
ULEAM itself publishes in its repository a specific collection of Systems Engineering with
174 jobs available, in which applied developments predominate—web systems, applications
mobile, automation, IoT and access control—and where even registered jobs appear
as a modality of integrative project (Universidad Laica "Eloy Alfaro" de Manabí, s. f.). This
institutional pattern is relevant to delimit the scope of this thesis: the contribution
Technological performance is not evaluated by the number of screens in the system, but by the capacity of the
artifact built to support, with traceability and reproducible evidence, the analysis of the
research problem. In that sense, the dashboard developed here is justified as
analytical instrument subordinated to the central objective—explain the Ecuadorian digital divide to
based on socioeconomic factors—and not as a software product unrelated to the question
scientific.

**Synthesis of the gap.** The reviewed literature solidly establishes *what* factors are
associate with the digital divide (income, education, area, ethnicity, infrastructure) and *that* the
gap is an expression of structural inequalities. However, in the Ecuadorian case
Four gaps persist: (1) the studies tend to be cross-sectional—one year—and do not integrate the
historical trajectory with the current situation and its projection; (2) information
socioeconomic and technological remains dispersed between INEC and the World Bank, in formats
heterogeneous that make their correlation difficult; (3) the fine territorial disaggregation (for
province, with expansion factors) is rarely exploited; and (4) the Ecuadorian studies
available tend to focus on a single sector (education, e-government) rather than
integrate the set of socioeconomic determinants with ICT access in an aggregate manner. The
This study addresses these gaps by integrating official sources into a reproducible and
analyzing the digital divide in its historical, current, explanatory and prospective dimensions.

A directly comparable antecedent is that of Cervantes Díaz and Morales Caluña (2026), who analyzed ICT access and use in Ecuador with the same source as this thesis —the 2025 ENEMDU ICT module— through descriptive statistics, association tests and multiple correspondence analysis; their household access figures (71.3% nationally, 76.6% urban, 58.7% rural) coincide with those reported here. Their analysis does not include income, which the authors acknowledge as a limitation, nor ethnic self-identification or province, and it does not decompose the gap, so this thesis complements it with household-level models (§4.5) and the decomposition of §4.8. For their part, Katz et al. (2024) studied the impact of digital connectivity on female-headed households and on Indigenous or Afro-descendant people in Ecuador and reported that digital technologies raise those groups' incomes, although their long-term impact differs from that of other groups.

## 2.2 Theoretical bases

### 2.2.1 Digital divide: definitions and levels

The **digital divide** is defined, in this research, as inequality in access,
use and appropriation of information and communication technologies (ICT) among
different social groups and territories (Hilbert, 2011; van Dijk, 2020). Far from being a
binary concept—having or not having a connection—is a multidimensional phenomenon. Following
van Dijk (2020), three levels are distinguished: the **first level** or material access gap,
referring to the availability of devices and internet connection; the **second level** or
use and skills gap, which distinguishes between those who, having access, possess or do not have the
skills to take advantage of it (Hargittai, 2002); and the **third level** or gap
results, relative to the social and economic benefits that are actually obtained from the
use. The systematic review by Scheerder et al. (2017) confirms that these last two levels
—skills and results— are determined, in turn, by the same factors
socioeconomic factors (income, education and age) that explain the first level, so that the
Inequalities of access tend to extend into inequalities of use and exploitation. This research focuses on the **first level** (home access and use of
people), as it is directly measurable with the official data available, without ignoring
that closing access does not guarantee closing skills and outcomes gaps—a
recurring warning in Norris (2001) and van Dijk (2020) that is taken up in the discussion. It suits
also avoid a purely geographical reading of the first level: Vicente and López (2011)
showed that, along with urban or rural location, institutional factors and income
explain a substantial part of the regional gap, so in Chapter IV the gap
Ecuadorian territory (§4.2.5) is always interpreted in conjunction with income and poverty, and
not as an autonomous effect of rurality.

### 2.2.2 Socioeconomic determinants of access to ICT

The literature converges on a set of socioeconomic determinants of technological access,
which in this study constitute the independent variables:

- **Income and level of economic development.** Per capita income is the determinant
  individual with the greatest weight in explaining the digital divide between countries (Chinn &
  Fairlie, 2007) and between households (Botello-Peñaloza, 2015), since it conditions
  the ability to acquire devices and contract services. It is approximated by GDP
  per capita.
- **Poverty.** As the inverse of income, higher levels of poverty restrict access;
  ECLAC (2018) documents that the unconnected population is concentrated in the most
  low. Unlike GDP per capita, which captures the aggregate level of economic development, the
  Income poverty incidence directly captures the proportion of households that do not reach
  the basic consumption threshold, so both variables are included in a complementary way—not
  substitute—in the explanatory model of Chapter IV (§4.3.2): the first approximates the capacity
  aggregate of the country and the second, the vulnerability of its poorest households.
- **Education and human capital.** Schooling and literacy are positively associated
  with the use of the Internet, both for the capacity of use and for the assessment of its usefulness
  (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015); This association is maintained over time, although
  tends to attenuate as access becomes more widespread (Cruz-Jesus et al., 2016).
- **Employment.** Job insertion conditions disposable income and functional need
  connectivity; Its effect is less direct and is included as a context variable. a job
  In addition, formal training usually requires digital skills and uses (email, online banking).
  online, remote work platforms) that reinforce the appropriation of ICT beyond the
  simple availability of income, so the adequate employment rate is incorporated into the
  correlation matrix (§4.3.1) as a context variable, without treating it as a determinant
  main.
- **Urbanization.** Urban concentration makes the deployment of infrastructure cheaper and, therefore,
  Therefore, it is associated with greater access, which explains the persistent urban-rural gap
  (Norris, 2001; ECLAC, 2018), although this association is not purely geographical: factors
  institutional and regional income also contribute to explaining it (Vicente & López, 2011).

The hypothesis of the present investigation (§1.5) is derived directly from this framework: if the
Income, poverty and education determine access at the international and household levels,
An analogous association should be observed in the aggregate series for Ecuador.

### 2.2.3 Data analytics applied to socioeconomic data

The study adopts a **data analytics** approach, understood as the process of integrating,
process and model data to extract actionable knowledge. Five families of
techniques, each with methodological support:

- **Trend analysis** on time series: compound annual growth rate
  (CAGR) and linear regression over time (slope and coefficient of determination R²) for
  characterize the historical evolution (Hyndman & Athanasopoulos, 2021).
- **Correlation analysis** using the Pearson and Spearman coefficients, to measure the
  strength and direction of the association between variables without assuming causality.
- **Multiple linear regression** by ordinary least squares (OLS), to estimate the effect
  set of several factors on Internet access and test the hypothesis (Draper &
  Smith, 1998).
- **Projection models**: linear regression with prediction intervals and smoothing
  Holt exponential, suitable for short series with trend, validated by backtesting
  (Holt, 1957/2004; Hyndman & Athanasopoulos, 2021).
- **Machine learning** on microdata and territorial units:
  supervised classification and unsupervised clustering, detailed below by
  constitute the differential methodological contribution of the study.

These techniques allow us to address the four dimensions of the study—past, present,
relationship and future—in a manner consistent with specific objectives.

Within the fifth family, **supervised learning** addresses the problem of predicting a
response variable from a set of predictors, learning the relationship from the
data and evaluating it on observations not seen during training (James et al., 2021).
For binary responses—such as having or not having Internet access at home—the reference model
is **logistic regression**, which estimates the probability of the event using a function
logistics of a linear combination of the predictors; its coefficients, expressible as
*odds ratios*, quantify the direction and magnitude of the effect of each variable, which makes it
especially suitable for explanatory studies (Hosmer et al., 2013). It is, furthermore, the technique that
Botello-Peñaloza (2015) used Ecuadorian microdata from 2013, which allows a
direct comparison with the background (§2.1.3). As non-linear counterpoint, the
**random forest**, an ensemble method that aggregates the predictions of
multiple decision trees trained on data resamples and subsets
random variables, capable of capturing interactions and nonlinearities without specifying them
priori, and that provides a measure of the relative importance of each predictor (Breiman, 2001).
The joint use of both models has a precise logic: if the flexible method does not exceed
material form to the linear one, it can be concluded that the underlying relationship is essentially additive
and monotonous (James et al., 2021). Honest evaluation of these models requires separating a
test partition never seen during training and report metrics independent of the
classification threshold, such as the area under the ROC curve (AUC), along with the accuracy,
precision, sensitivity and F1 measure (James et al., 2021).

The **decomposition of gaps** answers a question different from prediction: how much of the difference in a rate between two groups corresponds to their members differing in observed characteristics (explained component) and how much persists when those characteristics are equalized (unexplained component). The Blinder (1973) and Oaxaca (1973) decomposition, formulated for continuous outcomes, was extended by Fairlie (2005) to binary outcomes through logit or probit models. Fairlie (2004) used it to study the digital divide between racial groups in the United States and found that education, income and occupation explain an important part of the differences in home computer and internet ownership; Galperin and Arcidiacono (2021) applied an analogous decomposition to the gender gap in internet use in Latin America and found that differences in employment are the largest single contributor. In this thesis the technique is used in §4.8 to contrast two gaps, the income gap (quintile 5 versus quintile 1) and the urban-rural gap. The unexplained component gathers unobserved factors, supply, prices and coefficient differences, so it does not identify causal effects (Fairlie, 2005).

**Unsupervised learning**, on the other hand, does not predict an answer but rather discovers
structure in the data. The **K-means** algorithm (MacQueen, 1967) partitions the observations
in *k* groups minimizing the distance of each observation to the centroid of its group, and is the
standard technique for constructing typologies from multiple quantitative traits—here,
provincial digital divide profiles. Since *k* must be fixed in advance, your choice is
validated with the **silhouette coefficient** (Rousseeuw, 1987), which measures, for each observation, whether
is closer to its own group than to the nearest neighboring group; the average silhouette
allows you to compare alternative partitions and choose the one with the best quality. Both families of
algorithms are implemented with the *scikit-learn* library (Pedregosa et al., 2011), standard
de facto machine learning in Python. The application of these techniques in Chapter IV
(§4.5 and §4.6) does not replace classical statistical analysis, but rather complements it: descends
from the national aggregate to the individual household (where the sample is three orders of magnitude larger and
aggregate multicollinearity dissolves) and from the one-dimensional provincial ranking to a
actionable multidimensional typology for public policy.

The responsible use of these techniques requires recognizing their assumptions and limits. The regression for
Ordinary least squares assumes linearity in the parameters, independence and homoscedasticity
of the residuals, and absence of severe multicollinearity between the explanatory variables (Draper &
Smith, 1998; Gujarati & Porter, 2009); given that income, poverty, and education tend to
move together in an aggregate national series, Chapter IV reports the inflation factor of the
variance (VIF) of each predictor to verify that the estimated coefficients are interpretable
individually (§4.3.2). A second limit, typical of series with a reduced number of
annual observations such as those used here (INEC: 9–12 points; World Bank: up to 26
points), is the lowest statistical power to detect small effects and the highest sensitivity of
the coefficients to outlier observations; Therefore, the results are always accompanied by the size
sample (*n*), the *p* value and, when applicable, the confidence interval, and avoid generalizing
beyond the observed period. Finally, and transversally to the entire chapter of
results, a statistically significant correlation or regression coefficient **not
implies causality**: the absence of an experimental or quasi-experimental design prevents ruling out
omitted variables or inverse relationships (for example, that greater Internet use increases its
time the income), so the text systematically uses expressions such as "is associated with" or
“matches” rather than causal relationships (Draper & Smith, 1998).

### 2.2.4 Indicators and their measurement

The validity of the results depends on the precise operational definition of each indicator
(Hilbert, 2011). The main ones are: **households with internet access** (percentage of households
with connection, INEC ENEMDU-TIC); **people who use the internet** (percentage of the population who
used the internet in the last twelve months); **digital illiteracy** (percentage of people who
they do not use an activated cell phone, computer or internet); **internet use at level
country** (World Bank IT.NET.USER.ZS indicator, based on ITU data); **poverty for
income** (incidence according to the INEC national line); and the Bank's contextual factors
World (GDP per capita, public spending on education, urbanization, mobile and subscription subscriptions)
broadband). The complete operationalization—variable, dimension, indicator, unit, and
source—is detailed in the variable dictionary (Annex A) and summarized in Chapter III.

The quality of these indicators depends, in turn, on the quality of the sample design that the
produces. The INEC indicators come from the National Survey of Employment, Unemployment and
Underemployment (ENEMDU), a probabilistic, stratified and cluster sampling with coverage
national urban and rural, whose results are expanded to the total population through factors of
expansion calculated by the institute itself (§3.3); ignore these factors—or, worse, add the
microdata without them—produces biased estimates, a risk that is explicitly documented in
the dictionary of variables (Annex A, §6.1) regarding the reconstruction of the provincial series
of internet access used in §4.2.5. The World Bank indicators, for their part, come from
of administrative records and internationally harmonized surveys (mainly from the
ITU and UNESCO), which allows comparison between countries but introduces publication delays
of up to two years against the national source—a limitation that is made explicit each time
Figures from both sources are compared in Chapter IV.

## 2.3 Conceptual, legal and public policy framework

Access to ICT is part of the Ecuadorian legal system within the right to
communication and access to information recognized in the Constitution of the Republic of
Ecuador (2008), which assigns the State a role in guaranteeing universal access to
information technologies. At the sectoral level, the leadership corresponds to the Ministry of
Telecommunications and the Information Society (MINTEL), which has promoted policies of
expansion of connectivity.

The highest legal instrument in the sector is the Organic Law of Telecommunications
(2015), published in the Official Registry Supplement No. 439 of February 18, 2015, whose
Article 1 establishes that its object is "to develop[...] the general telecommunications regime
and the radio spectrum as strategic sectors of the State", under the principles and
constitutionally established rights. In a manner directly relevant to the phenomenon
studied, the law and its application framework impose on service providers obligations of
**universal access and universal service**, and establish that the granting and renewal of the
enabling titles must consider "the needs for sustained development of the sector and the
State and universal access to information and communication technologies". These
provisions make closing the digital divide—particularly its first level, access
material (§2.2.1)—in a normative obligation and not just in an expected market result, which
which is especially relevant in the face of the persistent urban-rural divide documented in the
Chapter IV (§4.2.5): the law provides the legal basis for the recommendations of this
study (Conclusions Chapter) are directed at the extension of infrastructure in the least developed areas.
connected and not only to citizen awareness.

At the level of medium-term planning, MINTEL (2022) formulated the *Agenda of
Digital Transformation of Ecuador 2022-2025* (Agreement No. MINTEL-MINTEL-2022-0022), which organizes
sectoral public policy in seven axes: digital infrastructure, culture and digital inclusion,
digital economy, emerging technologies for sustainable development, digital government,
interoperability and data processing, and digital security and trust. Two of these axes are
connect directly with the variables of this study. The first, **infrastructure
digital**, it is proposed to expand access to high-capacity broadband networks in a way
affordable, with explicit emphasis on rural areas—the same first level of gap that is discussed here
measured as access of households and people (§2.2.1, §4.1, §4.2)—. The second, **culture and inclusion
digital**, seeks to incorporate digital skills into the formal educational system, promote
digital skills programs and reduce the gender gap in ICT, that is, the second
gap level (skills and uses) that van Dijk (2020) and Hargittai (2002) place as the
next frontier once material access is expanded. This public policy framework is
relevant because it makes closing the digital divide an explicit and measurable objective of the
Ecuadorian State—not only in a market phenomenon—and because it offers the normative horizon
against which the recommendations of this study are formulated (Conclusions Chapter): in the
extent to which the findings of Chapter IV show which provinces, quintiles or ethnic groups
concentrate the lag in access or skills, these findings allow prioritizing execution
territorial area of axes 1 and 2 of the Agenda.

The policy framework has also been updated: Ministerial Agreement MINTEL-MINTEL-2025-0005 issued the *Public Policy for Digital Transformation 2025-2030* (MINTEL, 2025), published in Official Registry Supplement No. 15 of April 8, 2025, which repeals the agreement of the 2022-2025 digital transformation policy (MINTEL-MINTEL-2022-0031). That policy updates or replaces the policy framework in force when the objectives of this study were formulated; the 2022-2025 Agenda is therefore cited as a background of sectoral planning, and the identification of lagging territories and groups in Chapter IV is proposed as an input for targeting any of its instruments.

## 2.4 Conclusions of the theoretical framework and preliminary development methodology

The preceding review allows us to establish four conclusions that guide the rest of the
research. First, the digital divide is not a strictly technological phenomenon, but rather the
expression, at the digital level, of structural socioeconomic inequalities—income,
education, territory and ethnicity— (Norris, 2001; Hilbert, 2011; van Dijk, 2020), which justifies
that the study explains it based on socioeconomic factors and not only infrastructure.
Second, among these factors, income appears convergently as the determinant of
greatest weight (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015), together with infrastructure and population capabilities (Močnik & Širec, 2010), followed by the
education and area of residence, which bases the selection of variables in the model
explanatory (§2.2.2, §4.3). Third, expanding access alone does not close the gap:
inequalities move towards the second and third levels—skills and results—
(Scheerder et al., 2017; van Dijk, 2020), so the access findings of this study are
They read as a necessary but not sufficient condition. Fourth, in the Ecuadorian case there remains a
integration gap —dispersed sources, absence of a longitudinal view and disaggregation
territorial fine (§2.1.3)—which the technological proposal of this thesis seeks to reduce.

From this last conclusion the technological environment and the development methodology are derived.
preliminary** that will be applied in the proposal (Chapter V). Since the problem is
*integration and reproducible analysis of data* —and not transactional management—, the environment
suitable is an analytics system composed of a processing and analysis service
statistics and a visualization interface, rather than an application with a database
transactional. As a preliminary development methodology, an iterative and **approach is foreseen.
incremental with prototypes** (Pressman & Maxim, 2015), in which each analytical dimension is
builds and validates separately, on a layered architecture that makes the logic of
analysis of framework and storage details (Martin, 2017). This forecast is realized
and justified in Chapter V.

---

> **Closure of coherence:** the theoretical bases of §2.2 define the variables and techniques that
> operationalizes Chapter III and produces the results of Chapter IV; the
> background of §2.1 are the reference with which these results are contrasted in the
> discussion (Chapter VI); and the conclusions of §2.4 anticipate the technological proposal of the
> Chapter V.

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
- **Robustness of the aggregate model:** because annual series share a trend, the contrast is accompanied by robustness checks (§4.3.2): the same model with the year as trend regressor, correlations and the model in first differences between consecutive years, influence diagnostics (Cook's distance and leverage) and estimation without the year 2000 (script `data/scripts/revision_reestimaciones.py`). Each correlation uses the years with simultaneous data for the pair, so its *n* varies and is reported in Table 7. ARIMA candidates have different differencing orders (*d* = 1 and *d* = 2), so their AIC values are not strictly comparable (Hyndman & Athanasopoulos, 2021); the final choice among methods rests on out-of-sample MAPE, and §4.4.1 includes a sensitivity test with *d* fixed by the KPSS test and with the 2021 gap declared.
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

# Chapter IV — Analysis and presentation of results

This chapter presents the results of the analysis of the socioeconomic factors and
its relationship with access to technological resources in Ecuador. The presentation follows the
order of the specific objectives: the historical evolution of access (§4.1), the
diagnosis of the current digital divide and its territorial and social disaggregation (§4.2), the
statistical relationship between socioeconomic factors and internet access with the
contrast of the hypothesis (§4.3) and the projection of the indicators with the estimate of the
gap closing horizon and its validation against external references (§4.4). two
Additional sections deepen these results using learning techniques
automatic: a predictive model of internet access at the household level, trained on
the microdata from the survey (§4.5, deepening of SO3), and a typology of profiles
territorial areas of digital divide constructed by unsupervised grouping of
provinces (§4.6, deepening of SO2). All figures come from tabulations and
INEC microdata (2025), World Bank indicators (2026) and ECLAC indicators (2025a), processed by the
system developed for this study; the derived calculations (growth rates,
correlations, regressions, projections and machine learning models) are of
own elaboration.

## 4.1 Historical evolution of technological access (SO1 — Past)

**Data source:** `GET /api/analysis/trends`; `inec_tic_series.csv`,
`world_bank_indicators.csv`.

### 4.1.1 Internet access trend

Internet access in Ecuador registered sustained growth during the period
2014–2025. The proportion of households with internet access went from 32.4% in 2014 to 71.3%
in 2025, an increase of 38.9 percentage points (hereinafter, pp) which is equivalent to a
compound annual growth rate (CAGR) of 7.4% (see Table 1). The adjustment of a
linear regression over time yields a slope of 3.80 pp per year with a coefficient
high determination rate (R² = 0.96; *p* < 0.001), indicating an increasing trend
strong and statistically significant. In parallel, the percentage of people who
use the internet grew from 45.6% to 80.1% in the same period (CAGR = 5.3%; slope =
3.06 pp/year; R² = 0.96; *p* < 0.001).

This growth is consistent with the World Bank series, according to which the percentage of
individuals who use the internet in Ecuador increased from 1.5% in 2000 to 77.2% in 2024
(CAGR = 18.0%), confirming that the massification of access is a structural phenomenon of
the last two decades and not a conjunctural rebound.

### 4.1.2 Trajectory of the urban-rural gap

The urban-rural gap in household internet access—measured as the difference in
percentage points between urban and rural areas—reduced from 25.8 pp in 2014 (40.4%
urban compared to 14.6% rural) to 17.9 pp in 2025 (76.6% compared to 58.7%). In the use of
Internet per person, the gap went from 21.0 pp (2014) to 16.8 pp (2025). However, this
reduction did not follow a linear trajectory: the household access gap widened
reaching 34.5 pp in 2019, it contracted abruptly during 2020 (27.0 pp) in the
context of the pandemic, and oscillated again before falling to its all-time low in 2025.
As a consequence, the linear fit of the gap series has a negative slope
(−0.45 pp/year) but a low and non-significant explanatory power (R² = 0.15; *p* = 0.236).
This result should be read with caution: although the current gap is the smallest of the period, its
reduction is not a statistically robust trend, but rather the result of a
recent jump whose persistence cannot be assumed (this point is taken up in §4.4.2).

### 4.1.3 Other ICT and context indicators

The rest of the technological indicators confirm the expansionary trajectory, with rhythms
unequal (see Table 1). Smartphone ownership was the most dynamic indicator
on the people side: it grew from 13.3% in 2014 to 59.3% in 2025 (CAGR = 14.6%; R² =
0.91), with its largest annual jump in 2016. Digital illiteracy —percentage of people
who do not use a cell phone, computer or internet—reduced from 14.4% to 2.1% in the
period (CAGR = −16.1%; R² = 0.86; *p* < 0.001), which shows massive incorporation
of the population to the basic use of ICT. At the infrastructure level, the
Mobile phone subscriptions went from 3.8 to 101.6 per 100 inhabitants between 2000 and
2024, and fixed broadband subscriptions from 0.02 to 17.2 per 100 inhabitants.

Compared to the year with the greatest change, Internet use by people registered its highest
annual increase in 2020 (+11.5 pp), coinciding with the confinement due to COVID-19 and the
forced transfer of educational and work activities to the digital environment. This pattern—a
adoption jump associated with the pandemic—is observed transversally in several
indicators and should be considered when interpreting the projections (§4.4).

> **Table 1.** *Trend metrics of the main ICT indicators (2014–2025) and
> context (World Bank, 2000–2024).*

| Indicator | Home | End | Change (pp) | CAGR (%) | Slope (pp/year) | R² | *p* |
|---|---|---|---|---|---|---|---|
| Households with internet access (%) | 32.4 (2014) | 71.3 (2025) | +38.9 | 7.4 | 3.80 | 0.96 | <0.001 |
| People who use the internet (%) | 45.6 (2014) | 80.1 (2025) | +34.5 | 5.3 | 3.06 | 0.96 | <0.001 |
| People with smartphone (%) | 13.3 (2014) | 59.3 (2025) | +46.0 | 14.6 | 3.92 | 0.91 | <0.001 |
| People with activated cell phones (%) | 53.9 (2014) | 61.9 (2025) | +8.0 | 1.3 | 0.60 | 0.66 | 0.002 |
| Digital illiteracy (%) | 14.4 (2014) | 2.1 (2025) | −12.3 | −16.1 | −0.85 | 0.86 | <0.001 |
| Mobile subscriptions (per 100 inhabitants) | 3.8 (2000) | 101.6 (2024) | +97.8 | 14.7 | 3.75 | 0.66 | <0.001 |
| Fixed broadband (per 100 inhabitants) | 0.02 (2001) | 17.2 (2024) | +17.2 | 34.1 | 0.84 | 0.95 | <0.001 |

*Note.* Own elaboration based on INEC (2025b) and World Bank (2026). The slope and the
R² come from a linear regression over time. The INEC ICT series does not have
data for 2021.

> **Figure 1.** *Evolution of Internet access and use in Ecuador, 2014–2025, with the
> urban-rural gap.* *Note. Own elaboration based on INEC (2025b).*

![Figure 1. Evolution of internet access and use in Ecuador, 2014-2025, with the urban-rural divide](figures/figure1_tendencia.png)

## 4.2 Diagnosis of the current digital divide (SO2 — Present)

**Data source:** `/api/analisis/gap-quintile`, `/gap-ethnicity`,
`/urban-rural-gap`, `/gap-profile`, `/analysis/province-gap`,
`/world-bank/regional-comparison`; `inec_tic_percentajes_2025.csv`,
`inec_tic_provincias.csv`, `inec_tic_uso_internet.csv`.

The diagnosis is made based on the most recent data (ENEMDU-TIC, July 2025). In 2025
71.3% of homes had internet access and 80.1% of people did.
used, values that, even though they are historical maximums, hide pronounced inequalities
depending on income level, area of residence, ethnic self-identification, level of
instruction and the province.

### 4.2.1 Gap by income quintile

Technological access increases consistently with household income level. In the
household internet access, the poorest quintile (Q1) recorded 50.8% compared to 84.3%
of the richest quintile (Q5), a gap of 33.5 pp and a ratio of 1.7 times (see Table 2). The
Inequality is even more marked in the technological equipment of the home (Q1 = 11.6%; Q5 = 57.8%;
ratio of 5.0 times) and in smartphone ownership (ratio of 2.1 times). The
Digital illiteracy shows the opposite pattern: it affects 7.4% of Q1 compared to 0.3% of
Q5. These results support the idea that the economic capacity of the household is associated
closely with the acquisition of devices and the contracting of security services
connectivity.

> **Table 2.** *Technological access by income quintile (July 2025).*

| Indicator | Q1 (poorest) | Q5 (richest) | Gap (pp) | Q5/Q1 ratio |
|---|---|---|---|---|
| Homes with technological equipment (%) | 11.6 | 57.8 | 46.2 | 4.98 |
| Households with internet access (%) | 50.8 | 84.3 | 33.5 | 1.66 |
| People who use the internet (%) | 65.5 | 86.5 | 21.0 | 1.32 |
| People with smartphone (%) | 36.2 | 77.5 | 41.3 | 2.14 |

*Note.* Own elaboration based on INEC (2025b).

### 4.2.2 Gap by geographic area

In 2025, a territorial gap persists between urban and rural areas: access to
Home internet was 76.6% in urban areas compared to 58.7% in rural areas
(17.9 pp difference), and internet use by people of 85.3% compared to 68.5%
(16.8 pp). Although these differences are the smallest of the period analyzed (§4.1.2),
keep the rural population at a clear disadvantage, which is consistent with the lower
density of connectivity infrastructure outside urban centers.

### 4.2.3 Gap by sex and ethnicity

Disaggregation by sex shows small and variable differences: in access
to home internet, households headed by men registered 73.2% compared to 67.8%
in those headed by women (5.4 pp); On the other hand, in the individual use of the Internet the
Women slightly outnumber men (82.1% compared to 78.0%). The gender gap, for
Therefore, it is not the main axis of digital exclusion in the country.

Disaggregation by ethnic self-identification reveals much more marked inequality
(see Table 3). In home internet access, the indigenous population recorded the
lowest value (46.1%), followed by the montubia (62.6%) and the Afro-Ecuadorian (64.2%),
compared to 75.0% of the mestizo population: a gap of 28.9 pp between the plus and minus group
connected. The same pattern is reproduced in the use of the Internet by people (indigenous 57.3%
compared to mestizo 83.6%) and, especially acutely, in digital illiteracy, which
It affects 10.0% of the indigenous population compared to 1.0% of the mestizo population.

> **Table 3.** *Technological access by ethnic self-identification (July 2025).*

| Indicator | Indigenous | Afro-Ecuadorian | Montubio | Mestizo |
|---|---|---|---|---|
| Households with internet access (%) | 46.1 | 64.2 | 62.6 | 75.0 |
| People who use the internet (%) | 57.3 | 82.4 | 73.8 | 83.6 |
| People with smartphone (%) | 37.9 | 57.3 | 61.3 | 62.4 |
| Digital illiteracy (%) | 10.0 | 2.9 | 3.7 | 1.0 |

*Note.* Own elaboration based on INEC (2025b).

### 4.2.4 Profile of the digitally excluded

The combination of the previous disaggregations allows us to characterize the group more
digital exclusion. The most pronounced axis of inequality is the level of education: in the
household internet access, the difference between households whose head has no education
(38.0%) and those with higher education (88.5%) reach 50.5 pp; in the individual use of
internet the educational gap reaches 61.3 pp (29.7% without instruction compared to 91.0% with
higher education). In this way, the profile of the digitally excluded in Ecuador corresponds
to people and households that **accumulate disadvantages**: residents in rural areas,
belonging to the lowest income quintile, indigenous self-identification and with low
instruction level. Digital exclusion is, therefore, not an isolated phenomenon, but rather the
technological expression of pre-existing structural socioeconomic inequalities.

### 4.2.5 Provincial dimension of the gap

The territorial analysis by province—built from the re-aggregation of the
ENEMDU-TIC microdata with expansion factor—reveals considerable spatial inequality
that the national or urban-rural reading does not capture. In 2025, internet access for households ranged between 86.3% in Azuay (the best connected province), followed by Pichincha (84.7%), and 55.4% in Napo, the province with the least access among those with a stable estimate, which yields a **territorial gap of 30.9 pp** between the most and least connected province (see Table 4). Pastaza records a lower value (20.3%), but its estimate is unstable under the criterion defined in §3.4: a single census sector concentrates 61.6% of the provincial expansion weight, above the 40% threshold. A point estimate that included Pastaza would yield a gap of 66.0 pp, a figure that is not adopted because it rests on that estimate. The Amazonian provinces concentrate the lowest values (Napo 55.4%; Morona Santiago 61.8%; Orellana 62.8%; and Pastaza, 20.3%, an unstable estimate).

Added to the inequality between provinces is a marked **internal** urban-rural inequality in
several of them. Pastaza presents the most extreme intraprovincial gap (urban area 71.9%
versus rural 15.6%; 56.3 pp, a figure affected by the same instability), followed by Chimborazo (39.2 pp) and Morona Santiago
(37.6 pp). This indicates that, in a large part of the country, the gap is concentrated in the areas
rural areas of the Amazonian provinces and the central highlands.

> **Table 4.** *Home internet access by province (2025): extreme provinces.*

| Province | Total (%) | Urban (%) | Rural (%) | U-R gap (pp) |
|---|---|---|---|---|
| Azuay | 86.3 | 91.0 | 79.5 | 11.5 |
| Pichincha | 84.7 | 85.7 | 76.5 | 9.2 |
| Succumb yourselves | 79.8 | 87.1 | 69.8 | 17.3 |
| … | | | | |
| Napo | 55.4 | 76.3 | 48.5 | 27.8 |
| Morona Santiago | 61.8 | 90.5 | 52.8 | 37.6 |
| Pastaza (unstable estimate) | 20.3 | 71.9 | 15.6 | 56.3 |
| **National average** | **71.3** | **76.6** | **58.7** | **17.9** |

*Note.* Own elaboration based on the re-aggregation of ENEMDU-TIC microdata (INEC,
2025). The complete ranking of the 24 provinces is presented in Annex F. The estimates
provincial are based on smaller subsamples (of the order of 100 to 160 households per
province, and less in the rural section), so they must be interpreted with greater margin of error than the national figures. A provincial estimate is considered unstable when a single census sector holds more than 40% of the province's expansion weight (§3.4). In Pastaza, seven rural households from the same census sector, none with internet, hold 67.2% of the rural weight and 61.6% of the provincial weight: unweighted, 62.0% of the sampled rural households have access, and excluding that sector the provincial estimate would be 52.8% instead of 20.3%. Pastaza is therefore excluded from the 30.9 pp territorial gap (Azuay–Napo), which would be 66.0 pp if it were included.

It should be noted that, between 2022 and 2025, the national average rose from 60.4% to 71.3%. The gap between the extreme provinces with a stable estimate was 56.5 pp in 2022 (Pichincha, 79.6%, and Pastaza, 23.1%; no estimate that year exceeds the threshold), 42.9 pp in 2023 (Pichincha and Napo), 46.2 pp in 2024 (Pichincha and Morona Santiago) and 30.9 pp in 2025 (Azuay and Napo). Because the extreme provinces change from one year to the next and the Amazonian estimates fluctuate widely (Napo went from 29.4% in 2022 to 33.0%, 20.4%—an unstable estimate—and 55.4% in 2025), the series does not allow concluding that the territorial gap has widened or narrowed. Aggregate growth can coexist with persistent territorial lags.

### 4.2.6 Validation of provincial estimates against the 2022 Census

**Data source:** `data/processed/validacion_censo_encuesta.csv`; `data/processed/censo_2022_tic_provincia.csv` and `censo_2022_tic_canton.csv`; 2022 Population and Housing Census (INEC, 2023).

The provincial estimates of §4.2.5 are the authors' own re-aggregation of the microdata and rest on small subsamples, so they were contrasted with an independent source. The 2022 Population and Housing Census (INEC, 2023) provides a full count of households by province and canton. According to its tabulation, 60.89% of the 5,188,827 households in the country had fixed internet (68.80% in urban and 47.08% in rural areas), a figure close to the 60.4% estimated by the July 2022 ENEMDU-TIC for the national total.

By province, the 2022 estimates differ from the census level by 7.71 pp on average (mean absolute error, MAE; mean bias of −2.91 pp, i.e., the survey falls somewhat below the census on average) and correlate with it at *r* = 0.715 (*n* = 24). Excluding Pastaza, Napo and Morona Santiago, the three Amazonian provinces with the least stable estimates, the MAE drops to 6.24 pp and the correlation rises to *r* = 0.787 (*n* = 21). The largest difference is Pastaza (23.1% in the survey versus 53.7% in the census; −30.6 pp).

In the four province-year estimates flagged as unstable in §3.4 (Pastaza 2024 and 2025, Napo 2024 and Morona Santiago 2023; Table 5), the census level is much closer to the estimate computed without the dominant census sector (mean distance of 6.1 pp) than to the published estimate (27.4 pp). The clearest case is Pastaza in 2025: the census records 53.7%, the estimate without the dominant sector is 52.8% and the published estimate is 20.3%. This supports the decision to treat those estimates as unstable.

> **Table 5.** *Survey estimates for Pastaza, Napo and Morona Santiago (2022–2025) versus the 2022 Census level (households with internet, %).*

| Province | Year | ENEMDU-TIC (%) | Without dominant sector (%) | Census 2022 (%) | Unstable estimate |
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

*Note.* Own elaboration based on INEC (2025b) and INEC (2023). "Without dominant sector" is the provincial estimate after excluding the census sector with the largest expansion weight (§3.4). The census records fixed internet at home (Yes/[Yes + No]); the survey records household internet access.

> **Figure 3.** *Validation of the provincial ENEMDU-TIC estimates against the 2022 Census: (a) provincial level in 2022; (b) 2022–2025 trajectory of Pastaza, Napo and Morona Santiago versus the census level.* *Note. Own elaboration based on INEC (2025b) and INEC (2023).*

![Figure 3. Validation of provincial estimates against the 2022 Census](figuras/figura_validacion_censo.png)

This comparison is a level-plausibility check, not a strict validation, for four reasons. First, the reference moments differ: the census was conducted between November 2022 and 2023 and the survey in July, and access grew between them (the national ENEMDU-TIC average went from 60.4% in 2022 to 71.3% in 2025), which is consistent with the negative mean bias without proving it. Second, the census measures fixed internet and the survey measures household internet access, which may include mobile connections; that definitional difference would act against the observed bias and may understate census access for mobile-only households. Third, the instability criterion does not explain all the low estimates: Pastaza (23.1%) and Napo (29.4%) in 2022 are also far below the census level (53.7% and 47.3%) without having been flagged, because no sector exceeds the 40% threshold (25.9% and 31.5%); the criterion is therefore necessary but not sufficient. Fourth, that the census level is close to the value without the dominant sector does not show that this is the true value, only that it is more plausible than the published one.

Locally, the census records that 47.37% of Manabí households had fixed internet (the 2022 ENEMDU-TIC estimated 46.7% for the province, a difference of −0.6 pp). By canton, Manta reached 64.95% (66.56% in its urban area and 33.12% in the rural area, the latter over 3,901 households) and Portoviejo 58.21% (62.08% urban and 46.09% rural), both above the provincial average. The distance between the provincial level and that of its two main cities indicates that Manabí's average hides cantonal heterogeneity that the survey cannot estimate with its sample sizes, and that cantonal census data are an appropriate input for targeting connectivity measures.

### 4.2.7 Regional position of Ecuador

In the regional comparison with data from the World Bank (2024), Ecuador is located in a
lagging position in Internet use: with 77.2% of individual users, it occupies the last
place among the six references considered, behind Chile (95.6%), Peru (82.0%),
the average for Latin America and the Caribbean (81.4%), Bolivia (79.7%) and Colombia (79.4%).
The position improves in fixed broadband, where the country is third (17.2 subscriptions
per 100 inhabitants), above Colombia, Bolivia and Peru. This comparison suggests that,
Despite internal progress, Ecuador has not closed its distance from the leading countries
of the region in individual access to the internet.

> **Figure 2.** *Digital divide by province and regional comparison (2024–2025).* *Note.
> Own elaboration based on INEC (2025b) and World Bank (2026).*

![Figure 2. Digital divide by province and regional comparison](figures/figure2_brechas.png)

**Urban–rural and quintile gaps relative to the Andean neighbours.** World Bank figures describe individual use and do not allow comparison of each country's *internal* inequality. For that purpose, the harmonized ECLAC indicators (2025a) were used: they apply one definition of a household with fixed or mobile Internet access to the Household Survey Databank (BADEHOG) and break it down by area and by income quintile. Table 6 gathers, for each country, the latest common year without series breaks. Ecuador's values coincide with those of the INEC series used in this study (for example, 40.4% urban and 14.6% rural in 2014), which serves as a consistency check of the data.

> **Table 6.** *Households with Internet access by area and income quintile: Ecuador and reference countries (latest common year available).*

| Country | Year | Urban (%) | Rural (%) | Urban–rural gap (pp) | Q1 (%) | Q5 (%) | Q5–Q1 gap (pp) |
|---|---|---|---|---|---|---|---|
| Ecuador | 2022 | 70.1 | 38.0 | 32.1 | 28.1 | 93.1 | 65.0 |
| Colombia | 2022 | 67.2 | 32.2 | 35.0 | 36.2 | 82.2 | 46.0 |
| Peru | 2022 | 64.6 | 20.1 | 44.5 | 24.8 | 79.2 | 54.4 |
| Bolivia | 2021 | 71.1 | 25.0 | 46.1 | 35.0 | 70.7 | 35.7 |
| Chile | 2022 | 95.6 | 85.6 | 10.0 | 93.5 | 98.0 | 4.5 |
| Latin America and the Caribbean | 2022 | 76.7 | 39.3 | 37.4 | 51.3 | 85.5 | 34.1 |

*Note.* Own elaboration based on ECLAC (2025a), indicators 4891 and 4052 (Digital Development Observatory based on BADEHOG; last update of the indicators: May 2025). Gaps are computed as differences between percentages. For Bolivia, 2021 is the latest year available. Peru shows a series break in 2023 (total households rise from 55.2% to 89.6% and the rural area from 20.1% to 76.8%), so that year is excluded. Data and procedure in `data/processed/cepal_brecha_andina.csv` and `data/scripts/cepal_brecha_andina.py`.

In 2022, Ecuador's urban–rural gap in connected households (32.1 pp) was smaller than Colombia's (35.0 pp) and Peru's (44.5 pp) and, with 2021 as the latest available figure, Bolivia's (46.1 pp); it was also below that of the Latin America and the Caribbean aggregate (37.4 pp), although far above Chile's (10.0 pp). Ecuador's urban level (70.1%) is similar to that of Colombia and Bolivia, so the smaller gap is associated mainly with higher rural connectivity (38.0%, versus 32.2% in Colombia, 25.0% in Bolivia and 20.1% in Peru). The quintile gap shows a different picture: the difference between Ecuador's top and bottom quintiles (65.0 pp) is the largest of the group, but this figure should be read with caution: in the same source the Ecuadorian quintile series is more volatile than the area series (45.2 pp in 2023, with 38.5% in Q1 and 83.7% in Q5), and the way households are ordered into quintiles may differ across countries and from the study's own tabulation in Table 2, which also refers to 2025. These comparisons are associational and descriptive: ECLAC harmonizes definitions, but national surveys differ in sampling design, questionnaire, reference period and urban-area criteria, and survey years do not fully coincide (Bolivia corresponds to 2021), so differences of a few percentage points, such as Ecuador's versus Colombia's, should not be read as an established advantage.

### 4.2.8 Internet use by type of service or activity

The diagnosis is completed with the declared purpose of Internet use, which approximates the
technology utilization dimension—the *second level* of the digital divide
(van Dijk, 2020)—beyond material access. According to the ENEMDU-TIC tabulation of July
2025, among the population aged 5 years and over that used the Internet, the first option of use
declared is concentrated in communications and social networks (76.8%), followed by
entertainment activities (13.0%); Overall, almost nine out of ten users
They use the Internet mainly for communicative or recreational purposes. The uses with the greatest
capacity-building potential—education and learning (6.9%), work
(1.9%) and obtaining information (1.1%)—barely reach, added together, a tenth of
the answers.

Recent developments reinforce this reading. Between July 2022 and July 2025, the
participation of education and learning as the first reason for use decreased from 12.3%
to 6.9%, a decrease consistent with the return to educational presence after the COVID-19 pandemic.
COVID-19, while entertainment increased from 9.2% to 13.0% and communications
remained above 73%. This pattern indicates that the documented access expansion
in §4.1 and §4.2 has not been translated, to the same extent, into uses aimed at training or
to productivity: the closing of the material access gap coexists with a gap of
exploitation, which confirms for the Ecuadorian case the theoretical warning that the
Access is a necessary but not sufficient condition (Scheerder et al., 2017; van Dijk, 2020).
It should be noted that this indicator only records the first use option declared by
the informant, so it does not exclude secondary educational or work uses; still, the
distribution is illustrative of the predominant hierarchy of uses.

## 4.3 Relationship between socioeconomic factors and internet access (OE3 — Hypothesis contrast)

**Data source:** `/api/analysis/matrix-correlations`, `/analysis/correlation`,
`/analysis/multiple-regression`.

### 4.3.1 Correlation analysis

Pearson and Spearman correlation coefficients were calculated between Internet use
(percentage of population, World Bank) and the main socioeconomic factors of
context, for the period 2000–2024 (see Table 7). Internet use presents a
very strong and significant positive correlation with GDP per capita (*r* = 0.93;
*p* < 0.001) and with the degree of urbanization (*r* = 0.85; *p* < 0.001), and a correlation
strong and significant negative with extreme poverty (*r* = −0.71; *p* < 0.001). In
change, the relationship with public spending on education (*r* = 0.21; *p* = 0.42) and with the
unemployment (*r* = −0.18; *p* = 0.39) was not statistically significant.

> **Table 7.** *Correlation between internet use and socioeconomic factors (2000–2024).*

| Factor (variable X) | *n* | *r* (Pearson) | *p* | Interpretation |
|---|---|---|---|---|
| GDP per capita | 25 | 0.93 | <0.001 | Very strong positive |
| Urban population (%) | 25 | 0.85 | <0.001 | Very strong positive |
| Poverty < $2.15/day (%) | 23 | −0.71 | <0.001 | Strong negative |
| Education spending (% GDP) | 0.21 | 0.417 | Not significant |
| Unemployment (%) | 25 | −0.18 | 0.389 | Not significant |

*Note.* Own elaboration based on World Bank (2026). The dependent variable is the
percentage of individuals who use the internet (IT.NET.USER.ZS).

### 4.3.2 Multiple regression model

To estimate the joint effect of socioeconomic factors, a model of
multiple linear regression by ordinary least squares (OLS), with the use of the Internet as
dependent variable and GDP per capita, extreme poverty and public spending on education
as explanatory variables (n = 17 years: 2000 and 2009–2024). The model is globally significant
and of high explanatory power: R² = 0.86 (adjusted R² = 0.83; *p* of the model < 0.001), it is
That is, the three variables together explain 86% of the historical variation in the use of
internet (see Table 8).

At the level of individual coefficients, GDP per capita was positive and significant
(+0.014 pp of internet use for each additional dollar of GDP per capita; *p* = 0.012). The
spending on education was significant but with a negative sign (*p* = 0.017), a result
counterintuitive with respect to the hypothesis. Poverty, despite its strong bivariate correlation,
It was not significant within the model (*p* = 0.37).

> **Table 8.** *Coefficients of the multiple regression model (dependent variable: use of
> internet, %).*

| Variable | Coefficient | *p* | Significant (*p* < 0.05) | VIF |
|---|---|---|---|---|
| Intercept | 44,704 | 0.419 | No | — |
| GDP per capita (USD) | 0.0136 | 0.012 | Yes | 8.46 |
| Poverty < $2.15/day (%) | −1,197 | 0.366 | No | 18.23 |
| Education spending (% GDP) | −14,866 | 0.017 | Yes | 5.58 |

*Note.* Own elaboration based on World Bank (2026). n = 17; R² = 0.86; Adjusted R²
= 0.83; *p* of the model < 0.001. VIF = variance inflation factor; values > 10
indicate severe multicollinearity and values > 5, moderate (Gujarati & Porter, 2009).

The diagnosis of multicollinearity using the **variance inflation factor (VIF)**
—announced in the methodology (§2.2.3, §3.6.3)—confirms the source of these anomalies: the
Poverty presents a VIF of 18.23, well above the threshold of 10 that indicates multicollinearity
severe, and the GDP per capita a VIF of 8.46, in the alert zone; only spending on education
(VIF = 5.58) remains at a moderate level. In other words, poverty shares so much
information with the rest of the predictors - notably with GDP per capita and
urbanization—that its estimated variance becomes inflated and its coefficient loses precision and
significance, despite its strong bivariate association (§4.3.1). Therefore, the negative sign of the
spending on education and the loss of significance of poverty within the model should
be interpreted with caution and not as evidence of a reverse causal relationship. These results
are consistent with the presence of multicollinearity—socioeconomic factors are
strongly correlated with each other (for example, poverty and urbanization present
*r* = −0.96)—and with the limitations of a short time series (17 annual observations).
In the bivariate analysis, spending on education does not show a significant association with the use
of the internet (§4.3.1), so its negative coefficient in the multivariate model
It probably reflects a statistical artifact rather than a substantive effect: when the time trend is controlled, its sign reverses (+4.44; *p* = 0.050; Table 9), confirming that the negative levels coefficient is unstable and not substantive.

**Robustness to the common trend and to influential observations.** Internet use, GDP per capita and poverty are trending series: GDP per capita correlates with the year at *r* = 0.94 (2000–2024), and internet use correlates with the year at *r* = 0.99 over the 17 years of the model. A levels regression between trending series can yield significant associations without a substantive relationship (spurious regression; Granger & Newbold, 1974), so four additional specifications were estimated (Table 9). When the year is added as a trend regressor, the GDP per capita coefficient goes from 0.0136 (*p* = 0.012) to −0.0002 (*p* = 0.883) and the fit rises to R² = 0.991, so the levels association cannot be distinguished from a common trend. The year 2000 is a highly influential observation: its Cook's distance is 30.19 (rule-of-thumb threshold 4/*n* = 0.24) and its leverage 0.964 (threshold 2*k*/*n* = 0.47); when it is excluded, the poverty coefficient changes sign (+2.94; *p* = 0.161), the GDP per capita coefficient remains significant (0.0186; *p* = 0.001) and the education spending coefficient keeps its negative sign (−13.70; *p* = 0.011). In first differences between consecutive years (*n* = 15 in the multiple model), no coefficient is significant and GDP per capita even has a negative sign; the simple correlations of annual changes with the change in internet use are *r* = −0.44 (*p* = 0.032; *n* = 24) for GDP per capita, −0.28 (*p* = 0.192; *n* = 24) for urbanization, +0.55 (*p* = 0.009; *n* = 21) for poverty, +0.28 (*p* = 0.311; *n* = 15) for education spending and +0.75 (*p* < 0.001; *n* = 24) for unemployment. The annual changes in poverty and unemployment share a positive sign with those of internet use because in 2020 internet use jumped (+11.5 pp) while the pandemic raised both indicators, an episode that dominates these correlations.

> **Table 9.** *Robustness of the multiple regression model of internet use (World Bank): coefficients (*p*-value) by specification.*

| Specification | *n* | GDP per capita | Poverty < $2.15/day | Education spending | Trend (year) | R² |
|---|---|---|---|---|---|---|
| Levels (Table 8) | 17 | 0.0136 (0.012) | −1.197 (0.366) | −14.866 (0.017) | — | 0.862 |
| Levels with linear trend | 17 | −0.0002 (0.883) | 0.954 (0.025) | 4.439 (0.050) | 3.975 (<0.001) | 0.991 |
| Levels without year 2000 | 16 | 0.0186 (0.001) | 2.937 (0.161) | −13.700 (0.011) | — | 0.858 |
| First differences | 15 | −0.0022 (0.449) | 0.789 (0.235) | 3.012 (0.191) | — | 0.578 |

*Note.* Own elaboration based on World Bank (2026); script `data/scripts/revision_reestimaciones.py`. The 17-year sample comprises 2000 and 2009–2024. In first differences only consecutive-year pairs enter; the model *p*-value in differences is 0.020. *p*-values are not corrected for autocorrelation.

### 4.3.3 Hypothesis testing

Based on the previous results, the hypothesis proposed in §1.5 is contrasted. The null hypothesis (H0) maintains that there is no statistically significant association between socioeconomic factors and access to technological resources. In the levels specification, the multiple regression model is globally significant (*p* < 0.001) and the correlations with GDP per capita and with poverty are strong and significant (*p* < 0.001), so **H0 is rejected only in levels**. That rejection, however, does not withstand the tests of §4.3.2: with a linear trend added, GDP per capita ceases to be significant (*p* = 0.883) and in first differences no predictor is, so the levels association is compatible with, but cannot be distinguished from, a common trend of growing series. The aggregate test is therefore considered exploratory, and the evidence for the hypothesis rests mainly on the cross-sectional household-level results (§4.5 and §4.8), which do not depend on a time trend.

Consequently, support for the research hypothesis (Hi) at the aggregate level is partial and weak. In levels, higher GDP per capita is associated with greater access and, in the bivariate analysis, lower poverty is associated with greater access; on the other hand, the public education spending component is not supported, since its bivariate relationship is not significant and it has an unexpected sign in the multivariate model. Since this is a non-experimental design on secondary data, these associations do not allow causality to be inferred: they describe a historical covariation, not a proven causal mechanism.

## 4.4 Projection and closing the gap (SO4 — Future)

**Data source:** `/api/prediction/{series}`, `/api/prediction/closing-gap`.

### 4.4.1 Projection of the main indicators

The main access indicators were projected towards the year 2030 using two methods
—linear regression and Holt exponential smoothing—, selecting for each series the method
with less error in validation by backtesting (training without the last two years and
evaluation through MAE and MAPE). For the use of the Internet by people, the recommended method
was linear regression (MAPE = 0.3%), which is projected to reach 95.4% in 2030 in the
trend scenario (range of scenarios between 90.5% and 100%). For access to
households, the recommended method was Holt (MAPE = 1.2%), with a trend projection of
90.8% in 2030 (between 83.5% and 94.5%). Smartphone ownership is projected towards
82.3% in 2030 (see Table 10).

> **Table 10.** *Projection of access indicators to the year 2030 (scenarios).*

| Indicator | 2025 (obs.) | 2030 pessimistic | 2030 trend | 2030 optimistic | Method | MAPE (%) |
|---|---|---|---|---|---|---|
| People who use the internet (%) | 80.1 | 90.5 | 95.4 | 100.0 | Linear regression | 0.3 |
| Households with internet access (%) | 71.3 | 83.5 | 90.8 | 94.5 | Holt | 1,2 |
| People with smartphone (%) | 59.3 | 74.4 | 82.3 | 93.5 | Holt | 8.6 |

*Note.* Own elaboration. The optimistic and pessimistic scenarios correspond to the limits
from the 80% prediction interval of the linear regression; the trend scenario uses the
method recommended by backtesting. The values ​​are limited to a maximum of 100%.

Digital illiteracy, for its part, tends towards practical eradication towards the end of the
decade (linear projection close to 0% in 2030). This projection, however, presents a
high validation error (MAPE > 100%) because the series approaches zero, where the
percentage error becomes unstable; For this reason, it is interpreted qualitatively—as a
trend towards almost total reduction—and not as a specific figure.

**Sensitivity of the ARIMA order and of the 2021 gap.** The candidate set includes orders with *d* = 1 and *d* = 2, whose AIC values are not comparable with each other (Hyndman & Athanasopoulos, 2021), so the selection of (0,2,1) is a result of that criterion and not evidence that the series require two differencings. The fit was repeated with *d* fixed by the KPSS test (*d* = 1 for households, persons and World Bank use; *d* = 2 for smartphones; *d* = 0 for poverty) and comparing AIC only among models with the same *d*. For household access, the resulting ARIMA(0,1,0) projects 90.8% in 2030 versus 94.5% for ARIMA(0,2,1) (validation MAPE 1.21% versus 0.76%); for persons, 97.5% versus 97.4%; for World Bank use, 96.1% versus 96.6%. In addition, Holt and ARIMA treat 2020 and 2022 as consecutive years because the TIC series lacks 2021. Declaring 2021 as missing in ARIMA(0,2,1), or interpolating it linearly before fitting Holt, gives household access in 2030 of 89.8% and 89.4% (versus 94.5% and 90.8%), and persons' of 95.2% and 95.8% (versus 97.4% and 97.5%). Overall, projected access stays within 89%–94.5% for households and 95.2%–97.5% for persons; the 94.5% trend figure for households is the highest of that set and depends on the choice of *d* = 2.

### 4.4.2 Horizon for closing the urban-rural gap

To estimate the horizon for closing the urban-rural gap, a linear regression was adjusted
on the time series of the gap (urban minus rural area) and the year in which
would reach zero. In home Internet access, the estimated slope is
−0.45 pp per year, which would place the theoretical closure of the gap towards the year 2081. However,
However, this adjustment has a very low and non-significant explanatory power (R² = 0.15;
*p* = 0.236), reflection of the irregular trajectory described in §4.1.2. In fact, the
linear projection of the gap for 2030 (22.8 pp) is higher than the gap observed in 2025
(17.9 pp), precisely because the model is adjusted over the entire historical series—of
larger gaps—and does not capture the recent decline.

The prudent conclusion is that, at the average historical rate, **the urban-rural gap is not
would close in the near horizon** and its closing estimate is highly uncertain. The
minimum reached in 2025 is encouraging, but does not constitute sufficient evidence of a
sustained convergence; The effective closing of the territorial gap will depend on
public policy interventions aimed specifically at rural areas and
lagging provinces identified in §4.2.5, rather than the mere continuation of the
trend.

The same exercise applied to the urban-rural gap in people's *use* of the internet
illustrates this methodological caution more strongly: the linear fit on that series has a
practically zero explanatory power (R² = 0.003; *p* = 0.867), and the theoretical closing year that
The extrapolation yields falls several centuries ahead, a result that lacks any
substantive meaning and which only confirms that the historical trend is, in this case,
indistinguishable from an absence of tendency. Therefore, in the system developed for this
study, any estimated closing year beyond a horizon of approximately half
century is reported as "unreliable" rather than being shown as a specific date, to avoid
that a mathematically valid figure but without predictive power be read as a forecast. The
correct reading is not "the gap will close in year
available cannot be reliably estimated when it would close** either
gaps—households or people—if only the past trend is extrapolated.

> **Figure 4.** *Projection of internet access to 2030 with scenario band.* *Note.
> Own elaboration.*

![Figure 4. Projection of internet access to 2030 with scenario band](figures/figure3_proyeccion.png)

### 4.4.3 External validation of projections

**Data source:** `/api/prediction/external-validation`; `fmi_weo_ecuador.csv` (IMF,
2026); connectivity goals of the ITU and the UN (ITU & Office of the Secretary-General's
Envoy on Technology, 2022).

To assess the plausibility of the own projections, these were contrasted with two
independent external references. The first is a contrast against a **forecast
institutional**: the projection of GDP per capita generated by the system (Holt method,
selected by backtesting) was compared with that of the *World Economic Outlook* of April
2026 of the International Monetary Fund, which constitutes the macroeconomic forecast of
international reference. Both trajectories are consistent: the difference
absolute average in the period 2025–2030 is 3.6%, with a growing divergence
gradually from −1.3% in 2025 to −5.3% in 2030 (see Table 11). own projection
is systematically more conservative than that of the IMF—which is to be expected, given that the
Holt extrapolates the observed historical trend without incorporating policy assumptions
economy that the IMF does model—but it remains in the same order of magnitude and with the
same direction, which supports that the prospective module of the system produces
plausible extrapolations and not artifacts of the method.

> **Table 11.** *Own projection of GDP per capita compared to the World Economic Outlook of the
> IMF (current USD).*

| Year | System (Holt) | IMF WEO (Apr. 2026) | Difference (%) |
|---|---|---|---|
| 2025 | 7 103.6 | 7 198.6 | −1.3 |
| 2026 | 7 332.4 | 7 574.9 | −3.2 |
| 2027 | 7 561.3 | 7 839.4 | −3.6 |
| 2028 | 7 790.1 | 8 102.7 | −3.9 |
| 2029 | 8 019.0 | 8 389.9 | −4,4 |
| 2030 | 8 247.8 | 8 706.5 | −5.3 |

*Note.* Own elaboration based on IMF (2026). The own projection starts from the last
observed data from the World Bank (2024); that of the IMF incorporates estimates and assumptions of
own politics.

The second reference is a contrast against a **normative goal**: the goals of
Universal and significant connectivity by 2030 established by the International Union
of Telecommunications and the Office of the Envoy for Technology of the Secretary General of
the United Nations, which establishes as an aspiration the universality of Internet use (population
15 years and older) and household access, and consider the goal "met or almost
met" from 95% (ITU & Office of the Secretary-General's Envoy on Technology,
2022). The contrast yields a dual result: in the **individual use of the Internet**, the
trend scenario of the system (96.1% in 2030, World Bank series) would reach the
threshold of 95% precisely in 2030, so Ecuador would meet the goal if the
trend is sustained; On the other hand, in **home access**, the trend scenario
(90.8% in 2030) would remain below the threshold, which would only be reached around 2032, and the
pessimistic scenario would place it even further away (83.5% in 2030). It is worth highlighting the
different nature of both contrasts: the comparison with the IMF validates the method (two
independent forecasts converge), while the ITU goal assesses the sufficiency of the
pace (where the country should go); May the first be favorable and the second only
partially reinforces the conclusion of §4.4.2: the inertial trajectory is good but not
enough, especially in the household dimension, where the territorial and rural gap weighs
documented in §4.2.

### 4.4.4 Comparison of projection models

To strengthen the projections and assess their sensitivity to the chosen method,
four models on the series of internet use at the individual level (2014-2025, eleven
annual observations): linear regression and Holt exponential smoothing—already used in
§4.4.1—, an ARIMA model (autoregressive integrated moving average, with order selected by the
Akaike information criterion) and a logistic growth model, appropriate for a
bounded variable that saturates close to 100%. All four were validated by backtesting, hiding
the last two years observed and comparing the prediction with the actual value (Table 12); the
Figure 5 shows the projected trajectories to the year 2030.

> **Table 12.** *Comparison of Internet use projection models: backtesting error and
> projection to the year 2030.*

| Model | MAE | MAPE (%) | Projection 2030 (%) |
|---|---|---|---|
| Linear regression | 0.23 | 0.29 | 95.3 |
| Holt (exponential smoothing) | 0.43 | 0.55 | 97.5 |
| ARIMA (1,1,2) | 5.95 | 7.53 | 97.7 |
| Logistics growth | 2.53 | 3.20 | 88.1 |

*Note.* Own elaboration based on the ENEMDU-TIC 2014-2025 series (use of the internet by
people). MAE: mean absolute error; MAPE: mean absolute percentage error, calculated on the
last two years hidden in backtesting.

> **Figure 5.** *Projection of internet use in Ecuador to 2030: comparison of four
> models.*

![Figure 5. Projection of internet use to 2030 according to four models](figures/figure_comparacion_modelos.png)

Three readings emerge from the comparison. First, the simplest models—regression
linear and Holt—obtain the lowest backtesting error (MAPE of 0.3% and 0.6%), which supports their
choice as the main methods of the study: with a short annual series, parsimony surpasses
the complexity. Second, the ARIMA model, despite its greater sophistication, produces the greatest error
(MAPE of 7.5%), a result consistent with the warning that autoregressive models
they require longer series to estimate their parameters reliably; its inclusion, therefore,
It does not improve the projection but rather illustrates this methodological limit. Third, the model
logistics growth offers the most conservative projection (88.1% in 2030) because it incorporates
saturation of the indicator, while linear models extrapolate the
growth without that brake. Together, the four estimates for 2030 fall within a range
from 88% to 98% that surrounds the central projection of the study (§4.4.1) and confirms its robustness
regarding the choice of model.

Two common models in the comparison of forecasts—SARIMA and Prophet—were not incorporated due to
adequacy to the data: SARIMA models seasonality, absent in an annual series, and Prophet is
Designed for long and high frequency series, conditions that the available series does not meet.
This note is taken up in the limitations of the prospective component (Chapter VI).

## 4.5 Predictive model of internet access at the household level (deepening of SO3)

**Data source:** `/api/ml/modelo-acceso`, `/api/ml/evolucion-determinantes`; `ml_hogares_tic.csv` (built from the ENEMDU-TIC 2022–2025 microdata); `data/scripts/revision_reestimaciones.py`.

The analysis of §4.3 established the association between socioeconomic factors and internet access on annual aggregate series (n = 17 years), an informative design but limited by the small number of observations, by multicollinearity among national aggregates and by the common trend of the series (§4.3.2). To overcome these limitations, this section descends to the level of the **individual household**: supervised classification models were trained to predict whether a household has internet access (variable `vi20` of the ENEMDU-TIC) from its socioeconomic characteristics, using the July 2025 microdata (8,526 households with complete information, 99.1% of the sample) weighted by the expansion factor.

### 4.5.1 Model specification and performance

Two complementary models were trained: a **logistic regression** (interpretable: its coefficients describe the direction and magnitude of the association of each variable; it is a penalized regression, L2 with C = 1, and yields no standard errors) and a **random forest** (able to capture nonlinear relationships and interactions). The predictors comprise area of residence, province, dwelling tenure, household size and composition (number of members, minors, whether any member attends school) and characteristics of the household head (sex, age, education level, occupation, social security affiliation and per capita household income, in logarithm). The reference category of education is "None" (head without schooling). Household technological equipment (computer, smartphone, smart TV) was deliberately **excluded** as a predictor, since it is part of the same construct as the target variable and its inclusion would have artificially inflated performance (information leakage). The models were evaluated on a 25% test partition (2,132 households), stratified and never seen during training.

Both models achieve moderate and practically equivalent performance: an area under the ROC curve (AUC) of 0.795 for the logistic regression and 0.798 for the random forest, with weighted accuracy of 78.8% and 78.5% respectively (see Table 13). Accuracy must be read against the no-information rate: since 72.3% of the test-partition households (weighted) have access, always predicting "with access" would be right that often, so the models improve accuracy by about 6 pp. In addition, sensitivity is high (0.92–0.94) but specificity is low (0.44 for the logistic regression and 0.39 for the forest): the model correctly identifies fewer than half of the households without access, and balanced accuracy is 0.68 and 0.66. The finding of this section is therefore that **the socioeconomic condition of the household contains information that allows its internet access to be anticipated with moderate discrimination** (AUC near 0.80), not that the model by itself can detect excluded households at the 0.5 threshold; for targeting purposes the threshold would have to be adjusted. These results are descriptive evidence consistent with the hypothesis of §4.3.3, not an independent test of H0. The random forest does not appreciably improve discrimination on this test partition, but that similarity does not allow deducing that the relationship is additive or monotonic. The random partition does not separate households by census sector; with a five-fold cross-validation grouped by sector (1,288 sectors), the mean AUC of the logistic regression in 2025 was 0.811 (between 0.787 and 0.854 per fold) and accuracy 77.3%, so discriminative capacity does not depend on households of the same sector appearing in both training and test.

> **Table 13.** *Performance of the classification models on the test partition (2,132 households, July 2025 wave; metrics weighted by expansion factor).*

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

*Note.* Own elaboration based on ENEMDU-TIC microdata (INEC, 2025b). 75% training / 25% test partition, stratified by the target variable; fixed seed for reproducibility. The high sensitivity and lower specificity reflect that the majority class is having access (71.4% weighted in the whole 2025 sample and 72.3% in the test partition). Classification threshold 0.5. The Brier score of a constant predictor with the training access proportion is 0.201.

The receiver operating characteristic (ROC) curve of both models (Figure 7) lies clearly above the chance diagonal over the whole range, visually confirming the discriminative capacity reported in Table 13 and the practical equivalence between the logistic regression and the random forest.

> **Figure 7.** *ROC curve of the household internet access model (2025).* *Note. Own elaboration based on ENEMDU-TIC microdata (INEC, 2025b).*

![Figure 7. ROC curve of the household internet access model](figuras/figura4_roc.png)

### 4.5.2 Determinants of access at the household level

The standardized coefficients of the logistic regression —whose magnitudes are comparable across variables— and the random forest importances converge in identifying the determinants (see Table 14). In the logistic regression, the largest positive associations correspond to household size (β = 1.17; *odds ratio* [OR] = 3.22), to the head's higher education (β = 0.73; OR = 2.07 relative to a head without schooling), secondary (β = 0.65; OR = 1.91) and basic (β = 0.39; OR = 1.47), to the presence of a member attending school (β = 0.60; OR = 1.83) and to per capita household income (β = 0.52; OR = 1.68). The number of minors under 18 shows the largest negative association (β = −0.84; OR = 0.43), holding household size constant: with the same number of members, households with more children —typically with greater economic dependency— are less likely to be connected. The household-size coefficient is conditional on the number of minors and does not contradict the exclusion profile: a larger household with the same number of children has more adults and more potential sources of income and use. In the random forest, per capita income is the most important individual variable (22.8% of total importance), followed by household size (16.3%) and the head's age (14.5%); this impurity-reduction importance tends to favor continuous variables or variables with many categories (Strobl et al., 2007), so it is interpreted together with the logistic regression coefficients and no permutation importance was computed.

> **Table 14.** *Main determinants of household internet access according to both models (July 2025 wave).*

| Variable | β (logistic, standardized) | Odds ratio | RF importance |
|---|---|---|---|
| Number of household members | +1.17 | 3.22 | 0.163 |
| Head's education: higher | +0.73 | 2.07 | 0.024 |
| Head's education: secondary | +0.65 | 1.91 | 0.027 |
| Number of minors under 18 | −0.84 | 0.43 | 0.066 |
| A member attends school | +0.60 | 1.83 | 0.054 |
| Per capita income (log) | +0.52 | 1.68 | 0.228 |
| Head's education: basic | +0.39 | 1.47 | 0.028 |
| Head affiliated to social security | +0.29 | 1.34 | 0.051 |
| Head's age | −0.27 | 0.77 | 0.145 |

*Note.* Own elaboration. The coefficients of the logistic regression (penalized, L2) are standardized (comparable with each other); the odds ratio indicates how many times the relative probability of access increases (>1) or decreases (<1) per standard deviation of the variable (or relative to the reference category). The Random Forest importance is the mean impurity reduction (the 37 model variables sum to 1). Education categories are compared against "None" (no schooling; the "Literacy" category, with 14 households in 2025, is kept as its own variable and omitted from the table); province variables are included as controls and omitted from the table.

These results are consistent, at the micro level, with the three determinants that the aggregate analysis (§4.3) and the literature (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) identify: **income**, **education** and **household composition**, and add nuances the aggregate analysis could not reveal: the positive association of having members studying —consistent with the educational demand for connectivity—, the penalty associated with child dependency and the negative association of the head's age, which points to a generational gap. Since these are cross-sectional observational data, these coefficients describe associations and not causal effects.

To translate these coefficients into an interpretable magnitude, Table 15 reports the **probability of internet access predicted by the model** for three contrasting household profiles, defined on the 2025 microdata and evaluated on the test partition. The gradient is steep: a rural household whose head has low education (none, literacy or basic) and is in the first quartile of per capita income has a predicted probability of access near 53%, versus 86% for an urban household with secondary education and intermediate income (quartiles 2 and 3) and 91% for an urban household with a head with higher education and high income (quartile 4). That the predicted probability rises by about 38 pp between the first and third profile illustrates, in concrete terms, how the accumulation of socioeconomic advantages —area, education and income— is associated with access. Predicted probabilities approximate the rates observed in each group, with differences of 2 to 4 pp in the logistic regression, which slightly overestimates access in all three profiles. By deciles of predicted probability, the mean absolute difference between predicted probability and observed rate is 3.5 pp (maximum 6.7 pp in the second decile) and the Brier score is 0.154 versus 0.201 for a constant predictor; this indicates an approximate calibration, sufficient to rank and size groups but not a fine calibration.

> **Table 15.** *Probability of internet access predicted by the model for contrasting household profiles (test partition, July 2025 wave).*

| Household profile | Observed access (%) | Logistic predicted P. (%) | RF predicted P. (%) | n (test) |
|---|---|---|---|---|
| Rural · low-education head · low income (Q1) | 48.7 | 52.8 | 53.0 | 192 |
| Urban · secondary-education head · intermediate income (Q2–Q3) | 84.2 | 86.3 | 85.4 | 278 |
| Urban · higher-education head · high income (Q4) | 86.9 | 91.3 | 87.9 | 268 |

*Note.* Own elaboration based on ENEMDU-TIC microdata (INEC, 2025b), weighted by the expansion factor and computed on the test partition (script `data/scripts/revision_reestimaciones.py`). The predicted probability is the weighted average of the probability each model assigns to households meeting the profile; "low, intermediate and high income" corresponds to the first quartile (Q1), the second and third quartiles (Q2–Q3) and the fourth quartile (Q4) of 2025 per capita household income (USD 140 and USD 435 at the Q1 and Q4 cut points). In the full 2025 sample the profiles comprise 702, 1,152 and 1,044 households, with observed access of 49.9%, 87.3% and 90.6%.

> **Figure 8.** *Socioeconomic determinants of household internet access according to the logistic regression and the Random Forest (2025).* (*AI Model* page of the system; see Annex G.) *Note. Own elaboration based on ENEMDU-TIC microdata (INEC, 2025b).*

![Figure 8. Socioeconomic determinants of household internet access according to both models](figuras/figura5_modelo_ml.png)

### 4.5.3 Evolution of the determinants (2022–2025)

To examine the temporal stability of the determinants, the logistic regression was retrained independently for each available annual wave (2022, 2023, 2024 and 2025; between 8,525 and 8,860 households per wave). Two findings stand out. First, **predictive capacity does not decline monotonically**. With the single partition used in §4.5.1 (seed 42), the AUC goes from 0.834 in 2022 to 0.829 (2023), 0.818 (2024) and 0.795 (2025), but that sequence depends on the chosen partition. With 30 stratified partitions per wave, the mean AUC is 0.844 in 2022 (percentile interval across partitions: 0.824–0.862), 0.818 in 2023 (0.793–0.842), 0.840 in 2024 (0.821–0.863) and 0.819 in 2025 (0.781–0.850); the intervals overlap and the series is not monotonic, so these data do not support the claim that the discriminating power of socioeconomic variables falls systematically as access becomes widespread (from 60.4% of households in 2022 to 71.3% in 2025). Those intervals measure partition variability, not the survey's sampling uncertainty. Second, the **hierarchy of determinants remains stable**: household size (β between 1.17 and 1.30), number of minors (β between −0.80 and −0.99), per capita income (β between 0.52 and 0.74) and the head's education relative to "None" (higher, β between 0.72 and 0.92; secondary, between 0.48 and 0.78; basic, between 0.28 and 0.54) keep their sign and order of magnitude in the four waves, which supports the robustness of the findings of §4.5.2 to the specific year of measurement.

The descriptive evolution of the quintile gap offers a more direct signal of weaker stratification than the AUC: the access ratio between the richest quintile (Q5) and the poorest (Q1) fell from 2.01 in 2022 to 1.66 in 2025, as the poorest quintile gained 11.5 percentage points of access over the period (from 39.3% to 50.8%) versus 5.1 for the richest (from 79.2% to 84.3%). It is this ratio, and not the evolution of the AUC, that supports the reading that, although inequality persists (§4.2.1), the weight of socioeconomic condition in access may fade as connectivity becomes widespread.

## 4.6 Territorial profiles of the digital divide (deepening of SO2)

**Data source:** `/api/ml/clustering-provinces`; `inec_tic_provincias.csv`.

The provincial analysis in §4.2.5 ordered the provinces into a unidimensional ranking. This
section complements it with a **multidimensional typology**: the 24 provinces were grouped
using the K-means algorithm (unsupervised learning) on four standardized traits
of its digital divide profile in 2025: total home internet access, access in the
rural area, the internal urban-rural gap and the variation in total access between 2022 and 2025.
The number of groups was selected by maximizing the silhouette coefficient—a measure of the
clustering quality—in the range of 2 to 5, with k = 3 (silhouette = 0.35) being optimal. It should be noted that the grouping uses the 2025 estimate for Pastaza, which is flagged as unstable under the criterion in §3.4; its effect is assessed below.

The grouping reveals two consolidated territorial profiles and a third group that depends on an unstable estimate (see Table 16):

- **High connectivity** (10 provinces: Azuay, Cañar, Carchi, El Oro, Manabí, Pichincha,
  Tungurahua, Zamora Chinchipe, Sucumbíos and Santo Domingo de los Tsáchilas): average access
  of 78.0%, with a relatively integrated rural area (73.5%) and, consequently, a
  reduced internal urban-rural gap (6.9 pp). It is also the group that made the most progress in the
  period (+18.7 pp from 2022).
- **Average connectivity with rural lag** (13 provinces: Bolívar, Cotopaxi, Chimborazo,
  Esmeraldas, Guayas, Imbabura, Loja, Los Ríos, Morona Santiago, Napo, Galapagos, Orellana and
  Santa Elena): average access of 64.8%, but with a rural area clearly lagging behind
  (52.6%) and an internal gap of 24.0 pp, more than three times that of the first group. Your progress
  (+15.6 pp) was somewhat lower.
- **Atypical profile due to an unstable estimate** (1 province: Pastaza): the algorithm isolates it in a group of its own because its 2025 estimate combines access of 20.3%, a rural area of 15.6%, an internal gap of 56.3 pp and a **negative** variation (−2.8 pp from 2022). These values rest on a single census sector of seven households that holds 61.6% of the provincial expansion weight (§4.2.5); without that sector, the provincial estimate would be 52.8%. Guayas also records a smaller decline (−0.8 pp), but belongs to the intermediate profile because of its other indicators.

> **Table 16.** *Territorial profiles of digital divide identified by K-means
> (group averages, 2025).*

| Profile | Provinces | Full access (%) | Rural access (%) | U-R gap (pp) | Variation 2022–2025 (pp) |
|---|---|---|---|---|---|
| High connectivity | 10 | 78.0 | 73.5 | 6.9 | +18.7 |
| Average connectivity / rural lag | 13 | 64.8 | 52.6 | 24.0 | +15.6 |
| Atypical profile (unstable estimate) | 1 (Pastaza) | 20.3 | 15.6 | 56.3 | −2.8 |

*Note.* Own elaboration based on the re-aggregation of ENEMDU-TIC microdata (INEC,
2025). K-means on standardized traits (k-means++, 10 initializations); k = 3
selected by silhouette coefficient (0.35) vs k = 2 (0.34), k = 4 (0.32) and k = 5
(0.33). Undefined areas are excluded. Pastaza is grouped on the basis of an estimate flagged as unstable (§3.4); see the sensitivity check in the text.

To assess how far the third group depends on the unstable estimate, the clustering was repeated without Pastaza as a sensitivity check, without modifying the results reported in Table 16. With 23 provinces, the silhouette criterion selects k = 2 (silhouette = 0.42) and the two resulting groups exactly reproduce the composition of the high-connectivity (10 provinces) and medium-connectivity (13 provinces) profiles. The third profile therefore exists only because of the unstable estimate for Pastaza and is not independent evidence of critical lag; the province requires a better-measured estimate, for example from a larger subsample or by pooling several years. Two implications emerge from the consolidated typology. The first is that **the relevant gap
within the majority of the territory is the internal urban-rural**: 13 provinces that
concentrate the majority of the population—including Guayas, the most populated in the country—
They belong to the intermediate profile, whose characteristic problem is not urban access but rather
backwardness of their rural areas. The second is that public policy does not face a homogeneous continuum but **two established problems**: maintaining and universalizing access in the first group and closing the internal rural gap in the second; in Pastaza, by contrast, the decision to intervene should wait for a better-measured estimate, since its own profile does not hold once the sector that concentrates its weight is excluded. This typology, visualized as a map
choropleth on the *IA Model* page of the system, offers a targeting criterion
directly actionable that the national average hides.

> **Figure 8.** *Map of the territorial profiles of the digital divide identified by
> K-means (2025).* *Note. Own elaboration based on the re-aggregation of microdata
> ENEMDU-TIC (INEC, 2025b); provincial boundaries of geoBoundaries.*

![Figure 8. Map of the territorial profiles of the digital divide identified by K-means](figures/figure6_clusters.png)

### 4.7 The emerging gap: the affordability of access to artificial intelligence

The previous results characterized the Ecuadorian digital divide in its dimension of
internet access and equipment. However, recent technological evolution introduces a
new level of inequality: effective access to artificial intelligence tools
Generative (AI). Within the framework of the levels of the digital divide (van Dijk, 2020), this access
constitutes an emergent manifestation of the second level—the material conditions and the
skills for the use of technology—, while widely used AI applications
They operate mostly under paid subscription models. Consequently, the ability to
household payment becomes a structural barrier, analogous to the one historically
associated with internet access.

To size this barrier, an affordability analysis was carried out by scenarios. A
Unlike the previous sections, this analysis does not measure the observed use of AI—a variable not
available in ENEMDU—but the economic burden that its adoption would represent. It was used the
real monthly per capita income of households (ENEMDU-TIC microdata from July 2025,
n = 8,526 households, weighted by the expansion factor) and was contrasted with the cost of a
monthly subscription to a generative AI service in two price scenarios: 20 USD,
corresponding to the ChatGPT Plus individual reference plan (OpenAI, 2026), and 5 USD, as
reduced plan scenario. The international threshold is adopted as a reference for affordability.
of the Broadband Commission for Sustainable Development, which sets it at 2% of income
monthly the boundary below which a basic level digital service is considered
affordable (Broadband Commission for Sustainable Development, 2018).

> **Table 17.** *Cost of an AI subscription as a proportion of monthly per capita income,
> by income quintile (Ecuador, 2025).*

| Income quintile | Per capita income (USD/month) | AI at $20/month (% of income) | AI at $5/month (% of income) |
|---|---|---|---|
| Q1 (poorest) | 68.3 | 29.3 | 7.3 |
| Q2 | 131.0 | 15.3 | 3.8 |
| Q3 | 192.6 | 10.4 | 2.6 |
| Q4 | 291.7 | 6.9 | 1.7 |
| Q5 (richest) | 683.5 | 2.9 | 0.7 |

*Note.* Own elaboration based on ENEMDU-TIC microdata from July 2025 (income per
capita weighted by the expansion factor). AI prices constitute assumptions of
scenario, not observed values.

The data reveals an affordability gap close to ten to one: for the poorest quintile,
a subscription of 20 USD per month is equivalent to 29.3% of their per capita income, compared to
2.9% of the richest quintile. Contrasted with the Broadband Commission's 2% threshold,
The results are conclusive: at 20 USD per month the cost exceeds this threshold in all five
quintiles—that is, for the entire population, including the richest quintile—so
that a regular priced AI subscription is not affordable for any income group
in Ecuador. Even in the reduced price scenario (5 USD), the cost remains above
of the affordability threshold for the three lowest income quintiles.

This finding becomes more relevant when linked to the targeting model developed.
in §4.5. The households that this model identifies as structurally excluded from access
to the internet—characterized by lower income, lower educational level, and rural residence—are,
mostly, the same ones for whom the adoption of AI is economically unfeasible. The
Inequality is not limited, therefore, to being reproduced in the new technological layer, but rather
tends to get worse: the same household accumulates exclusion from Internet access and exclusion
of access to AI tools, configuring a phenomenon of double digital exclusion.

**Ecuador relative to its Andean neighbours.** Recent literature allows the Ecuadorian case to be placed, with the caveat that none of its sources is a household survey. The Microsoft AI Economy Institute's AI diffusion report (Microsoft AI Economy Institute, 2026) is based on aggregated, anonymized Microsoft telemetry adjusted for operating-system and device market share, internet penetration and population; it does not measure households or distinguish income or education. According to it, the share of the population that used generative AI in the second half of 2025 was 22.0% in Colombia, 17.7% in Ecuador, 14.7% in Peru and 11.6% in Bolivia. The Latin American Artificial Intelligence Index (ILIA) 2025 (Soto et al., 2025), produced by ECLAC and the National Center for Artificial Intelligence (CENIA) for 19 countries, gives Ecuador 40.68 points and 10th place, below Colombia (55.84; 4th) and Peru (51.93; 7th) and above Bolivia (26.06; 18th) (Table 18). The press release presenting the 2026 edition (Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe, 2026) reports that Ecuador rose to 51.8 points (9th), versus 56.8 for Colombia and 52.7 for Peru; this figure comes from the release and was not checked against the official report of that edition.

> **Table 18.** *Ecuador's position relative to its Andean neighbours in AI diffusion and readiness.*

| Country | Population that used generative AI, 2nd half 2025 (%) | ILIA 2025: score (rank among 19 countries) |
|---|---|---|
| Colombia | 22.0 | 55.84 (4th) |
| Ecuador | 17.7 | 40.68 (10th) |
| Peru | 14.7 | 51.93 (7th) |
| Bolivia | 11.6 | 26.06 (18th) |

*Note.* Own elaboration based on Microsoft AI Economy Institute (2026) and Soto et al. (2025). The first column is based on Microsoft telemetry, not a household survey; ILIA is a composite index of enabling factors, research and adoption.

**The access gap as a precondition of an AI gap.** Both sources place Ecuador in an intermediate position among its neighbours and below Colombia, but do not explain why. What this thesis's data contribute is the precondition: a household without a connection cannot use online generative AI services, so the access gaps documented in §4.2 —33.5 pp between quintiles, 28.9 pp between Indigenous and mestizo populations and 17.9 pp between urban and rural areas— bound from the start who can use AI. Gmyrek et al. (2024) reach an analogous conclusion with Latin American labor data, including Ecuador: nearly half of the jobs that could benefit from complementarity with generative AI are limited by the lack of use of digital technologies, a more marked effect in poorer countries, so the digital divide acts as a bottleneck for the potential benefits of AI. As far as the review for this thesis could determine, no study measures AI use by household income or education in Andean countries, which prevents empirical verification of that double exclusion; the access data presented here can underpin that design (§5.4).

The prospective and scenario nature of this analysis must be emphasized, which does not respond to a
specific objective of the study but rather projects its findings towards an inequality
popup. Their results depend on price assumptions subject to variation—the tendency to
lower costs could reduce the gap in the future—and they compare the cost of a
individual subscription with the per capita income of the household. However, the empirical anchoring in
the real distribution of income allows us to maintain that, under the price conditions
current laws, access to generative AI would reproduce—and likely intensify—the
socioeconomic stratification pattern documented throughout this chapter. This
projection is taken up again in the discussion and in the recommendations as one of the main
lines of continuity of the study.

---

> **Traceability verification:** each §4.x responds to its specific objective (OE1–OE4)
> and feeds its conclusion (C1–C4); §4.5 delves into SO3 at the microdata level and §4.6
> deepens the territorial dimension of SO2; §4.7 constitutes a complementary prospective projection, unrelated to the specific objectives. Any figure that appears in the summary, the
> discussion or conclusions should appear first here, with its source.

## 4.8 Decomposition of the gap: household characteristics versus unobserved factors

**Data source:** `ml_hogares_tic.csv`; `descomposicion_fairlie.csv`; `descomposicion_fairlie_contribuciones.csv`.

The models in §4.5 show that income, education and other household characteristics are associated with internet access, but they do not say how much of the *difference* in access between two groups reflects the fact that their households differ in those characteristics and how much persists once those characteristics are equalized. This section addresses that question with a non-linear Fairlie (2005) decomposition, an extension of the Blinder (1973) and Oaxaca (1973) decomposition to binary outcomes. The gap between a higher-access group (A) and a reference group (B) is split into an **explained** part, attributable to differences in observed characteristics, and an **unexplained** part, which pools territorial supply, infrastructure, prices, differences in coefficients and unobserved factors. Two contrasts are compared: urban versus rural, and income-per-capita quintile 5 versus quintile 1, in each 2022–2025 wave and in the pooled sample with year fixed effects (n = 34,766 households). The procedure is described in §3.6.3.

The results address whether the gap is mainly due to the socioeconomic characteristics of households or to something they do not explain, and the answer depends on the contrast (Table 19). Between the extreme income quintiles, observed characteristics account for almost the entire gap: in the pooled sample, 36.7 pp of 37.3 pp (98%; 95% CI: 95–102%), and the unexplained component is indistinguishable from zero in every wave except a small value in 2022 (2.9 pp). This result is largely mechanical, because per capita income is the variable that defines the quintiles: the income group contributes 26.4 pp (71% of the pooled gap), the head's education 6.0 pp (16%) and the labor variables 4.7 pp (13%). The urban-rural contrast, by contrast, leaves a material and significant unexplained component: in the pooled sample, 15.0 pp of 24.9 pp (60%; 95% CI: 54–67%) is associated with differences in household characteristics, and 9.9 pp (95% CI: 7.4–12.4 pp) remains unexplained. That residual is larger in 2022 (15.4 pp) and smaller in 2025 (6.1 pp; 95% CI: 1.1–10.6 pp), in line with the narrowing of the urban-rural gap documented in §4.1.2, although the intervals of the individual waves overlap and do not allow us to claim that the reduction differs statistically between years.

> **Table 19.** *Fairlie decomposition of the household internet access gap (percentage points and percentage of the gap), 2022–2025.*

| Contrast | Sample | Total gap (pp) | Explained (pp) [95% CI] | Explained (% of gap) [95% CI] | Unexplained (pp) [95% CI] |
|---|---|---|---|---|---|
| Urban vs. rural | 2022 | 32.0 | 16.6 [13.7, 19.9] | 52 [43, 63] | 15.4 [10.8, 20.2] |
| Urban vs. rural | 2023 | 25.0 | 15.5 [11.6, 20.0] | 62 [52, 74] | 9.5 [5.7, 13.4] |
| Urban vs. rural | 2024 | 25.2 | 15.9 [11.9, 21.2] | 63 [54, 81] | 9.2 [3.6, 13.6] |
| Urban vs. rural | 2025 | 17.7 | 11.6 [6.8, 17.7] | 66 [51, 90] | 6.1 [1.1, 10.6] |
| Urban vs. rural | Pooled | 24.9 | 15.0 [12.9, 17.4] | 60 [54, 67] | 9.9 [7.4, 12.4] |
| Quintile 5 vs. quintile 1 | 2022 | 39.9 | 36.9 [30.8, 43.9] | 93 [88, 98] | 2.9 [0.8, 4.7] |
| Quintile 5 vs. quintile 1 | 2023 | 35.8 | 36.0 [27.0, 47.9] | 101 [93, 107] | −0.2 [−2.4, 2.4] |
| Quintile 5 vs. quintile 1 | 2024 | 40.3 | 42.0 [31.0, 53.2] | 104 [100, 109] | −1.7 [−3.1, 0.1] |
| Quintile 5 vs. quintile 1 | 2025 | 33.4 | 32.4 [21.5, 45.6] | 97 [90, 104] | 1.0 [−1.1, 3.4] |
| Quintile 5 vs. quintile 1 | Pooled | 37.3 | 36.7 [31.6, 41.9] | 98 [95, 102] | 0.6 [−0.7, 1.9] |

*Note.* Authors' elaboration based on ENEMDU-TIC microdata 2022–2025 (INEC, 2025b), weighted by the expansion factor. Non-linear Fairlie (2005) decomposition with pooled logit coefficients (with a group indicator in the urban-rural contrast and without it in the quintile contrast; see text), averaged over 1,000 random orderings of the variables. 95% percentile confidence intervals from a 1,000-replication cluster bootstrap (sector = city + cluster). Quintiles are built by year from weighted household income per capita; the resulting access in July 2025 (Q1 = 50.8%; Q5 = 84.3%) matches the figures published by INEC. Explanatory variables: log income per capita, head's education level, age (and its square), sex, employment and social-security affiliation of the head, household size, number of minors, presence of students and home ownership; neither area nor province is included.

> **Figure 9.** *Decomposition of the household internet access gap: contribution of each variable group and unexplained component, by contrast and year.* *Note. Authors' elaboration based on ENEMDU-TIC microdata 2022–2025 (INEC, 2025b).*

![Figure 9. Decomposition of the household internet access gap by variable group](figures/figura_fairlie.png)

Within the urban-rural contrast, the explained part of the pooled sample is distributed among income (6.7 pp; 27% of the gap), the head's education (3.8 pp; 15%) and the household's demographic variables (4.4 pp; 18%), while the labor variables (0.6 pp) and home ownership (−0.7 pp) contribute little (Figure 9). That is, the lag of rural households is associated with lower income and lower education of the head, but also with a different household composition, and not with a single characteristic. The demographic contribution adds terms of opposite sign (for example, number of minors and household size) that partly offset each other, so it is best read as a set rather than variable by variable.

The unexplained component must not be interpreted as discrimination or as a causal effect of territory. It gathers everything the included variables do not capture: availability and quality of connectivity supply (network coverage, infrastructure), prices and competition among providers, unmeasured household factors (for example, digital skills or preferences) and differences in how the same characteristics relate to access in each group. With the available data this residual cannot be allocated among those explanations; what the decomposition shows is that, in the urban-rural contrast, a considerable part of the gap persists among households with comparable observed characteristics, which is compatible with a role for territorial supply but does not demonstrate it. This reading is consistent with the typology of §4.6, which shows an internal rural lag in 13 of the 24 provinces.

The sensitivity of these results was assessed on three fronts (point estimates for the pooled sample; wave-level detail in `descomposicion_fairlie.csv`). First, the split among groups depends on the order in which variables are substituted, whereas the total explained part does not: under random, fixed and reverse group orderings, income contributes between 7.4 and 7.8 pp in the urban-rural contrast and between 28.1 and 32.5 pp between quintiles, and the remaining groups vary in magnitude but not in sign. Second, excluding the four province-year estimates flagged as unstable in §3.4 (554 households), the explained part of the urban-rural contrast moves from 60% to 63% and that of the quintile contrast from 98% to 97%. Third, the choice of coefficients matters more: with the coefficients of the reference group (B), the explained part is 64% for urban-rural and 97% for quintiles, and with those of the higher-access group (A) it falls to 48% and 66%, respectively, because characteristics relate differently to access in each group; in the quintile contrast, the specification with a group indicator, nearly collinear with income by construction, reduces the explained part to 90%, which is why it is not adopted as the main one. As a validation, the linear Oaxaca-Blinder decomposition (linear probability model) with the same specification yields an explained part of 54% in the urban-rural contrast and 98% between quintiles, matching the non-linear version in direction and magnitude. Overall, the qualitative conclusion —a predominant explained part between quintiles and a non-negligible residual between areas— holds in all specifications, although the exact size of the urban-rural residual, between 35% and 52% of the pooled gap depending on the coefficients used, depends on the specification.

> The technological result of the integrative project—the analytics system that produces,
> integrates and visualizes the data presented in this chapter—is prepared and validated as
> proposed in Chapter V — Proposal Framework, which documents its description, the
> resources used, the development stages and their functional validation (Annex G).

# Chapter VI — Discussion

This chapter interprets the results of Chapter IV—and the technological proposal of the
Chapter V—in light of the theoretical framework and background of Chapter II. The discussion is
organized by specific objective and culminates with the limitations of the study. The general argument that runs through the chapter is that the
empirical findings from the Ecuadorian case are compatible, with nuances, with the theoretical model according to which the digital divide is closely associated with structural socioeconomic inequalities. The Fairlie decomposition (§4.8) adds a central nuance: the gap between income groups is, statistically, almost entirely a difference in household characteristics, whereas about 40% of the urban-rural gap persists among households with comparable observed characteristics.

## 6.1 Discussion by objective

### 6.1.1 On historical evolution (SO1)

The results show a sustained and statistically robust growth in access to
internet —from 32.4% to 71.3% of households and from 45.6% to 80.1% of people between 2014 and
2025—accompanied by a reduction in the urban-rural gap which, however, does not constitute a
significant linear trend (§4.1). This pattern is consistent with the central warning of
Norris (2001) and van Dijk (2020): Expansion of access does not automatically translate into
disappearance of inequalities. The fact that aggregate access is growing
statistically strong (R² = 0.96) while the territorial gap follows a trajectory
irregular (R² = 0.15) empirically illustrates the thesis that gaps shift and
recompose rather than close mechanically. Likewise, the jump in adoption observed in
2020 coincides with what was pointed out by Montalbán Román (2025) about the catalytic effect of
COVID-19 pandemic, which accelerated digital incorporation but on a structure of
pre-existing inequality.

### 6.1.2 About the current diagnosis (OE2)

The 2025 diagnosis confirms that the Ecuadorian digital divide reproduces inequalities
socioeconomic, in line with the framework of Hilbert (2011) and the regional evidence of ECLAC
(2018, 2025). The gaps by income quintile (33.5 pp in household access), by area
(17.9 pp) and by ethnicity (28.9 pp between indigenous and mestizo population) coincide, in sense and
magnitude, with the patterns that ECLAC documents for the region—where the gaps
quintile reached 20 pp and the urban-rural averaged 27 pp. The profile of the excluded
digital identified in §4.2.4 —rural, from the poorest quintile, indigenous and with low level of
instruction—almost exactly reproduces the finding of Botello-Peñaloza (2015) for the
Ecuadorian households in 2013, suggesting that, despite the sharp increase in access in a
decade, the *structure* of exclusion has remained stable. The preeminence of the level
education as the axis of greatest inequality (up to 61.3 pp in individual use) reinforces the role
of human capital that Chinn and Fairlie (2007) place among the main determinants.

The provincial dimension (§4.2.5) expands previous literature, which rarely descends to this
level of disaggregation for Ecuador: the territorial gap of 30.9 pp between Azuay and Napo, the extreme provinces with a stable estimate in 2025, and the volatility of the Amazonian estimates (§4.2.5) qualify the optimism of national improvement and show that aggregate growth can coexist with persistent territorial lags The territorial typology obtained by unsupervised learning (§4.6) specifies
this diagnosis: the 24 provinces do not form a homogeneous continuum but two consolidated profiles —high connectivity with an integrated rural area and medium connectivity with marked rural backwardness— and one atypical case, Pastaza, whose lag profile depends on an unstable estimate and disappears when it is excluded (§4.6).
This finding is in dialogue with Vicente and López (2011), who warned that the regional gap does not
is reduced to the urban-rural dichotomy: in effect, the feature that separates the two groups
majority is not their level of urban access—relatively high in both—but the integration
or the abandonment of its internal rural areas, which shifts the focus of policy from the
provincial average towards the gap *within* each province. Finally, the position
lagging of Ecuador compared to the region (§4.2.7) is consistent with the global gap described
by Norris (2001) and with the diagnosis of the World Bank (2024).

### 6.1.3 About the socioeconomic relationship (SO3)

The hypothesis contrast (§4.3) offers partial support for the theoretical model of determinants. In levels, the strong correlation of internet use with GDP per capita (*r* = 0.93) and with poverty (*r* = −0.71), and the global significance of the regression model (R² = 0.86), are consistent with Chinn and Fairlie (2007) —for whom income is the main determinant— and with Botello-Peñaloza (2015). That association, however, does not withstand the control of the trend (the *p*-value of GDP per capita goes to 0.883) or first differences (§4.3.2), so it is compatible with, and cannot be distinguished from, a common trend of growing series. The weight of the argument therefore falls on the cross-sectional household-level evidence (§4.5 and §4.8). At the aggregate level, two results also require careful reading: the loss of significance of poverty in the multivariate model, explained by the high multicollinearity among predictors (e.g., poverty and urbanization with *r* = −0.96), and the negative and significant sign of education spending, which is interpreted as an unstable result derived from multicollinearity and the short series, especially since the bivariate analysis finds no significant association and its sign reverses when the trend is controlled (Table 9). Reporting this result, rather than omitting it, avoids fitting the hypothesis to the data and is consistent with the recurring warning in the literature not to confuse association with causality.

The household-level predictive model (§4.5) provides a complementary perspective: it works with 8,526 households from the 2025 wave (and 34,766 in 2022–2025), although its predictors may also be correlated. An AUC near 0.80 indicates discrimination capacity on the test partition with socioeconomic variables; it is not by itself an independent test of the statistical hypothesis on the aggregate series. Income, the head's education and composition are among the outstanding predictors, in line with the factors studied by Botello-Peñaloza (2015) in 2013 microdata and by Chinn and Fairlie (2007) across countries; that coincidence does not demonstrate stability of the effects over a decade. The logistic regression and the random forest obtain similar AUC (0.795 and 0.798), and that similarity does not allow ruling out interactions or nonlinear relationships. Finally, the mean AUC over 30 partitions per wave (0.844; 0.818; 0.840 and 0.819) shows no monotonic decline between 2022 and 2025, so the evolution of the AUC is not used to support weaker stratification of access; the descriptive signal available is the narrowing of the Q5/Q1 ratio (from 2.01 to 1.66).

The Fairlie decomposition (§4.8) clarifies what it means for socioeconomic factors to be associated with access. Between the extreme income quintiles, the observed household characteristics account for almost the entire difference (98% of 37.3 pp; 95% CI: 95–102%); this result is largely mechanical, because income defines the quintiles and contributes 26.4 pp (71%) by itself, but the head's education (6.0 pp) and labor variables (4.7 pp; 12%) also contribute. The income gap is therefore, statistically, a gap in household characteristics. Between areas, by contrast, only 60% of the pooled gap is associated with differences in those characteristics (15.0 of 24.9 pp) and 9.9 pp (95% CI: 7.4–12.4 pp), about 40%, remain unexplained (between 35% and 52% depending on the coefficients used). This is compatible with a role for territorial supply and infrastructure —in line with Vicente and López (2011), who warned that the regional gap is not reducible to rurality or income, and with the area gaps above 30 pp documented by ECLAC (2025b)— but does not demonstrate it: the residual also includes prices, unobserved factors and coefficient differences, and without network coverage data (for example, from ARCOTEL at census-sector level) it cannot be apportioned. The policy implications are therefore conditional: demand-side measures (income, education) are associated with the quintile gap, and supply-side measures in rural areas would be relevant for the unexplained urban-rural part, whose relative contribution requires additional information.

In the regional context, Ecuador's urban–rural gap in 2022 (32.1 pp) is smaller than that of Colombia, Peru and Bolivia according to the indicators harmonized by ECLAC (2025a), as shown in Table 6. This suggests that the unexplained urban–rural component (about 40%) arises in a country whose urban–rural gap is not among the widest in the subregion, but it does not allow it to be attributed to supply, nor to know whether the neighbours show a smaller or larger residual, because the Fairlie decomposition was estimated only for Ecuador and national surveys differ in design and area definition.

### 6.1.4 About projections (SO4)

The projections (§4.4) suggest that, if trends continue, internet use would exceed 95% and household access would lie between 89.0% and 94.5% by 2030 depending on the method (94.5% in the trend scenario, which depends on the choice of the second difference; §4.4.1). These scenarios are plausible in light of the historical trajectory and regional experience, but they must be read as conditional extrapolations, not as deterministic forecasts. The most relevant finding for policy is that the horizon for closing the urban-rural gap is distant and uncertain (estimate around 2081, not significant): the gap would not be closed by the mere continuation of the trend. This result is in direct dialogue with van Dijk (2020) and ECLAC (2018, 2025b), who insist that closing the gap requires deliberate intervention —infrastructure, affordability and skills— and not just the spontaneous diffusion of technology.

External validation (§4.4.3) places the extrapolations in two contexts. The own projection of GDP per capita has the same direction as the IMF's, with an average absolute difference of 5.97% in 2025–2030; the growing distance prevents treating that coincidence as predictive validation. Against the ITU and UN connectivity targets, the World Bank's general individual-use indicator would exceed 95% in 2030, while household access would remain at 94.45% and reach that threshold around 2031. The individual-use comparison is indicative because the target refers to persons aged 15 and over; and the difference between individual use and household access does not by itself identify the connection technology or its territorial cause.

### 6.1.5 About the technological product of the integrative project

The developed analytics system fulfills a methodological and applied function: it integrates
scattered official sources, automates the main calculations and presents the results in
a reproducible dashboard. This is consistent with the integrative project modality, in which
The written memory must show not only the diagnosis of the problem, but also a
technological proposal linked to vocational training. In this case, the product does not
It aims to replace the official INEC tabulations or the World Bank indicators; your
contribution consists of articulating them in a common flow of download, cleaning, analysis, prediction and
visualization. In this way, the technological artifact strengthens the traceability of the thesis:
Each result can be located in a source, a script, an endpoint and a dashboard view.

The main strength of the product is its reproducibility. Faced with a problem whose
Data is usually dispersed in portals, ZIP files, spreadsheets and formats
heterogeneous, the API and the dashboard allow you to consult the findings without manually repeating the
integration process. Its limit, however, is that it is an analytical tool of
support for research and not an institutional platform in production; for that reason not
includes authentication, multi-user management, and scheduled automatic update. This
delimitation is adequate for the scope of the study, but draws a clear line for work
futures oriented to institutional deployment.

## 6.2 Limitations of the study

The findings should be interpreted considering the following limitations:

- **Short series.** The INEC TIC series has eleven annual observations (2014–2025);
  Trend coefficients and projection models are sensitive to outliers and
  to the length of the series, which increases the uncertainty, especially in the module
  prospective.
- **Vacuum and methodological break 2020–2021.** There is no ICT data for 2021 and the pandemic period introduces a break that requires cautious interpretation of the comparisons crossing it; Holt and ARIMA treat 2020 and 2022 as consecutive years, and the sensitivity tests of §4.4.1 (2021 as missing or interpolated) lower the 2030 household access projection to between 89.4% and 89.8%.
- **Multicolinearity in the explanatory model.** The high correlation between the factors
  socioeconomic limits the interpretation of the individual regression coefficients
  multiple, as discussed in §6.1.3.
- **Observational and secondary nature of the data.** Both the aggregate analysis and the
  household level model are based on official observational data; describe associations,
  no causal effects, and the INEC sampling design is assumed.
- **Scope of the Fairlie decomposition.** The decomposition of the gap (§4.8) is associational
  and sensitive to specification: the unexplained component gathers territorial supply,
  infrastructure, prices, coefficient differences and unobserved factors, and its size changes
  with the coefficients and ordering used.
- **Inference without correction for the complex sample design.** Point estimates are weighted with the ENEMDU expansion factor, but the scikit-learn logistic regression yields no standard errors, is penalized (L2) and its coefficients are read as associations, not effects; model metrics (AUC, accuracy) are descriptive. The Fairlie decomposition intervals come from a cluster bootstrap that respects neither the survey strata nor the correlation of the same sector across years, so they may be somewhat narrow. Inference with the survey design would require a weighted binomial generalized linear model with clustered errors (or a survey package).
- **Aggregate series with trend and influential observations.** The aggregate associations (§4.3) are computed between annual series sharing a common trend, which exposes the coefficients to the risk of spurious correlation (Granger & Newbold, 1974); a trend model and a first-difference model were therefore added, in which the GDP per capita association does not hold (§4.3.2). Residual autocorrelation was not corrected, no formal unit-root tests were applied to the explanatory series and the multiple regression is estimated with 17 annual observations, in which the year 2000 is highly influential, limiting statistical power and the robustness of inference.
- **Scope of the machine learning model.** The household model is repeated cross-sectional (it does not follow the same households over time), its discriminative capacity is moderate (AUC ≈ 0.80), its accuracy exceeds the no-information rate by only about 6 pp and its specificity is low (0.44): it detects fewer than half of the households without access at the 0.5 threshold. The test partition is random (the sector-grouped validation reported for 2025 gives a similar AUC) and calibration is only approximate (mean absolute difference of 3.5 pp per decile). The provincial typology groups only 24 units with moderate clustering quality (silhouette = 0.35), so it should be read as a descriptive targeting instrument and not as a definitive classification; moreover, the Pastaza profile depends on an unstable estimate and disappears when it is excluded.
- **Provincial estimates with small subsamples.** The figures by province, especially the rural section, are based on small samples and carry a greater margin of error; moreover, in four of the 96 province-year estimates a single census sector holds more than 40 % of the expansion weight (§3.4), so they are flagged as unstable. Even when not flagged, provinces with small subsamples remain noisy; for example, Napo in 2025 is estimated from n = 131 households and Morona Santiago from n = 94.
- **Transition of the ENEMDU sampling frame.** INEC is migrating the ENEMDU sampling frame from the 2010 census to the 2022 census, which could affect the future comparability of the series (Sánchez Pazmiño, 2026). In addition, this thesis's provincial estimates are not a design domain of the survey (§3.4) and their weight totals are not stable across waves.
- **Limited external validation.** The comparison with the 2022 Census (§4.2.6) is a level-plausibility check: the reference moment and the definition differ (fixed internet versus household internet access), and the instability criterion does not explain all low provincial estimates. The AI sources of §4.7 come from corporate telemetry and a composite index, not from a household survey, and do not allow disaggregation by income or education.
- **Conceptual differences between sources.** Poverty by INEC national line is not
  directly comparable with the international poverty of the World Bank ($2.15/day), and the
  World Bank indicators lag one to two years behind those of INEC;
  For this reason, they are used as complementary perspectives and not as a unique series.
- **Scope limited to the first level of the gap.** The study measures access and use (first
  level), but not the skills or results of use (second and third level; Hargittai,
  2002; van Dijk, 2020), which would require different instruments.
- **Scope of the technological product.** The dashboard was developed as an artifact of
  reproducible research, not as an institutional system in production. Therefore, his
evaluation is limited to the functional and analytical consistency of your views, endpoints and data,
  not including load testing, security or end-user adoption.

These limitations do not invalidate the findings, but they delimit their scope and support the
future research lines proposed in §5.4.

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

# Conclusions and recommendations

## Conclusions

**C1 (responds to OE1 — historical evolution).** Access to technological resources in the
Ecuador grew in a sustained and statistically significant manner during 2014–2025: the
Home internet access went from 32.4% to 71.3% and internet use by people of
45.6% to 80.1%, with growth rates that place indicators such as ownership of
smartphone and the reduction of digital illiteracy among the most dynamic. The
The urban-rural gap reached its minimum for the period in 2025 (17.9 pp in households; 16.8 pp in
people), but its trajectory was irregular and its reduction does not constitute a trend
statistically robust linear. It is concluded that the country has made decisive progress in the
first level of the digital divide, without this yet implying territorial convergence
consolidated.

**C2 (responds to OE2 — current diagnosis).** The objective of diagnosing and disaggregating the current gap was met on the July 2025 wave. The gap remains strongly associated with socioeconomic conditions: access rises with income quintile (33.5 pp between Q1 and Q5), is lower in rural areas (17.9 pp) and among the Indigenous population (28.9 pp relative to the mestizo), and its axis of greatest inequality is educational level, with up to 61.3 pp. The breakdown by sex behaves differently: the gap is small and of varying sign. The profile of the digitally excluded corresponds to those who accumulate disadvantages —rural households, in the poorest quintile, Indigenous and with low education.

Regionally, Ecuador lags its peers in internet use: with 77.2% it ranks last among the six World Bank (2026) references in 2024, although it ranks third in fixed broadband subscriptions. Territorially, the gap between the best-connected province (Azuay) and the least connected with a stable estimate (Napo) reaches 30.9 pp in 2025; a point estimate including Pastaza reaches 66.0 pp but rests on a single census sector holding 61.6% of its expansion weight (§4.2.5), and provincial subsamples call for caution. The comparison with the 2022 Census (§4.2.6) supports that the estimates flagged as unstable are far from the census level and close to the value without the dominant sector, although the instability criterion does not explain all low estimates. The territorial typology built by unsupervised learning identifies two consolidated provincial profiles: ten high-connectivity provinces with an integrated rural area and thirteen medium-connectivity provinces whose characteristic problem is the lag of their internal rural areas; Pastaza is isolated as an atypical case whose profile depends on an unstable estimate. It is concluded that aggregate growth in access coexists with persistent structural inequalities and that public policy faces two established territorial problems and one case that requires better measurement. The Fairlie decomposition (§4.8) adds that the gap between income quintiles (37.3 pp in the pooled sample) is associated almost entirely (98%) with differences in observed household characteristics, largely mechanically because income defines the quintiles, whereas for the pooled urban-rural gap (24.9 pp) only 60% is associated with those characteristics and 9.9 pp (95% CI: 7.4–12.4 pp), about 40%, remains unexplained; that residual is compatible with a role for territorial supply and infrastructure, but the data cannot demonstrate it.

**C3 (responds to OE3 — socioeconomic relationship).** The objective of determining the statistical relationship was met with a more nuanced result than expected. In the levels specification, internet use correlates very strongly and positively with GDP per capita (*r* = 0.93) and negatively with extreme poverty (< 2.15 USD/day; *r* = −0.71), and the multiple regression model is globally significant (R² = 0.86; *p* < 0.001), with GDP per capita as the only individually significant predictor in the expected direction; poverty loses significance in the multivariate model, education spending shows a sign contrary to that expected and unemployment is not significantly associated with internet use. Hence **H0 is rejected only in levels**: with a linear trend added, GDP per capita ceases to be significant (*p* = 0.883) and in first differences no predictor is, so the aggregate association is compatible with a common trend and cannot be distinguished from it. Support for the research hypothesis at the aggregate level is therefore partial and weak, and multicollinearity, the short series and the influence of the year 2000 limit the interpretation of the coefficients. The household-level machine learning model provides complementary cross-sectional evidence that does not depend on a time trend: with exclusively socioeconomic variables —per capita income, the head's education and household composition— the classifiers anticipate a household's internet access with an AUC near 0.80, although the gain in accuracy over the majority class is modest (about 6 pp) and specificity is low (0.44), and the signs of the coefficients for household size, number of minors, income and the head's education remain across the four waves analyzed (2022–2025). It is concluded that socioeconomic factors —particularly income and education— are associated with technological access, more solidly in the household evidence than in the aggregate series, without authorizing causal inference.

**C4 (responds to OE4 — future).** The objective of projecting the evolution of access and estimating the horizon for closing the gap was met with a retrospectively evaluated procedure: Holt's double exponential smoothing as the central method, linear regression (OLS) and ARIMA as independent contrasts, and per-series selection by the lowest MAPE in a two-year retrospective validation. If trends continue, access indicators would keep growing toward 2030: internet use above 95% and household access between 89.0% and 94.5% depending on the method (94.5% in the trend scenario, which depends on the second difference of the selected ARIMA; with differencing fixed by KPSS or with the 2021 gap declared, ARIMA projects between 89.8% and 90.8%). As external contrast, the own projection of GDP per capita keeps the direction of the IMF forecast, with an average absolute difference of 5.97% that grows toward 2030; this comparison between forecasts does not validate its accuracy. Against the ITU and UN universal connectivity targets, the World Bank series would exceed the numerical 95% threshold in 2030, but its reference population differs from the target for persons aged 15 and over; household access would remain below under all methods. The horizon for closing the urban-rural gap, by contrast, is distant and uncertain, because the decline trend is not significant. It is concluded that the territorial gap would not close through the mere continuation of the trend and that its closure depends on deliberate public policy interventions.

**General conclusion (answers the central question).** Socioeconomic factors are associated with access to technological resources in Ecuador: income, poverty, educational level, area of residence, ethnic belonging and provincial location are consistently associated with who gains access and who is excluded, more solidly in household data than in the aggregate series, where the levels association cannot be distinguished from a common trend. The Fairlie decomposition qualifies a purely socioeconomic reading: the gap between income quintiles is, statistically, almost entirely a gap in household characteristics (largely mechanical), whereas about 40% of the urban-rural gap remains among households with comparable observed characteristics, which is compatible with a role for territorial supply and infrastructure but is not demonstrated. Access grew notably over the last decade, but the underlying inequalities persist, so closing the gap appears to require targeted policies —on household socioeconomic conditions and, for the rural gap, on supply— aimed at the most lagging groups and territories, rather than confidence in spontaneous diffusion of the technology.

## Recommendations

**To public policy (MINTEL and connectivity entities).** Focus investment on
connectivity in the groups and territories identified as most excluded: rural areas,
households from the lowest income quintile, the indigenous population and, as a priority,
the Amazonian and central highland provinces with the greatest lag (particularly Napo and Morona Santiago, which lag on stable estimates, and the other Amazonian provinces; Pastaza first requires a better-measured estimate). Given that the educational level is the main axis of inequality, the
Connectivity policies must be accompanied by literacy and skills programs
digital, thus addressing not only the first level of the gap, but also the second. The
territorial typology of §4.6 allows this recommendation to be translated into a **strategy of
differentiated targeting by profile**, which is summarized in Table 20: not all provinces
face the same problem, so the same budget performs more if it is allocated according to the
profile of each territory.

> **Table 20.** *Suggested policy targeting strategy according to the territorial profile
> identified (§4.6).*

| Territorial profile | Provinces (n) | Dominant diagnosis | Suggested intervention priority |
|---|---|---|---|
| High connectivity | 10 | Relatively integrated urban and rural access (U-R gap ≈ 7 pp) | Universalize the final stretch and consolidate the second level of gap: digital skills and uses, quality and affordability of the service. |
| Average connectivity / rural lag | 13 | Acceptable urban access but lagging rural area (U-R gap ≈ 24 pp) | Extension of fixed broadband infrastructure to rural parishes; targeted subsidy to low-income rural households. Within the group, prioritize the Amazonian provinces with a stable estimate (Napo, Morona Santiago and Orellana). |
| Atypical profile (unstable estimate) | 1 (Pastaza) | Unstable 2025 estimate (one sector holds 61.6% of the weight); the low access and the 56 pp U-R gap are inconclusive | Improve measurement before intervening (enlarge the subsample or pool several years) and, meanwhile, include it in the targeting of the Amazonian provinces. |

*Note.* Own elaboration based on the profiles in §4.6. The strategy assumes that the
Profile targeting is more cost-efficient than uniform allocation, given that the
characteristic problem differs between groups (universalization vs. internal rural gap); the case of Pastaza depends on an unstable estimate (§4.6).

**To academia.** Extend the home-level modeling initiated in this study toward designs
longitudinal panel studies that follow the same households over time and allow us to approximate
causal relationships beyond association; incorporate the dimensions of skills and
results of use (second and third level of the gap), not captured by the indicators of
access; and refine the territorial typology with more features (quality and affordability of the
service) and smaller scale units (cantons).

**Technical / system.** Keep the custom data integration pipeline up to date
that INEC and the World Bank publish new measurements; expand and consolidate the
provincial disaggregation incorporated in this study; strengthen projection models
as more observations accumulate, periodically reevaluating the method recommended by
backtesting; and retrain machine learning models with each new wave of the
ENEMDU-TIC, monitoring the evolution of its discriminative capacity as an indirect indicator
of access destratification.

**To the technological product.** Prepare a deployable version of the dashboard with documentation of
usage, data versioning, scheduled source updates, and quality testing more
broad (performance, accessibility and basic security). This would allow the system to go from
Reproducible academic artifact to institutional consultation and decision support tool.

## Future research lines

- Causal modeling of the determinants of access (beyond correlation), taking advantage
  Longitudinal microdata and appropriate inference techniques.
- Higher resolution territorial analysis (cantonal and parish) and its internal gaps.
- Incorporation of service quality (speed, affordability) and skills and
  digital uses, to address the second and third level of the gap.
- Evaluation of the impact of public connectivity policies on the effective closure of
  the identified gaps.
- As far as the review for this thesis could determine, no study measures AI use by household income or education in Andean countries; the access data of this work can serve as the basis for that design (Microsoft AI Economy Institute, 2026; Soto et al., 2025).
- Supply data (network coverage by census sector, prices, fixed-internet subscriptions from ARCOTEL; Estacio Corozo, 2026) to apportion the urban-rural residual of the Fairlie decomposition among supply, prices and unobserved factors.
- Small-area estimation (Fay-Herriot or Bayesian models; Fúquene-Patiño, 2025, preprint without peer review) to stabilize provincial and cantonal estimates, together with the use of the 2022 Census cantonal tabulations.

# References

> APA 7, alphabetical order by personal or institutional author, hanging indentation. **Only
> effectively cited in the text**; and everything mentioned should be here.

Blinder, A. S. (1973). Wage discrimination: Reduced form and structural estimates. *The Journal of Human Resources, 8*(4), 436–455. https://doi.org/10.2307/144855

Estacio Corozo, K. L. (2026). Crecimiento y concentración territorial del internet fijo en Ecuador: Comparación provincial 2024-2025. *Revista InGenio, 9*(2), 96–106. https://doi.org/10.18779/ingenio.v9i2.1292

Fairlie, R. W. (2004). Race and the digital divide. *Contributions in Economic Analysis & Policy, 3*(1), 1–38. https://doi.org/10.2202/1538-0645.1263

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Oaxaca, R. (1973). Male-female wage differentials in urban labor markets. *International Economic Review, 14*(3), 693–709. https://doi.org/10.2307/2525981

World Bank. (2024). *Digital economy for Latin America and the Caribbean: Country diagnosis, Ecuador*. https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099028101262416449

World Bank. (2026). *World Development Indicators* [Data set]. https://data.worldbank.org/indicator

Botello-Peñaloza, H. A. (2015). Determinants of internet access: Evidence from households in Ecuador. *Lattice, 11*(2), 12–19. https://doi.org/10.18041/entramado.2015v11n2.22205

Breiman, L. (2001). Random forests. *Machine Learning, 45*(1), 5–32. https://doi.org/10.1023/A:1010933404324

Broadband Commission for Sustainable Development. (2018). *Advocacy target 2: Affordability — entry-level broadband services at less than 2% of monthly gross national income per capita*. International Telecommunication Union & UNESCO. https://www.broadbandcommission.org/advocacy-targets/2-affordability/

Centro Nacional de Inteligencia Artificial & Comisión Económica para América Latina y el Caribe. (2026, October 20). *ILIA 2026: 4ta edición revela que América Latina y el Caribe se juegan su futuro en IA en la colaboración regional para datos, talento y cómputo* [Press release]. CENIA. https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/

Cervantes Díaz, D. J., & Morales Caluña, E. R. (2026). Digital inequality in Ecuador: A multivariate analysis of ICT access and use using multiple correspondence analysis (MCA) and ENEMDU 2025 data. *Frontiers in Sociology, 11*, Article 1770327. https://doi.org/10.3389/fsoc.2026.1770327

Chinn, M. D., & Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Economic Commission for Latin America and the Caribbean. (2018). *State of broadband in Latin America and the Caribbean 2017* (LC/TS.2018/11). United Nations. https://www.cepal.org/es/publicaciones/43365-estado-la-banda-ancha-america-latina-caribe-2017

Economic Commission for Latin America and the Caribbean. (2025a). *Households with Internet access (fixed and/or mobile broadband), by geographic area and by income quintile* [Indicators 4891 and 4052] [Data set]. CEPALSTAT. https://statistics.cepal.org/portal/cepalstat/

Economic Commission for Latin America and the Caribbean. (2025b). *Overcoming the development traps of Latin America and the Caribbean in the digital era: The transformative potential of digital technologies and artificial intelligence* (LC/CMSI.9/3/Rev.1). United Nations. https://www.cepal.org/es/publicaciones/80841-superar-trampas-desarrollo-america-latina-caribe-la-era-digital-potential

Constitution of the Republic of Ecuador. (2008). Official Registry 449 of October 20, 2008.

Cruz-Jesus, F., Vicente, M. R., Bacao, F., & Oliveira, T. (2016). The education-related digital divide: An analysis for the EU-28. *Computers in Human Behavior, 56*, 72–82. https://doi.org/10.1016/j.chb.2015.11.027

Draper, N. R., & Smith, H. (1998). *Applied regression analysis* (3rd ed.). Wiley.

International Monetary Fund. (2026). *World Economic Outlook database: April 2026* [Dataset]. International Monetary Fund. https://www.imf.org/en/Publications/WEO

Fúquene-Patiño, J. (2025). *Fully Bayesian spectral clustering and benchmarking with uncertainty quantification for small area estimation* [Preprint]. arXiv. https://doi.org/10.48550/arXiv.2512.15643

Galperin, H., & Arcidiacono, M. (2021). Employment and the gender digital divide in Latin America: A decomposition analysis. *Telecommunications Policy, 45*(7), Article 102166. https://doi.org/10.1016/j.telpol.2021.102166

Gmyrek, P., Winkler, H., & Garganta, S. (2024). *Buffer or bottleneck? Employment exposure to generative AI and the digital divide in Latin America* (ILO Working Paper 121). International Labour Office; The World Bank. https://doi.org/10.54394/TFZY7681

Granger, C. W. J., & Newbold, P. (1974). Spurious regressions in econometrics. *Journal of Econometrics, 2*(2), 111–120. https://doi.org/10.1016/0304-4076(74)90034-7

Gujarati, D. N., & Porter, D. C. (2009). *Basic econometrics* (5th ed.). McGraw-Hill.

Hargittai, E. (2002). Second-level digital divide: Differences in people's online skills. *First Monday, 7*(4). https://doi.org/10.5210/fm.v7i4.942

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Holt, C. C. (2004). Forecasting seasonals and trends by exponentially weighted moving averages. *International Journal of Forecasting, 20*(1), 5–10. https://doi.org/10.1016/j.ijforecast.2003.09.015 (Original work published 1957)

Hosmer, D. W., Lemeshow, S., & Sturdivant, R. X. (2013). *Applied logistic regression* (3rd ed.). Wiley. https://doi.org/10.1002/9781118548387

Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3rd ed.). OTexts. https://otexts.com/fpp3/

National Institute of Statistics and Censuses. (2023). *Population and Housing Census 2022: Use of Information and Communication Technologies* [Tabulation]. https://www.censoecuador.gob.ec/resultados-censo/

National Institute of Statistics and Censuses. (2025). *Income poverty: December 2025 results* [Data set]. https://www.ecuadorencifras.gob.ec/pobreza-por-ingresos/

National Institute of Statistics and Censuses. (2025). *Information and Communication Technologies (ICT): Results July 2025* [Data set]. https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

International Telecommunication Union. (2023). *Measuring digital development: Facts and figures 2023*. https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx

International Telecommunication Union & Office of the Secretary-General's Envoy on Technology. (2022). *Achieving universal and meaningful digital connectivity: Setting a baseline and targets for 2030*. UTI. https://www.itu.int/itu-d/meetings/statistics/umc2030/

Katz, R., Valencia, R., Callorda, F., Puig Gabarró, P., García Zaballos, A., Iglesias Rodríguez, E., & Dalio, M. (2024). *Impacto de la conectividad digital en hogares liderados por mujeres, individuos de pueblos indígenas o afrodescendientes en Ecuador* (Monografía IDB-MG-01177). Banco Interamericano de Desarrollo. https://doi.org/10.18235/0012873

James, G., Witten, D., Hastie, T., & Tibshirani, R. (2021). *An introduction to statistical learning: With applications in R* (2nd ed.). Springer. https://doi.org/10.1007/978-1-0716-1418-1

Organic Telecommunications Law. (2015). Official Registry Supplement No. 439 of February 18, 2015. https://www.telecomunicaciones.gob.ec/wp-content/uploads/downloads/2016/05/Ley-Org%C3%A1nica-de-Telecomunicaciones.pdf

MacQueen, J. (1967). Some methods for classification and analysis of multivariate observations. In L. M. Le Cam & J. Neyman (Eds.), *Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability* (Vol. 1, pp. 281–297). University of California Press.

Martin, R. C. (2017). *Clean architecture: A craftsman's guide to software structure and design*. Prentice Hall.

Microsoft AI Economy Institute. (2026). *Global AI adoption in 2025: A widening digital divide* [Report]. Microsoft. https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf

Ministry of Telecommunications and the Information Society. (2022). *Digital Transformation Agenda of Ecuador 2022-2025* (Agreement No. MINTEL-MINTEL-2022-022). https://www.telecomunicaciones.gob.ec/wp-content/uploads/2022/08/Atrabajo-Nro.-MINTEL-MINTEL-2022-022-Agenda-de-Transformacion-Digital.pdf

Ministry of Telecommunications and the Information Society. (2025). *Política Pública de Transformación Digital 2025-2030* (Acuerdo Ministerial Nro. MINTEL-MINTEL-2025-0005). Registro Oficial, Suplemento N.º 15, April 8, 2025. https://strapi.lexis.com.ec/uploads/SRO_15_20250408_54e3378d79.pdf

Močnik, D., & Širec, K. (2010). The determinants of Internet use controlling for income level: Cross-country empirical evidence. *Information Economics and Policy, 22*(3), 243–256. https://doi.org/10.1016/j.infoecopol.2010.01.002

Montalbán Román, E. O. (2025). *The digital divide and its impact on social inequality* [Academic essay, Universidad Laica Eloy Alfaro de Manabí]. ULEAM Digital Repository. https://repositorio.uleam.edu.ec/handle/123456789/8611

Muñoz Olvera, E. Y., Jácome Bastidas, E. G., & Medina Espinoza, G. J. (2024). Analysis of the digital divide and access to technological resources in secondary education institutions in Ecuador. *Ciencia Latina Multidisciplinary Scientific Magazine, 8*(2), 6698–6719. https://doi.org/10.37811/cl_rcm.v8i2.11086

Norris, P. (2001). *Digital divide: Civic engagement, information poverty, and the Internet worldwide*. Cambridge University Press. https://doi.org/10.1017/CBO9781139164887

OpenAI. (2026). *ChatGPT — Pricing* [Plus plan, 20 USD per month]. Retrieved July 19, 2026, from https://openai.com/chatgpt/pricing/

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., & Duchesnay, É. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830. https://jmlr.org/papers/v12/pedregosa11a.html

Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner's approach* (8th ed.). McGraw-Hill Education.

Rousseeuw, P. J. (1987). Silhouettes: A graphical aid to the interpretation and validation of cluster analysis. *Journal of Computational and Applied Mathematics, 20*, 53–65. https://doi.org/10.1016/0377-0427(87)90125-7

Runfola, D., Anderson, A., Baier, H., Crittenden, M., Dowker, E., Fuhrig, S., Goodman, S., Grimsley, G., Layko, R., Melville, G., Mulder, M., Oberman, R., Panganiban, J., Peck, A., Seitz, L., Shea, S., Slevin, H., Youngerman, R., & Hobbs, L. (2020). geoBoundaries: A global database of political administrative boundaries. *PLOS ONE, 15*(4), Article e0231866. https://doi.org/10.1371/journal.pone.0231866

Sánchez Pazmiño, D. (2026, 9 de octubre). *Apagón estadístico: ¿qué está pasando en el INEC en 2026?* El Quantificador. https://elquantificador.org/post/economia/2026-10-09-apagon-estadistico-inec/

Scheerder, A., van Deursen, A. J. A. M., & van Dijk, J. A. G. M. (2017). Determinants of Internet skills, uses and outcomes. A systematic review of the second- and third-level digital divide. *Telematics and Informatics, 34*(8), 1607–1624. https://doi.org/10.1016/j.tele.2017.07.007

Soto, Á., Durán, R., Moreno, A., Adasme, S., Rovira, S., Jordán, V., & Poveda, L. (Coords.). (2025). *Índice Latinoamericano de Inteligencia Artificial (ILIA) 2025* (Documentos de Proyectos LC/TS.2025/68). Comisión Económica para América Latina y el Caribe; Centro Nacional de Inteligencia Artificial. https://indicelatam.cl/wp-content/uploads/2025/10/Documento_ILIA_2025.pdf

Strobl, C., Boulesteix, A.-L., Zeileis, A., & Hothorn, T. (2007). Bias in random forest variable importance measures: Illustrations, sources and a solution. *BMC Bioinformatics, 8*, Article 25. https://doi.org/10.1186/1471-2105-8-25

"Eloy Alfaro" Secular University of Manabí. (s.f.). *Systems Engineering* [Institutional repository collection]. ULEAM Digital Repository. https://repositorio.uleam.edu.ec/handle/123456789/17

van Dijk, J. A. G. M. (2020). *The digital divide*. Polity Press.

Veintimilla Rojas, C. M. (2025). *Analysis of electronic government and the technological gap in Ecuador* [Degree thesis, Private Technical University of Loja]. UTPL Institutional Repository. https://dspace.utpl.edu.ec/handle/29.500.19856/73447

Vicente, M. R., & López, A. J. (2011). Assessing the regional digital divide across the European Union-27. *Telecommunications Policy, 35*(3), 220–237. https://doi.org/10.1016/j.telpol.2010.12.013

Wickham, H. (2014). Tidy date. *Journal of Statistical Software, 59*(10), 1–23. https://doi.org/10.18637/jss.v059.i10

Wooldridge, J. M. (2025). *Introductory econometrics: A modern approach* (8th ed.). Cengage Learning.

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
