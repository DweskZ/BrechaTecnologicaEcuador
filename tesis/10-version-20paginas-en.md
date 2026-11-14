# Technological divide in Ecuador: access, use, and digital inequalities

## Cover

**Authors:** Luis Emilio Figueroa Arteaga and Carlos Chile Silva

**Program:** Software Engineering

**Institution:** Universidad Laica Eloy Alfaro de Manabí

**Modality:** Integrative Project (condensed version of the degree work)

**Advisor:** Ing. Jorge Sergio Herrera Tapia

**Date:** November 2026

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

**Keywords:** digital divide, socioeconomic factors, internet access, Fairlie decomposition, Ecuador.

## Introduction

Internet access in Ecuador grew strongly over the last decade, but the data for studying who is left out and why are scattered across different official sources. This work integrates them into a reproducible system and analyzes how socioeconomic factors are related to access to technological resources. Only the first level of the digital divide (access and use) is measured, not the skills or the outcomes of use, and all the findings describe associations, not causes (Hilbert, 2011).

## Problem statement

**Central question:** how are socioeconomic factors related to access to technological resources in Ecuador during the study period? The national average conceals inequalities by area, income, education, ethnicity, and province, and the official figures cannot be easily crossed. The work answers four guiding questions: how access evolved, what the current state of the divide is, what association exists with socioeconomic factors, and what the trends indicate for the future.

## Objectives

**General objective**

To analyze the relationship between socioeconomic factors and access to technological
resources in Ecuador, using data analytics techniques applied to official
INEC and World Bank sources, in order to characterize the digital divide in
its historical, current, explanatory, and prospective dimensions.

**Specific objectives**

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

## Hypotheses

The study is quantitative and of correlational-explanatory scope; it therefore formulates associational hypotheses in two pairs, one for each level of analysis, with a significance level α = 0.05 (§1.5 of the complete thesis).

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

## Summarized theoretical framework

The digital divide is inequality in the access to, use of, and outcomes of use of technologies (Hilbert, 2011); income, education, and territory are among its determinants (Chinn & Fairlie, 2007). The Fairlie (2005) decomposition separates a gap into a part explained by characteristics and an unexplained part, without identifying causal effects. The diffusion of a technology follows an S-shaped curve with saturation (Rogers, 2003), so an extrapolated line may overestimate access.

## Methodology

The design is non-experimental, with annual series (2000–2025) and repeated cross-sections of different households, not a panel. The data are secondary: INEC (2025b) and World Bank (2026) indicators and the microdata of the ENEMDU ICT module from July 2022 to 2025 (34,766 households), with the INEC expansion factor. A provincial estimate is unstable if a single sector concentrates more than 40% of the weight (4 of 96). Correlation and multiple regression were applied, along with projections with Holt, linear regression, and ARIMA validated by *backtesting* (Hyndman & Athanasopoulos, 2021), logistic regression, random forest, K-means, and the Fairlie decomposition. The product is a REST API and a dashboard of eight analytical views and a defense mode, with 103 *backend* tests passing and no usability evaluation.

## Results

Household access went from 32.4% to 71.3% between 2014 and 2025 and internet use by people, from 45.6% to 80.1%. In 2025 the gap was 17.9 pp between areas and 33.5 pp between quintiles; households whose head has no education had 38.0% access compared with 88.5% with higher education. Among provinces with a stable estimate, the observed range was 30.9 pp (Azuay, 86.3%, and Napo, 55.4%); Pastaza is an unstable estimate. The household model has an AUC of 0.795. In 2030 household access would stand between 89.0% and 94.5%. The detail and the contrasts appear in the conclusions.

## Discussion

The growth of access does not imply equality: income and education are consistently associated with household access, and the aggregate association with GDP is compatible with a common trend. The main limitations are the short series, the small provincial subsamples, a model of moderate performance, and inference without the full complex sampling design.

## Conclusions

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

**Technological conclusion of the integrative project.** The product converts scattered information into a functional system (*backend*, statistical services, and a dashboard of eight analytical views) that makes it possible to reproduce the central results and verify the figures, within the scope of a functional validation and without a usability evaluation with users.

## Recommendations

To MINTEL: target investment at rural households, the poorest quintile, and the Indigenous population, and prioritize Napo, Morona Santiago, and Orellana; to INEC: expand the provincial subsample or produce small-area estimates; to ARCOTEL: make coverage and price data available; to ULEAM: prepare a deployable version of the dashboard. The § references correspond to the complete thesis.

## References

Chinn, M. D., & Fairlie, R. W. (2007). The determinants of the global digital divide: A cross-country analysis of computer and internet penetration. *Oxford Economic Papers, 59*(1), 16–44. https://doi.org/10.1093/oep/gpl024

Fairlie, R. W. (2005). An extension of the Blinder-Oaxaca decomposition technique to logit and probit models. *Journal of Economic and Social Measurement, 30*(4), 305–316. https://doi.org/10.3233/JEM-2005-0259

Hilbert, M. (2011). The end justifies the definition: The manifold outlooks on the digital divide and their practical usefulness for policy-making. *Telecommunications Policy, 35*(8), 715–736. https://doi.org/10.1016/j.telpol.2011.06.012

Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and practice* (3rd ed.). OTexts. https://otexts.com/fpp3/

Instituto Nacional de Estadística y Censos. (2025b). *Tecnologías de la Información y Comunicación (TIC): Resultados julio 2025* [Data set]. Retrieved April 9, 2026, from https://www.ecuadorencifras.gob.ec/tecnologias-de-la-informacion-y-comunicacion-tic

Rogers, E. M. (2003). *Diffusion of innovations* (5th ed.). Free Press.

World Bank. (2026). *World Development Indicators* [Data set]. Retrieved April 9, 2026 (regional comparison: June 12, 2026), from https://data.worldbank.org/indicator
