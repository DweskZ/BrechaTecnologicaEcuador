// Copy added in the Spanish-text review: sentences built from numeric API fields so
// that decimals, "%" and p-values follow the active language, plus short definitions.
// Placeholders ({name}) are filled by `t(key, values)`.

export const revisionEs = {
  prov_range_sub: "Máximo menos mínimo entre {n} estimaciones estables; no es una estimación de la brecha territorial",
  prov_low_note: "{name}: la estimación se basa en n = {n} hogares; en las provincias amazónicas con muestra pequeña las estimaciones pueden fluctuar entre años.",
  prov_low_note_prev: "En {year} el valor fue {value}.",

  corr_none: "No se encontró una correlación estadísticamente significativa (p > 0,05)",
  corr_found: "Correlación {type} {strength} (r = {r}; p {p})",
  corr_positive: "positiva",
  corr_negative: "negativa",
  corr_very_strong: "muy fuerte",
  corr_strong: "fuerte",
  corr_moderate: "moderada",
  corr_weak: "débil",

  ai_weighted_sub: "Ponderado por el factor de expansión, {year}; hogares con información completa",
  ai_metrics_note: "AUC: probabilidad de que el modelo asigne una probabilidad mayor a un hogar con internet que a uno sin internet elegidos al azar (0,5 = azar; 1 = discriminación perfecta). La sensibilidad es la proporción de hogares con internet bien identificados; la especificidad, la de hogares sin internet bien identificados. La tasa sin información es la exactitud de predecir siempre la clase mayoritaria: el modelo solo aporta información si la supera.",
  auc_wave_note: "AUC con una sola partición de prueba por ola: {single}. Media de {n} particiones repetidas: {repeated}. {verdict}",
  cluster_note: "Cada provincia se colorea según el grupo asignado por K-means, un algoritmo que agrupa provincias con perfiles parecidos (k = {k}; coeficiente de silueta = {sil}). Rasgos: acceso total, acceso rural, brecha urbano-rural y variación {from}–{to}. La silueta, de −1 a 1, mide qué tan separados quedan los grupos; los valores cercanos a 0 indican grupos poco separados.",
  cluster_warn_title: "{names}: estimación inestable.",
  cluster_warn_body: "El grupo atípico descansa en una estimación inestable (un solo sector censal concentra más del 40 % del peso de expansión); no es evidencia independiente de un rezago crítico. En la tesis (§4.6), al repetir el agrupamiento sin esa provincia, los grupos reproducen los perfiles de conectividad alta y media: el tercer perfil existe únicamente por esa estimación inestable.",

  reg_title: "Regresión múltiple: factores asociados con el uso de internet (agregado, {years})",
  reg_star_note: "* Coeficiente con p < 0,05.",
  reg_fit: "El modelo ajusta el {pct} % de la variación observada del uso de internet (R² = {r2}; n = {n}). Los coeficientes describen asociaciones, no efectos causales.",
  reg_coef: "{variable}: cada unidad adicional se asocia con {coef} pp de uso de internet (p {p}; {sig}).",
  reg_significant: "significativo",
  reg_not_significant: "no significativo",
  reg_edu_caveat: "El gasto en educación tiene signo negativo (p {p}), contrario al esperado en Hi1; no debe leerse como un efecto.",
  reg_trend_control_ns: "Con una tendencia lineal añadida, el PIB per cápita deja de ser significativo (p = {p}; R² = {r2}): H01 se rechaza solo en niveles.",
  reg_trend_control_sig: "Con una tendencia lineal añadida, el PIB per cápita sigue siendo significativo (p = {p}; R² = {r2}).",

  proj_trend_caution: "La tendencia no es estadísticamente significativa (p {p}; R² = {r2}): la pendiente no se distingue de cero, por lo que el año de cierre no es estimable con fiabilidad y la proyección debe interpretarse con cautela.",
  pib_intro: "Proyección propia (método: {method}) contrastada con las Perspectivas de la economía mundial (WEO) del FMI, edición de {edition}.",
  pib_col_own: "Proyección propia ({method}; USD corrientes)",
  pib_col_weo: "FMI, WEO {edition} (USD corrientes)",
  cluster_warn_base: "El grupo atípico descansa en una estimación inestable (un solo sector censal concentra más del 40 % del peso de expansión); no es evidencia independiente de un rezago crítico.",
};

