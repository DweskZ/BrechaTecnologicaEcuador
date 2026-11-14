import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ReferenceLine, Cell,
  BarChart, Bar, LabelList, Legend,
} from "recharts";
import ChartFrame from "../ChartFrame";
import { CENSUS_2022, CENSUS_FOCUS, FAIRLIE, PASTAZA_2025 } from "../../services/defensaData";
import { useTranslation } from "../../i18n/useTranslation";
import { fmt, fmtAxisPct } from "../../services/format";

// Screen-reader presentation of each chart (the slide hides the visual with aria-hidden).
export function ChartDataTable({ data, caption }) {
  const columns = [...new Set(data.flatMap((row) => Object.keys(row)))];
  return (
    <div className="sr-only">
      <table className="chart-data-table">
        <caption>{caption}</caption>
        <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>{columns.map((c, j) => (j === 0 ? <th key={c} scope="row">{row[c]}</th> : <td key={c}>{row[c]}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TICK = { fontSize: 19, fill: "var(--ec-muted)" };

// Survey estimate vs Census level per province. Points on the diagonal agree; the
// three provinces with the least stable survey estimates are labelled.
export function CensusScatter({ height = 520 }) {
  const { t, text } = useTranslation();
  const data = CENSUS_2022.map((row) => ({ ...row, focus: CENSUS_FOCUS.includes(row.provincia) }));
  const tableRows = data.map((row) => ({ [text("Provincia")]: text(row.provincia), [t("def_s8_axis_x")]: row.censo, [t("def_s8_axis_y")]: row.encuesta }));
  const label = ({ x, y, index }) => {
    const row = data[index];
    if (!row?.focus) return null;
    return <text x={x + 12} y={y + 5} fontSize={22} fontWeight={700} fill="var(--ec-ink)">{text(row.provincia)}</text>;
  };
  return (
    <div>
      <div aria-hidden="true">
        <ChartFrame width="100%" height={height}>
          <ScatterChart margin={{ top: 12, right: 24, left: 8, bottom: 40 }}>
            <CartesianGrid stroke="var(--ec-grid)" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="censo" domain={[30, 85]} tick={TICK} tickFormatter={fmtAxisPct} name={t("def_s8_census")}
              label={{ value: t("def_s8_axis_x"), position: "insideBottom", offset: -24, fontSize: 20, fill: "var(--ec-muted)" }} />
            <YAxis type="number" dataKey="encuesta" domain={[15, 85]} tick={TICK} tickFormatter={fmtAxisPct} width={80} name="ENEMDU-TIC"
              label={{ value: t("def_s8_axis_y"), angle: -90, position: "insideLeft", offset: 4, fontSize: 20, fill: "var(--ec-muted)" }} />
            <ZAxis range={[110, 110]} />
            <ReferenceLine segment={[{ x: 30, y: 30 }, { x: 85, y: 85 }]} stroke="var(--ec-ink)" strokeDasharray="6 5" strokeWidth={2}
              label={{ value: t("def_s8_diagonal"), position: "insideTopRight", fontSize: 20, fill: "var(--ec-ink)" }} />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(v) => `${fmt(v)} %`}
              labelFormatter={() => ""} content={<ScatterTip />} />
            <Scatter data={data} label={label}>
              {data.map((row) => (
                <Cell key={row.provincia} fill={row.focus ? "var(--ec-chart-red)" : "var(--ec-chart-blue)"} fillOpacity={row.focus ? 1 : 0.75} />
              ))}
            </Scatter>
          </ScatterChart>
        </ChartFrame>
      </div>
      <ChartDataTable data={tableRows} caption={t("def_s8_chart_title")} />
    </div>
  );
}

function ScatterTip({ active, payload }) {
  const { text } = useTranslation();
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{text(row.provincia)}</strong>
      <div>Censo: {fmt(row.censo)} %</div>
      <div>ENEMDU-TIC: {fmt(row.encuesta)} %</div>
    </div>
  );
}

// Pastaza 2025 (Table 5): published estimate, estimate without the dominant sector, census.
export function PastazaBars({ height = 210 }) {
  const { t } = useTranslation();
  const data = [
    { name: t("def_s8_published"), valor: PASTAZA_2025.published, color: "var(--ec-chart-red)" },
    { name: t("def_s8_trimmed"), valor: PASTAZA_2025.withoutSector, color: "var(--ec-chart-slate)" },
    { name: t("def_s8_census"), valor: PASTAZA_2025.census, color: "var(--ec-ink)" },
  ];
  return (
    <div>
      <div aria-hidden="true">
        <ChartFrame width="100%" height={height}>
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 70, left: 0, bottom: 4 }} barCategoryGap={8}>
            <XAxis type="number" domain={[0, 70]} hide />
            <YAxis type="category" dataKey="name" width={250} tick={{ fontSize: 21, fill: "var(--ec-text)" }} axisLine={false} tickLine={false} />
            <Bar dataKey="valor" radius={[0, 3, 3, 0]} isAnimationActive={false} background={{ fill: "var(--ec-control)" }}>
              {data.map((row) => <Cell key={row.name} fill={row.color} />)}
              <LabelList dataKey="valor" position="right" formatter={(v) => `${fmt(v)} %`} style={{ fontSize: 22, fontWeight: 800, fill: "var(--ec-ink)" }} />
            </Bar>
          </BarChart>
        </ChartFrame>
      </div>
      <ChartDataTable data={data.map(({ name, valor }) => ({ [t("def_s8_pastaza")]: name, "%": valor }))} caption={t("def_s8_pastaza")} />
    </div>
  );
}

// Explained vs unexplained part of the two gaps (pooled sample), in percentage points.
export function FairlieGap({ height = 300 }) {
  const { t } = useTranslation();
  const rows = [
    { name: t("def_s11_ur"), explained: FAIRLIE.urbanRural.explained, unexplained: FAIRLIE.urbanRural.unexplained },
    { name: t("def_s11_q"), explained: FAIRLIE.quintiles.explained, unexplained: FAIRLIE.quintiles.unexplained },
  ];
  const table = rows.map((r) => ({ [t("def_s11_gap_title")]: r.name, [t("def_s11_explained")]: r.explained, [t("def_s11_unexplained")]: r.unexplained }));
  return (
    <div>
      <div aria-hidden="true">
        <ChartFrame width="100%" height={height}>
          <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 30, left: 0, bottom: 4 }} barCategoryGap={24}>
            <CartesianGrid stroke="var(--ec-grid)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" domain={[0, 40]} ticks={[0, 10, 20, 30, 40]} tick={TICK} />
            <YAxis type="category" dataKey="name" width={260} tick={{ fontSize: 21, fill: "var(--ec-text)" }} axisLine={false} tickLine={false} />
            <Legend wrapperStyle={{ fontSize: 21, paddingTop: 8 }} />
            <Bar dataKey="explained" stackId="g" name={t("def_s11_explained")} fill="var(--ec-chart-blue)" isAnimationActive={false}>
              <LabelList dataKey="explained" position="insideLeft" formatter={(v) => fmt(v)} style={{ fontSize: 22, fontWeight: 800, fill: "#ffffff" }} />
            </Bar>
            <Bar dataKey="unexplained" stackId="g" name={t("def_s11_unexplained")} fill="var(--ec-chart-red)" isAnimationActive={false}>
              <LabelList dataKey="unexplained" position="insideRight" formatter={(v) => (v >= 3 ? fmt(v) : "")} style={{ fontSize: 22, fontWeight: 800, fill: "#ffffff" }} />
            </Bar>
          </BarChart>
        </ChartFrame>
      </div>
      <ChartDataTable data={table} caption={t("def_s11_gap_title")} />
    </div>
  );
}

