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
INEC microdata (2025) and World Bank indicators (2026), processed by the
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

*Note.* Own elaboration based on INEC (2025) and World Bank (2026). The slope and the
R² come from a linear regression over time. The INEC ICT series does not have
data for 2021.

> **Figure 1.** *Evolution of Internet access and use in Ecuador, 2014–2025, with the
> urban-rural gap.* *Note. Own elaboration based on INEC (2025).*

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

*Note.* Own elaboration based on INEC (2025).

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

*Note.* Own elaboration based on INEC (2025).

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

### 4.2.6 Regional position of Ecuador

In the regional comparison with data from the World Bank (2024), Ecuador is located in a
lagging position in Internet use: with 77.2% of individual users, it occupies the last
place among the six references considered, behind Chile (95.6%), Peru (82.0%),
the average for Latin America and the Caribbean (81.4%), Bolivia (79.7%) and Colombia (79.4%).
The position improves in fixed broadband, where the country is third (17.2 subscriptions
per 100 inhabitants), above Colombia, Bolivia and Peru. This comparison suggests that,
Despite internal progress, Ecuador has not closed its distance from the leading countries
of the region in individual access to the internet.

> **Figure 2.** *Digital divide by province and regional comparison (2024–2025).* *Note.
> Own elaboration based on INEC (2025) and World Bank (2026).*

![Figure 2. Digital divide by province and regional comparison](figures/figure2_brechas.png)

### 4.2.7 Internet use by type of service or activity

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
context, for the period 2000–2024 (see Table 5). Internet use presents a
very strong and significant positive correlation with GDP per capita (*r* = 0.93;
*p* < 0.001) and with the degree of urbanization (*r* = 0.85; *p* < 0.001), and a correlation
strong and significant negative with extreme poverty (*r* = −0.71; *p* < 0.001). In
change, the relationship with public spending on education (*r* = 0.21; *p* = 0.42) and with the
unemployment (*r* = −0.18; *p* = 0.39) was not statistically significant.

> **Table 5.** *Correlation between internet use and socioeconomic factors (2000–2024).*

| Factor (variable X) | *r* (Pearson) | *p* | Interpretation |
|---|---|---|---|
| GDP per capita | 0.93 | <0.001 | Very strong positive |
| Urban population (%) | 0.85 | <0.001 | Very strong positive |
| Poverty < $2.15/day (%) | −0.71 | <0.001 | Strong negative |
| Education spending (% GDP) | 0.21 | 0.417 | Not significant |
| Unemployment (%) | −0.18 | 0.389 | Not significant |

*Note.* Own elaboration based on World Bank (2026). The dependent variable is the
percentage of individuals who use the internet (IT.NET.USER.ZS).

### 4.3.2 Multiple regression model

To estimate the joint effect of socioeconomic factors, a model of
multiple linear regression by ordinary least squares (OLS), with the use of the Internet as
dependent variable and GDP per capita, extreme poverty and public spending on education
as explanatory variables (n = 17 years, 2000–2024). The model is globally significant
and of high explanatory power: R² = 0.86 (adjusted R² = 0.83; *p* of the model < 0.001), it is
That is, the three variables together explain 86% of the historical variation in the use of
internet (see Table 6).

At the level of individual coefficients, GDP per capita was positive and significant
(+0.014 pp of internet use for each additional dollar of GDP per capita; *p* = 0.012). The
spending on education was significant but with a negative sign (*p* = 0.017), a result
counterintuitive with respect to the hypothesis. Poverty, despite its strong bivariate correlation,
It was not significant within the model (*p* = 0.37).

