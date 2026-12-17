import { createRequestCache } from "./requestCache";
import dashboardPaths from "./dashboardPaths.json";
import portadaUrl from "../assets/dashboard-portada.json?url";
import detallesUrl from "../assets/dashboard-detalles.json?url";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000/api";
const cachedGet = createRequestCache({ ttlMs: 5 * 60_000 });
const dashboardFiles = { portada: portadaUrl, detalles: detallesUrl };

async function dashboardSnapshot(path) {
  if (!import.meta.env.PROD) return undefined;
  const section = Object.keys(dashboardPaths).find((key) => dashboardPaths[key].includes(path));
  if (!section) return undefined;
  const url = dashboardFiles[section];
  const snapshot = await cachedGet(url, async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Dashboard snapshot error: ${response.status}`);
    return response.json();
  });
  return snapshot[path];
}

async function fetchJson(path) {
  const url = `${API_BASE}${path}`;
  return cachedGet(url, async () => {
    const snapshot = await dashboardSnapshot(path).catch(() => undefined);
    if (snapshot !== undefined) return snapshot;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  });
}

export const api = {
  status: () => fetchJson("/status"),
  kpis: () => fetchJson("/kpis"),

  bancoMundial: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/banco-mundial${q ? "?" + q : ""}`);
  },
  bancoMundialIndicadores: () => fetchJson("/banco-mundial/indicadores"),
  comparacionRegional: () => fetchJson("/banco-mundial/comparacion-regional"),
  comparacionFuentes: () => fetchJson("/comparativo/fuentes"),

  ticSeries: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/tic/series${q ? "?" + q : ""}`);
  },
  ticIndicadores: () => fetchJson("/tic/indicadores"),
  ticPorcentajes: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/tic/porcentajes${q ? "?" + q : ""}`);
  },
  ticUsoInternet: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/tic/uso-internet${q ? "?" + q : ""}`);
  },

  empleo: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/empleo${q ? "?" + q : ""}`);
  },

  microdatosResumen: () => fetchJson("/microdatos/resumen"),
  microdatosCatalogo: () => fetchJson("/microdatos/catalogo"),
  microdatosInventario: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/microdatos/inventario${q ? "?" + q : ""}`);
  },
  microdatosTic: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/microdatos/tic${q ? "?" + q : ""}`);
  },
  microdatosEmpleo: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return fetchJson(`/microdatos/empleo${q ? "?" + q : ""}`);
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
  brechaDesagregaciones: (periodo) =>
    fetchJson(`/analisis/brecha-desagregaciones${periodo ? "?periodo=" + periodo : ""}`),
  resumenTic: () => fetchJson("/analisis/resumen-tic"),
  pobrezaVsInternet: () => fetchJson("/analisis/pobreza-vs-internet"),
  empleoVsInternet: () => fetchJson("/analisis/empleo-vs-internet"),

  tendencias: () => fetchJson("/analisis/tendencias"),
  matrizCorrelaciones: () => fetchJson("/analisis/matriz-correlaciones"),
  perfilBrecha: () => fetchJson("/analisis/perfil-brecha"),
  brechaProvincia: (anio) =>
    fetchJson(`/analisis/brecha-provincia${anio ? "?anio=" + anio : ""}`),
  regresionMultiple: () => fetchJson("/analisis/regresion-multiple"),

  prediccionCatalogo: () => fetchJson("/prediccion/catalogo"),
  prediccion: (serieId, horizonte = 5) =>
    fetchJson(`/prediccion/${serieId}?horizonte=${horizonte}`),
  cierreBrecha: (indicador = "internet") =>
    fetchJson(`/prediccion/cierre-brecha?indicador=${indicador}`),
  validacionExterna: () => fetchJson("/prediccion/validacion-externa"),

  mlModeloAcceso: (anio) =>
    fetchJson(`/ml/modelo-acceso${anio ? "?anio=" + anio : ""}`),
  mlSimuladorConfig: () => fetchJson("/ml/simulador/config"),
  mlSimular: async (perfil, signal) => {
    const res = await fetch(`${API_BASE}/ml/simular`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(perfil),
      signal,
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  },
  mlEvolucionDeterminantes: () => fetchJson("/ml/evolucion-determinantes"),
  mlClusteringProvincias: (k) =>
    fetchJson(`/ml/clustering-provincias${k ? "?k=" + k : ""}`),
};
