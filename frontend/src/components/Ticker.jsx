import { useEffect, useState } from "react";
import { api } from "../services/api";
import { KEYS, seriesByArea } from "../services/ticData";
import { fmt, fmtPp, round1 } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";

// Slim market-style strip with the key figures straight from the API.
// It scrolls slowly, pauses on hover/focus, and is static when reduced motion is on.
export default function Ticker() {
  const { t } = useTranslation();
  const [items, setItems] = useState(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.ticSeries(), api.kpis()]).then(([tic, kpis]) => {
      if (cancelled) return;
      const list = [];
      const add = (key, label, unit, lowerIsBetter) => {
        const rows = seriesByArea(tic, key).filter((r) => r.Total != null);
        const first = rows[0];
        const last = rows.at(-1);
        if (last) list.push({ label, value: fmt(last.Total), unit, delta: round1(last.Total - first.Total), since: first.anio, lowerIsBetter });
      };
      add(KEYS.hogaresInternet, "kpi_hogares_title", "%");
      const gap = seriesByArea(tic, KEYS.hogaresInternet).filter((r) => r.Urbana != null && r.Rural != null);
      if (gap.length) {
        const a = round1(gap[0].Urbana - gap[0].Rural);
        const b = round1(gap.at(-1).Urbana - gap.at(-1).Rural);
        list.push({ label: "ticker_gap", value: fmt(b), unit: "pp", delta: round1(b - a), since: gap[0].anio, lowerIsBetter: true });
      }
      add(KEYS.personasInternet, "kpi_personas_title", "%");
      add(KEYS.smartphone, "kpi_smartphone_title", "%");
      add(KEYS.analfabetismo, "kpi_analfabetismo_title", "%", true);
      if (kpis?.pobreza) list.push({ label: "kpi_pobreza_title", value: fmt(kpis.pobreza.valor, 2), unit: "%", year: kpis.pobreza.anio });
      if (kpis?.desempleo) list.push({ label: "kpi_desempleo_title", value: fmt(kpis.desempleo.valor, 2), unit: "%", year: kpis.desempleo.anio });
      setItems(list);
    }).catch(() => { if (!cancelled) setItems([]); });
    return () => { cancelled = true; };
  }, []);

  if (items === null) return <div className="ticker ticker-placeholder" aria-hidden="true" />;
  if (!items.length) return null;
  const row = (suffix) => items.map((it) => {
    const tone = it.delta == null || it.delta === 0 ? "flat" : (it.lowerIsBetter ? it.delta < 0 : it.delta > 0) ? "up" : "down";
    return (
      <li key={`${it.label}${suffix}`} className="tick-item">
        <span className="tick-label">{t(it.label)}</span>
        <span className="tick-val">{it.value}{it.unit === "%" ? " %" : ` ${it.unit}`}</span>
        {it.delta != null && <span className={`tick-delta ${tone}`}><span aria-hidden="true">{it.delta > 0 ? "▲" : it.delta < 0 ? "▼" : "■"}</span> {fmtPp(it.delta)} <span className="tick-since">{t("vs_year", { year: it.since })}</span></span>}
        {it.year && <span className="tick-since">{it.year}</span>}
      </li>
    );
  });
  return (
    <section className="ticker" aria-label={t("ticker_label")} tabIndex={0}>
      <ul className="ticker-track">{row("")}</ul>
      <ul className="ticker-track" aria-hidden="true">{row("-dup")}</ul>
    </section>
  );
}
