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
