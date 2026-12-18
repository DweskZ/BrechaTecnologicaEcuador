import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ReferenceLine, Text, Tooltip, XAxis, YAxis } from "recharts";
import { ChartDataTable, ErrorMsg, Skeleton } from "./ui";
import ChartFrame from "./ChartFrame";
import { axisProps, gridProps } from "./chartUtils";
import { series } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { KEYS, latestPeriod, longPeriod, norm } from "../services/ticData";
import { round1 } from "../services/format";
import "./thesis-results.css";

const metrics = [
  [KEYS.hogaresInternet, "thesis_home_short", "thesis_home_access"],
  ["equipamiento tecnologico", "thesis_equipment_short", "thesis_equipment"],
  [KEYS.personasInternet, "thesis_use_short", "thesis_use"],
  ["celular activado", "thesis_mobile_short", "thesis_mobile"],
  [KEYS.smartphone, "thesis_smartphone_short", "thesis_smartphone"],
  [KEYS.analfabetismo, "thesis_literacy", "thesis_literacy"],
];

const pairs = [
  ["Quintil", "thesis_income", "Quintil 1", "Q1", "Quintil 5", "Q5"],
  ["Educacion", "thesis_education_group", "Ninguno", "thesis_no_school", "Superior", "thesis_college"],
  ["Etnia", "thesis_ethnicity", "Indigena", "Indígena", "Mestizo", "Mestizo"],
  ["Area", "thesis_area", "Rural", "Rural", "Urbana", "Urbana"],
  ["Sexo", "thesis_sex", "Mujer", "Mujer", "Hombre", "Hombre"],
];

function currentRates(data) {
  const period = latestPeriod(data);
  const rows = (data ?? []).filter((row) => row.periodo === period);
  const metricNames = metrics.map(([key]) => norm(rows.find((r) => norm(r.indicador).includes(key))?.indicador));
  const rates = new Map(rows.map((r) => [
    `${r.categoria_tipo}:${r.categoria_valor}:${norm(r.indicador)}`, r.valor,
  ]));
  return {
    period,
    value: (type, group, metric) => rates.get(`${type}:${group}:${metricNames[metric]}`),
  };
}

