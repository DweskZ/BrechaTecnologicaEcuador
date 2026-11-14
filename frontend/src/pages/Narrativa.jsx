import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle, ExternalLink } from "lucide-react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { KEYS, seriesByArea, groupsRanking, longPeriod, regionRanking, norm } from "../services/ticData";
import { fmt, fmtP, fmtPct, round1 } from "../services/format";
import { stableExtremes } from "../services/mapScale";
import { FAIRLIE } from "../services/defensaData";
import { ARTICLE_URL } from "../services/kpiDefs";
import StoryStep from "../components/StoryStep";
import ProvinceMap from "../components/ProvinceMap";
import { Skeleton, ErrorMsg } from "../components/ui";
import { UrbanRuralGapChart, GroupsBarChart, RegionBarChart } from "../components/storyCharts";
import { useTranslation } from "../i18n/useTranslation";

const SECTION_LINK = { display: "flex", flexWrap: "wrap", gap: "0 24px", marginTop: 4 };
const LIST = { margin: "0 0 12px 1.2rem", padding: 0, maxWidth: "46rem", fontFamily: "var(--ff-serif)", fontSize: "1.05rem", lineHeight: 1.6, color: "var(--ec-text)" };

// Unicode minus for negative values, as in the rest of the dashboard.
const signed = (v, d = 2) => `${v < 0 ? "−" : ""}${fmt(Math.abs(v), d)}`;

