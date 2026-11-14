import { useState } from "react";
import { AlertTriangle, ExternalLink } from "lucide-react";
import ExpandableCard from "./ExpandableCard";
import Sparkline from "./Sparkline";
import TrendChart from "./TrendChart";
import DataTable from "./DataTable";
import { Skeleton, Tabs } from "./ui";
import { chart as PALETTE, series } from "../theme";
import { fmt, fmtPp, round1, periodLabel } from "../services/format";
import { porcentajesByCategory } from "../services/ticData";
import { useTranslation } from "../i18n/useTranslation";

const ETNIA_NAME = { Indigena: "Indígena", Afroecuatoriano: "Afroecuatoriano", Montubio: "Montubio", Mestizo: "Mestizo" };

// model: { rows: [{ anio, Total, Urbana?, Rural? }], sourceChip, sourceFull }
export default function KpiExpandable({ def, model, porc, loading, open, onToggle }) {
  const { t } = useTranslation();
  const title = t(`kpi_${def.slug}_title`);
  const rows = model?.rows || [];
  const valid = rows.filter((r) => r.Total != null);
  const firstRow = valid[0];
  const lastRow = valid.at(-1);

  if (loading || !firstRow) {
    return (
      <ExpandableCard id={def.id} title={title} accent={def.color} open={false} onToggle={() => {}}
        summary={<span className="blk" style={{ minHeight: 196 }}><span className="eyebrow">{title}</span><Skeleton height={44} width="60%" style={{ marginTop: 12 }} /><Skeleton height={14} style={{ marginTop: 14 }} /><Skeleton height={14} width="80%" style={{ marginTop: 10 }} /></span>}>
        {null}
      </ExpandableCard>
    );
  }

  const delta = round1(lastRow.Total - firstRow.Total);
  const improved = def.lowerIsBetter ? delta < 0 : delta > 0;
  const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "■";
  const tone = delta === 0 ? "neutral" : improved ? "good" : "bad";
  const sentence = t(`kpi_${def.slug}_sentence`, { fx: firstRow.anio, fv: fmt(firstRow.Total), lv: fmt(lastRow.Total), label: periodLabel(lastRow.label) || lastRow.anio });
  const points = valid.map((r) => ({ x: r.anio, y: r.Total }));

  const summary = (
    <>
      <span className="eyebrow blk">{title}</span>
      <span style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 10, marginTop: 10 }}>
        <span>
          <span className="kpi-value">{fmt(lastRow.Total)}</span>
          <span className="kpi-unit">{def.unit}</span>
        </span>
        <Sparkline points={points} color={def.color} label={t("evolution_range", { y0: firstRow.anio, y1: lastRow.anio })} />
      </span>
      <span className="blk" style={{ marginTop: 10 }}>
        <span className={`pill ${tone}`}>
          <span aria-hidden="true">{arrow}</span> {fmtPp(delta)} {t("vs_year", { year: firstRow.anio })}
          <span className="sr-only">{improved ? ` (${t("improves")})` : delta === 0 ? "" : ` (${t("worsens")})`}</span>
        </span>
      </span>
      <span className="xcard-desc blk">{sentence}</span>
      <span className="blk" style={{ marginTop: 10 }}><span className="chip">{model.sourceChip}</span></span>
    </>
  );

  return (
    <ExpandableCard id={def.id} title={title} accent={def.color} summary={summary} open={open} onToggle={onToggle}>
      <KpiDetail def={def} title={title} rows={rows} valid={valid} porc={porc} model={model} firstRow={firstRow} lastRow={lastRow} />
    </ExpandableCard>
  );
}

