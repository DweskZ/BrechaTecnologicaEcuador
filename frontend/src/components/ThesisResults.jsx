import { useState } from "react";
import { ChartDataTable, ErrorMsg, Skeleton } from "./ui";
import { useTranslation } from "../i18n/useTranslation";
import { KEYS, latestPeriod, longPeriod, norm } from "../services/ticData";
import "./thesis-results.css";

const metrics = [
  [KEYS.hogaresInternet, "thesis_home_access"],
  ["equipamiento tecnologico", "thesis_equipment"],
  [KEYS.personasInternet, "thesis_use"],
  ["celular activado", "thesis_mobile"],
  [KEYS.smartphone, "thesis_smartphone"],
  [KEYS.analfabetismo, "thesis_literacy"],
];

const comparisons = [
  ["thesis_education", "Educacion", "Ninguno", "Superior", "thesis_no_school", "thesis_college"],
  ["thesis_income", "Quintil", "Quintil 1", "Quintil 5", "Q1", "Q5"],
  ["thesis_ethnicity", "Etnia", "Indigena", "Mestizo", "Indígena", "Mestizo"],
  ["thesis_area", "Area", "Rural", "Urbana", "Rural", "Urbana"],
  ["thesis_head_sex", "Sexo", "Mujer", "Hombre", "thesis_female_head", "thesis_male_head"],
];

export default function ThesisResults({ data }) {
  const { t, text, formatNumber } = useTranslation();
  const [indicator, setIndicator] = useState(KEYS.hogaresInternet);
  const percent = (n) => formatNumber(n / 100, { style: "percent", minimumFractionDigits: 1 });
  const period = latestPeriod(data.data);
  const rows = (data.data ?? []).filter((row) => row.periodo === period);
  const value = (metric, type, category) => rows.find((row) =>
    row.categoria_tipo === type && row.categoria_valor === category && norm(row.indicador).includes(metric),
  )?.valor;
  const quintiles = Array.from({ length: 5 }, (_, i) => {
    const name = `Q${i + 1}`;
    return { name, rate: value(indicator, "Quintil", `Quintil ${i + 1}`) };
  });
  const pairs = comparisons.map(([factor, type, from, to, fromLabel, toLabel]) => ({
    factor: t(factor),
    from: t(fromLabel),
    to: t(toLabel),
    first: value(KEYS.hogaresInternet, type, from),
    last: value(KEYS.hogaresInternet, type, to),
  })).filter(({ first, last }) => Number.isFinite(first) && Number.isFinite(last))
    .sort((a, b) => Math.abs(b.last - b.first) - Math.abs(a.last - a.first));
  const gap = (a, b) => `${formatNumber(Math.abs(b - a), { maximumFractionDigits: 1 })} pp`;
  const source = t("thesis_source", { period: longPeriod(period) });

  return (
    <section id="resultados-tesis" className="thesis-results" aria-labelledby="thesis-results-title">
      <h2 id="thesis-results-title">{t("thesis_results")}</h2>
      {data.loading ? <Skeleton height={360} /> : data.error ? <ErrorMsg message={data.error} /> : !period ? (
        <p>{t("no_data_short")}</p>
      ) : (
        <>
          <p className="figure-note">{source}</p>
          <div className="thesis-results-grid">
            <figure className="thesis-result" id="resultados-quintiles">
              <figcaption><h3>{t("thesis_quintiles")}</h3></figcaption>
              <label className="thesis-indicator">
                {t("thesis_indicator")}
                <select value={indicator} onChange={(event) => setIndicator(event.target.value)}>
                  {metrics.map(([key, label]) => <option value={key} key={key}>{t(label)}</option>)}
                </select>
              </label>
              <p className="figure-note">{t("thesis_income_order")}</p>
              <ul className="thesis-bars">
                {quintiles.map(({ name, rate }) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <span className="thesis-track" aria-hidden="true">
                      {Number.isFinite(rate) && <span className="thesis-fill" style={{ width: `${rate}%` }} />}
                    </span>
                    <span>{Number.isFinite(rate) ? percent(rate) : t("no_data_short")}</span>
                  </li>
                ))}
              </ul>
              <ChartDataTable caption={t("thesis_quintiles")} data={quintiles.map(({ name, rate }) =>
                ({ [text("Quintil")]: name, "%": rate }))} />
            </figure>
            <figure className="thesis-result" id="resultados-factores">
              <figcaption><h3>{t("thesis_factors")}</h3></figcaption>
              {pairs.length ? (
                <>
                  <p className="figure-note">{t("thesis_descriptive")}</p>
                  <ul className="thesis-pairs">
                    {pairs.map(({ factor, from, to, first, last }) => (
                      <li key={factor}>
                        <div className="thesis-pair-heading"><strong>{factor}</strong><strong>{gap(first, last)}</strong></div>
                        <div className="thesis-track" aria-hidden="true">
                          <span className="thesis-range" style={{ left: `${Math.min(first, last)}%`, width: `${Math.abs(last - first)}%` }} />
                          <span className="thesis-point" style={{ left: `${first}%` }} />
                          <span className="thesis-point thesis-point-end" style={{ left: `${last}%` }} />
                        </div>
                        <div className="thesis-pair-labels"><span>{from} {percent(first)}</span><span>{to} {percent(last)}</span></div>
                      </li>
                    ))}
                  </ul>
                  <ChartDataTable caption={t("thesis_factors")} data={pairs.map(({ factor, from, to, first, last }) => ({
                    [t("thesis_factor")]: factor,
                    [t("thesis_group_a")]: `${from} · ${percent(first)}`,
                    [t("thesis_group_b")]: `${to} · ${percent(last)}`,
                    [t("gap_word")]: gap(first, last),
                  }))} />
                </>
              ) : <p>{t("no_data_short")}</p>}
            </figure>
          </div>
        </>
      )}
    </section>
  );
}