export default function Narrativa() {
  const { t, text } = useTranslation();
  const tic = useApi(() => api.ticSeries(), []);
  const porc = useApi(() => api.ticPorcentajes(), []);
  const regional = useApi(() => api.comparacionRegional(), []);
  const prov = useApi(() => api.brechaProvincia(), []);
  const cierre = useApi(() => api.cierreBrecha("internet"), []);
  const regresion = useApi(() => api.regresionMultiple(), []);
  const corr = useApi(() => api.correlacion("NY.GDP.PCAP.CD", "IT.NET.USER.ZS"), []);
  const modelo = useApi(() => api.mlModeloAcceso(), []);
  const evolucion = useApi(() => api.mlEvolucionDeterminantes(), []);
  const pred = useApi(() => api.prediccion("hogares_internet", 5), []);
  const externa = useApi(() => api.validacionExterna(), []);
  const [pinned, setPinned] = useState(null);

  const hogares = seriesByArea(tic.data, KEYS.hogaresInternet);
  const first = hogares.find((r) => r.Total != null);
  const last = hogares.findLast((r) => r.Total != null);
  const personas = seriesByArea(tic.data, KEYS.personasInternet).findLast((r) => r.Total != null);
  const ranking = groupsRanking(porc.data);
  const region = regionRanking(regional.data);
  const hasHero = Boolean(first && last);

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
  const g0 = gapFirst ? fmt(round1(gapFirst.Urbana - gapFirst.Rural)) : "";
  const g1 = gapLast ? fmt(round1(gapLast.Urbana - gapLast.Rural)) : "";

  const gapFit = cierre.data?.resultados?.find((r) => norm(r.indicador).includes("hogares"));
  const noClosure = Boolean(cierre.data?.resultados?.length) && cierre.data.resultados.every((r) => !r.significativo);

  return (
    <div>
      <header className="page-head">
        <div className="kicker">{hasHero ? t("home_kicker", { y0: first.anio, y1: last.anio }) : t("home_kicker_base")}</div>
        {tic.error ? (
          <div style={{ marginTop: 16 }}><ErrorMsg message={tic.error} /></div>
        ) : hasHero ? (
          <>
            <h1>{t("home_h1_a", { v0: fmtPct(first.Total), v1: fmtPct(last.Total) })} <em>{t("home_h1_b")}</em></h1>
            <p className="dek">{t("home_dek")}</p>
          </>
        ) : <Skeleton height={120} style={{ marginTop: 16 }} />}
      </header>
      <p className="byline">{t("byline")}</p>

      <div className="front-cols">
        <div className="prose">
          <p className="body drop">{t("front_p1")}</p>
        </div>
        <div className="prose">
          {hasHero && <p className="body">{t("front_p2", { y0: first.anio, y1: last.anio })}</p>}
          <p className="body">{t("front_p3")}</p>
        </div>
        <div className="front-side">
          <section className="fig" data-kind="figure" data-label={t("figure_label")} style={{ borderTop: 0, paddingTop: 0 }}>
            <span className="fig-num" data-label={t("figure_label")} aria-hidden="true" />
            <h2 className="fig-title">{t("map_title", { year: prov.data?.anio ?? "" })}</h2>
            <p className="figure-note" style={{ margin: "2px 0 6px" }}>{prov.data ? t("map_subtitle", { nat: fmtPct(prov.data.nacional) }) : ""}</p>
            {prov.loading ? <Skeleton height={380} /> : prov.error ? <ErrorMsg message={prov.error} /> : prov.data && (
              <ProvinceMap data={prov.data} pinned={pinned} setPinned={setPinned} />
            )}
            <p className="figure-note"><b>{t("note_label")}</b> {t("map_note")}</p>
            <code className="api-chip" style={{ display: "inline-block", margin: "2px 0 8px" }} title={t("fig_api_endpoint")}>GET /api/analisis/brecha-provincia</code>
            <Link to="/provincias" className="link-cta">{t("see_provinces")} <ArrowRight size={15} aria-hidden="true" /></Link>
          </section>
        </div>
      </div>

      <StoryStep
        number={1}
        title={ruralTitle(hogares, t)}
        lead={gapFirst ? t("story1_lead", { g0, g1 }) : undefined}
        to="/detalles#brecha-territorial"
        endpoint="/tic/series"
        source={t("story1_source", { y0: hogares[0]?.anio ?? "", y1: hogares.at(-1)?.anio ?? "" })}
      >
        {tic.loading ? <Skeleton height={380} /> : <UrbanRuralGapChart rows={hogares} />}
        <div className="prose" style={{ maxWidth: "46rem", marginTop: 14 }}>
          {gapFit && !gapFit.significativo && <p className="body">{t("story1_trend", { r2: fmt(gapFit.r2, 2), p: fmtP(gapFit.p_value) })}</p>}
          {jump && <p className="body">{t("story1_jump", { y0: jump.anio - 1, y1: jump.anio, pp: fmt(jump.step, 0), pandemic: jump.anio === 2020 ? t("front_pandemic") : "" })}</p>}
        </div>
      </StoryStep>

      <StoryStep
        number={2}
        title={groupsTitle(ranking, t)}
        lead={groupsLead(ranking.items, t)}
        to="/detalles#brecha-quintil"
        endpoint="/tic/porcentajes"
        source={t("story2_source", { period: longPeriod(ranking.periodo) })}
      >
        {porc.loading ? <Skeleton height={380} /> : <GroupsBarChart items={ranking.items} />}
        <ProvinceRange prov={prov.data} t={t} text={text} />
      </StoryStep>

      <StoryStep
        number={3}
        title={regionTitle(region.items, regional.data, t)}
        lead={personas ? t("story3_lead", { inec: fmtPct(personas.Total) }) : t("story3_lead_base")}
        to="/detalles#contexto-regional"
        endpoint="/banco-mundial/comparacion-regional"
        source={t("region_source", { year: regional.data?.ranking_actual?.find((r) => r.indicador_codigo === "IT.NET.USER.ZS")?.anio ?? "" })}
      >
        {regional.loading ? <Skeleton height={280} /> : <RegionBarChart items={region.items} />}
      </StoryStep>

      <StoryStep number={4} title={t("story4_title")} source={t("story4_source")}>
        <Association regresion={regresion} corr={corr} modelo={modelo} evolucion={evolucion} t={t} />
        <div style={SECTION_LINK}>
          <Link to="/correlaciones" className="link-cta">{t("story4_link_corr")} <ArrowRight size={15} aria-hidden="true" /></Link>
          <Link to="/modelo-ia" className="link-cta">{t("story4_link_model")} <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </StoryStep>

      <StoryStep number={5} title={t("story5_title", { share: fmt(100 - FAIRLIE.urbanRural.explainedPct, 0) })} source={t("story5_source")}>
        <div className="prose" style={{ maxWidth: "46rem" }}>
          <p className="body">{t("story5_body", {
            n: fmt(FAIRLIE.households, 0), q_pct: fmt(FAIRLIE.quintiles.explainedPct, 0),
            q_exp: fmt(FAIRLIE.quintiles.explained), q_gap: fmt(FAIRLIE.quintiles.gap),
          })}</p>
          <p className="body">{t("story5_body2", {
            ur_un: fmt(FAIRLIE.urbanRural.unexplained), ur_gap: fmt(FAIRLIE.urbanRural.gap),
            ci0: fmt(FAIRLIE.urbanRural.ci[0]), ci1: fmt(FAIRLIE.urbanRural.ci[1]),
          })}</p>
        </div>
        <Link to="/defensa" className="link-cta">{t("story5_link")} <ArrowRight size={15} aria-hidden="true" /></Link>
      </StoryStep>

      <StoryStep
        number={6}
        title={projectionTitle(pred.data, noClosure, t)}
        endpoint="/prediccion/hogares_internet"
        source={t("story6_source")}
      >
        <Projection pred={pred} cierre={cierre} externa={externa} t={t} />
        <Link to="/proyecciones" className="link-cta">{t("story6_link")} <ArrowRight size={15} aria-hidden="true" /></Link>
      </StoryStep>

      <StoryStep number={7} title={t("story7_title")}>
        <ul style={LIST}>
          <li>{t("story7_l1")}</li>
          <li>{t("story7_l2")}</li>
          <li>{modelo.data ? t("story7_l3", { auc: fmt(modelo.data.modelos?.regresion_logistica?.metricas?.auc, 3) }) : t("story7_l3_base")}</li>
          <li>{t("story7_l4")}</li>
          <li>{t("story7_l5")}</li>
        </ul>
        <aside className="warn-note" role="note" aria-labelledby="vigencia-title">
          <b id="vigencia-title"><AlertTriangle size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 6 }} />{t("vigencia_title")}</b>
          {t("vigencia_body")}{" "}
          <a href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">{t("see_article")} <ExternalLink size={12} aria-hidden="true" style={{ verticalAlign: "-1px" }} /></a>
          <span style={{ display: "block", marginTop: 6 }}>{t("vigencia_tic")}</span>
        </aside>
      </StoryStep>

      <StoryStep number={8} title={t("story8_title")} lead={t("story8_lead")} source={t("story8_source")}>
        <ul style={LIST}>
          <li>{t("story8_mintel")}</li>
          <li>{t("story8_inec")}</li>
          <li>{t("story8_arcotel")}</li>
        </ul>
      </StoryStep>

      <StoryStep id="story-conclusion" title={t("story9_title")}>
        {hasHero && (
          <div className="prose" style={{ maxWidth: "46rem" }}>
            <p className="body">{t("story9_p1", { y0: first.anio, y1: last.anio, g0, g1 })}</p>
            <p className="body">{t("story9_p2")}</p>
          </div>
        )}
      </StoryStep>

      <div style={{ textAlign: "center", paddingTop: 18 }}>
        <Link to="/detalles" className="link-cta">{t("explore_details")} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