export const revisionEn = {
  prov_range_sub: "Maximum minus minimum across {n} stable estimates; not an estimate of the territorial gap",
  prov_low_note: "{name}: the estimate is based on n = {n} households; in small-sample Amazonian provinces, estimates can fluctuate between years.",
  prov_low_note_prev: "In {year} the value was {value}.",

  corr_none: "No statistically significant correlation was found (p > 0.05)",
  corr_found: "{strength} {type} correlation (r = {r}; p {p})",
  corr_positive: "positive",
  corr_negative: "negative",
  corr_very_strong: "Very strong",
  corr_strong: "Strong",
  corr_moderate: "Moderate",
  corr_weak: "Weak",

  ai_weighted_sub: "Weighted by the expansion factor, {year}; households with complete information",
  ai_metrics_note: "AUC: probability that the model assigns a higher probability to a household with internet than to a randomly chosen household without internet (0.5 = chance; 1 = perfect discrimination). Sensitivity is the share of households with internet correctly identified; specificity, the share of households without internet correctly identified. The no-information rate is the accuracy of always predicting the majority class: the model adds information only if it exceeds it.",
  auc_wave_note: "AUC with a single test split per wave: {single}. Mean over {n} repeated splits: {repeated}. {verdict}",
  cluster_note: "Each province is colored by the K-means group it was assigned, an algorithm that groups provinces with similar profiles (k = {k}; silhouette coefficient = {sil}). Features: total access, rural access, urban–rural gap and change {from}–{to}. The silhouette, from −1 to 1, measures how well separated the groups are; values close to 0 indicate poorly separated groups.",
  cluster_warn_title: "{names}: unstable estimate.",
  cluster_warn_body: "The atypical group rests on an unstable estimate (a single census sector holds more than 40% of the expansion weight); it is not independent evidence of a critical lag. In the thesis (§4.6), when the clustering is repeated without that province, the groups reproduce the high and medium connectivity profiles: the third profile exists only because of that unstable estimate.",

  reg_title: "Multiple regression: factors associated with internet use (aggregate, {years})",
  reg_star_note: "* Coefficient with p < 0.05.",
  reg_fit: "The model fits {pct}% of the observed variation in internet use (R² = {r2}; n = {n}). The coefficients describe associations, not causal effects.",
  reg_coef: "{variable}: each additional unit is associated with {coef} pp of internet use (p {p}; {sig}).",
  reg_significant: "significant",
  reg_not_significant: "not significant",
  reg_edu_caveat: "Education spending has a negative sign (p {p}), contrary to what Hi1 expects; it should not be read as an effect.",
  reg_trend_control_ns: "With a linear trend added, GDP per capita ceases to be significant (p = {p}; R² = {r2}): H01 is rejected only in levels.",
  reg_trend_control_sig: "With a linear trend added, GDP per capita remains significant (p = {p}; R² = {r2}).",

  proj_trend_caution: "The trend is not statistically significant (p {p}; R² = {r2}): the slope cannot be distinguished from zero, so the closing year cannot be estimated reliably and the projection should be read with caution.",
  pib_intro: "In-house projection (method: {method}) compared with the IMF World Economic Outlook (WEO), {edition} edition.",
  pib_col_own: "In-house projection ({method}; current USD)",
  pib_col_weo: "IMF WEO, {edition} (current USD)",
  cluster_warn_base: "The atypical group rests on an unstable estimate (a single census sector holds more than 40% of the expansion weight); it is not independent evidence of a critical lag.",
};
