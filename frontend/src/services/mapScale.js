import { aboveAverageScale, belowAverageScale } from "../theme";
import { fmtPct } from "./format";

// Single stability criterion, computed by the backend (brecha_provincia, field
// `inestable`): one census sector holds more than 40 % of the province's expansion
// weight (thesis §3.5 and §4.2.5). The sample size n is shown as information only.
export const isUnstable = (p) => p?.inestable === true;

// Diverging scale around the national average: blue above, red below.
export function scaleColor(value, min, max, pivot) {
  if (max === min) return aboveAverageScale[2];
  if (value >= pivot) {
    const t = (value - pivot) / Math.max(max - pivot, 1);
    return aboveAverageScale[Math.min(aboveAverageScale.length - 1, Math.max(0, Math.floor(t * aboveAverageScale.length)))];
  }
  const t = (pivot - value) / Math.max(pivot - min, 1);
  return belowAverageScale[Math.min(belowAverageScale.length - 1, Math.max(0, Math.floor(t * belowAverageScale.length)))];
}

// Extremes to label on the map: best province, worst stable province and flagged ones.
export function provinceCallouts(provincias, translate, unstableLabel) {
  const valid = provincias.filter((p) => p.total != null);
  if (!valid.length) return [];
  const stable = valid.filter((p) => !isUnstable(p));
  const pool = stable.length ? stable : valid;
  const best = pool.reduce((a, b) => (b.total > a.total ? b : a));
  const worst = pool.reduce((a, b) => (b.total < a.total ? b : a));
  const out = [
    { code: String(best.provincia_codigo).padStart(2, "0"), title: translate(best.provincia), subtitle: fmtPct(best.total) },
  ];
  if (worst.provincia_codigo !== best.provincia_codigo) {
    out.push({ code: String(worst.provincia_codigo).padStart(2, "0"), title: translate(worst.provincia), subtitle: fmtPct(worst.total) });
  }
  valid.filter((p) => isUnstable(p) && !out.some((o) => o.code === String(p.provincia_codigo).padStart(2, "0"))).forEach((p) => {
    out.push({ code: String(p.provincia_codigo).padStart(2, "0"), title: translate(p.provincia), subtitle: `${fmtPct(p.total)} ${unstableLabel}` });
  });
  return out;
}

// Rows for the provincial ranking chart (also what the figure's data table and CSV expose).
export function provinceRankingRows(provincias, translate) {
  return provincias.map((p) => ({ name: translate(p.provincia), valor: p.total, raw: p.provincia, inestable: isUnstable(p) }));
}

// Extremes over provinces with a stable estimate (thesis §4.2.5): those flagged by
// the backend (`inestable`: one census sector holds > 40 % of the provincial
// expansion weight) would otherwise inflate the territorial gap.
export function stableExtremes(provincias, resumen) {
  const valid = provincias.filter((p) => p.total != null);
  const stable = valid.filter((p) => !isUnstable(p));
  if (!stable.length) {
    return {
      mejor: { provincia: resumen.provincia_mayor_acceso, total: resumen.valor_mayor },
      peor: { provincia: resumen.provincia_menor_acceso, total: resumen.valor_menor },
      brecha: resumen.brecha_territorial_pp,
      nEstables: 0,
      excluidas: [],
    };
  }
  const mejor = stable.reduce((a, b) => (b.total > a.total ? b : a));
  const peor = stable.reduce((a, b) => (b.total < a.total ? b : a));
  return {
    mejor,
    peor,
    brecha: Math.round((mejor.total - peor.total) * 100) / 100,
    nEstables: stable.length,
    excluidas: valid.filter((p) => isUnstable(p)).sort((a, b) => a.total - b.total),
  };
}