// Provincial range over stable estimates (thesis §4.2.5), built from the API rows.
function ProvinceRange({ prov, t, text }) {
  if (!prov?.provincias?.length) return null;
  const ex = stableExtremes(prov.provincias, prov.resumen);
  if (!ex.nEstables) return null;
  return (
    <div className="prose" style={{ maxWidth: "46rem", marginTop: 14 }}>
      <p className="body">{t("story2_prov", {
        year: prov.anio, lo: fmtPct(ex.peor.total), lo_name: text(ex.peor.provincia),
        hi: fmtPct(ex.mejor.total), hi_name: text(ex.mejor.provincia), range: fmt(ex.brecha), n: ex.nEstables,
      })}</p>
      {ex.excluidas.length > 0 && (
        <p className="body">{t("story2_excl", { names: ex.excluidas.map((p) => `${text(p.provincia)} (${fmtPct(p.total)})`).join(", ") })}</p>
      )}
    </div>
  );
}

function Association({ regresion, corr, modelo, evolucion, t }) {
  const reg = regresion.data;
  const auc = modelo.data?.modelos?.regresion_logistica?.metricas?.auc;
  const r = corr.data?.pearson?.r;
  // Sign stability of the two household determinants named in Hi2 (income and higher education).
  const waves = evolucion.data?.variables ?? [];
  const named = [waves.find((v) => norm(v.variable).includes("ingreso")), waves.find((v) => norm(v.variable).includes("superior"))];
  const signsHold = named.every((v) => v?.serie?.length && v.serie.every((s) => s.coeficiente > 0));
  const loading = regresion.loading || corr.loading || modelo.loading || evolucion.loading;
  if (loading) return <Skeleton height={140} />;
  return (
    <div className="prose" style={{ maxWidth: "46rem" }}>
      {reg && r != null && reg.control_tendencia && (
        <p className="body">{t("story4_agg", {
          y0: reg.anios.min, y1: reg.anios.max, r: fmt(r, 2), p: fmtP(corr.data.pearson.p_value), pt: fmtP(reg.control_tendencia.p_value),
        })}</p>
      )}
      {auc != null && (
        <p className="body">{t("story4_hh", { auc: fmt(auc, 3) })}{signsHold ? ` ${t("story4_signs")}` : ""}</p>
      )}
      <p className="body">{t("story4_causal")}</p>
    </div>
  );
}

