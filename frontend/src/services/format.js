// Number formatting follows the active UI language (decimal comma in Spanish, point in English).
let locale = "es-EC";
const cache = new Map();

export function setNumberLocale(language) {
  locale = language === "en" ? "en-US" : "es-EC";
}

// Language code matching the active number locale ("es" | "en").
export const currentLanguage = () => (locale === "en-US" ? "en" : "es");

// Spanish groups thousands with a non-breaking space ("34 766"), as the thesis does;
// English keeps the comma ("34,766").
export function groupedFormat(nf, value) {
  return nf.formatToParts(value).map((p) => (p.type === "group" && nf.resolvedOptions().locale.startsWith("es") ? "\u00a0" : p.value)).join("");
}

function formatter(d) {
  const key = `${locale}:${d}`;
  if (!cache.has(key)) {
    const nf = new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true });
    cache.set(key, { format: (v) => groupedFormat(nf, v) });
  }
  return cache.get(key);
}

export function fmt(value, decimals = 1) {
  if (value == null || Number.isNaN(Number(value))) return locale === "en-US" ? "N/A" : "N/D";
  let n = Number(value);
  // A value that rounds to zero must not print as "-0,0".
  if (Math.abs(n) < 0.5 * 10 ** -decimals) n = 0;
  return formatter(decimals).format(n);
}

// Axis tick: at most two decimals, language-aware, no forced trailing zeros.
export function fmtTick(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return value;
  const key = `${locale}:tick`;
  if (!cache.has(key)) {
    const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    cache.set(key, { format: (v) => groupedFormat(nf, v) });
  }
  return cache.get(key).format(value);
}

// Cell of an accessible data table: integers (years, counts) stay as they are; other
// numbers use the active decimal separator and at most four decimals.
export function fmtCell(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || Number.isInteger(value)) return String(value);
  const key = `${locale}:cell`;
  if (!cache.has(key)) {
    const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 });
    cache.set(key, { format: (v) => groupedFormat(nf, v) });
  }
  return cache.get(key).format(value);
}

// Spanish writes a (non-breaking) space before the percent sign ("71,3 %", as in the thesis); English does not ("71.3%").
const percentSign = () => (locale === "en-US" ? "%" : "\u00a0%");

// Share in percent: "71,3 %" (ES) / "71.3%" (EN).
export const fmtPct = (v, d = 1) => (v == null ? fmt(null) : `${fmt(v, d)}${percentSign()}`);

// Percent tick on a chart axis: "20 %" (ES) / "20%" (EN).
export const fmtAxisPct = (v) => `${fmtTick(v)}${percentSign()}`;

// Signed difference in percentage points, e.g. "+38,9 pp" (true minus sign).
export function fmtPp(v, d = 1) {
  if (v == null) return fmt(null);
  const sign = v > 0 ? "+" : v < 0 ? "−" : "";
  return `${sign}${fmt(Math.abs(v), d)} pp`;
}

// Comparator + value for a p-value, to be written after "p ": "= 0,236" or "< 0,001" (EN: "= 0.236").
export function fmtP(p, d = 3) {
  if (p == null || Number.isNaN(Number(p))) return fmt(null);
  const floor = 10 ** -d;
  return Number(p) < floor ? `< ${fmt(floor, d)}` : `= ${fmt(p, d)}`;
}

export const round1 = (v) => Math.round(v * 10) / 10;

// "jul-25" -> "julio de 2025" / "July 2025" in the active language (survey and poverty periods).
export const periodLabel = (period) => (period ? monthYear(String(period).replace(/-20(\d{2})$/, "-$1"), currentLanguage()) : "");

// "jul-25" -> "jul 2025" (ES) / "Jul 2025" (EN): short label for chart axes.
export function periodShort(period) {
  const m = /^([a-z]{3})-(\d{2})$/i.exec(String(period ?? ""));
  if (!m || !(m[1].toLowerCase() in MONTHS_ES)) return String(period ?? "");
  const date = new Date(Date.UTC(2000 + Number(m[2]), MONTHS_ES[m[1].toLowerCase()], 1));
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }).format(date).replace(".", "");
}

const MONTHS_ES = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };

// "jul-25" -> "julio de 2025" / "July 2025"
export function monthYear(period, language = "es") {
  const m = /^([a-z]{3})-(\d{2})$/i.exec(String(period ?? ""));
  if (!m || !(m[1].toLowerCase() in MONTHS_ES)) return String(period ?? "");
  const date = new Date(Date.UTC(2000 + Number(m[2]), MONTHS_ES[m[1].toLowerCase()], 1));
  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "es-EC", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