function KpiDetail({ def, title, rows, valid, porc, model, firstRow, lastRow }) {
  const { t, text } = useTranslation();
  const hasArea = rows.some((r) => r.Urbana != null) && rows.some((r) => r.Rural != null);
  const quintil = def.keyword ? porcentajesByCategory(porc, def.keyword, "Quintil") : [];
  const etnia = def.keyword ? porcentajesByCategory(porc, def.keyword, "Etnia") : [];
  const tabs = [
    hasArea && { id: "area", label: "Por área" },
    quintil.length > 0 && { id: "quintil", label: "Por quintil" },
    etnia.length > 0 && { id: "etnia", label: "Por etnia" },
  ].filter(Boolean);
  const [tab, setTab] = useState(tabs[0]?.id);
  const ariaBase = `${title}, ${firstRow.anio} - ${lastRow.anio}`;

  const quintilKeys = ["Quintil 1", "Quintil 2", "Quintil 3", "Quintil 4", "Quintil 5"];
  const etniaKeys = Object.keys(ETNIA_NAME);

  return (
    <>
      <div className="expanded-cols">
        <div>
          <h3 style={{ marginBottom: 8 }}>{t("evolution_national", { y0: firstRow.anio, y1: lastRow.anio })}</h3>
          <TrendChart rows={valid} lines={[{ key: "Total", name: t("national_total"), color: def.color }]} height={300}
            ariaLabel={`${ariaBase}. ${t("from_to", { a: fmt(firstRow.Total), b: fmt(lastRow.Total) })}`} tableCaption={ariaBase} domain={def.unit === "%" ? [0, "auto"] : undefined} />
        </div>
        {tabs.length > 0 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
              <h3>{t("breakdown")}</h3>
              <Tabs items={tabs} value={tab} onChange={setTab} ariaLabel={t("breakdown")} />
            </div>
            {tab === "area" && (
              <TrendChart rows={rows} height={300} ariaLabel={`${ariaBase}, ${t("urban_vs_rural")}`} tableCaption={`${ariaBase}, ${t("urban_vs_rural")}`}
                lines={[
                  { key: "Urbana", color: series.urbano },
                  { key: "Rural", color: series.rural },
                ]} />
            )}
            {tab === "quintil" && (
              <TrendChart rows={quintil} xKey="periodo" xType="category" height={300} ariaLabel={`${ariaBase}, ${text("Por quintil")}`} tableCaption={`${ariaBase}, ${text("Por quintil")}`}
                lines={quintilKeys.map((k, i) => ({ key: k, color: PALETTE[i % PALETTE.length], width: 2.25 }))} />
            )}
            {tab === "etnia" && (
              <TrendChart rows={etnia} xKey="periodo" xType="category" height={300} ariaLabel={`${ariaBase}, ${text("Por etnia")}`} tableCaption={`${ariaBase}, ${text("Por etnia")}`}
                lines={etniaKeys.map((k, i) => ({ key: k, name: ETNIA_NAME[k], color: PALETTE[i % PALETTE.length], width: 2.25 }))} />
            )}
            {tab !== "area" && (
              <p className="figure-note">{t("breakdown_by_period", { from: (tab === "quintil" ? quintil : etnia)[0]?.periodo })}</p>
            )}
          </div>
        )}
      </div>

      <div className="expanded-cols">
        <div className="method">
          <h4>{t("how_measured")}</h4>
          <p>{t(`kpi_${def.slug}_method`)}</p>
        </div>
        <div className="method">
          <h4>{t("source_and_period")}</h4>
          <p>{model.sourceFull}</p>
          <p style={{ marginTop: 6, color: "var(--ec-muted)" }}>{t(def.sampleKey)}</p>
        </div>
      </div>

      {(def.warnings.length > 0 || tab === "etnia") && (
        <div style={{ display: "grid", gap: 10 }}>
          {def.warnings.map((w) => (
            <div key={w.id} className="warning" role="note">
              <AlertTriangle size={18} aria-hidden="true" />
              <span>
                {t(w.key)}{" "}
                {w.link && <a href={w.link} target="_blank" rel="noopener noreferrer">{t("see_article")} <ExternalLink size={12} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></a>}
              </span>
            </div>
          ))}
          {tab === "etnia" && (
            <div className="warning" role="note">
              <AlertTriangle size={18} aria-hidden="true" />
              <span>{t("ethnic_small_sample")}</span>
            </div>
          )}
        </div>
      )}

      <DataTable
        caption={`${text("Datos de")} ${title}`}
        columns={[{ key: "anio", label: "Año" }, { key: "Total", label: "Total" }, ...(hasArea ? [{ key: "Urbana", label: "Urbana" }, { key: "Rural", label: "Rural" }] : [])]}
        rows={rows}
      />
    </>
  );
}