function Projection({ pred, cierre, externa, t }) {
  const p = pred.data;
  const last = (s) => s?.proyeccion?.at(-1)?.valor;
  const [holt, ols, arima] = [last(p?.holt), last(p?.regresion_lineal), last(p?.arima)];
  const values = [holt, ols, arima].filter((v) => v != null);
  const meta = externa.data?.internet_vs_meta_uit?.resultados?.find((x) => x.serie_id === "hogares_internet")?.meta_uit_pct;
  const gap = cierre.data?.resultados?.find((x) => norm(x.indicador).includes("hogares"));
  if (pred.loading || cierre.loading) return <Skeleton height={140} />;
  return (
    <div className="prose" style={{ maxWidth: "46rem" }}>
      {values.length === 3 && (
        <p className="body">
          {t("story6_body", { holt: fmtPct(holt), ols: fmtPct(ols), arima: fmtPct(arima) })}
          {meta != null && Math.max(...values) < meta ? ` ${t("story6_below", { meta: fmtPct(meta, 0) })}` : ""} {t("story6_cond")}
        </p>
      )}
      {gap && !gap.significativo && (
        <p className="body">{t("story6_gap", {
          slope: signed(gap.pendiente_anual_pp), r2: fmt(gap.r2, 2), p: fmtP(gap.p_value), year: gap.anio_estimado_cierre,
        })}</p>
      )}
    </div>
  );
}

function projectionTitle(pred, noClosure, t) {
  const last = (s) => s?.proyeccion?.at(-1)?.valor;
  const values = [last(pred?.holt), last(pred?.regresion_lineal), last(pred?.arima)].filter((v) => v != null);
  if (!values.length) return t("story6_title_base");
  return t(noClosure ? "story6_title_none" : "story6_title", { lo: fmtPct(Math.min(...values)), hi: fmtPct(Math.max(...values)) });
}

function ruralTitle(hogares, t) {
  const a = hogares.find((r) => r.Rural != null);
  const b = hogares.findLast((r) => r.Rural != null);
  if (!a || !b) return t("story1_title_fallback");
  return t("story1_title", { y0: a.anio, y1: b.anio, v0: fmtPct(a.Rural), v1: fmtPct(b.Rural), gap: fmt(round1(b.Urbana - b.Rural)) });
}

// The finding holds only if the three lowest bars are the groups named in the headline.
function groupsTitle(ranking, t) {
  const period = longPeriod(ranking.periodo);
  if (!ranking.items.length) return t("story2_title_base");
  const lowest = ranking.items.slice(0, 3).map((i) => i.name).sort().join("|");
  if (lowest !== ["Indígena", "Quintil 1", "Rural"].sort().join("|")) return t("story2_title_base");
  return t("story2_title", { period });
}

function groupsLead(items, t) {
  const nat = items.find((i) => i.nacional)?.valor;
  const ind = items.find((i) => i.name === "Indígena")?.valor;
  const q1 = items.find((i) => i.name === "Quintil 1")?.valor;
  if (nat == null || ind == null || q1 == null) return t("story2_lead_base");
  return t("story2_lead", { nat: fmtPct(nat), ind: fmt(nat - ind, 0), q1: fmt(nat - q1, 0) });
}

function regionTitle(items, data, t) {
  const countries = items.filter((i) => !i.reference);
  const ecu = countries.find((i) => i.ecuador);
  const year = data?.ranking_actual?.find((r) => r.indicador_codigo === "IT.NET.USER.ZS")?.anio ?? "";
  if (!ecu) return t("story3_title_base");
  const pos = [...countries].sort((a, b) => b.valor - a.valor).findIndex((i) => i.ecuador) + 1;
  return pos === countries.length
    ? t("story3_title_last", { v: fmtPct(ecu.valor), year })
    : t("story3_title_pos", { n: countries.length, pos, v: fmtPct(ecu.valor), year });
}
