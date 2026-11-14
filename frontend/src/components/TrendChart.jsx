import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import ChartFrame from "./ChartFrame";
import DataTable from "./DataTable";
import { fmt, fmtPct, fmtAxisPct, periodShort } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";

const TICK = { fontSize: 12.5, fill: "var(--ec-muted)" };

// Generic multi-line chart. `xType="number"` keeps real spacing across missing
// years (e.g. no 2021 survey); `xType="category"` is for survey periods (jul-22...).
export default function TrendChart({ rows, xKey = "anio", xType = "number", lines, height = 340, unit = "%", domain, ariaLabel, decimals = 1, tableCaption }) {
  const { t, text } = useTranslation();
  if (!rows?.length) return null;
  const xs = rows.map((r) => r[xKey]);
  const numeric = xType === "number";
  return (
    <div>
      <p className="sr-only">{ariaLabel}</p>
      <div aria-hidden="true">
      <ChartFrame width="100%" height={height}>
        <LineChart data={rows} margin={{ top: 10, right: 28, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--ec-grid)" />
          <XAxis
            dataKey={xKey}
            type={numeric ? "number" : "category"}
            domain={numeric ? [Math.min(...xs), Math.max(...xs)] : undefined}
            ticks={numeric ? [...new Set(xs)] : undefined}
            tick={TICK}
            interval={numeric ? "preserveStartEnd" : 0}
            tickFormatter={numeric ? undefined : periodShort}
          />
          <YAxis domain={domain} tick={TICK} width={46} tickFormatter={unit === "%" ? fmtAxisPct : undefined} />
          <Tooltip formatter={(v, n) => [v == null ? t("no_data_short") : unit === "%" ? fmtPct(v, decimals) : `${fmt(v, decimals)} ${unit}`, text(n)]} labelFormatter={(l) => (numeric ? t("year", { year: l }) : periodShort(l))} />
          {lines.length > 1 && <Legend wrapperStyle={{ fontSize: 13 }} formatter={(v) => text(v)} />}
          {lines.map((l, i) => (
            <Line
              key={l.key}
              dataKey={l.key}
              name={l.name || l.key}
              type="linear"
              stroke={l.color}
              strokeWidth={l.width || 2.75}
              strokeDasharray={l.dash}
              dot={{ r: l.width && l.width < 2.5 ? 0 : 3.5 }}
              activeDot={{ r: 5 }}
              connectNulls
             
              legendType={["circle", "square", "triangle", "diamond", "cross"][i % 5]}
            />
          ))}
        </LineChart>
      </ChartFrame>
      </div>
      {tableCaption && (
        <DataTable caption={tableCaption} rows={rows} decimals={decimals}
          columns={[{ key: xKey, label: numeric ? "Año" : "Período", text: (r) => String(r[xKey]) },
            ...lines.map((l) => ({ key: l.key, label: l.name || l.key, text: (r) => (r[l.key] == null ? "—" : fmt(r[l.key], decimals)) }))]} />
      )}
    </div>
  );
}
