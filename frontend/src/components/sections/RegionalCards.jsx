import ChartCard, { Notes } from "../ChartCard";
import TrendChart from "../TrendChart";
import DataTable from "../DataTable";
import MiniBars from "../MiniBars";
import Sparkline from "../Sparkline";
import { RegionBarChart } from "../storyCharts";
import { series } from "../../theme";
import { regionRanking } from "../../services/ticData";
import { fmt, fmtPct } from "../../services/format";
import { useTranslation } from "../../i18n/useTranslation";

const NAMES = { ECU: "Ecuador", COL: "Colombia", PER: "Perú", BOL: "Bolivia", CHL: "Chile", LAC: "Am. Latina y Caribe" };
// Each country keeps its own categorical hue; the regional average is a gray dashed reference.
const COLORS = { ECU: "var(--ec-cat-1)", CHL: "var(--ec-cat-3)", COL: "var(--ec-cat-4)", PER: "var(--ec-cat-5)", BOL: "var(--ec-cat-6)", LAC: "var(--ec-chart-comparator)" };
const DASH = { LAC: "6 4" };

export function ContextoRegionalCard({ regional, openId, onToggle }) {
  const { t } = useTranslation();
  const { items } = regionRanking(regional.data);
  const source = t("region_source", { year: regional.data?.ranking_actual?.find((r) => r.indicador_codigo === "IT.NET.USER.ZS")?.anio ?? "" });
  const ecu = items.find((i) => i.ecuador);
  const pos = ecu ? [...items].filter((i) => !i.reference).sort((a, b) => b.valor - a.valor).findIndex((i) => i.ecuador) + 1 : null;
  const countries = items.filter((i) => !i.reference).length;
  return (
    <ChartCard
      id="contexto-regional" endpoint="/banco-mundial/comparacion-regional" eyebrow="Contexto regional" title="Ecuador frente a sus vecinos"
      description={ecu ? t("desc_region", { n: countries, pos, value: fmtPct(ecu.valor) }) : ""}
      preview={<MiniBars items={items.map((i) => ({ label: i.name, value: i.valor, color: i.ecuador ? "var(--ec-chart-blue)" : "var(--ec-chart-slate)" }))} />}
      loading={regional.loading} error={regional.error || regional.data?.error} open={openId === "contexto-regional"} onToggle={() => onToggle("contexto-regional")} color={series.region}
    >
      <RegionBarChart items={items} />
      <Notes
        method="Porcentaje de la población que usó internet en los últimos 3 meses (indicador IT.NET.USER.ZS, UIT). El Banco Mundial lo publica por país y año; la barra punteada es el promedio regional."
        source={source}
      />
      <DataTable caption="Uso de internet por país" rows={items} columns={[{ key: "name", label: "País" }, { key: "valor", label: "Individuos que usan internet (%)", text: (r) => fmt(r.valor, 2) }]} />
    </ChartCard>
  );
}

export function EvolucionRegionalCard({ regional, openId, onToggle }) {
  const { t, text } = useTranslation();
  const rows = regional.data?.evolucion_uso_internet || [];
  const codes = Object.keys(NAMES);
  const ecu = rows.filter((r) => r.ECU != null).map((r) => ({ x: r.anio, y: r.ECU }));
  const lastE = ecu.at(-1);
  return (
    <ChartCard
      id="evolucion-regional" endpoint="/banco-mundial/comparacion-regional" eyebrow="Contexto regional" title="Uso de internet: Ecuador vs la región"
      description={lastE ? t("desc_region_evo", { v0: fmtPct(ecu[0].y), y0: ecu[0].x, v1: fmtPct(lastE.y), y1: lastE.x }) : ""}
      preview={ecu.length > 1 && <span className="preview"><Sparkline points={ecu} color={series.ecuador} width={220} height={52} label="Ecuador" /></span>}
      loading={regional.loading} error={regional.error || regional.data?.error} open={openId === "evolucion-regional"} onToggle={() => onToggle("evolucion-regional")} color={series.region}
    >
      <TrendChart rows={rows} height={360} domain={[0, 100]} ariaLabel={text("Evolución del uso de internet, Ecuador y países de la región")}
        lines={codes.map((c) => ({ key: c, name: NAMES[c], color: COLORS[c], width: c === "ECU" ? 3.5 : 1.75, dash: DASH[c] }))} />
      <Notes
        method="La línea gruesa es Ecuador y la punteada gris, el promedio de América Latina y el Caribe. Las demás permiten comparar su ritmo de avance con el de los países vecinos."
        source="Banco Mundial, WDI (IT.NET.USER.ZS). El dato 2025 solo existe para América Latina y el Caribe."
      />
      <DataTable caption="Uso de internet por país y año" rows={rows} columns={[{ key: "anio", label: "Año" }, ...codes.map((c) => ({ key: c, label: NAMES[c], text: (r) => (r[c] == null ? "—" : fmt(r[c])) }))]} />
    </ChartCard>
  );
}
