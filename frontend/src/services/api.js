const API_BASE = "http://127.0.0.1:8000/api";

async function fetchJson(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  status: () => fetchJson("/status"),
  kpis: () => fetchJson("/kpis"),

  bancoMundial: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/banco-mundial${q ? "?" + q : ""}`);
  },
  bancoMundialIndicadores: () => fetchJson("/banco-mundial/indicadores"),

  ticSeries: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/tic/series${q ? "?" + q : ""}`);
  },
  ticIndicadores: () => fetchJson("/tic/indicadores"),
  ticPorcentajes: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/tic/porcentajes${q ? "?" + q : ""}`);
  },

  empleo: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/empleo${q ? "?" + q : ""}`);
  },

  pobreza: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/pobreza${q ? "?" + q : ""}`);
  },

  correlacion: (varX, varY) =>
    fetchJson(`/analisis/correlacion?var_x=${varX}&var_y=${varY}`),
  brechaUrbanoRural: (indicador) =>
    fetchJson(`/analisis/brecha-urbano-rural${indicador ? "?indicador=" + indicador : ""}`),
  brechaQuintil: () => fetchJson("/analisis/brecha-quintil"),
  brechaEtnia: () => fetchJson("/analisis/brecha-etnia"),
  pobrezaVsInternet: () => fetchJson("/analisis/pobreza-vs-internet"),
  empleoVsInternet: () => fetchJson("/analisis/empleo-vs-internet"),
};
