import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ReferenceLine } from "recharts";
import { ResponsiveContainer } from "./ui";
import { axisProps, gridProps } from "./chartUtils";
import { colors } from "../theme";
import { scaleColor } from "../services/mapScale";
import { fmtPct, fmtAxisPct } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";

// Horizontal ranking of household internet access by province, with the national
// average as a reference line. `data` are the rows from provinceRankingRows(), built
// from the GET /analisis/brecha-provincia payload (a plain array so Card can expose its data table).
export default function ProvinceRanking({ data: chartData, nacional, selectedName, height, labelWidth = 185, tickSize, flagUnstable = false }) {
  const { text } = useTranslation();
  const valores = chartData.map((p) => p.valor);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const axis = tickSize ? { ...axisProps, fontSize: tickSize, tick: { fill: colors.muted, fontSize: tickSize } } : axisProps;
  return (
    <ResponsiveContainer width="100%" height={height ?? Math.max(420, chartData.length * 26)}>
      <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
        <CartesianGrid {...gridProps} horizontal={false} />
        <XAxis type="number" domain={[0, 100]} {...axis} tickFormatter={fmtAxisPct} />
        <YAxis type="category" dataKey="name" {...axis} width={labelWidth} interval={0} />
        <Tooltip formatter={(v) => [fmtPct(v), text("Hogares con internet")]} />
        <ReferenceLine x={nacional} stroke={colors.ink} strokeDasharray="4 4"
          label={{ value: `${text("Nacional")} ${fmtPct(nacional)}`, position: "top", fontSize: tickSize ?? 12, fill: colors.ink }} />
        <Bar dataKey="valor" radius={[0, 4, 4, 0]} isAnimationActive={false}>
          {chartData.map((d) => (
            <Cell key={d.name} fill={scaleColor(d.valor, min, max, nacional)}
              fillOpacity={selectedName && selectedName !== d.raw ? 0.3 : 1}
              stroke={selectedName === d.raw ? "var(--ec-ink)" : flagUnstable && d.inestable ? "var(--ec-ink)" : "none"}
              strokeDasharray={flagUnstable && d.inestable && selectedName !== d.raw ? "4 3" : undefined}
              strokeWidth={selectedName === d.raw ? 2 : flagUnstable && d.inestable ? 2 : 0} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
