import test from "node:test";
import assert from "node:assert/strict";
import { editorialEs, editorialEn } from "./editorial.js";
import { defensaEs, defensaEn } from "./defensa.js";
import { formatLocaleNumber, translations, translate, translateText } from "./translations.js";

test("Spanish and English catalogs contain the same keys", () => {
  assert.deepEqual(Object.keys(translations.en).sort(), Object.keys(translations.es).sort());
});

test("translate interpolates values and falls back to Spanish", () => {
  assert.equal(translate("en", "year", { year: 2025 }), "Year 2025");
  assert.equal(translate("en", "missing.key"), "missing.key");
});

test("translateText fully translates dynamic chart labels", () => {
  assert.equal(translateText("en", "Analfabetismo digital"), "Digital illiteracy");
  assert.equal(translateText("en", "Equipamiento tecnologico del hogar*"), "Household technology equipment*");
  assert.equal(translateText("en", "PIB per cápita (USD)"), "GDP per capita (USD)");
  assert.equal(translateText("en", "% y puntos porcentuales"), "% and percentage points");
});

test("translateText keeps interpolated titles and chart legends in English", () => {
  assert.equal(
    translateText("en", "Ecuador vs la región: uso de Internet (2024)"),
    "Ecuador vs. the region: Internet use (2024)",
  );
  assert.equal(
    translateText("en", "Proyección: Hogares con internet (%) (al 2030)"),
    "Projection: Households with internet (%) (to 2030)",
  );
  assert.equal(translateText("en", "Histórico"), "Historical");
  assert.equal(translateText("en", "Intervalo de confianza 80%"), "80% confidence interval");
  assert.equal(translateText("en", "Proyección →"), "Projection →");
  assert.equal(translateText("en", "Variable X"), "Variable X");
  assert.equal(translateText("en", "Indicador"), "Indicator");
  assert.equal(translateText("en", "Horizonte"), "Horizon");
  assert.equal(translateText("en", "Ola de la encuesta"), "Survey wave");
  assert.equal(translateText("en", "Indigena"), "Indigenous");
});

test("translateText translates backend interpretation and model labels", () => {
  assert.equal(
    translateText("en", "Correlación positiva muy fuerte (r=0.912, p=0.0001)"),
    "Very strong positive correlation (r=0.912, p=0.0001)",
  );
  assert.equal(
    translateText("en", "No se encontró una correlación estadísticamente significativa (p > 0.05)"),
    "No statistically significant correlation was found (p > 0.05)",
  );
  assert.equal(translateText("en", "Edad del jefe de hogar"), "Age of household head");
  assert.equal(translateText("en", "Conectividad alta"), "High connectivity");
  assert.equal(translateText("en", "se está cerrando"), "is closing");
  assert.equal(translateText("en", "N = 24 observaciones"), "N = 24 observations");
  assert.equal(
    translateText(
      "en",
      "El modelo explica el 86.2% de la variación en el uso de internet (R²=0.8620, p del modelo=0.000007). Por cada unidad adicional de PIB per cápita (USD), el uso de internet incrementa en 0.0136 puntos porcentuales (p=0.0118, estadísticamente significativo). Por cada unidad adicional de Pobreza < $2.15/día (%), el uso de internet reduce en 1.1967 puntos porcentuales (p=0.3665, no significativo). Por cada unidad adicional de Gasto público en educación (% PIB), el uso de internet reduce en 14.8660 puntos porcentuales (p=0.0169, estadísticamente significativo).",
    ),
    "The model explains 86.2% of the variation in internet use (R²=0.8620, model p=0.000007). For each additional unit of GDP per capita (USD), internet use increases by 0.0136 percentage points (p=0.0118, statistically significant). For each additional unit of Poverty below $2.15/day (%), internet use decreases by 1.1967 percentage points (p=0.3665, not significant). For each additional unit of Public education expenditure (% of GDP), internet use decreases by 14.8660 percentage points (p=0.0169, statistically significant).",
  );
});

test("translateText flattens multiline chart notes before translating", () => {
  const note = [
    "La relación visual se contrasta con Pearson: ",
    "r = 0.91, p = 0.001, n = 20",
  ];
  assert.equal(
    translateText("en", note),
    "The visual relationship is contrasted with Pearson: r = 0.91, p = 0.001, n = 20",
  );
});

test("translateText covers remaining dashboard, filter and backend labels", () => {
  assert.equal(translateText("en", "Personas que tienen teléfono celular activado"), "People who have an active mobile phone");
  assert.equal(translateText("en", "Educacion Media / Bachillerato"), "Upper secondary / baccalaureate");
  assert.equal(translateText("en", "Instrucción del jefe: Media/Bachillerato"), "Head's education: Upper secondary / baccalaureate");
  assert.equal(translateText("en", "Instrucción del jefe: Básica"), "Head's education: Basic education");
  assert.equal(translateText("en", "Comunicaciones y Redes sociales"), "Communications and social networks");
  assert.equal(translateText("en", "jul-25"), "Jul 2025");
  assert.equal(translateText("en", "Banco Mundial"), "World Bank");
  assert.equal(translateText("en", "Pobreza - Nacional (%)"), "Poverty - National (%)");
  assert.equal(translateText("en", "1.24 pp/año"), "1.24 pp/year");
  assert.equal(translateText("en", "1234 entrenamiento / 567 prueba"), "1234 training / 567 test");
  assert.equal(
    translateText("en", "Partición: 75% entrenamiento / 25% prueba, estratificada por la variable objetivo · Semilla fija: 42"),
    "Split: 75% training / 25% test, stratified by the outcome variable · Fixed seed: 42",
  );
  assert.equal(
    translateText("en", "n muestral: no disponible en tabulado porcentual"),
    "sample n: not available in the percentage table",
  );
  assert.equal(
    translateText("en", "Cada provincia se colorea según el clúster asignado por K-means (k = 4, coeficiente de silueta 0.42). Rasgos: acceso total, acceso rural, brecha urbano-rural y variación 2022-2025."),
    "Each province is colored according to the K-means cluster (k = 4, silhouette coefficient 0.42). Features: total access, rural access, urban-rural gap and change 2022-2025.",
  );
});

