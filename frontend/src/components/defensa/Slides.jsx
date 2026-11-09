import { useTranslation } from "../../i18n/useTranslation";
import { UrbanRuralGapChart, GroupsBarChart } from "../storyCharts";
import ProvinceMap from "../ProvinceMap";
import ProvinceRanking from "../ProvinceRanking";
import HogarSimulador from "../HogarSimulador";
import { CensusScatter, PastazaBars, FairlieGap, FairlieGroups, ChartDataTable } from "./DefensaFigures";
import { KEYS, seriesByArea, groupsRanking } from "../../services/ticData";
import { provinceRankingRows } from "../../services/mapScale";
import { Skeleton, ErrorMsg } from "../ui";
import { SLIDES } from "./slideMeta";
import { fmt } from "../../services/format";

const NB = "\u00a0";
const pct = (v) => `${fmt(v)}${NB}%`;

function Stat({ value, label, tone }) {
  return (
    <div className="def-stat" data-tone={tone}>
      <p className="def-stat-value">{value}</p>
      <p className="def-stat-label">{label}</p>
    </div>
  );
}

// Live figures carry the API chip, like every API-backed figure of the dashboard.
function Live({ endpoint, method = "GET" }) {
  const { t } = useTranslation();
  return (
    <p className="def-live">
      <span className="def-live-dot" aria-hidden="true" />
      {t("def_live_badge")} <code className="api-chip" title={t("fig_api_endpoint")}>{method} /api{endpoint}</code>
    </p>
  );
}

function Pending({ state, height = 480 }) {
  const { t } = useTranslation();
  if (state.error) return <ErrorMsg message={state.error} />;
  return <div role="status" aria-label={t("def_loading")}><Skeleton height={height} /></div>;
}

function Slide({ n, children, wide, lead, live, legend }) {
  const { t } = useTranslation();
  const meta = SLIDES[n - 1];
  return (
    <>
      <header className="def-head">
        <p className="def-eyebrow">{String(n).padStart(2, "0")} · {t(`def_s${n}_title`)}</p>
        <h1 className="def-h1">{t(`def_s${n}_headline`)}</h1>
        {lead && <p className="def-lead">{t(`def_s${n}_lead`)}</p>}
      </header>
      <div className={`def-content${wide ? " is-wide" : ""}`}>{children}</div>
      <footer className="def-foot">
        {meta.ref && <p className="def-source">{t("def_source_thesis", { ref: meta.ref })}</p>}
        {legend && <p className="def-source">{legend}</p>}
        {live && <Live {...live} />}
      </footer>
    </>
  );
}

function SlideTitle() {
  const { t } = useTranslation();
  return (
    <div className="def-cover">
      <p className="def-eyebrow">{t("def_s1_kicker")}</p>
      <h1 className="def-cover-title">{t("def_s1_headline")}</h1>
      <div className="def-cover-rule" aria-hidden="true" />
      <div className="def-cover-people">
        <div>
          <p className="def-people-label">{t("def_s1_authors")}</p>
          <p className="def-people-name">Luis Emilio Figueroa Arteaga</p>
          <p className="def-people-name">Carlos Chile Silva</p>
        </div>
        <div>
          <p className="def-people-label">{t("def_s1_tutor")}</p>
          <p className="def-people-name">Ing. Jorge Sergio Herrera Tapia</p>
        </div>
      </div>
      <p className="def-cover-inst">{t("def_s1_institution")}</p>
      <p className="def-cover-inst">{t("def_s1_place")}</p>
    </div>
  );
}

function SlideProblem() {
  const { t } = useTranslation();
  return (
    <Slide n={2} lead>
      <div className="def-cols def-cols-60-40">
        <div className="def-stack">
          <p className="def-label">{t("def_s2_question_label")}</p>
          <blockquote className="def-quote">{t("def_s2_question")}</blockquote>
        </div>
        <div className="def-stack">
          <Stat value={`${pct(32.4)} → ${pct(71.3)}`} label={t("def_s2_stat1")} />
          <Stat value={`${fmt(25.8)} → ${fmt(17.9)}${NB}pp`} label={t("def_s2_stat2")} tone="red" />
        </div>
      </div>
    </Slide>
  );
}

