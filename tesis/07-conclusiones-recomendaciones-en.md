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
