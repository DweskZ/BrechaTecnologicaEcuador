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
