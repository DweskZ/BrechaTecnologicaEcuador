// Tokens de diseño centrales — colores con contraste accesible (WCAG AA) y
// tamaños tipográficos legibles. Un solo lugar para mantener coherencia visual.

export const colors = {
  // Texto (todos AA sobre fondo claro)
  ink: "var(--ec-ink)",
  text: "var(--ec-text)",
  muted: "var(--ec-muted)",
  faint: "var(--ec-faint)",

  // Marca — derivados del logo de Analítica Ecuador
  brand: "var(--ec-blue)",
  brandStrong: "var(--ec-blue-strong)",
  brandLine: "var(--ec-blue)",
  brandSoftBg: "var(--ec-brand-soft)",
  accent: "#f4c430",      // amarillo ecuatoriano: progreso y selección
  accentSoftBg: "var(--ec-accent-soft)",
  ecuadorRed: "#d92d3f",  // brechas, alertas y resultados negativos

  // Navegación institucional
  navBg: "var(--ec-navy)",
  navSurface: "var(--ec-navy-raised)",
  navBorder: "var(--ec-nav-border)",
  navText: "#f7fbff",
  navMuted: "var(--ec-nav-muted)",

  // Acentos para texto (versiones oscuras de los colores de gráfico)
  positive: "var(--ec-positive)",
  danger: "var(--ec-danger)",
  warning: "var(--ec-warning)",
  neutral: "#9aa0ad",   // marcadores apagados (ej. "ns")

  // Superficies
  bg: "var(--ec-bg)",
  surface: "var(--ec-surface)",
  border: "var(--ec-border)",
  control: "var(--ec-control)",
  controlText: "var(--ec-control-text)",
};

// Paleta de series para gráficos (sobre blanco)
export const chart = ["#1262b3", "#d92d3f", "#1f7a5c", "#8a6100", "#465f78", "#4b5563"];

// Escala secuencial para mapas/rankings: un solo tono, robusta en daltonismo y B/N.
export const series = {
  ecuador: "#1262b3",
  comparador: "#b8c1cc",
  region: "#52657b",
  bancoMundial: "#1262b3",
  inec: "#1f7a5c",
  urbano: "#1262b3",
  rural: "#d92d3f",
  brecha: "#d92d3f",
  acceso: "#1262b3",
  pobreza: "#d92d3f",
  empleo: "#1f7a5c",
  nacional: "#3f4f68",
  quintilBajo: "#d92d3f",
  quintilAlto: "#1262b3",
  mestizo: "#1262b3",
  indigena: "#d92d3f",
  afroecuatoriano: "#1f7a5c",
  montubio: "#c07a00",
  historico: "#16182b",
  proyeccion: "#1262b3",
  intervalo: "#1262b3",
};

export const sequentialBlue = ["#dcecf8", "#b8d6ec", "#82b8dd", "#4a93c8", "#1262b3"];

// Paletas categóricas institucionales: diferentes en tono y luminosidad,
// sin introducir el violeta genérico de la interfaz anterior.
export const clusterPalette = ["#1262b3", "#d92d3f", "#1f7a5c", "#c48600", "#168aad", "#53708c"];
export const countryPalette = ["#465f78", "#0b6b8a", "#496c43", "#76530d"];

// Escala divergente territorial: azul = sobre el promedio; rojo = bajo el promedio.
export const aboveAverageScale = ["#dcecf8", "#b8d6ec", "#82b8dd", "#4a93c8", "#0b4f91"];
export const belowAverageScale = ["#fde7ea", "#f8c7cf", "#ef929f", "#df596b", "#b42335"];

export const font = {
  caption: 12,
  body: 13,
  label: 14,
  title: 16,
  h1: 23,
  axis: 13,
  legend: 13,
};
