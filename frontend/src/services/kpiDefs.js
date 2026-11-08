import { KEYS } from "./ticData";
import { series } from "../theme";

export const ARTICLE_URL = "https://elquantificador.org/post/economia/2026-10-09-apagon-estadistico-inec/";

// Each definition drives one expandable KPI card. Copy lives in the i18n catalog
// (`kpi_<id>_*`); the interpretation sentence is a template filled with data values,
// so no figure is typed by hand.
const NO_2021 = { id: "no2021", key: "kpi_warn_no2021" };

export const KPI_DEFS = [
  { id: "hogares-internet", slug: "hogares", unit: "%", color: series.acceso, source: "tic", keyword: KEYS.hogaresInternet, sampleKey: "kpi_sample_tic", warnings: [NO_2021] },
  {
    id: "personas-internet", slug: "personas", unit: "%", color: series.acceso, source: "tic", keyword: KEYS.personasInternet, sampleKey: "kpi_sample_tic",
    warnings: [NO_2021, { id: "bm", key: "kpi_warn_bm" }],
  },
  { id: "smartphone", slug: "smartphone", unit: "%", color: series.acceso, source: "tic", keyword: KEYS.smartphone, sampleKey: "kpi_sample_tic", warnings: [NO_2021] },
  { id: "analfabetismo-digital", slug: "analfabetismo", unit: "%", color: series.brecha, source: "tic", keyword: KEYS.analfabetismo, lowerIsBetter: true, sampleKey: "kpi_sample_tic", warnings: [NO_2021] },
  { id: "pobreza", slug: "pobreza", unit: "%", color: series.pobreza, source: "pobreza", lowerIsBetter: true, sampleKey: "kpi_sample_enemdu", warnings: [] },
  {
    id: "desempleo", slug: "desempleo", unit: "%", color: series.empleo, source: "empleo", lowerIsBetter: true, sampleKey: "kpi_sample_enemdu",
    warnings: [{ id: "vigencia", key: "kpi_warn_vigencia", link: ARTICLE_URL }],
  },
];
