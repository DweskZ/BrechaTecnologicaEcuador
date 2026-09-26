import { Link } from "react-router-dom";
import { Children, cloneElement, isValidElement } from "react";
import { ResponsiveContainer as RechartsResponsiveContainer } from "recharts";
import { colors, font } from "../theme";
import { useTranslation } from "../i18n/useTranslation";

// Encabezado de página — título + bajada. Unifica la jerarquía superior.
export function PageHeader({ title, subtitle }) {
  const { text } = useTranslation();
  return (
    <header style={{ margin: "0 0 24px" }}>
      <h1 style={{ fontSize: font.h1, fontWeight: 700, margin: 0, color: colors.ink, letterSpacing: "-0.01em" }}>
        {text(title)}
      </h1>
      {subtitle && (
        <p style={{ fontSize: font.label, color: colors.muted, margin: "6px 0 0", maxWidth: 720, lineHeight: 1.5 }}>
          {text(subtitle)}
        </p>
      )}
    </header>
  );
}

// Título de sección — separador de segundo nivel entre bloques de gráficos.
export function SectionTitle({ children, hint }) {
  const { text } = useTranslation();
  return (
    <div style={{ margin: "8px 0 14px", display: "flex", alignItems: "baseline", gap: 10 }}>
      <h2 style={{
        fontSize: 13, fontWeight: 700, margin: 0, color: colors.faint,
        textTransform: "uppercase", letterSpacing: "0.06em",
      }}>
        {text(children)}
      </h2>
      {hint && <span style={{ fontSize: font.caption, color: colors.faint }}>{text(hint)}</span>}
      <span style={{ flex: 1, height: 1, background: colors.border, alignSelf: "center" }} />
    </div>
  );
}

