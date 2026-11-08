import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import ChartCard, { Notes } from "../ChartCard";
import TrendChart from "../TrendChart";
import DataTable from "../DataTable";
import MiniBars from "../MiniBars";
import { UrbanRuralGapChart } from "../storyCharts";
import { chart as PALETTE, series } from "../../theme";
import { KEYS, seriesByArea, norm, longPeriod } from "../../services/ticData";
import { fmt, fmtPp, round1 } from "../../services/format";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTranslation } from "../../i18n/useTranslation";

const SHORT = {
  [KEYS.hogaresInternet]: "Hogares con internet",
  [KEYS.personasInternet]: "Personas que usan internet",
  [KEYS.smartphone]: "Personas con smartphone",
  [KEYS.analfabetismo]: "Analfabetismo digital",
};
const TICK = { fontSize: 12.5, fill: "var(--ec-muted)" };

export function EvolucionTicCard({ tic, openId, onToggle }) {
  const { text } = useTranslation();
  const keys = Object.keys(SHORT);
  const perIndicator = keys.map((k) => ({ k, rows: seriesByArea(tic.data, k) }));
  const years = [...new Set(perIndicator.flatMap((p) => p.rows.map((r) => r.anio)))].sort((a, b) => a - b);
  const wide = years.map((anio) => {
    const row = { anio };
    perIndicator.forEach((p) => { row[SHORT[p.k]] = p.rows.find((r) => r.anio === anio)?.Total ?? null; });
    return row;
  });
  const latest = perIndicator.map((p) => ({ label: SHORT[p.k], value: p.rows.findLast((r) => r.Total != null)?.Total })).filter((x) => x.value != null);
  const period = years.length ? `${years[0]}–${years.at(-1)}` : "";

  return (
    <ChartCard
      id="evolucion-tic" eyebrow="Panorama nacional" title="Evolución de los indicadores TIC"
      description={text("Las líneas que suben reflejan mayor adopción de tecnología; el analfabetismo digital es la excepción: ahí bajar es mejorar.")}
      preview={<MiniBars items={latest.map((l, i) => ({ ...l, color: PALETTE[i % PALETTE.length] }))} />}
      loading={tic.loading} error={tic.error} open={openId === "evolucion-tic"} onToggle={() => onToggle("evolucion-tic")} color="var(--ec-blue)"
    >
      <TrendChart rows={wide} height={360} ariaLabel={`${text("Evolución de los indicadores TIC")}, ${period}`} domain={[0, 100]}
        lines={Object.values(SHORT).map((name, i) => ({ key: name, color: PALETTE[i % PALETTE.length], width: 2.5 }))} />
      <Notes
        method="Cada línea es el total nacional de un indicador de la ENEMDU-TIC. Los cuatro se expresan como porcentaje, por lo que pueden compararse en una misma escala."
        source={`INEC, ENEMDU-TIC · ${period}.`}
        extra="No existe dato de 2021 (pandemia): las líneas unen 2020 con 2022."
      />
      <DataTable caption="Indicadores TIC nacionales" rows={wide} columns={[{ key: "anio", label: "Año" }, ...Object.values(SHORT).map((n) => ({ key: n, label: n, text: (r) => (r[n] == null ? "—" : fmt(r[n])) }))]} />
    </ChartCard>
  );
}

export function BrechaTerritorialCard({ tic, openId, onToggle }) {
  const { t } = useTranslation();
  const rows = seriesByArea(tic.data, KEYS.hogaresInternet)
    .filter((r) => r.Urbana != null && r.Rural != null)
    .map((r) => ({ ...r, Brecha: round1(r.Urbana - r.Rural) }));
  const first = rows[0];
  const last = rows.at(-1);
  return (
    <ChartCard
      id="brecha-territorial" eyebrow="Panorama territorial" title="Brecha urbano–rural"
      description={last ? t("desc_gap", { g0: fmt(first.Brecha), g1: fmt(last.Brecha), g1r: fmt(last.Brecha, 0) }) : ""}
      preview={last && <MiniBars items={[{ label: "Urbana", value: last.Urbana, color: series.urbano }, { label: "Rural", value: last.Rural, color: series.rural }]} />}
      loading={tic.loading} error={tic.error} open={openId === "brecha-territorial"} onToggle={() => onToggle("brecha-territorial")} color={series.brecha}
    >
      <UrbanRuralGapChart rows={rows} height={380} />
      <Notes
        method="La brecha es la diferencia, en puntos porcentuales (pp), entre el % de hogares urbanos y el % de hogares rurales con internet. La franja gris la dibuja entre las dos líneas."
        source={last ? `INEC, ENEMDU-TIC · ${first.anio}–${last.anio}.` : ""}
        extra="No existe dato de 2021 (pandemia): las líneas unen 2020 con 2022."
      />
      <DataTable caption="Hogares con internet por área" rows={rows} columns={[{ key: "anio", label: "Año" }, { key: "Urbana", label: "Urbana (%)" }, { key: "Rural", label: "Rural (%)" }, { key: "Brecha", label: "Brecha (pp)" }]} />
    </ChartCard>
  );
}

