// Tokens de diseño centrales — colores con contraste accesible (WCAG AA) y
// tamaños tipográficos legibles. Un solo lugar para mantener coherencia visual.

export const colors = {
  // Texto (todos AA sobre fondo claro)
  ink: "#16182b",     // títulos / cifras grandes
  text: "#1f2937",    // cuerpo
  muted: "#5a6473",   // texto secundario  (~5.9:1 sobre blanco)
  faint: "#6b7280",   // texto terciario / captions (~5.0:1)

  // Marca
  brand: "#5b62e8",       // interacción (botones, estado activo) — blanco encima pasa AA
  brandLine: "#6b73ff",   // líneas/relleno de gráficos sobre blanco
  brandSoftBg: "#eef0ff", // fondos suaves de marca

  // Acentos para texto (versiones oscuras de los colores de gráfico)
  positive: "#059669",  // verde legible como texto (~3.8:1, grande/medio)
  danger: "#c0294a",
  neutral: "#9aa0ad",   // marcadores apagados (ej. "ns")

  // Superficies
  bg: "#eef1f6",
  surface: "#ffffff",
  border: "#e3e6ef",
  control: "#e7e9f2",
  controlText: "#374151",
};

// Paleta de series para gráficos (sobre blanco)
export const chart = ["#4f57d8", "#d63b61", "#0f8a67", "#b36b00", "#0072b2", "#7b4cc2"];

// Escala secuencial para mapas/rankings: un solo tono, robusta en daltonismo y B/N.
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
