// Tokens de diseño centrales — colores con contraste accesible (WCAG AA) y
// tamaños tipográficos legibles. Un solo lugar para mantener coherencia visual.

export const colors = {
  // Texto (todos AA sobre fondo claro)
  ink: "#16182b",     // títulos / cifras grandes
  text: "#1f2937",    // cuerpo
  muted: "#5a6473",   // texto secundario  (~5.9:1 sobre blanco)
  faint: "#6b7280",   // texto terciario / captions (~5.0:1)

  // Marca
  brand: "#0f5ea8",       // interacción (botones, estado activo)
  brandLine: "#0f5ea8",   // líneas/relleno de gráficos sobre blanco
  brandSoftBg: "#eef4fb", // fondos suaves de marca

  // Acentos para texto (versiones oscuras de los colores de gráfico)
  positive: "#1f7a5c",  // verde legible como texto (~3.8:1, grande/medio)
  danger: "#b54769",
  neutral: "#9aa0ad",   // marcadores apagados (ej. "ns")

  // Superficies
  bg: "#eef1f6",
  surface: "#ffffff",
  border: "#e3e6ef",
  control: "#e7e9f2",
  controlText: "#374151",
};

// Paleta de series para gráficos (sobre blanco)
export const chart = ["#0f5ea8", "#b54769", "#1f7a5c", "#c07a00", "#7a3e9d", "#4b5563"];

// Escala secuencial para mapas/rankings: un solo tono, robusta en daltonismo y B/N.
export const series = {
  ecuador: "#0f5ea8",
  comparador: "#b8c1cc",
  region: "#7d8da3",
  bancoMundial: "#0f5ea8",
  inec: "#1f7a5c",
  urbano: "#0f5ea8",
  rural: "#b54769",
  brecha: "#c07a00",
  acceso: "#0f5ea8",
  pobreza: "#b54769",
  empleo: "#1f7a5c",
  nacional: "#3f4f68",
  quintilBajo: "#b54769",
  quintilAlto: "#0f5ea8",
  mestizo: "#0f5ea8",
  indigena: "#b54769",
  afroecuatoriano: "#1f7a5c",
  montubio: "#c07a00",
  historico: "#16182b",
  proyeccion: "#0f5ea8",
  intervalo: "#0f5ea8",
};

export const sequentialBlue = ["#dce7f7", "#b8cdea", "#82acd8", "#4f88c2", "#2464a4"];

export const font = {
  caption: 12,
  body: 13,
  label: 14,
  title: 16,
  h1: 23,
  axis: 13,
  legend: 13,
};