// Contribution of each variable group to the explained part (percentage points).
export function FairlieGroups({ height = 360 }) {
  const { t } = useTranslation();
  const rows = FAIRLIE.groups.map((g) => ({ name: t(`def_s11_g_${g.key}`), [t("def_s11_ur")]: g.urbanRural, [t("def_s11_q")]: g.quintiles }));
  return (
    <div>
      <div aria-hidden="true">
        <ChartFrame width="100%" height={height}>
          <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 56, left: 0, bottom: 4 }} barCategoryGap={12}>
            <CartesianGrid stroke="var(--ec-grid)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" domain={[-5, 30]} ticks={[-5, 0, 5, 10, 15, 20, 25, 30]} tick={TICK} />
            <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 21, fill: "var(--ec-text)" }} axisLine={false} tickLine={false} />
            <ReferenceLine x={0} stroke="var(--ec-ink)" />
            <Legend wrapperStyle={{ fontSize: 21, paddingTop: 8 }} />
            <Bar dataKey={t("def_s11_ur")} fill="var(--ec-chart-blue)" isAnimationActive={false}>
              <LabelList dataKey={t("def_s11_ur")} position="right" formatter={(v) => fmt(v)} style={{ fontSize: 19, fontWeight: 700, fill: "var(--ec-ink)" }} />
            </Bar>
            <Bar dataKey={t("def_s11_q")} fill="var(--ec-chart-slate)" isAnimationActive={false}>
              <LabelList dataKey={t("def_s11_q")} position="right" formatter={(v) => fmt(v)} style={{ fontSize: 19, fontWeight: 700, fill: "var(--ec-ink)" }} />
            </Bar>
          </BarChart>
        </ChartFrame>
      </div>
      <ChartDataTable data={rows} caption={t("def_s11_groups_title")} />
    </div>
  );
}
