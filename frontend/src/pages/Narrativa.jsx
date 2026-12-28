import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle, ExternalLink } from "lucide-react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { KEYS, seriesByArea, groupsRanking, regionRanking, norm } from "../services/ticData";
import { fmt, fmtPct, round1 } from "../services/format";
import { ARTICLE_URL } from "../services/kpiDefs";
import ThesisResults, { ThesisQuintiles, ThesisTerritorialResources } from "../components/ThesisResults";
import StoryStep from "../components/StoryStep";
import { useInView } from "../hooks/useInView";
import { Skeleton, ErrorMsg } from "../components/ui";
import { UrbanRuralGapChart, RegionBarChart } from "../components/storyCharts";
import { useTranslation } from "../i18n/useTranslation";

const ProvinceMap = lazy(() => import("../components/ProvinceMap"));

export default function Narrativa() {
  const { t } = useTranslation();
  const tic = useApi(() => api.ticSeries(), []);
  const porc = useApi(() => api.ticPorcentajes(), []);
  const regional = useApi(() => api.comparacionRegional(), []);
  const prov = useApi(() => api.brechaProvincia(), []);
  const quintil = useApi(() => api.brechaQuintil(), []);
  const [pinned, setPinned] = useState(null);
  const [mapRef, mapVisible] = useInView({ rootMargin: "300px" });

  const hogares = seriesByArea(tic.data, KEYS.hogaresInternet);
  const first = hogares.find((r) => r.Total != null);
  const last = hogares.findLast((r) => r.Total != null);
  const ranking = groupsRanking(porc.data);
  const region = regionRanking(regional.data);
  const hasHero = Boolean(first && last);
  const net = (quintil.data || []).find((d) => norm(d.indicador).includes("acceso a internet"));
  const years = hasHero ? last.anio - first.anio : null;
  const tenths = hasHero ? Math.min(9, Math.max(1, Math.round(last.Total / 10))) : null;

  // Largest one-year rural jump (derived from the series, not assumed).
  const gapRows = hogares.filter((r) => r.Urbana != null && r.Rural != null);
  let jump = null;
  gapRows.forEach((d, i) => {
    if (i === 0 || d.anio - gapRows[i - 1].anio !== 1) return;
    const step = d.Rural - gapRows[i - 1].Rural;
    if (!jump || step > jump.step) jump = { anio: d.anio, step };
  });
  const gapFirst = gapRows[0];
  const gapLast = gapRows.at(-1);
  const ruralTenths = gapLast ? Math.min(9, Math.max(1, Math.round(gapLast.Rural / 10))) : null;
  const catchUp = gapLast ? gapRows.find((r) => r.Urbana >= gapLast.Rural) : null;

  return (
    <div>
      <header className="page-head">
        <h1 className="thesis-cover-title">{t("home_thesis_title")}</h1>
        <p className="thesis-scope">{t("home_scope")}</p>
        <div className="kicker">{t("home_kicker", { year: last?.anio ?? "" })}</div>
        {tic.error ? (
          <div style={{ marginTop: 16 }}><ErrorMsg message={tic.error} /></div>
        ) : hasHero ? (
          <>
            <h2 className="home-finding">{t("home_h1_a", { n: t(`num_word_${tenths}`) })}{ruralTenths && ruralTenths < tenths && <> <em>{t("home_h1_b", { n: t(`num_word_${ruralTenths}`).toLowerCase() })}</em></>}</h2>
            <p className="dek">{t("home_dek", { years, mult: last.Total / first.Total > 2 ? t("mult_double") : t("mult_times", { x: fmt(last.Total / first.Total) }) })}</p>
          </>
        ) : <Skeleton height={120} style={{ marginTop: 16 }} />}
      </header>
      <p className="byline">{t("byline")}</p>

      <div className="front-cols">
        <div className="prose">
          {hasHero && <p className="body drop">{t("front_p1", { y0: first.anio, v0: fmt(first.Total, 0), years, v1: fmtPct(last.Total), mult: last.Total / first.Total > 2 ? t("mult_double") : t("mult_times", { x: fmt(last.Total / first.Total) }) })}</p>}
          {jump && <p className="body">{t("front_p2", { y0: jump.anio - 1, y1: jump.anio, pp: fmt(jump.step, 0), pandemic: jump.anio === 2020 ? t("front_pandemic") : "" })}</p>}
        </div>
        <div className="prose">
          {gapFirst && <p className="body">{t("front_p3", { g0: fmt(round1(gapFirst.Urbana - gapFirst.Rural)), g1: fmt(round1(gapLast.Urbana - gapLast.Rural)) })}</p>}
          {gapFirst && catchUp && <blockquote className="pull" style={{ marginInline: 0 }}>{t("pull_quote", { verb: ruralVerb(gapFirst.Rural, gapLast.Rural, t), year: catchUp.anio })}</blockquote>}
          {net && <p className="body">{t("front_p4", { gap: fmt(net.brecha_absoluta) })}</p>}
        </div>
        <div className="front-side">
          <section className="fig" data-kind="figure" data-label={t("figure_label")} style={{ borderTop: 0, paddingTop: 0 }}>
            <span className="fig-num" data-label={t("figure_label")} aria-hidden="true" />
            <h2 className="fig-title">{t("map_title", { year: prov.data?.anio ?? "" })}</h2>
            <p className="figure-note" style={{ margin: "2px 0 6px" }}>{prov.data ? t("map_subtitle", { nat: fmtPct(prov.data.nacional) }) : ""}</p>
            <div ref={mapRef}>
              {prov.error ? <ErrorMsg message={prov.error} /> : prov.loading || !mapVisible ? <Skeleton height={380} /> : prov.data && (
                <Suspense fallback={<Skeleton height={380} />}>
                  <ProvinceMap data={prov.data} pinned={pinned} setPinned={setPinned} />
                </Suspense>
              )}
            </div>
            <p className="figure-note"><b>{t("note_label")}</b> {t("map_note")}</p>
            <code className="api-chip" style={{ display: "inline-block", margin: "2px 0 8px" }} title={t("fig_api_endpoint")}>GET /api/analisis/brecha-provincia</code>
            <Link to="/provincias" className="link-cta">{t("see_provinces")} <ArrowRight size={15} aria-hidden="true" /></Link>
          </section>
        </div>
      </div>

      <StoryStep
        number={1}
        title={ruralTitle(hogares, t)}
        lead={t("story1_lead")}
        to="/detalles#brecha-territorial"
        endpoint="/tic/series"
        source={t("story1_source", { y0: hogares[0]?.anio ?? "", y1: hogares.at(-1)?.anio ?? "" })}
      >
        {tic.loading ? <Skeleton height={380} /> : <UrbanRuralGapChart rows={hogares} />}
      </StoryStep>

      <StoryStep
        id="resultados-tesis"
        number={2}
        title={t("story2_title")}
        lead={groupsLead(ranking.items, t) || t("thesis_factors_lead")}
        to="/brechas?vista=factores"
        endpoint="/tic/porcentajes"
      >
        <ThesisResults data={porc} showTitle={false} />
      </StoryStep>

      <StoryStep
        id="hallazgo-quintiles"
        number={3}
        title={t("thesis_quintile_chart")}
        lead={t("thesis_quintile_lead")}
        to="/brechas?vista=quintil"
        endpoint="/tic/porcentajes"
      >
        <ThesisQuintiles data={porc} showTitle={false} />
      </StoryStep>

      <StoryStep
        id="resultados-brecha-territorial"
        number={4}
        title={t("thesis_territory_finding")}
        lead={t("thesis_territory_lead")}
        to="/brechas?vista=urbano-rural"
        endpoint="/tic/porcentajes"
      >
        <ThesisTerritorialResources data={porc} showTitle={false} />
      </StoryStep>

      <StoryStep
        number={5}
        title={t("story3_title")}
        lead={t("story3_lead")}
        to="/detalles#contexto-regional"
        endpoint="/banco-mundial/comparacion-regional"
        source={t("region_source", { year: regional.data?.ranking_actual?.find((r) => r.indicador_codigo === "IT.NET.USER.ZS")?.anio ?? "" })}
      >
        {regional.loading ? <Skeleton height={280} /> : <RegionBarChart items={region.items} />}
      </StoryStep>

      <aside className="warn-note" role="note" aria-labelledby="vigencia-title">
        <b id="vigencia-title"><AlertTriangle size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 6 }} />{t("vigencia_title")}</b>
        {t("vigencia_body")}{" "}
        <a href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">{t("see_article")} <ExternalLink size={12} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></a>
        <span style={{ display: "block", marginTop: 6 }}>{t("vigencia_tic")}</span>
      </aside>

      <div style={{ textAlign: "center", paddingTop: 18 }}>
        <Link to="/detalles" className="link-cta">{t("explore_details")} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

function ruralVerb(a, b, t) {
  const x = b / a;
  return x >= 3.5 ? t("verb_quadrupled") : x >= 2.5 ? t("verb_tripled") : x >= 1.8 ? t("verb_doubled") : t("verb_grew");
}

function ruralTitle(hogares, t) {
  const a = hogares.find((r) => r.Rural != null);
  const b = hogares.findLast((r) => r.Rural != null);
  if (!a || !b) return t("story1_title_fallback");
  return t("story1_title", { verb: ruralVerb(a.Rural, b.Rural, t), v0: fmt(a.Rural), v1: fmt(b.Rural), gap: fmt(b.Urbana - b.Rural, 0) });
}

function groupsLead(items, t) {
  const nat = items.find((i) => i.nacional)?.valor;
  const ind = items.find((i) => i.name === "Indígena")?.valor;
  const q1 = items.find((i) => i.name === "Quintil 1")?.valor;
  if (nat == null || ind == null || q1 == null) return t("story2_lead_base");
  return t("story2_lead", { ind: fmt(nat - ind, 0), q1: fmt(nat - q1, 0) });
}