test("document title and number formatting follow the selected language", () => {
  assert.equal(translate("en", "document_title"), "Ecuador Analytics · Digital Divide");
  assert.equal(translate("es", "document_title"), "Analítica Ecuador · Brecha Digital");
  assert.equal(formatLocaleNumber("en", 1234.5, { maximumFractionDigits: 1 }), "1,234.5");
  assert.equal(formatLocaleNumber("es", 1234.5, { maximumFractionDigits: 1 }), "1.234,5");
  assert.equal(translateText("en", "N/D"), "N/A");
  assert.equal(translateText("en", "Umbral de clasificación: 0,5"), "Classification threshold: 0.5");
});

test("official names and provinces switch with the language", () => {
  assert.equal(translateText("en", "Pichincha"), "Pichincha");
  assert.equal(translateText("en", "Galápagos"), "Galapagos");
  assert.equal(translateText("en", "Manabí"), "Manabi");
  assert.equal(translateText("en", "Cañar"), "Canar");
  assert.equal(translateText("en", "Sucumbíos"), "Sucumbios");
  assert.equal(translateText("en", "Santo Domingo de los Tsáchilas"), "Santo Domingo de los Tsachilas");
  assert.equal(translateText("en", "Provincia: Galápagos"), "Province: Galapagos");
  assert.equal(translateText("en", "Perú"), "Peru");
  assert.equal(translateText("en", "INEC"), "National Statistics Institute of Ecuador");
  assert.equal(
    translateText("en", "INEC-ENEMDU-TIC"),
    "National Statistics Institute — National Employment Survey (ICT)",
  );
  assert.equal(translateText("en", "ENEMDU-TIC"), "National Employment Survey (ICT)");
  assert.equal(translateText("en", "ULEAM"), "Eloy Alfaro Lay University of Manabi");
  assert.equal(translateText("en", "FMI"), "IMF");
  assert.equal(
    translateText("en", "INEC, ENEMDU-TIC"),
    "National Statistics Institute of Ecuador, National Employment Survey (ICT)",
  );
  assert.equal(
    translateText("en", "Corte anual de la ENEMDU-TIC (INEC). Indicador:"),
    "Annual National Employment Survey (ICT) cut, National Statistics Institute of Ecuador. Indicator:",
  );
  assert.equal(translateText("es", "INEC"), "INEC");
  assert.equal(translateText("es", "Galápagos"), "Galápagos");
  assert.equal(translateText("es", "ULEAM"), "ULEAM");
  assert.equal(translate("es", "brand_subtitle"), "Brecha Digital · ULEAM");
  assert.equal(translate("en", "brand_subtitle"), "Digital Divide · Eloy Alfaro Lay University of Manabi");
  assert.equal(translateText("en", "Failed to fetch"), "Could not connect to the server");
  assert.equal(translateText("es", "Failed to fetch"), "No se pudo conectar con el servidor");
  assert.equal(translateText("es", ["Failed to fetch"]), "Failed to fetch");
});


test("editorial catalogs define the same keys and placeholders in both languages", () => {
  assert.deepEqual(Object.keys(editorialEn).sort(), Object.keys(editorialEs).sort());
  const placeholders = (value) => [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  Object.keys(editorialEs).forEach((key) => {
    assert.equal(placeholders(editorialEn[key]), placeholders(editorialEs[key]), key);
  });
});

test("newspaper copy translates and keeps the El Quantificador scoping", () => {
  assert.equal(translate("es", "nav_home"), "Narrativa");
  assert.equal(translate("en", "nav_details"), "Details");
  assert.equal(translate("en", "figure_label"), "Figure");
  assert.match(translate("es", "vigencia_body"), /Sánchez Pazmiño, 2026/);
  assert.doesNotMatch(translate("es", "vigencia_body"), /TIC/);
  assert.equal(translateText("en", "Por quintil"), "By quintile");
  assert.equal(translate("en", "home_h1_a", { n: "Seven" }), "Seven in every ten households are now connected.");
});

test("instability copy describes the weight-concentration criterion, not sample size", () => {
  for (const cat of [editorialEs, editorialEn]) {
    assert.ok(!/150/.test(cat.map_note), "map_note must not cite n < 150");
    assert.ok(/40 %/.test(cat.map_note));
    assert.ok(cat.tt_unstable.includes("{share}"));
    assert.ok(cat.flagged_body.includes("{share}"));
  }
});

test("defense-mode catalogs define the same keys and placeholders in both languages", () => {
  const placeholders = (value) => [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  assert.deepEqual(Object.keys(defensaEn).sort(), Object.keys(defensaEs).sort());
  Object.keys(defensaEs).forEach((key) => {
    assert.equal(placeholders(defensaEn[key]), placeholders(defensaEs[key]), key);
  });
  assert.equal(translate("es", "nav_defense"), "Modo defensa");
  // Every slide has a title, a headline and speaker notes.
  for (let n = 1; n <= 15; n += 1) {
    ["title", "headline", "notes"].forEach((part) => assert.ok(defensaEs[`def_s${n}_${part}`], `def_s${n}_${part}`));
  }
});
