# Chapter VI — Discussion

This chapter interprets the results of Chapter IV—and the technological proposal of the
Chapter V—in light of the theoretical framework and background of Chapter II. The discussion is
organized by specific objective and culminates with the limitations of the study. The general argument that runs through the chapter is that the
Empirical findings from the Ecuadorian case confirm, with nuances, the theoretical model according to the
which the digital divide is a technological expression of socioeconomic inequalities
structural.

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
lagging of Ecuador compared to the region (§4.2.6) is consistent with the global gap described
by Norris (2001) and with the diagnosis of the World Bank (2024).

### 6.1.3 About the socioeconomic relationship (SO3)

The hypothesis contrast (§4.3) supports the theoretical model of determinants: the strong
correlation of internet use with GDP per capita (*r* = 0.93) and with poverty
(*r* = −0.71), and the global significance of the regression model (R² = 0.86), confirm that
Socioeconomic factors are significantly associated with technological access, in full
coincidence with Chinn and Fairlie (2007) —for whom income is the determinant
main—and with Botello-Peñaloza (2015). However, two results require further reading.
careful First, the loss of significance of poverty in the multivariate model, despite
to its strong bivariate correlation, is explained by the high multicollinearity between the
predictors (e.g. poverty and urbanization with *r* = −0.96), a methodological problem
known in this type of models. Second, the negative and significant sign of spending on
education contradicts theoretical expectation; rather than interpreting it as a substantive effect
—which would lack theoretical support—, is interpreted as a statistical artifact derived
of multicollinearity and the short series, especially when the bivariate analysis does not find
significant association. Report this result transparently, rather than omitting it,
is consistent with the requirement of methodological honesty and with the warning, recurring in
literature, not to confuse association with causality.

The predictive model at the household level (§4.5) reinforces this conclusion from a design that
precisely overcomes the two weaknesses of aggregate analysis—the short series and the
multicollinearity—by working with 8,526 individual households from the 2025 wave (and 34,766 in
the set 2022–2025). That a classifier fed exclusively with variables
socioeconomic conditions reach an AUC close to 0.80 demonstrates that the socioeconomic condition of the
home contains sufficient information to anticipate your access to the Internet, which constitutes
an independent confirmation—on another scale and with another technique—of the rejection of the hypothesis
null. The identified determinants (per capita income, educational level of the head of
home, household composition) coincide with those that Botello-Peñaloza (2015) found with a
logit model on the 2013 microdata, indicating that the structure of exclusion has
remained stable for more than a decade, and with the weight of income and human capital
which Chinn and Fairlie (2007) document across countries. The practical equivalence between
logistic regression and random forest (AUC of 0.795 versus 0.797) also provide a
relevant methodological nuance: the relationship between socioeconomic condition and access is
essentially additive and monotonic, without complex interactions that the linear model does not capture
(James et al., 2021). Finally, the monotonic decline of the AUC between 2022 and 2025 (from 0.834 to
0.795) admits a substantive reading consistent with Cruz-Jesus et al. (2016), who
documented the gradual reduction – without disappearance – of the digital educational gap in Europe:
As access becomes more widespread, it loses socioeconomic stratification; inequality does not
disappears, but fades at the margin.

### 6.1.4 About projections (SO4)

The projections (§4.4) suggest that, if trends continue, Internet use
would exceed 95% and household access would be around 91% by 2030. These scenarios are
plausible in light of the historical trajectory and regional experience, but they must
be read as conditional extrapolations, not as deterministic forecasts. The most important discovery
relevant for policy is that the horizon for closing the urban-rural gap is distant and
uncertain (estimate around 2081, not significant): the gap would not be closed by the mere
continuation of the trend. This result is in direct dialogue with van Dijk (2020) and the
ECLAC (2018, 2025), who insist that closing the gap requires deliberate intervention
—infrastructure, affordability and skills—and not just the spontaneous diffusion of
technology. In other words, the prospective component of the study converts a
theoretical observation into a concrete policy implication.

External validation (§4.4.3) strengthens the credibility of these extrapolations by two
complementary pathways. On the one hand, the own projection of GDP per capita converges with the
independent IMF forecast (average absolute difference of 3.6% in 2025–2030), which
indicates that the prospective module does not produce artifacts of the method but rather trajectories of it
order than those of a specialized agency; the slight conservative position of the projection
itself is consistent with its purely extrapolative nature. On the other hand, the contrast with
The universal connectivity goals for 2030 of the ITU and the UN yield a dual result that
enriches the reading of politics: individual internet use would reach the 95% threshold
right in 2030, but household access would be below (90.8%), and would not reach it
until around 2032. This asymmetry between person and household is consistent with the weight of
territorial and rural divide documented in §4.2 and §4.6: people can connect by means of
(mobile data) before their homes have a fixed connection, so
that the most demanding goal—and the one that best reflects the infrastructure—continues to require
deliberate intervention.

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
- **Vacuum and methodological break 2020–2021.** There is no ICT data for 2021 and the period
  pandemic introduces a break that forces us to cautiously interpret the comparisons that
  they pass through.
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
- **Inference without correction for the complex sample design.** The point estimates are
  weighted with the ENEMDU expansion factor, but the significance tests
  (correlations, multiple regression and logistic regression) do not adjust the standard errors for
  stratification and conglomeration of the sampling design. This tends to underestimate the
  variance and, therefore, to overestimate the significance, so the *p* values must
  be read as indicative.
- **Risk of spurious correlation in time series.** Various associations in the analysis
  aggregate (§4.3) are calculated between annual series that share a common trend in the
  time—for example, increasing access and reducing poverty—which exposes the
  spurious correlation risk coefficients; no stationarity tests were applied or
  of differentiation. Furthermore, the explanatory multiple regression is estimated with a reduced number
  of annual observations (n = 17), which limits the statistical power and robustness of the
  inference.
- **Scope of the machine learning model.** The household model is cross-sectional
  repeated (it does not follow the same households over time), its discriminative capacity is
  satisfactory but not high (AUC ≈ 0.80) and is more accurate in identifying connected households than
  excluded, due to class imbalance. The provincial typology, for its part, groups only
  24 units with moderate clustering quality (silhouette = 0.35), so it should
  be read as a descriptive targeting instrument and not as a definitive classification; moreover, the profile of Pastaza depends on an unstable estimate and disappears when it is excluded.
- **Provincial estimates with small subsamples.** The figures by province, especially the rural section, are based on small samples and carry a greater margin of error; moreover, in four of the 96 province-year estimates a single census sector holds more than 40 % of the expansion weight (§3.4), so they are flagged as unstable. Even when not flagged, provinces with small subsamples remain noisy; for example, Napo in 2025 is estimated from n = 131 households and Morona Santiago from n = 94.
- **Transition of the ENEMDU sampling frame.** INEC is migrating the ENEMDU sampling frame from the 2010 census to the 2022 census, which may affect the future comparability of the series, and the employment figures for June to October 2026 were rescheduled to 22 December 2026 (Sánchez Pazmiño, 2026).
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
future research lines proposed in the conclusions.
