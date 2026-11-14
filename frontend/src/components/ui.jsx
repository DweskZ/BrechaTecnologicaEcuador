import { Link, useLocation } from "react-router-dom";
import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useId, useState } from "react";
import { Maximize2, Minimize2, Link2, Download, Check } from "lucide-react";
import Reveal from "./Reveal";
import ChartFrame from "./ChartFrame";
import { withViewTransition } from "../hooks/viewTransition";
import { useInView } from "../hooks/useInView";
import { useCountUp } from "../hooks/useCountUp";
import { colors, font } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { fmtCell } from "../services/format";

// Height multiplier for charts inside an expanded ("Ampliar") figure.
const FigureScaleContext = createContext(1);
const EXPANDED_SCALE = 1.35;

// Encabezado de página: sobrecabeza (kicker), titular centrado y bajada en cursiva.
export function PageHeader({ title, subtitle, kicker }) {
  const { text } = useTranslation();
  return (
    <header className="page-head">
      {kicker && <div className="kicker">{text(kicker)}</div>}
      <h1>{text(title)}</h1>
      {subtitle && <p className="dek">{text(subtitle)}</p>}
    </header>
  );
}

// Título de sección: versalitas con filete.
export function SectionTitle({ children, hint }) {
  const { text } = useTranslation();
  return (
    <div className="section-title">
      <h2>{text(children)}</h2>
      {hint && <span className="hint">{text(hint)}</span>}
      <span className="line" />
    </div>
  );
}

