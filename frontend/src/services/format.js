// Number formatting follows the active UI language (decimal comma in Spanish, point in English).
let locale = "es-EC";
const cache = new Map();

export function setNumberLocale(language) {
  locale = language === "en" ? "en-US" : "es-EC";
}

function formatter(d) {
  const key = `${locale}:${d}`;
  if (!cache.has(key)) cache.set(key, new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d }));
  return cache.get(key);
}

export function fmt(value, decimals = 1) {
  if (value == null || Number.isNaN(Number(value))) return locale === "en-US" ? "N/A" : "N/D";
  return formatter(decimals).format(Number(value));
}

export const fmtPct = (v, d = 1) => (v == null ? fmt(null) : `${fmt(v, d)} %`);

// Signed difference in percentage points, e.g. "+38,9 pp" (true minus sign).
export function fmtPp(v, d = 1) {
  if (v == null) return fmt(null);
  const sign = v > 0 ? "+" : v < 0 ? "−" : "";
  return `${sign}${fmt(Math.abs(v), d)} pp`;
}

export const round1 = (v) => Math.round(v * 10) / 10;

const MONTHS_ES = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };

// "jul-25" -> "julio de 2025" / "July 2025"
export function monthYear(period, language = "es") {
  const m = /^([a-z]{3})-(\d{2})$/i.exec(String(period ?? ""));
  if (!m || !(m[1].toLowerCase() in MONTHS_ES)) return String(period ?? "");
  const date = new Date(Date.UTC(2000 + Number(m[2]), MONTHS_ES[m[1].toLowerCase()], 1));
  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "es-EC", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
