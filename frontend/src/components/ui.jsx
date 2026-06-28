import { colors, font } from "../theme";

// Encabezado de página — título + bajada. Unifica la jerarquía superior.
export function PageHeader({ title, subtitle }) {
  return (
    <header style={{ margin: "0 0 24px" }}>
      <h1 style={{ fontSize: font.h1, fontWeight: 700, margin: 0, color: colors.ink, letterSpacing: "-0.01em" }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontSize: font.label, color: colors.muted, margin: "6px 0 0", maxWidth: 720, lineHeight: 1.5 }}>
          {subtitle}
        </p>
      )}
    </header>
  );
}

// Título de sección — separador de segundo nivel entre bloques de gráficos.
export function SectionTitle({ children, hint }) {
  return (
    <div style={{ margin: "8px 0 14px", display: "flex", alignItems: "baseline", gap: 10 }}>
      <h2 style={{
        fontSize: 13, fontWeight: 700, margin: 0, color: colors.faint,
        textTransform: "uppercase", letterSpacing: "0.06em",
      }}>
        {children}
      </h2>
      {hint && <span style={{ fontSize: font.caption, color: colors.faint }}>{hint}</span>}
      <span style={{ flex: 1, height: 1, background: colors.border, alignSelf: "center" }} />
    </div>
  );
}

export function KpiCard({ title, value, unit, subtitle, color = colors.brand }) {
  return (
    <div style={{
      background: colors.surface, borderRadius: 12, padding: "18px 22px",
      border: `1px solid ${colors.border}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)",
      flex: "1 1 200px", minWidth: 180, borderTop: `3px solid ${color}`,
    }}>
      <p style={{ fontSize: font.caption, color: colors.muted, margin: 0, textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>
        {title}
      </p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 8 }}>
        <span style={{ fontSize: 34, fontWeight: 700, color: colors.ink, letterSpacing: "-0.02em" }}>{value}</span>
        {unit && <span style={{ fontSize: 15, color: colors.muted, fontWeight: 600 }}>{unit}</span>}
      </div>
      {subtitle && <p style={{ fontSize: font.caption, color: colors.faint, margin: "6px 0 0" }}>{subtitle}</p>}
    </div>
  );
}

// Nota descriptiva bajo un gráfico — explica en una línea qué muestra y cómo leerlo.
export function ChartNote({ children }) {
  return (
    <p style={{ fontSize: font.caption, color: colors.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
      {children}
    </p>
  );
}

export function Card({ title, children, style = {} }) {
  return (
    <div style={{
      background: colors.surface, borderRadius: 12, padding: 24,
      border: `1px solid ${colors.border}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)", ...style,
    }}>
      {title && <h3 style={{ fontSize: font.title, fontWeight: 600, margin: "0 0 16px", color: colors.text }}>{title}</h3>}
      {children}
    </div>
  );
}

export function Loading() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 40, color: colors.muted, fontSize: font.label }}>
      Cargando datos...
    </div>
  );
}

export function ErrorMsg({ message }) {
  return (
    <div style={{
      background: "#fdecef", color: colors.danger, padding: 16, borderRadius: 8,
      border: "1px solid #f6c2cd", fontSize: font.label, fontWeight: 500,
    }}>
      Error: {message}
    </div>
  );
}
