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
};

// Paleta de series para gráficos (sobre blanco)
export const chart = ["#6b73ff", "#ff6b8a", "#10b981", "#f59e0b", "#3aa0ef", "#a855f7"];

export const font = {
  caption: 12,
  body: 13,
  label: 14,
  title: 16,
  h1: 23,
};