function SlideObjectives() {
  const { t } = useTranslation();
  return (
    <Slide n={3}>
      <ol className="def-objectives">
        {[1, 2, 3, 4].map((i) => (
          <li key={i}>
            <span className="def-obj-dim">{t(`def_s3_dim${i}`)}</span>
            <span className="def-obj-text">{t(`def_s3_o${i}`)}</span>
          </li>
        ))}
      </ol>
      <div className="def-callout">
        <p className="def-label">{t("def_s3_hyp_label")}</p>
        <p className="def-callout-text">{t("def_s3_hyp")}</p>
        <p className="def-callout-note">{t("def_s3_hyp_note")}</p>
      </div>
    </Slide>
  );
}

function SlideMethod() {
  const { t } = useTranslation();
  return (
    <Slide n={4}>
      <div className="def-cols">
        <section className="def-panel">
          <h2 className="def-h2">{t("def_s4_data_title")}</h2>
          <ul className="def-list">
            {[1, 2, 3].map((i) => <li key={i}>{t(`def_s4_data${i}`)}</li>)}
          </ul>
        </section>
        <section className="def-panel">
          <h2 className="def-h2">{t("def_s4_method_title")}</h2>
          <ul className="def-list">
            {[1, 2, 3].map((i) => <li key={i}>{t(`def_s4_method${i}`)}</li>)}
          </ul>
        </section>
      </div>
      <p className="def-note-band">{t("def_s4_quality")}</p>
      <p className="def-repro">{t("def_s4_repro")}</p>
    </Slide>
  );
}

function SlideHistory({ tic }) {
  const { t, text } = useTranslation();
  const rows = seriesByArea(tic.data, KEYS.hogaresInternet);
  return (
    <Slide n={5} live={{ endpoint: "/tic/series" }}>
      <div className="def-embed def-zoom-chart">
        {tic.data ? (
          <>
            <UrbanRuralGapChart rows={rows} height={340} withTable={false} />
            <ChartDataTable caption={t("def_s5_headline")}
              data={rows.filter((r) => r.Urbana != null && r.Rural != null).map((r) => ({ [text("Año")]: r.anio, [t("area_urban")]: r.Urbana, [t("area_rural")]: r.Rural }))} />
          </>
        ) : <Pending state={tic} />}
      </div>
      <p className="def-takeaway">{t("def_s5_takeaway")}</p>
    </Slide>
  );
}

function SlideDiagnosis({ porc }) {
  const { t, text } = useTranslation();
  const ranking = groupsRanking(porc.data);
  return (
    <Slide n={6} live={{ endpoint: "/tic/porcentajes" }}>
      <div className="def-cols def-cols-60-40">
        <div>
          <div className="def-embed def-zoom-chart">
            {porc.data ? (
              <>
                <GroupsBarChart items={ranking.items} withTable={false} />
                <ChartDataTable caption={t("def_s6_headline")} data={ranking.items.map((i) => ({ [t("chart_table_group")]: text(i.name), "%": i.valor }))} />
              </>
            ) : <Pending state={porc} height={420} />}
          </div>
        </div>
        <div className="def-stack">
          <Stat value={`${fmt(33.5)}${NB}pp`} label={t("def_s6_stat1")} tone="red" />
          <Stat value={`${fmt(50.5)}${NB}pp`} label={t("def_s6_stat2")} tone="red" />
        </div>
      </div>
      <p className="def-takeaway">{t("def_s6_takeaway")}</p>
    </Slide>
  );
}

