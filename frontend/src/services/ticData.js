// Pure helpers that reshape API rows (INEC ENEMDU-TIC, World Bank) for charts.
// Nothing is hardcoded here: every figure comes from the rows passed in.

import { periodLabel } from "./format";

export const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Indicator keywords (matched against the normalized indicator label; the CSVs
// carry stray footnote letters such as "interneta" or "inteligenteb").
export const KEYS = {
  hogaresInternet: "acceso a internet",
  personasInternet: "utilizan internet",
  smartphone: "telefono inteligente",
  analfabetismo: "analfabetismo",
};

const periodSortKey = (p) => {
  const m = /(\d{2})$/.exec(String(p));
  return m ? Number(m[1]) : 0;
};

// Wide rows [{ anio, Total, Urbana, Rural }] for one indicator of /tic/series.
export function seriesByArea(rows, keyword) {
  const byYear = new Map();
  (rows || [])
    .filter((r) => norm(r.indicador).includes(keyword))
    .forEach((r) => {
      if (!byYear.has(r.anio)) byYear.set(r.anio, { anio: r.anio });
      byYear.get(r.anio)[r.area] = r.valor;
    });
  return [...byYear.values()].sort((a, b) => a.anio - b.anio);
}

// Rows [{ periodo, <category>: value }] for one indicator and category type
// (Area, Quintil, Etnia...) from /tic/porcentajes, oldest period first.
export function porcentajesByCategory(rows, keyword, tipo) {
  const byPeriod = new Map();
  (rows || [])
    .filter((r) => r.categoria_tipo === tipo && norm(r.indicador).includes(keyword))
    .forEach((r) => {
      if (!byPeriod.has(r.periodo)) byPeriod.set(r.periodo, { periodo: r.periodo });
      byPeriod.get(r.periodo)[r.categoria_valor] = r.valor;
    });
  return [...byPeriod.values()].sort((a, b) => periodSortKey(a.periodo) - periodSortKey(b.periodo));
}

export function latestPeriod(rows) {
  const periods = [...new Set((rows || []).map((r) => r.periodo))];
  return periods.sort((a, b) => periodSortKey(a) - periodSortKey(b)).at(-1);
}

// "jul-25" -> "julio de 2025" / "July 2025"
export const longPeriod = (p) => periodLabel(p);

// Ranked "who is left behind" list for the latest period of households with internet.
export function groupsRanking(porcRows) {
  const hogares = (porcRows || []).filter((r) => norm(r.indicador).includes(KEYS.hogaresInternet));
  const periodo = latestPeriod(hogares);
  const at = (tipo, val) => hogares.find((r) => r.periodo === periodo && r.categoria_tipo === tipo && r.categoria_valor === val)?.valor;
  const spec = [
    ["Indígena", "Etnia", "Indigena"],
    ["Quintil 1", "Quintil", "Quintil 1"],
    ["Rural", "Area", "Rural"],
    ["Montubio", "Etnia", "Montubio"],
    ["Afroecuatoriano", "Etnia", "Afroecuatoriano"],
    ["Nacional", "Nacional", "Total"],
    ["Mestizo", "Etnia", "Mestizo"],
    ["Urbana", "Area", "Urbana"],
    ["Quintil 5", "Quintil", "Quintil 5"],
  ];
  const items = spec
    .map(([name, tipo, val]) => ({ name, valor: at(tipo, val), nacional: tipo === "Nacional" }))
    .filter((r) => r.valor != null)
    .sort((a, b) => a.valor - b.valor);
  return { items, periodo };
}

// Latest non-null value of a wide series, plus the first one, for KPI deltas.
export function firstLast(rows, key) {
  const valid = (rows || []).filter((r) => r[key] != null);
  if (!valid.length) return null;
  return { first: valid[0], last: valid.at(-1), all: valid };
}

// World Bank "individuals using the internet": latest comparable year for countries,
// plus the regional (ALC) reference, which may come from a later year.
export function regionRanking(data) {
  const ranking = data?.ranking_actual?.find((r) => r.indicador_codigo === "IT.NET.USER.ZS");
  if (!ranking) return { items: [], source: "Fuente: Banco Mundial, WDI." };
  const items = ranking.paises
    .filter((p) => p.pais_codigo !== "LAC")
    .map((p) => ({ name: p.pais, valor: p.valor, ecuador: p.pais_codigo === "ECU" }));
  const evo = data.evolucion_uso_internet || [];
  const lac = evo.findLast((r) => r.LAC != null);
  if (lac) items.push({ name: `ALC (${lac.anio})`, valor: lac.LAC, reference: true });
  items.sort((a, b) => b.valor - a.valor);
  const lacNote = lac && lac.anio !== ranking.anio ? ` El dato de América Latina y el Caribe (ALC) corresponde a ${lac.anio}, el último publicado.` : "";
  return {
    items,
    source: `Fuente: Banco Mundial, WDI (IT.NET.USER.ZS) · ${ranking.anio}.${lacNote} Mide a toda la población con uso de internet en los últimos 3 meses, por lo que no es comparable directamente con las cifras del INEC.`,
  };
}