export default function ThesisResults({ data, showTitle = true }) {
  const { t, formatNumber } = useTranslation();
  const [metric, setMetric] = useState(0);
  const { period, value } = currentRates(data.data);
  const percent = (rate) => `${formatNumber(rate, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;

  if (data.loading) return <Skeleton height={360} />;
  if (data.error) return <ErrorMsg message={data.error} />;
  if (!period) return <p>{t("no_data_short")}</p>;

  const comparison = pairs.map(([type, factor, a, aLabel, b, bLabel]) => ({
    factor: t(factor),
    a: t(aLabel),
    b: t(bLabel),
    left: value(type, a, metric),
    right: value(type, b, metric),
  })).filter((row) => Number.isFinite(row.left) && Number.isFinite(row.right));

  return (
    <>
      <figure id="grafico-integrador" className="fig thesis-main-figure">
        {showTitle && <figcaption><h3 className="fig-title">{t("thesis_results")}</h3></figcaption>}
        <label className="correlation-controls thesis-selector">
          <span>{t("thesis_indicator")}</span>
          <select value={metric} onChange={(event) => setMetric(Number(event.target.value))}>
            {metrics.map(([key, , label], i) => <option key={key} value={i}>{t(label)}</option>)}
          </select>
        </label>
        {comparison.length ? (
          <>
            <div className="thesis-dot-scale" aria-hidden="true">
              {[0, 25, 50, 75, 100].map((tick) => <span key={tick}>{tick}%</span>)}
            </div>
            <ul className="thesis-dot-plot">
              {comparison.map(({ factor, a, b, left, right }) => (
                <li key={factor}>
                  <strong>{factor}</strong>
                  <div className="thesis-dot-track" aria-hidden="true">
                    <span className="thesis-dot-range" style={{ left: `${Math.min(left, right)}%`, width: `${Math.abs(right - left)}%` }} />
                    <span className="thesis-dot" style={{ left: `${left}%` }} />
                    <span className="thesis-dot thesis-dot-alt" style={{ left: `${right}%` }} />
                  </div>
                  <div className="legend-row">
                    <span><i className="swatch thesis-swatch" aria-hidden="true" /> {a} {percent(left)}</span>
                    <span><i className="swatch thesis-swatch thesis-dot-alt" aria-hidden="true" /> {b} {percent(right)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <ChartDataTable caption={t("thesis_results")} data={comparison.map(({ factor, a, b, left, right }) => ({
              [t("thesis_factor")]: factor,
              [t("thesis_group_a")]: `${a} · ${percent(left)}`,
              [t("thesis_group_b")]: `${b} · ${percent(right)}`,
            }))} />
          </>
        ) : <p>{t("no_data_short")}</p>}
        <p className="figure-note"><b>{t("note_label")}</b> {t("thesis_pair_note")} {t("thesis_source", { period: longPeriod(period) })}</p>
      </figure>
    </>
  );
}

export function ThesisQuintiles({ data, showTitle = true }) {
  const { t, formatNumber } = useTranslation();
  const { period, value } = currentRates(data.data);
  if (data.loading) return <Skeleton height={280} />;
  if (data.error) return <ErrorMsg message={data.error} />;
  if (!period) return <p>{t("no_data_short")}</p>;

  const percent = (rate) => `${formatNumber(rate, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
  const quintiles = Array.from({ length: 5 }, (_, i) => ({
    label: `Q${i + 1}`,
    internet: value("Quintil", `Quintil ${i + 1}`, 0),
    equipment: value("Quintil", `Quintil ${i + 1}`, 1),
  }));

  return (
  <figure className="fig thesis-companion-chart" id="resultados-quintiles">
    {showTitle && <figcaption><h3 className="fig-title">{t("thesis_quintile_chart")}</h3></figcaption>}
    <div aria-hidden="true">
      <ChartFrame width="100%" height={280}>
        <BarChart data={quintiles} margin={{ top: 10, right: 12, bottom: 4, left: 0 }}>
          <CartesianGrid {...gridProps} vertical={false} />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} domain={[0, 100]} width={42} tickFormatter={(v) => `${v}%`} />
          <Tooltip formatter={(v, name) => [percent(v), name]} />
          <Legend />
          <Bar dataKey="internet" name={t("thesis_home_short")} fill={series.ecuador} />
          <Bar dataKey="equipment" name={t("thesis_equipment_short")} fill="var(--ec-chart-slate)" />
        </BarChart>
      </ChartFrame>
    </div>
    <p className="figure-note">{t("thesis_income_order")} {t("thesis_source", { period: longPeriod(period) })}</p>
    <ChartDataTable caption={t("thesis_quintile_chart")} data={quintiles.map((row) => ({
      [t("thesis_group")]: row.label,
      [t("thesis_home_short")]: row.internet,
      [t("thesis_equipment_short")]: row.equipment,
    }))} />
  </figure>
  );
}

export function ThesisTerritorialResources({ data, showTitle = true }) {
  const { t, formatNumber } = useTranslation();
  const { value } = currentRates(data.data);
  if (data.loading) return <Skeleton height={320} />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const gaps = metrics.map(([, label], metric) => {
    const rural = value("Area", "Rural", metric);
    const urban = value("Area", "Urbana", metric);
    return { label: t(label), rural, urban, gap: round1(urban - rural) };
  }).filter((row) => Number.isFinite(row.gap));
  const signed = (v) => `${formatNumber(v, { maximumFractionDigits: 1, signDisplay: "exceptZero" })} pp`;

  return gaps.length ? (
    <figure className="thesis-main-figure">
      {showTitle && <figcaption><h3 className="fig-title">{t("thesis_territory_chart")}</h3></figcaption>}
      <div aria-hidden="true">
        <ChartFrame width="100%" height={320}>
          <BarChart data={gaps} layout="vertical" margin={{ top: 8, right: 14, bottom: 6, left: 0 }}>
            <CartesianGrid {...gridProps} horizontal={false} />
            <YAxis dataKey="label" type="category" width={142} interval={0}
              tick={({ x, y, payload }) => (
                <Text x={x} y={y} width={132} textAnchor="end" verticalAnchor="middle"
                  fontSize={12} fill="var(--ec-text)">{payload.value}</Text>
              )} />
            <XAxis {...axisProps} type="number" tickFormatter={signed} />
            <ReferenceLine x={0} stroke="var(--ec-ink)" />
            <Tooltip formatter={(v) => [signed(v), t("gap_word")]} />
            <Bar dataKey="gap" name={t("gap_word")}>
              {gaps.map(({ label, gap }) => <Cell key={label} fill={gap < 0 ? series.rural : series.ecuador} />)}
            </Bar>
          </BarChart>
        </ChartFrame>
      </div>
      <p className="figure-note"><b>{t("note_label")}</b> {t("thesis_territory_note")}</p>
      <ChartDataTable caption={t("thesis_territory_chart")} data={gaps.map(({ label, rural, urban, gap }) => ({
        [t("thesis_indicator")]: label,
        [t("area_rural")]: rural,
        [t("area_urban")]: urban,
        [t("thesis_territory_chart")]: signed(gap),
      }))} />
    </figure>
  ) : <p>{t("no_data_short")}</p>;
}