function SlideTerritory({ prov, pinned, setPinned }) {
  const { t, text } = useTranslation();
  return (
    <Slide n={7} lead live={{ endpoint: "/analisis/brecha-provincia" }} legend={t("def_s7_legend")}>
      <div className="def-cols def-cols-map">
        <div className="def-embed def-map">
          {prov.data ? <ProvinceMap data={prov.data} pinned={pinned} setPinned={setPinned} /> : <Pending state={prov} height={640} />}
        </div>
        <div className="def-embed">
          {prov.data ? (
            <>
              <ProvinceRanking data={provinceRankingRows(prov.data.provincias, text)} nacional={prov.data.nacional}
                selectedName={pinned ? prov.data.provincias.find((p) => String(p.provincia_codigo).padStart(2, "0") === pinned)?.provincia : null}
                height={640} labelWidth={270} tickSize={19} flagUnstable />
              <ChartDataTable caption={t("def_s7_headline")}
                data={prov.data.provincias.map((p) => ({ [text("Provincia")]: text(p.provincia), "%": p.total, [t("unstable_short")]: p.inestable ? "✓" : "" }))} />
            </>
          ) : <Pending state={prov} height={640} />}
        </div>
      </div>
    </Slide>
  );
}

function SlideCensus() {
  const { t } = useTranslation();
  return (
    <Slide n={8}>
      <div className="def-cols def-cols-55-45">
        <div className="def-embed">
          <h2 className="def-h2 def-h2-sm">{t("def_s8_chart_title")}</h2>
          <CensusScatter height={500} />
        </div>
        <div className="def-stack def-stack-tight">
          <div className="def-stat-pair">
            <Stat value={`${fmt(7.71, 2)}${NB}pp`} label={t("def_s8_stat1")} />
            <Stat value={`r = ${fmt(0.715, 3)}`} label={t("def_s8_stat2")} />
          </div>
          <Stat value={`${fmt(6.1)}${NB}pp`} label={t("def_s8_stat3")} tone="red" />
          <div>
            <h2 className="def-h2 def-h2-sm">{t("def_s8_pastaza")}</h2>
            <PastazaBars height={190} />
          </div>
        </div>
      </div>
      <p className="def-takeaway">{t("def_s8_caveat")}</p>
    </Slide>
  );
}

function SlideRelation() {
  const { t } = useTranslation();
  return (
    <Slide n={9}>
      <div className="def-cols def-cols-40-60">
        <Stat value={t("def_s9_big")} label={t("def_s9_big_label")} />
        <ul className="def-list def-list-loose">
          {[1, 2, 3].map((i) => <li key={i}>{t(`def_s9_p${i}`)}</li>)}
        </ul>
      </div>
    </Slide>
  );
}

function SlideSimulator() {
  const { t } = useTranslation();
  return (
    <Slide n={10} wide live={{ endpoint: "/ml/simular", method: "POST" }}>
      <div className="def-cols def-cols-sim">
        <div className="def-embed def-zoom-sim">
          <HogarSimulador />
        </div>
        <div className="def-stack def-stack-tight">
          <Stat value={fmt(0.795, 3)} label={t("def_s10_stat1")} />
          <Stat value={fmt(0.436, 3)} label={t("def_s10_stat2")} tone="red" />
          <p className="def-note-band">{t("def_s10_note")}</p>
        </div>
      </div>
    </Slide>
  );
}

function SlideFairlie() {
  const { t } = useTranslation();
  return (
    <Slide n={11}>
      <div className="def-cols">
        <div className="def-embed">
          <h2 className="def-h2 def-h2-sm">{t("def_s11_gap_title")}</h2>
          <FairlieGap height={270} />
          <p className="def-stat-line"><b>{t("def_s11_ur")}:</b> {t("def_s11_ur_stat")}</p>
          <p className="def-stat-line"><b>{t("def_s11_q")}:</b> {t("def_s11_q_stat")}</p>
        </div>
        <div className="def-embed">
          <h2 className="def-h2 def-h2-sm">{t("def_s11_groups_title")}</h2>
          <FairlieGroups height={390} />
        </div>
      </div>
      <p className="def-takeaway">{t("def_s11_caveat")}</p>
    </Slide>
  );
}

