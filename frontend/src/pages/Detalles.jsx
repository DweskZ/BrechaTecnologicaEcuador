import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { seriesByArea, latestPeriod, longPeriod } from "../services/ticData";
import { periodLabel } from "../services/format";
import { KPI_DEFS } from "../services/kpiDefs";
import { useOpenCard } from "../hooks/useOpenCard";
import KpiExpandable from "../components/KpiExpandable";
import { PageHeader, SectionTitle } from "../components/ui";
import { EvolucionTicCard, BrechaTerritorialCard, QuintilCard } from "../components/sections/PanoramaCards";
import ProvinceCard from "../components/sections/ProvinceCard";
import { ContextoRegionalCard, EvolucionRegionalCard } from "../components/sections/RegionalCards";
import { FuentesCard, ComparacionFuentesCard } from "../components/sections/SourceCards";
import { useTranslation } from "../i18n/useTranslation";

const FROM_YEAR = 2014;
const MONTHS = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12 };

export default function Detalles() {
  const { t } = useTranslation();
  const tic = useApi(() => api.ticSeries(), []);
  const porc = useApi(() => api.ticPorcentajes(), []);
  const pobreza = useApi(() => api.pobreza(), []);
  const empleo = useApi(() => api.empleo({ indicador: "Desempleo", anio_min: FROM_YEAR }), []);
  const quintil = useApi(() => api.brechaQuintil(), []);
  const prov = useApi(() => api.brechaProvincia(), []);
  const regional = useApi(() => api.comparacionRegional(), []);
  const comp = useApi(() => api.comparacionFuentes(), []);

  const ready = !tic.loading && !porc.loading && !prov.loading && !quintil.loading && !regional.loading && !comp.loading;
  const { openId, toggle } = useOpenCard(ready);

  const models = buildModels({ tic, porc, pobreza, empleo, t });

  return (
    <div>
      <PageHeader kicker={t("details_kicker")} title={t("details_title")} subtitle={t("details_dek")} />
      <p style={{ textAlign: "center", marginTop: -8, marginBottom: 8 }}>
        <Link to="/" className="link-cta"><BookOpen size={15} aria-hidden="true" /> {t("back_to_story")}</Link>
      </p>

      <section aria-labelledby="sec-kpi">
        <SectionTitle hint={t("sec_kpi_hint")}>{t("sec_kpi")}</SectionTitle>
        <h2 id="sec-kpi" className="sr-only">{t("sec_kpi")}</h2>
        <div className="grid-cards">
          {KPI_DEFS.map((def) => (
            <KpiExpandable key={def.id} def={def} model={models[def.id]} porc={porc.data} loading={models[def.id] == null}
              open={openId === def.id} onToggle={() => toggle(def.id)} />
          ))}
        </div>
      </section>

      <section aria-labelledby="sec-panorama">
        <SectionTitle hint={t("sec_panorama_hint")}>{t("sec_panorama")}</SectionTitle>
        <h2 id="sec-panorama" className="sr-only">{t("sec_panorama")}</h2>
        <div className="grid-cards two">
          <EvolucionTicCard tic={tic} openId={openId} onToggle={toggle} />
          <BrechaTerritorialCard tic={tic} openId={openId} onToggle={toggle} />
        </div>
      </section>

      <section aria-labelledby="sec-desigualdad">
        <SectionTitle hint={t("sec_ineq_hint")}>{t("sec_ineq")}</SectionTitle>
        <h2 id="sec-desigualdad" className="sr-only">{t("sec_ineq")}</h2>
        <div className="grid-cards two">
          <QuintilCard quintil={quintil} openId={openId} onToggle={toggle} />
          <ProvinceCard prov={prov} openId={openId} onToggle={toggle} />
        </div>
      </section>

      <section aria-labelledby="sec-region">
        <SectionTitle hint={t("sec_region_hint")}>{t("sec_region")}</SectionTitle>
        <h2 id="sec-region" className="sr-only">{t("sec_region")}</h2>
        <div className="grid-cards two">
          <ContextoRegionalCard regional={regional} openId={openId} onToggle={toggle} />
          <EvolucionRegionalCard regional={regional} openId={openId} onToggle={toggle} />
        </div>
      </section>

      <section aria-labelledby="sec-fuentes">
        <SectionTitle hint={t("sec_sources_hint")}>{t("sec_sources")}</SectionTitle>
        <h2 id="sec-fuentes" className="sr-only">{t("sec_sources")}</h2>
        <div className="grid-cards two">
          <FuentesCard comp={comp} openId={openId} onToggle={toggle} />
          <ComparacionFuentesCard comp={comp} openId={openId} onToggle={toggle} />
        </div>
      </section>
    </div>
  );
}

// Builds the per-KPI models: wide rows [{ anio, Total, Urbana?, Rural? }] + source labels.
function buildModels({ tic, porc, pobreza, empleo, t }) {
  const models = {};
  const periodo = longPeriod(latestPeriod(porc.data));

  if (tic.data) {
    KPI_DEFS.filter((d) => d.source === "tic").forEach((d) => {
      const rows = seriesByArea(tic.data, d.keyword).filter((r) => r.anio >= FROM_YEAR);
      const last = rows.at(-1);
      models[d.id] = {
        rows,
        sourceChip: `INEC ENEMDU-TIC · ${periodo || last?.anio}`,
        sourceFull: t("kpi_source_tic", { y0: rows[0]?.anio, y1: last?.anio, latest: periodo || last?.anio }),
      };
    });
  }

  if (pobreza.data) {
    const rows = lastPerYear(
      pobreza.data.filter((r) => r.tipo === "Pobreza" && r.anio >= FROM_YEAR),
      (r) => r.area, { Nacional: "Total", Urbana: "Urbana", Rural: "Rural" }, (r) => MONTHS[r.mes] || 0,
    );
    const last = rows.at(-1);
    models.pobreza = {
      rows,
      sourceChip: `INEC ENEMDU · ${periodLabel(last?.label)}`,
      sourceFull: t("kpi_source_pobreza", { y0: rows[0]?.anio, y1: last?.anio, latest: periodLabel(last?.label) }),
    };
  }

  if (empleo.data) {
    const rows = lastPerYear(
      empleo.data.filter((r) => r.indicador === "Desempleo (%)"),
      (r) => r.desagregacion, { Total: "Total", Urbana: "Urbana", Rural: "Rural" }, (r) => r.mes,
    );
    const last = rows.at(-1);
    models.desempleo = {
      rows,
      sourceChip: `INEC ENEMDU · ${periodLabel(last?.label)}`,
      sourceFull: t("kpi_source_empleo", { y0: rows[0]?.anio, y1: last?.anio, latest: periodLabel(last?.label) }),
    };
  }
  return models;
}

// Keeps, per year, the latest period of each group and returns wide rows with a period label.
function lastPerYear(rows, groupOf, groupMap, orderOf) {
  const byYear = new Map();
  rows.forEach((r) => {
    const g = groupMap[groupOf(r)];
    if (!g) return;
    const entry = byYear.get(r.anio) ?? { anio: r.anio, _ord: {} };
    if ((entry._ord[g] ?? -1) <= orderOf(r)) {
      entry[g] = r.valor;
      entry._ord[g] = orderOf(r);
      if (g === "Total") entry.label = r.periodo ?? `${r.mes}-${String(r.anio).slice(2)}`;
    }
    byYear.set(r.anio, entry);
  });
  return [...byYear.values()].sort((a, b) => a.anio - b.anio).map(({ _ord, ...rest }) => rest);
}
