import ChartCard, { Notes } from "../ChartCard";
import TrendChart from "../TrendChart";
import DataTable from "../DataTable";
import Sparkline from "../Sparkline";
import { series } from "../../theme";
import { fmt } from "../../services/format";
import { useTranslation } from "../../i18n/useTranslation";

export function FuentesCard({ comp, openId, onToggle }) {
  const { t, text } = useTranslation();
  const meta = comp.data?.metadatos || [];
  return (
    <ChartCard
      id="fuentes-metadatos" endpoint="/comparativo/fuentes" eyebrow="Consistencia de fuentes" title="INEC y Banco Mundial en esta investigación"
      description={t("pp_sources_desc")}
      preview={<span className="preview blk">{meta.map((m) => <span key={m.fuente} className="chip" style={{ marginRight: 6 }}>{text(m.fuente)} · {text(m.cobertura)}</span>)}</span>}
      loading={comp.loading} error={comp.error} open={openId === "fuentes-metadatos"} onToggle={() => onToggle("fuentes-metadatos")} color={series.inec}
    >
      <div className="table-scroll" tabIndex={0} role="region" aria-label={text("Fuentes de datos del estudio")}>
        <table className="data-table">
          <caption className="sr-only">{text("Fuentes de datos del estudio")}</caption>
          <thead><tr><th scope="col">{text("Fuente")}</th><th scope="col">{text("Cobertura")}</th><th scope="col">{text("Indicadores")}</th><th scope="col">{text("Granularidad")}</th><th scope="col">{text("Metodología")}</th></tr></thead>
          <tbody>
            {meta.map((m) => (
              <tr key={m.fuente}><td style={{ fontWeight: 700 }}>{text(m.fuente)}</td><td>{text(m.cobertura)}</td><td>{text(m.indicadores)}</td><td>{text(m.granularidad)}</td><td>{text(m.metodologia)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Notes method="Cada fuente responde preguntas distintas: el INEC mide hogares del Ecuador con encuestas propias; el Banco Mundial armoniza estimaciones de organismos internacionales para comparar países." source="Metadatos de los conjuntos de datos cargados en el tablero." />
    </ChartCard>
  );
}

export function ComparacionFuentesCard({ comp, openId, onToggle }) {
  const { t, text } = useTranslation();
  const item = comp.data?.comparaciones?.find((c) => c.clave?.includes("internet"));
  const rows = (item?.serie || []).map((r) => ({ anio: r.anio, "Banco Mundial": r.banco_mundial, INEC: r.inec }));
  const bm = rows.filter((r) => r["Banco Mundial"] != null).map((r) => ({ x: r.anio, y: r["Banco Mundial"] }));
  const inec = rows.filter((r) => r.INEC != null).map((r) => ({ x: r.anio, y: r.INEC }));
  return (
    <ChartCard
      id="fuentes-comparacion" endpoint="/comparativo/fuentes" eyebrow="Consistencia de fuentes" title="Uso de internet: misma realidad, distinta medición"
      description={t("pp_sources_cmp_desc")}
      preview={
        <span className="preview" style={{ display: "flex", gap: 14 }}>
          <span><Sparkline points={bm} color={series.bancoMundial} width={110} height={40} label={text("Banco Mundial")} /><span className="blk" style={{ fontSize: 12 }}>{text("Banco Mundial")}</span></span>
          <span><Sparkline points={inec} color={series.inec} width={110} height={40} label="INEC" /><span className="blk" style={{ fontSize: 12 }}>INEC</span></span>
        </span>
      }
      loading={comp.loading} error={comp.error} open={openId === "fuentes-comparacion"} onToggle={() => onToggle("fuentes-comparacion")} color={series.inec}
    >
      <TrendChart rows={rows} height={340} domain={[0, 100]} ariaLabel={text("Uso de internet según Banco Mundial e INEC")}
        lines={[{ key: "Banco Mundial", color: series.bancoMundial }, { key: "INEC", color: series.inec }]} />
      <Notes method={item?.descripcion || ""} source="Banco Mundial (WDI) e INEC (ENEMDU-TIC)." extra={t("pp_sources_cmp_extra")} />
      <DataTable caption="Uso de internet por fuente" rows={rows} columns={[{ key: "anio", label: "Año" }, { key: "Banco Mundial", label: "Banco Mundial (%)", text: (r) => (r["Banco Mundial"] == null ? "—" : fmt(r["Banco Mundial"])) }, { key: "INEC", label: "INEC (%)", text: (r) => (r.INEC == null ? "—" : fmt(r.INEC)) }]} />
    </ChartCard>
  );
}
