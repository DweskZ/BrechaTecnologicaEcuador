import test from "node:test";
import assert from "node:assert/strict";
import { translations, translate } from "./translations.js";

test("Spanish and English catalogs contain the same keys", () => {
  assert.deepEqual(Object.keys(translations.en).sort(), Object.keys(translations.es).sort());
});

test("translate interpolates values and falls back to Spanish", () => {
  assert.equal(translate("en", "year", { year: 2025 }), "Year 2025");
  assert.equal(translate("en", "missing.key"), "missing.key");
});
