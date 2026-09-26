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
  ecuadorRed: "var(--ec-chart-red)",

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
  neutral: "var(--ec-neutral)",

  // Superficies
  bg: "var(--ec-bg)",
  surface: "var(--ec-surface)",
  border: "var(--ec-border)",
  control: "var(--ec-control)",
  controlText: "var(--ec-control-text)",
};

// Series legibles sobre la superficie de cada tema.
export const chart = ["var(--ec-chart-blue)", "var(--ec-chart-red)", "var(--ec-chart-green)", "var(--ec-chart-amber)", "var(--ec-chart-slate)", "var(--ec-chart-gray)"];

// Escala secuencial para mapas/rankings: un solo tono, robusta en daltonismo y B/N.
export const series = {
  ecuador: chart[0],
  comparador: "var(--ec-chart-comparator)",
  region: chart[4],
  bancoMundial: chart[0],
  inec: chart[2],
  urbano: chart[0],
  rural: chart[1],
  brecha: chart[1],
  acceso: chart[0],
  pobreza: chart[1],
  empleo: chart[2],
  nacional: chart[4],
  quintilBajo: chart[1],
  quintilAlto: chart[0],
  mestizo: chart[0],
  indigena: chart[1],
  afroecuatoriano: chart[2],
  montubio: chart[3],
  historico: "var(--ec-ink)",
  proyeccion: chart[0],
  intervalo: chart[0],
};

export const sequentialBlue = ["#dcecf8", "#b8d6ec", "#82b8dd", "#4a93c8", "#1262b3"];

// Paletas categóricas institucionales: diferentes en tono y luminosidad,
// sin introducir el violeta genérico de la interfaz anterior.
export const clusterPalette = [chart[0], chart[1], chart[2], chart[3], "var(--ec-chart-cyan)", chart[4]];
export const countryPalette = [chart[4], "var(--ec-chart-cyan)", chart[2], chart[3]];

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
