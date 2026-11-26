import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, ReferenceLine, Tooltip,
  BarChart, Bar, Cell, LabelList,
} from "recharts";
import ChartFrame from "./ChartFrame";
import { ChartDataTable } from "./ui";
import { series } from "../theme";
import { fmt, fmtPct, fmtPp, round1 } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";

const GRID = { strokeDasharray: "3 3", stroke: "var(--ec-grid)" };
const TICK = { fontSize: 13, fill: "var(--ec-muted)" };

function endLabel({ rows, dataKey, name, color }) {
  const lastIdx = rows.reduce((acc, r, i) => (r[dataKey] != null ? i : acc), -1);
  // Recharts calls this with { x, y, index, value }; render only on the last point.
  return function Label({ x, y, index, value }) {
    if (index !== lastIdx || value == null) return null;
    return (
      <text x={x + 10} y={y + 4} fontSize={13} fontWeight={700} fill={color}>
        {name} {fmtPct(value)}
      </text>
    );
  };
}

function GapTooltip({ active, payload, label, labels }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{label}</strong>
      <div><i className="swatch" style={{ background: series.urbano }} /> {labels.urban}: {fmtPct(row.Urbana)}</div>
      <div><i className="swatch" style={{ background: series.rural }} /> {labels.rural}: {fmtPct(row.Rural)}</div>
      <div>{labels.gap}: {fmtPp(row.Brecha).replace("+", "")}</div>
    </div>
  );
}

// Story chart 1: urban vs rural, the gap shaded, direct labels instead of a legend.
export function UrbanRuralGapChart({ rows, height = 400, withTable = true }) {
  const { t, text } = useTranslation();
  if (!rows?.length) return null;
  const data = rows
    .filter((r) => r.Urbana != null && r.Rural != null)
    .map((r) => ({ ...r, band: [r.Rural, r.Urbana], Brecha: round1(r.Urbana - r.Rural) }));
  if (!data.length) return null;
  const first = data[0];
  const last = data.at(-1);
  const years = data.map((d) => d.anio);
  const ticks = Array.from({ length: last.anio - first.anio + 1 }, (_, i) => first.anio + i);
  const labels = { urban: t("area_urban"), rural: t("area_rural"), gap: t("gap_word") };

  // Annotation: the year with the largest one-step rural jump (derived, not assumed).
  let jump = null;
  data.forEach((d, i) => {
    if (i === 0) return;
    const step = d.Rural - data[i - 1].Rural;
    if (d.anio - data[i - 1].anio === 1 && (!jump || step > jump.step)) jump = { anio: d.anio, step };
  });

  const summary = t("gap_chart_summary", {
    y0: first.anio, y1: last.anio, u0: fmt(first.Urbana), u1: fmt(last.Urbana), r0: fmt(first.Rural), r1: fmt(last.Rural), g0: fmt(first.Brecha), g1: fmt(last.Brecha),
  });

  const gapLabel = (label) => ({ viewBox }) => (
    <text x={viewBox.x + 9} y={viewBox.y + viewBox.height / 2 + 4} fontSize={13} fontWeight={800} fill="var(--ec-ink)">
      {label}
    </text>
  );
  const jumpLabel = ({ viewBox }) => (
    <text x={viewBox.x + 8} y={(viewBox.y ?? 0) + 14} fontSize={12} fontWeight={600} fill="var(--ec-ink)">
      <tspan x={viewBox.x + 8} dy="0">{t("gap_jump_1")}</tspan>
      <tspan x={viewBox.x + 8} dy="15">{t("gap_jump_2", { pp: fmtPp(jump.step, 0) })}</tspan>
    </text>
  );

  return (
    <div>
      <p className="sr-only">{summary}</p>
      <div aria-hidden="true">
      <ChartFrame width="100%" height={height}>
        <ComposedChart data={data} margin={{ top: 12, right: 112, left: 0, bottom: 4 }}>
          <CartesianGrid {...GRID} />
          <XAxis type="number" dataKey="anio" domain={[first.anio, last.anio]} ticks={ticks.filter((tick) => tick % 2 === first.anio % 2 || tick === last.anio)} tick={TICK} />
          <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} tickFormatter={(v) => `${v}%`} tick={TICK} width={46} />
          <Tooltip content={<GapTooltip labels={labels} />} />
          <Area dataKey="band" type="linear" stroke="none" fill="var(--ec-faint)" fillOpacity={0.2} tooltipType="none" activeDot={false} />
          {jump && years.includes(jump.anio) && (
            <ReferenceLine x={jump.anio} stroke="var(--ec-ink)" strokeDasharray="4 4" strokeOpacity={0.7} label={jumpLabel} />
          )}
          <ReferenceLine segment={[{ x: first.anio, y: first.Rural }, { x: first.anio, y: first.Urbana }]} stroke="var(--ec-ink)" strokeWidth={2} label={gapLabel(fmtPp(first.Brecha).replace("+", ""))} />
          <ReferenceLine segment={[{ x: last.anio, y: last.Rural }, { x: last.anio, y: last.Urbana }]} stroke="var(--ec-ink)" strokeWidth={2} label={gapLabel(fmtPp(last.Brecha).replace("+", ""))} />
          <Line dataKey="Urbana" type="linear" stroke={series.urbano} strokeWidth={3} dot={{ r: 3.5 }} label={endLabel({ rows: data, dataKey: "Urbana", name: labels.urban, color: series.urbano })} />
          <Line dataKey="Rural" type="linear" stroke={series.rural} strokeWidth={3} dot={{ r: 3.5 }} label={endLabel({ rows: data, dataKey: "Rural", name: labels.rural, color: series.rural })} />
        </ComposedChart>
      </ChartFrame>
      </div>
      {withTable && (
        <ChartDataTable caption={text("Datos del gráfico")}
          data={data.map((r) => ({ [text("Año")]: r.anio, [labels.urban]: r.Urbana, [labels.rural]: r.Rural, [labels.gap]: r.Brecha }))} />
      )}
    </div>
  );
}