// Cifra clave sin caja; si recibe `to`, toda la cifra es un enlace interno.
export function KpiCard({ title, value, unit, subtitle, to }) {
  const { text, formatNumber } = useTranslation();
  const [ref, seen] = useInView();
  const numeric = typeof value === "number" && Number.isFinite(value);
  const decimals = numeric ? (String(value).split(".")[1]?.length ?? 0) : 0;
  const animated = useCountUp(numeric ? value : null, { start: seen, duration: 1100 });
  const shown = numeric ? formatNumber(animated ?? value, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : value;
  const inner = (
    <>
      <span className="k-title blk">{text(title)}</span>
      <span className="k-value" ref={ref}>
        <span className="k-num" aria-label={numeric ? formatNumber(value, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : undefined}>{typeof value === "string" ? text(value) : shown}</span>
        {unit && <span className="k-unit">{text(unit)}</span>}
      </span>
      {subtitle && <span className="k-sub blk">{text(subtitle)}</span>}
    </>
  );
  if (to) return <Link to={to} className="kpi-stat is-link kpi-card-link">{inner}</Link>;
  return <div className="kpi-stat">{inner}</div>;
}

// Contenedor de cifras clave: filete grueso arriba y fino abajo, columnas separadas por filetes.
export function KpiRow({ children }) {
  return <div className="kpi-row">{children}</div>;
}

// Nota descriptiva bajo un gráfico — explica en una línea qué muestra y cómo leerlo.
export function ChartNote({ children }) {
  const { text } = useTranslation();
  return <p className="chart-note">{text(children)}</p>;
}

// The adjacent data table is the screen-reader presentation of each chart.
export function ResponsiveContainer({ children, height, ...props }) {
  const scale = useContext(FigureScaleContext);
  const visual = isValidElement(children) ? cloneElement(children, { accessibilityLayer: false }) : children;
  const h = typeof height === "number" ? Math.round(height * scale) : height;
  return <div aria-hidden="true"><ChartFrame {...props} height={h}>{visual}</ChartFrame></div>;
}

// APA-style footnote: "Nota. Fuente: ... · Período: ..."
export function FuenteNote({ fuente, periodo, unidad, extra }) {
  const { t, text } = useTranslation();
  const parts = [
    fuente && `${t("source")}: ${text(fuente)}`,
    periodo && `${t("period")}: ${text(periodo)}`,
    unidad && `${t("unit")}: ${text(unidad)}`,
    extra && text(extra),
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return <p className="figure-note"><b>{t("note_label")}</b> {parts.join(" · ")}</p>;
}

export function EmptyState({ message = "Sin datos para este filtro." }) {
  const { text } = useTranslation();
  return (
    <div style={{
      minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center",
      color: colors.muted, fontSize: font.label, border: `1px dashed ${colors.border}`,
      background: "var(--ec-control)",
    }}>
      {text(message)}
    </div>
  );
}

export function SegmentedControl({ items, value, onChange, ariaLabel }) {
  const { text } = useTranslation();
  return (
    <div role="group" aria-label={ariaLabel} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {items.map((item) => (
        <button key={item.id} type="button" className="seg-btn" onClick={() => onChange(item.id)} aria-pressed={item.id === value}>
          {text(item.label)}
        </button>
      ))}
    </div>
  );
}

// Accessible tab list styled as a joined segmented control.
export function Tabs({ items, value, onChange, ariaLabel }) {
  const { text } = useTranslation();
  return (
    <div className="tabs" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => (
        <button key={item.id} type="button" role="tab" className="seg-btn" aria-selected={item.id === value} onClick={() => onChange(item.id)}>
          {text(item.label)}
        </button>
      ))}
    </div>
  );
}

export function SelectControl({ label, value, onChange, children, style = {} }) {
  const { text } = useTranslation();
  return (
    <label style={{ display: "grid", gap: 7, fontSize: font.body, color: colors.text, ...style }}>
      <span style={{ fontSize: 11, color: colors.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {text(label)}
      </span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="field-select">
        {children}
      </select>
    </label>
  );
}

// Figure/table block: red small-caps "Figura N" label (CSS counter), bold title, content,
// and an "Ampliar" toggle that makes the block span the full grid and enlarges its charts.
export function Card({ title, children, style = {}, kind = "figure", expandable = true, endpoint, method = "GET" }) {
  const { t, text } = useTranslation();
  const [wide, setWide] = useState(false);
  const [copied, setCopied] = useState(false);
  const { pathname } = useLocation();
  const id = useId();
  const slug = title ? String(title).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) : undefined;
  const chartDataSets = collectChartData(children);
  const titled = Boolean(title);
  const revealHeight = Math.round((findChartHeight(children) ?? 260) * (wide ? EXPANDED_SCALE : 1));
  const canExpand = titled && expandable;
  const toggleWide = (next) => withViewTransition(() => setWide(typeof next === "boolean" ? next : !wide));
  useEffect(() => {
    if (!wide) return undefined;
    const onKey = (event) => { if (event.key === "Escape") withViewTransition(() => setWide(false)); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [wide]);
  const copyLink = async () => {
    const url = `${window.location.origin}${pathname}#${slug}`;
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.prompt(t("fig_copy_link"), url); }
  };
  const downloadCsv = () => downloadFigureCsv(chartDataSets[0], slug);
  return (
    <FigureScaleContext.Provider value={wide ? EXPANDED_SCALE : 1}>
      <section id={slug} className={`fig${wide ? " is-wide" : ""}`} style={{ viewTransitionName: `fig-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`, ...style }} data-kind={kind} data-untitled={titled ? undefined : ""}
        data-label={kind === "table" ? t("table_label") : t("figure_label")} aria-labelledby={titled ? `${id}-t` : undefined}>
        {titled && (
          <div className="fig-head">
            <div>
              <span className="fig-num" aria-hidden="true" data-label={kind === "table" ? t("table_label") : t("figure_label")} />
              <h2 id={`${id}-t`} className="fig-title">{text(title)}</h2>
            </div>
            <div className="fig-tools" role="group" aria-label={t("fig_tools")}>
              {endpoint && <code className="api-chip" title={t("fig_api_endpoint")}>{method} /api{endpoint}</code>}
              <button type="button" className="fig-tool" onClick={copyLink} aria-label={`${t("fig_copy_link")}: ${text(title)}`} title={t("fig_copy_link")}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
                <span className="sr-only" role="status">{copied ? t("fig_copied") : ""}</span>
              </button>
              {chartDataSets.length > 0 && (
                <button type="button" className="fig-tool" onClick={downloadCsv} aria-label={`${t("fig_download_csv")}: ${text(title)}`} title={t("fig_download_csv")}>
                  <Download size={14} aria-hidden="true" />
                </button>
              )}
            </div>
            {canExpand && (
              <button type="button" className="fig-expand" aria-pressed={wide} onClick={() => toggleWide()}
                aria-label={`${wide ? t("figure_shrink") : t("figure_enlarge")}: ${text(title)}`}>
                {wide ? <Minimize2 size={14} aria-hidden="true" /> : <Maximize2 size={14} aria-hidden="true" />}
                <span>{wide ? t("figure_shrink") : t("figure_enlarge")}</span>
              </button>
            )}
          </div>
        )}
        {chartDataSets.length > 0 ? <div key={wide ? "wide" : "normal"} className="fig-body"><Reveal minHeight={revealHeight}>{children}</Reveal></div> : children}
        {chartDataSets.map((data, index) => (
          <ChartDataTable key={index} data={data} caption={title ? `${text("Datos de")}: ${text(title)}` : text("Datos del gráfico")} />
        ))}
      </section>
    </FigureScaleContext.Provider>
  );
}

export function Skeleton({ height = 16, width = "100%", style = {} }) {
  return <div className="skeleton" aria-hidden="true" style={{ height, width, ...style }} />;
}

export function Loading({ height = 300 }) {
  const { t } = useTranslation();
  return (
    <div role="status" aria-live="polite" style={{ display: "grid", gap: 12, padding: "8px 0" }}>
      <span className="sr-only">{t("loading")}</span>
      <Skeleton height={16} width="38%" />
      <Skeleton height={height} />
    </div>
  );
}

export function ErrorMsg({ message }) {
  const { t, text } = useTranslation();
  return (
    <div role="alert" aria-live="assertive" style={{
      background: "var(--ec-error-bg)", color: colors.danger, padding: 16,
      border: "1px solid var(--ec-error-border)", fontSize: font.label, fontWeight: 500,
    }}>
      {t("error")}: {text(message)}
    </div>
  );
}

// Height of the first chart inside the figure, so the placeholder reserves the real
// space and nothing below it shifts when the chart mounts.
function findChartHeight(children) {
  let found = null;
  Children.forEach(children, (child) => {
    if (found != null || !isValidElement(child)) return;
    if ((child.type === ResponsiveContainer || Array.isArray(child.props.data)) && typeof child.props.height === "number") { found = child.props.height; return; }
    found = findChartHeight(child.props?.children);
  });
  return found;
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
  if (typeof value === "number") return fmtCell(value);
  return text(String(value));
}

// Downloads the figure's tabular data as UTF-8 CSV (thesis reproducibility).
function downloadFigureCsv(rows, slug) {
  if (!rows?.length) return;
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const escape = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [columns.join(","), ...rows.map((row) => columns.map((c) => escape(row[c])).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slug || "figure"}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