// KpiCard: si recibe `to`, la tarjeta completa es un enlace de navegación interna.
export function KpiCard({ title, value, unit, subtitle, color = colors.brand, to }) {
  const { text } = useTranslation();
  const cardStyle = {
    background: colors.surface, borderRadius: 12, padding: "18px 22px",
    border: `1px solid ${colors.border}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)",
    flex: "1 1 200px", minWidth: 180, borderTop: `3px solid ${color}`,
  };
  const inner = (
    <>
      <p style={{ fontSize: font.caption, color: colors.muted, margin: 0, textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>
        {text(title)}
      </p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 8 }}>
        <span style={{ fontSize: 34, fontWeight: 700, color: colors.ink, letterSpacing: "-0.02em" }}>{typeof value === "string" ? text(value) : value}</span>
        {unit && <span style={{ fontSize: 15, color: colors.muted, fontWeight: 600 }}>{text(unit)}</span>}
      </div>
      {subtitle && <p style={{ fontSize: font.caption, color: colors.faint, margin: "6px 0 0" }}>{text(subtitle)}</p>}
    </>
  );
  if (to) {
    return (
      <Link
        to={to}
        className="kpi-card-link"
        style={{ ...cardStyle, textDecoration: "none", display: "block", cursor: "pointer" }}
      >
        {inner}
      </Link>
    );
  }
  return <div style={cardStyle}>{inner}</div>;
}

// Nota descriptiva bajo un gráfico — explica en una línea qué muestra y cómo leerlo.
export function ChartNote({ children }) {
  const { text } = useTranslation();
  return (
    <p style={{ fontSize: font.caption, color: colors.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
      {text(children)}
    </p>
  );
}

// The adjacent data table is the screen-reader presentation of each chart.
export function ResponsiveContainer({ children, ...props }) {
  const visual = isValidElement(children) ? cloneElement(children, { accessibilityLayer: false }) : children;
  return <div aria-hidden="true"><RechartsResponsiveContainer {...props}>{visual}</RechartsResponsiveContainer></div>;
}

export function FuenteNote({ fuente, periodo, unidad, extra }) {
  const { t, text } = useTranslation();
  const parts = [
    fuente && `${t("source")}: ${text(fuente)}`,
    periodo && `${t("period")}: ${text(periodo)}`,
    unidad && `${t("unit")}: ${text(unidad)}`,
    extra && text(extra),
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return (
    <p style={{ fontSize: font.caption, color: colors.faint, margin: "10px 0 0", lineHeight: 1.45 }}>
      {parts.join(" · ")}
    </p>
  );
}

export function EmptyState({ message = "Sin datos para este filtro." }) {
  const { text } = useTranslation();
  return (
    <div style={{
      minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center",
      color: colors.muted, fontSize: font.label, border: `1px dashed ${colors.border}`,
      borderRadius: 8, background: "var(--ec-control)",
    }}>
      {text(message)}
    </div>
  );
}

export function SegmentedControl({ items, value, onChange, ariaLabel }) {
  const { text } = useTranslation();
  return (
    <div role="group" aria-label={ariaLabel} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={active}
            style={segmentedButtonStyle(active)}
          >
            {text(item.label)}
          </button>
        );
      })}
    </div>
  );
}

export function SelectControl({ label, value, onChange, children, style = {} }) {
  const { text } = useTranslation();
  return (
    <label style={{ display: "grid", gap: 7, fontSize: font.body, color: colors.text, ...style }}>
      <span style={{ fontSize: font.caption, color: colors.faint, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {text(label)}
      </span>
      <select value={value} onChange={(event) => onChange(event.target.value)} style={selectStyle}>
        {children}
      </select>
    </label>
  );
}

export function Card({ title, children, style = {} }) {
  const { text } = useTranslation();
  const chartDataSets = collectChartData(children);
  return (
    <div style={{
      background: colors.surface, borderRadius: 12, padding: 24,
      border: `1px solid ${colors.border}`, boxShadow: "0 1px 2px rgba(16,24,40,0.04)", ...style,
    }}>
      {title && <h2 style={{ fontSize: font.title, fontWeight: 600, margin: "0 0 16px", color: colors.text }}>{text(title)}</h2>}
      {children}
      {chartDataSets.map((data, index) => (
        <ChartDataTable key={index} data={data} caption={title ? `${text("Datos de")}: ${text(title)}` : text("Datos del gráfico")} />
      ))}
    </div>
  );
}

export function Loading() {
  const { t } = useTranslation();
  return (
    <div role="status" aria-live="polite" style={{ display: "flex", justifyContent: "center", padding: 40, color: colors.muted, fontSize: font.label }}>
      {t("loading")}
    </div>
  );
}

export function ErrorMsg({ message }) {
  const { t, text } = useTranslation();
  return (
    <div role="alert" aria-live="assertive" style={{
      background: "var(--ec-error-bg)", color: colors.danger, padding: 16, borderRadius: 8,
      border: "1px solid var(--ec-error-border)", fontSize: font.label, fontWeight: 500,
    }}>
      {t("error")}: {text(message)}
    </div>
  );
}

const selectStyle = {
  height: 38,
  border: `1px solid ${colors.border}`,
  borderRadius: 8,
  background: colors.surface,
  color: colors.text,
  fontSize: font.body,
  padding: "0 10px",
  minWidth: 0,
};

function segmentedButtonStyle(active) {
  return {
    minHeight: 44,
    padding: "0 15px",
    borderRadius: 8,
    border: `1px solid ${active ? colors.brand : colors.border}`,
    background: active ? colors.brand : colors.surface,
    color: active ? "var(--ec-active-text)" : colors.controlText,
    fontSize: font.body,
    fontWeight: 700,
    cursor: "pointer",
  };
}

function collectChartData(children) {
  const found = [];
  const seen = new Set();
  function visit(nodes) {
    Children.forEach(nodes, (child) => {
      if (!isValidElement(child)) return;
      const data = child.props?.data;
      if (Array.isArray(data) && data.length && typeof data[0] === "object" && !seen.has(data)) {
        seen.add(data);
        found.push(data);
      }
      if (child.props?.children) visit(child.props.children);
    });
  }
  visit(children);
  return found;
}

export function ChartDataTable({ data, caption }) {
  const { text } = useTranslation();
  const columns = [...new Set(data.flatMap((row) => Object.keys(row)))];
  return (
    <details className="chart-data-details">
      <summary>{text("Ver datos tabulares")}</summary>
      <div className="chart-data-table-wrap" tabIndex={0} role="region" aria-label={caption}>
        <table className="chart-data-table">
          <caption>{caption}</caption>
          <thead><tr>{columns.map((column) => <th key={column} scope="col">{text(column)}</th>)}</tr></thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>{columns.map((column, columnIndex) => {
                const value = row[column] == null ? "—" : formatChartCell(row[column], text);
                return columnIndex === 0
                  ? <th key={column} scope="row">{value}</th>
                  : <td key={column}>{value}</td>;
              })}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function formatChartCell(value, text) {
  if (typeof value === "number") return String(value);
  return text(String(value));
}
