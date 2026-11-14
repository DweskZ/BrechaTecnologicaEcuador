import test from "node:test";
import assert from "node:assert/strict";
import { fmt, fmtP, fmtPct, fmtTick, fmtAxisPct, fmtCell, periodLabel, periodShort, setNumberLocale } from "./format.js";
import { cleanIndicator, cleanLabel } from "./labels.js";

test("Spanish uses decimal comma, English decimal point", () => {
  setNumberLocale("es");
  assert.equal(fmt(0.7948, 3), "0,795");
  assert.equal(fmtPct(71.34), "71,3\u00a0%");
  assert.equal(fmtTick(66.5), "66,5");
  setNumberLocale("en");
  assert.equal(fmt(0.7948, 3), "0.795");
  assert.equal(fmtTick(66.5), "66.5");
  setNumberLocale("es");
});

test("p-values use '< 0,001' when below the floor", () => {
  setNumberLocale("es");
  assert.equal(`p ${fmtP(0.0000004)}`, "p < 0,001");
  assert.equal(`p ${fmtP(0.236107)}`, "p = 0,236");
  setNumberLocale("en");
  assert.equal(`p ${fmtP(0.236107)}`, "p = 0.236");
  setNumberLocale("es");
});

test("labels from the data files are normalized at the presentation boundary", () => {
  assert.equal(cleanIndicator("Hogares con Equipamiento tecnologico* (%)"), "Hogares con equipamiento tecnológico");
  assert.equal(cleanIndicator("Analfabetismo digitalc (%)"), "Analfabetismo digital");
  assert.equal(cleanIndicator("Personas que tienen teléfono celular activadoa (%)"), "Personas que tienen teléfono celular activado");
  assert.equal(cleanIndicator("Personas que tienen teléfono inteligenteb (%)"), "Personas que tienen teléfono inteligente");
  assert.equal(cleanIndicator("Hogares con acceso a Internet (%)"), "Hogares con acceso a internet");
  assert.equal(cleanLabel("Educacion Basica"), "Educación básica");
  assert.equal(cleanLabel("Educacion Media / Bachillerato"), "Educación media / bachillerato");
  assert.equal(cleanLabel("Comunicaciones y Redes sociales"), "Comunicaciones y redes sociales");
  assert.equal(cleanLabel("Indigena"), "Indígena");
  assert.equal(cleanLabel("Superior"), "Superior");
});

test("a value that rounds to zero never prints as -0,0", () => {
  setNumberLocale("es");
  assert.equal(fmt(-0.04), "0,0");
  assert.equal(fmt(-0.04, 2), "-0,04");
  assert.equal(fmt(-1.26), "-1,3");
  setNumberLocale("en");
  assert.equal(fmt(-0.04), "0.0");
  setNumberLocale("es");
});

test("percent signs follow the language: spaced in Spanish, attached in English", () => {
  setNumberLocale("es");
  assert.equal(fmtPct(76), "76,0\u00a0%");
  assert.equal(fmtAxisPct(20), "20\u00a0%");
  setNumberLocale("en");
  assert.equal(fmtPct(76), "76.0%");
  assert.equal(fmtAxisPct(20), "20%");
  setNumberLocale("es");
});

test("data-table cells keep integers and localize decimals", () => {
  setNumberLocale("es");
  assert.equal(fmtCell(2014), "2014");
  assert.equal(fmtCell(71.3), "71,3");
  assert.equal(fmtCell(0.7948), "0,7948");
  setNumberLocale("en");
  assert.equal(fmtCell(71.3), "71.3");
  setNumberLocale("es");
});

test("survey periods read in the active language", () => {
  setNumberLocale("es");
  assert.equal(periodLabel("jul-25"), "julio de 2025");
  assert.equal(periodLabel("dic-2025"), "diciembre de 2025");
  assert.equal(periodShort("jul-25"), "jul 2025");
  setNumberLocale("en");
  assert.equal(periodLabel("dic-25"), "December 2025");
  assert.equal(periodShort("jul-25"), "Jul 2025");
  setNumberLocale("es");
});