> **Table 6.** *Coefficients of the multiple regression model (dependent variable: use of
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
It probably reflects a statistical artifact rather than a substantive effect. This is reported
discovery in a transparent manner due to the requirement of methodological honesty.

### 4.3.3 Hypothesis testing

Based on the previous results, the hypothesis proposed in §1.5 is contrasted. The
null hypothesis (H0) maintains that there is no statistically significant association between
socioeconomic factors and access to technological resources. Since the model of
multiple regression is globally significant (*p* < 0.001) and that the correlations with the
GDP per capita and with poverty are strong and significant (*p* < 0.001), **the
null hypothesis**: socioeconomic factors are significantly associated with the
Internet access in Ecuador.

However, support for the research hypothesis (Hi) is partial. It is confirmed
robustly the component referring to income—higher levels of GDP per capita
associated with greater access—and, in the bivariate analysis, the component referring to poverty
—Lower levels of poverty are associated with greater access. However, it is not confirmed
component referring to public spending on education, whose relationship is not significant in
bivariate terms and presents an unexpected sign in the multivariate model. It suits
reiterate that, since it is a non-experimental design on secondary data, these
associations do not allow us to infer causality: they describe historical covariation, not a
proven causal mechanism.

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
82.3% in 2030 (see Table 7).

> **Table 7.** *Projection of access indicators to the year 2030 (scenarios).*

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

> **Figure 3.** *Projection of internet access to 2030 with scenario band.* *Note.
> Own elaboration.*

![Figure 3. Projection of internet access to 2030 with scenario band](figures/figure3_proyeccion.png)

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
gradually from −1.3% in 2025 to −5.3% in 2030 (see Table 8). own projection
is systematically more conservative than that of the IMF—which is to be expected, given that the
Holt extrapolates the observed historical trend without incorporating policy assumptions
economy that the IMF does model—but it remains in the same order of magnitude and with the
same direction, which supports that the prospective module of the system produces
plausible extrapolations and not artifacts of the method.

> **Table 8.** *Own projection of GDP per capita compared to the World Economic Outlook of the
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
the last two years observed and comparing the prediction with the actual value (Table 9); the
Figure 4 shows the projected trajectories to the year 2030.

> **Table 9.** *Comparison of Internet use projection models: backtesting error and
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

> **Figure 4.** *Projection of internet use in Ecuador to 2030: comparison of four
> models.*

![Figure 4. Projection of internet use to 2030 according to four models](figures/figure_comparacion_modelos.png)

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

**Data source:** `/api/ml/access-model`, `/api/ml/evolution-determinants`;
`ml_hogares_tic.csv` (built from ENEMDU-TIC 2022–2025 microdata).

The analysis of §4.3 established the association between socioeconomic factors and access to
Internet on annual aggregate series (n = 17 years), an informative but limited design
due to the small number of observations and multicollinearity between aggregates
national. To overcome those limitations, this section descends to the household level.
individual**: supervised classification models were trained that predict whether a household
has access to the internet (variable `vi20` of the ENEMDU-TIC) based on its characteristics
socioeconomic, using microdata from the July 2025 wave (8,526 households with
complete information, 99.1% of the sample) weighted by the expansion factor.

### 4.5.1 Model specification and performance

Two complementary models were trained: a **logistic regression** (interpretable: its
coefficients quantify the direction and magnitude of the effect of each variable) and a **forest
random** (*Random Forest*; capable of capturing non-linear relationships and interactions). The
Predictors include area of residence, province, housing tenure,
size and composition of the household (number of members, minors, attendance of some
member to classes) and the characteristics of the head of household (sex, age, educational level,
occupation, social security affiliation and per capita household income, in logarithm).
Home technological equipment was deliberately **excluded** (computer,
smartphone, smart television) as a predictor, since it is part of it
construct that the objective variable—access to technological resources—and its inclusion
would have artificially inflated performance (information leakage). The models were evaluated
on a 25% test partition (2,132 households), stratified and never seen during
the training.

Both models achieve satisfactory and practically equivalent performance: an area under
the ROC curve (AUC) of 0.795 for the logistic regression and 0.797 for the random forest, with a
weighted accuracy of 79.0% and 78.3% respectively (see Table 10). That a set of
Purely socioeconomic variables—without any technological variables—make it possible to classify
correctly to about four out of every five homes constitutes, in itself, the finding
central: **the socioeconomic condition of the household contains sufficient information to
anticipate their access to the internet**, which reinforces the rejection of the hypothesis on a micro scale
void established in §4.3.3. The equivalence between both models also indicates that the
relationship is fundamentally additive and monotonous: the random forest, despite its ability to
capturing nonlinearities does not materially outperform the linear model.

> **Table 10.** *Performance of the classification models on the test partition
> (2,132 households, July 2025 wave; metrics weighted by expansion factor).*

| Metric | Logistic regression | Random Forest |
|---|---|---|
| AUC (ROC) | 0.795 | 0.797 |
| Accuracy | 0.790 | 0.783 |
| Precision | 0.811 | 0.799 |
| Sensitivity | 0.926 | 0.934 |
| F1 | 0.864 | 0.862 |

*Note.* Own elaboration based on ENEMDU-TIC microdata (INEC, 2025). Partition
75% training/25% testing, stratified by target variable; fixed seed for
reproducibility. The high sensitivity and lower specificity reflect that the class
majority is having access (71.4% weighted): the models are more correct in identifying
connected households than excluded households.

The receiver operating characteristic (ROC) curve of both models (Figure 5) is located
clearly above the chance diagonal throughout the range, visually confirming the
discriminative capacity reported in Table 10 and the practical equivalence between the regression
logistics and the random forest.

> **Figure 5.** *ROC curve of the home internet access model (2025).* *Note.
> Own elaboration based on ENEMDU-TIC microdata (INEC, 2025).*

![Figure 5. ROC curve of the home internet access model](figures/figure4_roc.png)

### 4.5.2 Determinants of access at the household level

Standardized logistic regression coefficients—whose magnitudes are comparable
between variables—and the importances of the random forest are convergent in the
identification of the determinants (see Table 11). In the logistic regression, the older
positive effects correspond to household size (β = 1.17; *odds ratio* [OR] = 3.22),
higher level of education of the head of the household (β = 0.92; OR = 2.51 compared to a head without
instruction) and medium (β = 0.85; OR = 2.35), to the presence of a member who attends
classes (β = 0.60; OR = 1.83) and household per capita income (β = 0.52; OR = 1.68). The
number of children under 18 years of age has the greatest negative effect (β = −0.84; OR = 0.43),
keeping the size of the household constant: with the same number of members, households with more
children—typically those with greater economic dependence—are less likely to be
connected. In the random forest, per capita income is the single most important variable.
important (22.6% of total importance), followed by household size (16.4%) and
age of the boss (13.8%).

> **Table 11.** *Main determinants of home internet access according to both
> models (July 2025 wave).*

| Variable | β (logistics, standardized) | Odds ratio | RF Importance |
|---|---|---|---|
| Number of household members | +1.17 | 3.22 | 0.164 |
| Instruction from the boss: superior | +0.92 | 2.51 | 0.020 |
| Instruction from the boss: middle/high school | +0.85 | 2.35 | 0.024 |
| Number of minors under 18 years of age | −0.84 | 0.43 | 0.061 |
| Any member attends classes | +0.60 | 1.83 | 0.054 |
| Per capita income (log) | +0.52 | 1.68 | 0.226 |
| Head affiliated with social security | +0.29 | 1.34 | 0.047 |
| Age of the head of household | −0.27 | 0.77 | 0.138 |

*Note.* Own elaboration. Logistic regression coefficients are standardized
(comparable to each other); The odds ratio indicates how many times it increases (>1) or decreases (<1) the
relative probability of access for each standard deviation of the variable (or versus the
reference category). The importance of Random Forest is the average reduction of
impurity (the 37 variables in the model add up to 1). Instruction categories are compared
against "without instruction"; province variables are included as controls and are omitted
of the table.

These results confirm at the micro level the three determinants that the aggregate analysis
(§4.3) and the literature (Chinn & Fairlie, 2007; Botello-Peñaloza, 2015) identify: the
**income**, **education** and **household composition**, and add nuances that the
Aggregate analysis could not reveal: the protective effect of having members studying
—consistent with the educational demand for connectivity—, the penalty associated with
child dependency and the negative effect of the age of the head of household, which points to a
generation gap. It is worth reiterating that, since these are observational data of a cutting
Cross-sectional, these coefficients describe associations and not causal effects.

To translate these coefficients into an interpretable magnitude, Table 12 reports the
**probability of internet access that the model predicts** for three household profiles
contrasting, defined from the 2025 microdata itself. The gradient is
pronounced: a rural household whose head has low education (none, literacy or
basic) and is located in the lowest income quintile has a predicted probability of
access close to 50%, compared to 85% for an urban household with average education and income
intermediate and more than 90% of an urban household with a head of higher education and income
high. That the probability of being connected practically doubles between the first and the
The third profile illustrates, in concrete terms, how the accumulation of socioeconomic advantages
—area, education and income—structures access. Furthermore, the predicted probabilities
closely match the rates actually observed in each group (e.g.
49.5% predicted versus 50.0% observed in the first profile), which shows that the model
It is well calibrated and not only correctly orders the cases.

> **Table 12.** *Probability of Internet access predicted by the model for profiles of
> contrasting home (July 2025 wave).*

| Home profile | Observed access (%) | Logistics predicted P. (%) | RF Predicted P. (%) | n |
|---|---|---|---|---|
| Rural · head low education · low income (Q1) | 50.0 | 49.5 | 52.7 | 697 |
| Urban · boss average education · average income | 87.3 | 85.0 | 85.9 | 1 149 |
| Urban · head of higher education · high income (Q4) | 90.7 | 91.5 | 88.5 | 1 047 |

*Note.* Own elaboration based on ENEMDU-TIC microdata (INEC, 2025), weighted by the
expansion factor. The predicted probability is the weighted average of the probability that
each model assigns households that meet the profile; "low/high income" corresponds to
first and fourth quartiles of household per capita income. The closeness between the probability
predicted and the observed access indicates a good calibration of the model.

> **Figure 6.** *Socioeconomic determinants of home Internet access according to
> logistic regression and the Random Forest (2025).* (Page *IA Model* of the system; see Annex
> G.) *Note. Own elaboration based on ENEMDU-TIC microdata (INEC, 2025).*

![Figure 6. Socioeconomic determinants of home Internet access according to both models](figures/figure5_modelo_ml.png)

### 4.5.3 Evolution of determinants (2022–2025)

To examine the temporal stability of the determinants, logistic regression was used.
retrained independently for each available annual wave (2022, 2023, 2024 and 2025;
between 8,525 and 8,860 households per wave). Two findings stand out. First, the **capacity
predictive power of the model decreases monotonically**: the AUC goes from 0.834 in 2022 to 0.829
(2023), 0.819 (2024) and 0.795 (2025). Since the predictors are exclusively
socioeconomic, this decline admits a substantive reading: as access becomes
becomes more crowded (from 60.4% of households in 2022 to 71.3% in 2025), access is no longer so
strictly stratified by socioeconomic status; connectivity is "de-elitised"
and socioeconomic factors gradually lose their discriminatory power. Second, the
**hierarchy of determinants remains stable**: household size (β between 1.17 and
1.30), the number of minors (β between −0.80 and −0.99) and per capita income (β between 0.52 and
0.74) retain their sign and order of magnitude in the four waves, which supports the robustness
of the findings of §4.5.2 against the specific year of measurement.

This de-elitization is corroborated in the descriptive evolution of the gap by quintile: the
Access ratio between the richest quintile (Q5) and the poorest (Q1) decreased from 2.01 in 2022 to
1.66 in 2025, since the poorest quintile gained 11.5 percentage points of access in the period
(from 39.3% to 50.8%) compared to 5.1 for the richest (from 79.2% to 84.3%). Both signs—the fall
monotony of the AUC and the narrowing of the income gap—point in the same direction:
Although inequality persists (§4.2.1), the weight of socioeconomic status in access is
attenuates as connectivity becomes more widespread.

## 4.6 Territorial profiles of the digital divide (deepening of SO2)

**Data source:** `/api/ml/clustering-provinces`; `inec_tic_provincias.csv`.

The provincial analysis in §4.2.5 ordered the provinces into a unidimensional ranking. This
section complements it with a **multidimensional typology**: the 24 provinces were grouped
using the K-means algorithm (unsupervised learning) on four standardized traits
of its digital divide profile in 2025: total home internet access, access in the
rural area, the internal urban-rural gap and the variation in total access between 2022 and 2025.
The number of groups was selected by maximizing the silhouette coefficient—a measure of the
clustering quality—in the range of 2 to 5, with k = 3 (silhouette = 0.35) being optimal. It should be noted that the grouping uses the 2025 estimate for Pastaza, which is flagged as unstable under the criterion in §3.4; its effect is assessed below.

The grouping reveals two consolidated territorial profiles and a third group that depends on an unstable estimate (see Table 13):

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

> **Table 13.** *Territorial profiles of digital divide identified by K-means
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

To assess how far the third group depends on the unstable estimate, the clustering was repeated without Pastaza as a sensitivity check, without modifying the results reported in Table 13. With 23 provinces, the silhouette criterion selects k = 2 (silhouette = 0.42) and the two resulting groups exactly reproduce the composition of the high-connectivity (10 provinces) and medium-connectivity (13 provinces) profiles. The third profile therefore exists only because of the unstable estimate for Pastaza and is not independent evidence of critical lag; the province requires a better-measured estimate, for example from a larger subsample or by pooling several years. Two implications emerge from the consolidated typology. The first is that **the relevant gap
within the majority of the territory is the internal urban-rural**: 13 provinces that
concentrate the majority of the population—including Guayas, the most populated in the country—
They belong to the intermediate profile, whose characteristic problem is not urban access but rather
backwardness of their rural areas. The second is that public policy does not face a homogeneous continuum but **two established problems**: maintaining and universalizing access in the first group and closing the internal rural gap in the second; in Pastaza, by contrast, the decision to intervene should wait for a better-measured estimate, since its own profile does not hold once the sector that concentrates its weight is excluded. This typology, visualized as a map
choropleth on the *IA Model* page of the system, offers a targeting criterion
directly actionable that the national average hides.

> **Figure 7.** *Map of the territorial profiles of the digital divide identified by
> K-means (2025).* *Note. Own elaboration based on the re-aggregation of microdata
> ENEMDU-TIC (INEC, 2025); provincial boundaries of geoBoundaries.*

![Figure 7. Map of the territorial profiles of the digital divide identified by K-means](figures/figure6_clusters.png)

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

> **Table 14.** *Cost of an AI subscription as a proportion of monthly per capita income,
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

The results address whether the gap is mainly due to the socioeconomic characteristics of households or to something they do not explain, and the answer depends on the contrast (Table 15). Between the extreme income quintiles, observed characteristics account for almost the entire gap: in the pooled sample, 36.7 pp of 37.3 pp (98%; 95% CI: 95–102%), and the unexplained component is indistinguishable from zero in every wave except a small value in 2022 (2.9 pp). This result is largely mechanical, because per capita income is the variable that defines the quintiles: the income group contributes 26.4 pp (71% of the pooled gap), the head's education 6.0 pp (16%) and the labor variables 4.7 pp (13%). The urban-rural contrast, by contrast, leaves a material and significant unexplained component: in the pooled sample, 15.0 pp of 24.9 pp (60%; 95% CI: 54–67%) is associated with differences in household characteristics, and 9.9 pp (95% CI: 7.4–12.4 pp) remains unexplained. That residual is larger in 2022 (15.4 pp) and smaller in 2025 (6.1 pp; 95% CI: 1.1–10.6 pp), in line with the narrowing of the urban-rural gap documented in §4.1.2, although the intervals of the individual waves overlap and do not allow us to claim that the reduction differs statistically between years.

> **Table 15.** *Fairlie decomposition of the household internet access gap (percentage points and percentage of the gap), 2022–2025.*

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

*Note.* Authors' elaboration based on ENEMDU-TIC microdata 2022–2025 (INEC, 2025), weighted by the expansion factor. Non-linear Fairlie (2005) decomposition with pooled logit coefficients (with a group indicator in the urban-rural contrast and without it in the quintile contrast; see text), averaged over 1,000 random orderings of the variables. 95% percentile confidence intervals from a 1,000-replication cluster bootstrap (sector = city + cluster). Quintiles are built by year from weighted household income per capita; the resulting access in July 2025 (Q1 = 50.8%; Q5 = 84.3%) matches the figures published by INEC. Explanatory variables: log income per capita, head's education level, age (and its square), sex, employment and social-security affiliation of the head, household size, number of minors, presence of students and home ownership; neither area nor province is included.

> **Figure 8.** *Decomposition of the household internet access gap: contribution of each variable group and unexplained component, by contrast and year.* *Note. Authors' elaboration based on ENEMDU-TIC microdata 2022–2025 (INEC, 2025).*

![Figure 8. Decomposition of the household internet access gap by variable group](figures/figura_fairlie.png)

Within the urban-rural contrast, the explained part of the pooled sample is distributed among income (6.7 pp; 27% of the gap), the head's education (3.8 pp; 15%) and the household's demographic variables (4.4 pp; 18%), while the labor variables (0.6 pp) and home ownership (−0.7 pp) contribute little (Figure 8). That is, the lag of rural households is associated with lower income and lower education of the head, but also with a different household composition, and not with a single characteristic. The demographic contribution adds terms of opposite sign (for example, number of minors and household size) that partly offset each other, so it is best read as a set rather than variable by variable.

The unexplained component must not be interpreted as discrimination or as a causal effect of territory. It gathers everything the included variables do not capture: availability and quality of connectivity supply (network coverage, infrastructure), prices and competition among providers, unmeasured household factors (for example, digital skills or preferences) and differences in how the same characteristics relate to access in each group. With the available data this residual cannot be allocated among those explanations; what the decomposition shows is that, in the urban-rural contrast, a considerable part of the gap persists among households with comparable observed characteristics, which is compatible with a role for territorial supply but does not demonstrate it. This reading is consistent with the typology of §4.6, which shows an internal rural lag in 13 of the 24 provinces.

The sensitivity of these results was assessed on three fronts (point estimates for the pooled sample; wave-level detail in `descomposicion_fairlie.csv`). First, the split among groups depends on the order in which variables are substituted, whereas the total explained part does not: under random, fixed and reverse group orderings, income contributes between 7.4 and 7.8 pp in the urban-rural contrast and between 28.1 and 32.5 pp between quintiles, and the remaining groups vary in magnitude but not in sign. Second, excluding the four province-year estimates flagged as unstable in §3.4 (554 households), the explained part of the urban-rural contrast moves from 60% to 63% and that of the quintile contrast from 98% to 97%. Third, the choice of coefficients matters more: with the coefficients of the reference group (B), the explained part is 64% for urban-rural and 97% for quintiles, and with those of the higher-access group (A) it falls to 48% and 66%, respectively, because characteristics relate differently to access in each group; in the quintile contrast, the specification with a group indicator, nearly collinear with income by construction, reduces the explained part to 90%, which is why it is not adopted as the main one. As a validation, the linear Oaxaca-Blinder decomposition (linear probability model) with the same specification yields an explained part of 54% in the urban-rural contrast and 98% between quintiles, matching the non-linear version in direction and magnitude. Overall, the qualitative conclusion —a predominant explained part between quintiles and a non-negligible residual between areas— holds in all specifications, although the exact size of the urban-rural residual, between 35% and 52% of the pooled gap depending on the coefficients used, depends on the specification.

> The technological result of the integrative project—the analytics system that produces,
> integrates and visualizes the data presented in this chapter—is prepared and validated as
> proposed in Chapter V — Proposal Framework, which documents its description, the
> resources used, the development stages and their functional validation (Annex G).