const cleanName = (s) => s.replace(/\s*\(.*/, "").replace(/\*/g, "").replace(/(?<=[a-zé])[a-c]$/, "").trim();

export function QuintilCard({ quintil, openId, onToggle }) {
  const reduced = useReducedMotion();
  const { t, text } = useTranslation();
  const rows = (quintil.data || [])
    .filter((d) => !norm(d.indicador).includes("analfab"))
    .map((d) => ({ name: cleanName(d.indicador), "Quintil 1": d.quintil_1, "Quintil 5": d.quintil_5, brecha: d.brecha_absoluta, ratio: d.ratio_q5_q1, periodo: d.periodo }));
  const net = rows.find((r) => norm(r.name).includes("acceso a internet"));
  const periodo = longPeriod(rows[0]?.periodo);
  return (
    <ChartCard
      id="brecha-quintil" eyebrow="Desigualdad interna" title="Quintil 1 (más pobre) vs Quintil 5 (más rico)"
      description={net ? t("desc_quintil", { gap: fmt(net.brecha) }) : ""}
      preview={net && <MiniBars items={[{ label: "Quintil 1", value: net["Quintil 1"], color: series.quintilBajo }, { label: "Quintil 5", value: net["Quintil 5"], color: series.quintilAlto }]} />}
      loading={quintil.loading} error={quintil.error} open={openId === "brecha-quintil"} onToggle={() => onToggle("brecha-quintil")} color={series.quintilBajo}
    >
      <div role="img" aria-label={`${text("Acceso tecnológico por quintil")}, ${periodo}. ${rows.map((r) => `${text(r.name)}: Q1 ${fmt(r["Quintil 1"])}, Q5 ${fmt(r["Quintil 5"])}`).join("; ")}`}>
        <ResponsiveContainer width="100%" height={Math.max(300, rows.length * 70)}>
          <BarChart data={rows} layout="vertical" margin={{ left: 0, right: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--ec-grid)" />
            <XAxis type="number" domain={[0, 100]} unit="%" tick={TICK} />
            <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 12.5, fill: "var(--ec-text)" }} tickFormatter={(v) => text(v)} />
            <Tooltip formatter={(v) => `${fmt(v)} %`} />
            <Legend wrapperStyle={{ fontSize: 13 }} formatter={(v) => text(v)} />
            <Bar dataKey="Quintil 1" fill={series.quintilBajo} radius={[0, 2, 2, 0]} isAnimationActive={!reduced} />
            <Bar dataKey="Quintil 5" fill={series.quintilAlto} radius={[0, 2, 2, 0]} isAnimationActive={!reduced} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <Notes
        method="Los hogares se ordenan por ingreso y se dividen en cinco grupos iguales. El Quintil 1 es el 20 % más pobre; el Quintil 5, el 20 % más rico. La razón Q5/Q1 indica cuántas veces mayor es el acceso del grupo rico."
        source={`INEC, ENEMDU-TIC · ${periodo}.`}
      />
      <DataTable caption="Acceso por quintil" decimals={2} rows={rows}
        columns={[{ key: "name", label: "Indicador" }, { key: "Quintil 1", label: "Q1 (%)", text: (r) => fmt(r["Quintil 1"]) }, { key: "Quintil 5", label: "Q5 (%)", text: (r) => fmt(r["Quintil 5"]) }, { key: "brecha", label: "Brecha (pp)", text: (r) => fmtPp(r.brecha).replace("+", "") }, { key: "ratio", label: "Razón Q5/Q1", text: (r) => fmt(r.ratio, 2) }]} />
    </ChartCard>
  );
}
