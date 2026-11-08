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

**C2 (responds to OE2 — current diagnosis).** In 2025 the Ecuadorian digital divide
remains strongly structured by socioeconomic conditions: access increases with age
income quintile (gap of 33.5 pp between Q1 and Q5), is lower in rural areas (17.9 pp) and
in the indigenous population (28.9 pp compared to the mestizo population), and its axis of greatest inequality is
educational level (up to 61.3 pp). The disaggregation by sex, on the other hand, shows a small and variable gap—favorable to male-headed households in household access (5.4 pp), but favorable to women in individual Internet use—which distinguishes it from the other dimensions. The profile of the digitally excluded corresponds to those who accumulate
disadvantages—rural households, from the poorest quintile, indigenous and with low level of
instruction—and is also reproduced territorially: the gap between the most connected (Azuay) and the least connected with a stable estimate (Napo) reached 30.9 pp in 2025; a point estimate that includes Pastaza reaches 66.0 pp, but it rests on a single census sector holding 61.6% of its expansion weight (§4.2.5), and the provincial subsamples call for caution. The territorial typology constructed by unsupervised learning specifies this
diagnosis by identifying two consolidated provincial profiles: ten provinces with high connectivity with an integrated rural area and thirteen with medium connectivity whose characteristic problem is the backwardness of their internal rural areas. Pastaza is isolated as an atypical case, but its profile depends on an unstable estimate (§4.2.5) and disappears when it is excluded. At the regional level, the
Ecuador lags behind its peers in internet use. It is concluded that the
aggregate growth of access coexists with persistent structural inequalities and that
Public policy faces two established territorial problems (the internal rural gap and the universalization of access), not a homogeneous continuum, and one case, Pastaza, that requires better measurement.

**C3 (responds to OE3 — socioeconomic relationship).** The null hypothesis is rejected: the factors
Socioeconomic backgrounds are statistically significantly associated with Internet access.
Internet use correlates very strongly and positively with GDP per capita
(*r* = 0.93) and negative with poverty (*r* = −0.71), and the multiple regression model is
globally significant (R² = 0.86; *p* < 0.001), with GDP per capita as a predictor
significant. Support for the research hypothesis is, however, partial at the level
added: the role of income is confirmed, while the effect of poverty loses
significance in the multivariate model and that of spending on education is not confirmed, attributable
to multicollinearity and the brevity of the series. The machine learning model at the level of
household confirms the relationship independently and on another scale: with variables exclusively
socioeconomic - per capita income, education of the head of household, household composition -,
classifiers anticipate a household's Internet access with an AUC close to 0.80, and the
hierarchy of these determinants remains stable in the four waves analyzed (2022–2025),
although its discriminatory power decreases as access becomes more widespread. It is concluded that
Socioeconomic factors—notably income and education—are significantly associated with
technological access, without authorizing the inference of causality.

**C4 (responds to OE4 — future).** If trends continue, the main indicators of
access would continue to grow towards 2030 (internet use above 95% and internet access
households around 91% in the trend scenario). External validation supports the
plausibility of these projections—the trajectory of GDP per capita converges with the
independent IMF forecast, with an average difference of 3.6%—and, at the same time, qualifies
its sufficiency against the universal connectivity goals of the ITU and the UN: the use
individual would reach the 95% threshold in 2030, but household access would remain
below the goal. Furthermore, the horizon for closing the urban-rural gap is distant and
uncertain: the reduction trend is not significant and its extrapolation places the closure
theoretically far from the planning horizon. It is concluded that the territorial gap is not
would close due to the continuation of the trend alone and that its closure depends on interventions
deliberate public policy.

**General conclusion (answers the central question).** Socioeconomic factors are associated
significantly with access to technological resources in Ecuador: income,
poverty, educational level, area of residence, ethnicity and location
provincial structures consistently structure who accesses and who is excluded. The gap
Ecuadorian digital technology is, therefore, the technological expression of socioeconomic inequalities.
pre-existing. Although access has grown significantly in the last decade,
Background inequalities persist, so closing the gap requires targeted policies
in the most backward groups and territories, rather than trusting in the spontaneous diffusion of
technology. The analytical system developed, by integrating official sources to date
dispersed and address the historical, current, explanatory and prospective dimensions—including a
machine learning component that models access at the household scale and typifies the
territorial profiles of the gap—, constitutes a reproducible instrument to sustain
those decisions.

**Technological conclusion of the integrative project.** The developed product complies with the
Applied purpose of the integrative project modality: transform an analysis problem
of information dispersed in a functional system composed of backend, statistical services and
interactive dashboard. The API and the seven frontend views allow you to reproduce the results
central to the thesis, verify the figures and communicate the digital divide more clearly to
academic or technical users. It is concluded that the technological artifact is not a complement
decorative of the document, but the implementation that materializes the integration method,
proposed data analysis and visualization.

## Recommendations

**To public policy (MINTEL and connectivity entities).** Focus investment on
connectivity in the groups and territories identified as most excluded: rural areas,
households from the lowest income quintile, the indigenous population and, as a priority,
the Amazonian and central highland provinces with the greatest lag (particularly Napo and Morona Santiago, which lag on stable estimates, and the other Amazonian provinces; Pastaza first requires a better-measured estimate). Given that the educational level is the main axis of inequality, the
Connectivity policies must be accompanied by literacy and skills programs
digital, thus addressing not only the first level of the gap, but also the second. The
territorial typology of §4.6 allows this recommendation to be translated into a **strategy of
differentiated targeting by profile**, which is summarized in Table 15: not all provinces
face the same problem, so the same budget performs more if it is allocated according to the
profile of each territory.

> **Table 15.** *Suggested policy targeting strategy according to the territorial profile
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
