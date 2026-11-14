import test from "node:test";
import assert from "node:assert/strict";
import { editorialEs, editorialEn } from "./editorial.js";
import { defensaEs, defensaEn } from "./defensa.js";
import { paperEs, paperEn } from "./paper.js";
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
  assert.equal(translateText("en", "Intervalo de confianza del 80 %"), "80% confidence interval");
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
  // Gap-closure trend labels never claim a closing/widening gap without significance.
  assert.equal(translateText("en", "Sin tendencia significativa"), "No significant trend");
  assert.equal(translateText("en", "Tendencia descendente significativa"), "Significant downward trend");
  assert.equal(translateText("en", "Perfil atípico (estimación inestable)"), "Atypical profile (unstable estimate)");
  assert.equal(translateText("en", "Conectividad media con rezago rural"), "Medium connectivity with rural lag");
  assert.equal(translateText("en", "N = 24 observaciones"), "N = 24 observations");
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
    translateText("en", "Partición: 75 % entrenamiento / 25 % prueba, estratificada por la variable objetivo · Semilla fija: 42"),
    "Split: 75% training / 25% test, stratified by the outcome variable · Fixed seed: 42",
  );
  assert.equal(
    translateText("en", "n muestral: no disponible en tabulado porcentual"),
    "sample n: not available in the percentage table",
  );
});

test("document title and number formatting follow the selected language", () => {
  assert.equal(translate("en", "document_title"), "Ecuador Analytics · Digital Divide");
  assert.equal(translate("es", "document_title"), "Analítica Ecuador · Brecha digital");
  assert.equal(formatLocaleNumber("en", 1234.5, { maximumFractionDigits: 1 }), "1,234.5");
  assert.equal(formatLocaleNumber("es", 1234.5, { maximumFractionDigits: 1 }), "1\u00a0234,5");
  assert.equal(translateText("en", "N/D"), "N/A");
  assert.equal(translateText("en", "Umbral de clasificación: 0,5"), "Classification threshold: 0.5");
});

test("official names and provinces switch with the language", () => {
  assert.equal(translateText("en", "Pichincha"), "Pichincha");
  assert.equal(translateText("en", "Galápagos"), "Galápagos");
  assert.equal(translateText("en", "Manabí"), "Manabí");
  assert.equal(translateText("en", "Cañar"), "Cañar");
  assert.equal(translateText("en", "Los Ríos"), "Los Ríos");
  assert.equal(translateText("en", "Los Rios"), "Los Ríos");
  assert.equal(translateText("en", "Sucumbíos"), "Sucumbíos");
  assert.equal(translateText("en", "Santo Domingo de los Tsáchilas"), "Santo Domingo de los Tsáchilas");
  assert.equal(translateText("en", "Provincia: Galápagos"), "Province: Galápagos");
  assert.equal(translateText("en", "Perú"), "Peru");
  assert.equal(translateText("en", "INEC"), "National Statistics Institute of Ecuador");
  assert.equal(
    translateText("en", "INEC-ENEMDU-TIC"),
    "National Statistics Institute — National Employment Survey (ICT)",
  );
  assert.equal(translateText("en", "ENEMDU-TIC"), "National Employment Survey (ICT)");
  assert.equal(translateText("en", "ULEAM"), "Universidad Laica Eloy Alfaro de Manabí");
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
  assert.equal(translate("es", "brand_subtitle"), "Brecha digital · ULEAM");
  assert.equal(translate("en", "brand_subtitle"), "Digital Divide · Universidad Laica Eloy Alfaro de Manabí");
  assert.equal(translateText("en", "Failed to fetch"), "Could not connect to the server");
  assert.equal(translateText("es", "Failed to fetch"), "No se pudo conectar con el servidor");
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
  assert.equal(
    translate("en", "home_h1_a", { v0: "32.4%", v1: "71.3%" }),
    "Household internet access rose from 32.4% to 71.3%,",
  );
});

test("instability copy describes the weight-concentration criterion, not sample size", () => {
  for (const cat of [editorialEs, editorialEn]) {
    assert.ok(!/150/.test(cat.map_note), "map_note must not cite n < 150");
    assert.ok(/40 ?%/.test(cat.map_note));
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

test("numeric sentences are built from fields and follow the active language", () => {
  const caution = (lang) => translate(lang, "proj_trend_caution", { p: "= 0,236", r2: "0,15" });
  assert.match(caution("es"), /no es estadísticamente significativa \(p = 0,236; R² = 0,15\)/);
  assert.match(caution("en"), /not statistically significant/);
  const fit = translate("es", "reg_fit", { pct: "86,2", r2: "0,86", n: 17 });
  assert.match(fit, /asociaciones, no efectos causales/);
  assert.doesNotMatch(translate("es", "reg_coef", { variable: "PIB", coef: "+0,0136", p: "= 0,012", sig: "significativo" }), /increment|reduce en|impuls/);
  assert.match(translate("en", "reg_trend_control_ns", { p: "0.883", r2: "0.99" }), /H01 is rejected only in levels/);
  assert.match(translate("es", "auc_verdict_nonmono", { first: "0,834", last: "0,795", n: 30 }), /disminuye de 0,834 a 0,795.*no es monótona/);
  assert.match(translate("en", "auc_verdict_nonmono", { first: "0.834", last: "0.795", n: 30 }), /not monotonic/);
  assert.match(translate("es", "cluster_warn_body"), /no es evidencia independiente de un rezago crítico/);
});

test("Spanish UI copy follows the review rules (accents, impersonal register, one meaning of unstable)", () => {
  const all = Object.values({ ...translations.es });
  // Second-person informal forms must not appear in the Spanish catalog.
  assert.ok(!all.some((v) => /\b(Pasa el cursor|Mueve un solo|Revisa los|Presiona Esc|Úsalo|Mira el panel)\b/.test(v)));
  // The sample-size legend no longer calls small samples "unstable".
  assert.ok(!all.some((v) => /Inestable \(n < 150\)/.test(v)));
  assert.equal(translate("es", "authorship"), "Autores: Luis Figueroa y Carlos Chile");
});

test("paper catalogs define the same keys and placeholders in both languages", () => {
  const placeholders = (value) => [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  assert.deepEqual(Object.keys(paperEn).sort(), Object.keys(paperEs).sort());
  Object.keys(paperEs).forEach((key) => {
    assert.equal(placeholders(paperEn[key]), placeholders(paperEs[key]), key);
  });
});

test("the cluster warning states the sensitivity result only in its own variant", () => {
  assert.doesNotMatch(translate("es", "cluster_warn_base"), /al repetir el agrupamiento/);
  assert.match(translate("es", "cluster_warn_body"), /al repetir el agrupamiento sin esa provincia/);
});

test("Spanish editorial copy avoids journalistic turns and rhetorical questions", () => {
  const prose = Object.entries(paperEs).filter(([key]) => /^(story|pp_|proj_|reg_|meta_)/.test(key)).map(([, v]) => v);
  assert.ok(!prose.some((v) => /[¿?¡!]/.test(v)));
  assert.ok(!prose.some((v) => /\b(ya están|apenas|en el campo)\b/i.test(v)));
});
