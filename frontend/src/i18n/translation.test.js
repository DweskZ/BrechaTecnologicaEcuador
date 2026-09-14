import test from "node:test";
import assert from "node:assert/strict";
import { translations, translate, translateText } from "./translations.js";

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