const barColor = (item) => (item.nacional ? "var(--ec-ink)" : item.valor < 60 ? "var(--ec-chart-red)" : item.valor >= 80 ? "var(--ec-chart-blue)" : "var(--ec-chart-slate)");

function CategoryLabel({ x, y, payload }) {
  const { t, text } = useTranslation();
  const label = payload.value === "Quintil 1" ? t("income_low_short") : payload.value === "Quintil 5" ? t("income_high_short") : text(payload.value);
  return <text x={x} y={y} dy={4} textAnchor="end" fontSize={13} fill="var(--ec-text)">{label}</text>;
}

export function GroupsBarChart({ items, height, withTable = true }) {
  const { t, text } = useTranslation();
  if (!items?.length) return null;
  const h = height ?? items.length * 40 + 24;
  const summary = t("groups_chart_summary", { list: items.map((i) => `${text(i.name)} ${fmt(i.valor)} %`).join("; ") });
  return (
    <div>
      <p className="sr-only">{summary}</p>
      <div aria-hidden="true">
      <ChartFrame width="100%" height={h}>
        <BarChart data={items} layout="vertical" margin={{ top: 4, right: 52, left: 0, bottom: 4 }} barCategoryGap={6}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis type="category" dataKey="name" width={150} tick={<CategoryLabel />} axisLine={false} tickLine={false} />
          <Bar dataKey="valor" radius={[0, 2, 2, 0]} background={{ fill: "var(--ec-control)" }}>
            {items.map((it) => <Cell key={it.name} fill={barColor(it)} />)}
            <LabelList dataKey="valor" position="right" formatter={(v) => fmtPct(v)} style={{ fontSize: 13, fontWeight: 700, fill: "var(--ec-ink)" }} />
          </Bar>
        </BarChart>
      </ChartFrame>
      </div>
      {withTable && <ChartDataTable caption={text("Datos del gráfico")} data={items.map((i) => ({ [t("chart_table_group")]: i.name === "Quintil 1" ? t("income_low_short") : i.name === "Quintil 5" ? t("income_high_short") : text(i.name), "%": i.valor }))} />}
      <div className="legend-row">
        <span><i className="swatch" style={{ background: "var(--ec-chart-red)" }} /> {t("legend_lt60")}</span>
        <span><i className="swatch" style={{ background: "var(--ec-chart-slate)" }} /> {t("legend_60_79")}</span>
        <span><i className="swatch" style={{ background: "var(--ec-chart-blue)" }} /> {t("legend_gt80")}</span>
        <span><i className="swatch" style={{ background: "var(--ec-ink)" }} /> {t("legend_national")}</span>
      </div>
    </div>
  );
}

export function RegionBarChart({ items, height, withTable = true }) {
  const { t, text } = useTranslation();
  if (!items?.length) return null;
  const h = height ?? items.length * 40 + 24;
  const fill = (it) => (it.ecuador ? "var(--ec-chart-blue)" : it.reference ? "var(--ec-control)" : "var(--ec-chart-slate)");
  const summary = t("region_chart_summary", { list: items.map((i) => `${text(i.name)} ${fmt(i.valor)} %`).join("; ") });
  return (
    <div>
      <p className="sr-only">{summary}</p>
      <div aria-hidden="true">
      <ChartFrame width="100%" height={h}>
        <BarChart data={items} layout="vertical" margin={{ top: 4, right: 52, left: 0, bottom: 4 }} barCategoryGap={6}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis type="category" dataKey="name" width={118} tick={<CategoryLabel />} axisLine={false} tickLine={false} />
          <Bar dataKey="valor" radius={[0, 2, 2, 0]} background={{ fill: "var(--ec-control)" }}>
            {items.map((it) => <Cell key={it.name} fill={fill(it)} stroke={it.reference ? "var(--ec-faint)" : "none"} strokeDasharray={it.reference ? "4 3" : undefined} />)}
            <LabelList dataKey="valor" position="right" formatter={(v) => fmtPct(v)} style={{ fontSize: 13, fontWeight: 700, fill: "var(--ec-ink)" }} />
          </Bar>
        </BarChart>
      </ChartFrame>
      </div>
      {withTable && <ChartDataTable caption={text("Datos del gráfico")} data={items.map((i) => ({ [t("chart_table_group")]: text(i.name), "%": i.valor }))} />}
    </div>
  );
}
