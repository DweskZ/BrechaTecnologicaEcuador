import { createRequestCache } from "./requestCache";
import { simulateHousehold } from "./householdInference";
import dashboardPaths from "./dashboardPaths.json";
import portadaUrl from "../assets/dashboard-portada.json?url";
import detallesUrl from "../assets/dashboard-detalles.json?url";
import tendenciasUrl from "../assets/dashboard-tendencias.json?url";
import correlacionesUrl from "../assets/dashboard-correlaciones.json?url";
import proyeccionesUrl from "../assets/dashboard-proyecciones.json?url";
import modeloUrl from "../assets/dashboard-modelo.json?url";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000/api";
const cachedGet = createRequestCache({ ttlMs: 5 * 60_000 });
const dashboardFiles = {
  portada: portadaUrl,
  detalles: detallesUrl,
  tendencias: tendenciasUrl,
  correlaciones: correlacionesUrl,
  proyecciones: proyeccionesUrl,
  modelo: modeloUrl,
};

async function loadDashboard(section) {
  if (!import.meta.env.PROD) return undefined;
  const url = dashboardFiles[section];
  return cachedGet(url, async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Dashboard snapshot error: ${response.status}`);
    return response.json();
  }).catch(() => undefined);
}

async function dashboardSnapshot(path) {
  const correlationMatch = path.match(/^\/analisis\/correlacion\?var_x=([^&]+)&var_y=([^&]+)$/);
  const section = correlationMatch
    ? "correlaciones"
    : path.startsWith("/ml/modelo-acceso?")
    ? "modelo"
    : Object.keys(dashboardPaths).find((key) => dashboardPaths[key].includes(path));
  if (!section) return undefined;
  const snapshots = await loadDashboard(section);
  if (correlationMatch) {
    const key = [decodeURIComponent(correlationMatch[1]), decodeURIComponent(correlationMatch[2])].sort().join("|");
    return snapshots?.[key];
  }
  return snapshots?.[path];
}

async function fetchPrediction(series, horizon) {
  const maxHorizon = 15;
  if (!Number.isInteger(horizon) || horizon < 1 || horizon > maxHorizon) {
    return fetchJson(`/prediccion/${series}?horizonte=${horizon}`);
  }
  const results = await loadDashboard("proyecciones");
  const projection = results?.[`/prediccion/${series}?horizonte=${maxHorizon}`];
  if (!projection) return fetchJson(`/prediccion/${series}?horizonte=${horizon}`);
  if (projection.error || horizon === maxHorizon) return projection;

  const trimmed = { ...projection, horizonte: horizon };
  for (const method of ["regresion_lineal", "holt", "arima", "media_movil"]) {
    const model = projection[method];
    if (model?.proyeccion) trimmed[method] = { ...model, proyeccion: model.proyeccion.slice(0, horizon) };
  }
  trimmed.escenarios = Object.fromEntries(
    Object.entries(projection.escenarios).map(([name, values]) => [name, values.slice(0, horizon)]),
  );
  return trimmed;
}

async function fetchJson(path) {
  const url = `${API_BASE}${path}`;
  return cachedGet(url, async () => {
    const snapshot = await dashboardSnapshot(path);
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
    fetchPrediction(serieId, horizonte),
  cierreBrecha: (indicador = "internet") =>
    fetchJson(`/prediccion/cierre-brecha?indicador=${indicador}`),
  validacionExterna: () => fetchJson("/prediccion/validacion-externa"),

  mlModeloAcceso: (anio) =>
    fetchJson(`/ml/modelo-acceso${anio ? "?anio=" + anio : ""}`),
  mlSimuladorConfig: () => fetchJson("/ml/simulador/config"),
  mlSimular: async (perfil, signal) => {
    const results = await loadDashboard("modelo");
    signal?.throwIfAborted();
    const year = perfil.anio ?? results?.["/ml/simulador/config"]?.anio;
    const model = results?.inferencia_simulador?.[year];
    if (model && model.provincias.includes(perfil.provincia)) {
      return simulateHousehold(perfil, year, model);
    }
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
