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