// Where each method lands for 2030, on a common 88–96 % axis (values from thesis Table 10).
function RangeStrip({ items }) {
  const { t } = useTranslation();
  const MIN = 88;
  const MAX = 96;
  const pos = (v) => `${((v - MIN) / (MAX - MIN)) * 100}%`;
  const values = items.map(([, v]) => v);
  return (
    <div className="def-range" aria-hidden="true">
      <div className="def-range-track">
        <span className="def-range-span" style={{ left: pos(Math.min(...values)), width: `calc(${pos(Math.max(...values))} - ${pos(Math.min(...values))})` }} />
        {items.map(([key, v]) => (
          <span key={key} className="def-range-dot" style={{ left: pos(v) }}>
            <i />
            <b>{t(`def_s12_${key}`)}</b>
          </span>
        ))}
      </div>
      <div className="def-range-axis">{[88, 90, 92, 94, 96].map((v) => <span key={v} style={{ left: pos(v) }}>{v}{NB}%</span>)}</div>
    </div>
  );
}

function SlideProjection() {
  const { t } = useTranslation();
  const items = [["holt", 90.8], ["ols", 89.0], ["arima", 94.5]];
  return (
    <Slide n={12}>
      <RangeStrip items={items} />
      <div className="def-cards-3">
        {items.map(([key, value]) => (
          <Stat key={key} value={pct(value)} label={`${t(`def_s12_${key}`)} · ${t("def_s12_unit")}`} />
        ))}
      </div>
      <p className="def-note-band">{t("def_s12_caveat")}</p>
    </Slide>
  );
}

function SlideLimits() {
  const { t } = useTranslation();
  return (
    <Slide n={13}>
      <ol className="def-limits">
        {[1, 2, 3, 4, 5, 6].map((i) => <li key={i}><span className="def-limit-n" aria-hidden="true">{i}</span>{t(`def_s13_l${i}`)}</li>)}
      </ol>
    </Slide>
  );
}

function SlideConclusions() {
  const { t } = useTranslation();
  return (
    <Slide n={14}>
      <div className="def-cards-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="def-message">
            <p className="def-message-head">{t(`def_s14_m${i}_head`)}</p>
            <p className="def-message-text">{t(`def_s14_m${i}`)}</p>
          </div>
        ))}
      </div>
      <div className="def-callout">
        <p className="def-label">{t("def_s14_reco_title")}</p>
        <p className="def-callout-text">{t("def_s14_reco")}</p>
      </div>
    </Slide>
  );
}

function SlideClosing({ goTo }) {
  const { t } = useTranslation();
  return (
    <div className="def-cover def-closing">
      <h1 className="def-cover-title">{t("def_s15_headline")}</h1>
      <p className="def-closing-q">{t("def_s15_questions")}</p>
      <div className="def-cover-rule" aria-hidden="true" />
      <p className="def-people-name">Luis Emilio Figueroa Arteaga · Carlos Chile Silva</p>
      <p className="def-cover-inst">{t("def_s1_institution")}</p>
      <div className="def-support">
        <p className="def-people-label">{t("def_s15_support")}</p>
        <div className="def-support-buttons">
          {[7, 11].map((n) => (
            <button key={n} type="button" className="def-btn" onClick={() => goTo(n - 1)}>
              {t("def_s15_go", { n })}: {t(`def_s${n}_title`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Renders the body of slide `index` (0-based). Live data is fetched once by the caller.
export default function SlideBody({ index, data, pinned, setPinned, goTo }) {
  switch (index) {
    case 0: return <SlideTitle />;
    case 1: return <SlideProblem />;
    case 2: return <SlideObjectives />;
    case 3: return <SlideMethod />;
    case 4: return <SlideHistory tic={data.tic} />;
    case 5: return <SlideDiagnosis porc={data.porc} />;
    case 6: return <SlideTerritory prov={data.prov} pinned={pinned} setPinned={setPinned} />;
    case 7: return <SlideCensus />;
    case 8: return <SlideRelation />;
    case 9: return <SlideSimulator />;
    case 10: return <SlideFairlie />;
    case 11: return <SlideProjection />;
    case 12: return <SlideLimits />;
    case 13: return <SlideConclusions />;
    default: return <SlideClosing goTo={goTo} />;
  }
}
