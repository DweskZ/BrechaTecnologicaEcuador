import { aboveAverageScale, belowAverageScale, reliabilityOf } from "../theme";
import { fmt } from "./format";

// Provinces whose estimate is flagged as unstable regardless of n (survey weight
// concentrated in one census sector, thesis §4.2.5).
export const FLAGGED = new Set(["Pastaza"]);

export const isUnstable = (p) => FLAGGED.has(p.provincia) || reliabilityOf(p.n_muestra ?? 0).key === "low";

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
    { code: String(best.provincia_codigo).padStart(2, "0"), title: translate(best.provincia), subtitle: `${fmt(best.total)} %` },
  ];
  if (worst.provincia_codigo !== best.provincia_codigo) {
    out.push({ code: String(worst.provincia_codigo).padStart(2, "0"), title: translate(worst.provincia), subtitle: `${fmt(worst.total)} %` });
  }
  valid.filter((p) => FLAGGED.has(p.provincia) && !out.some((o) => o.code === String(p.provincia_codigo).padStart(2, "0"))).forEach((p) => {
    out.push({ code: String(p.provincia_codigo).padStart(2, "0"), title: translate(p.provincia), subtitle: `${fmt(p.total)} % ${unstableLabel}` });
  });
  return out;
}
