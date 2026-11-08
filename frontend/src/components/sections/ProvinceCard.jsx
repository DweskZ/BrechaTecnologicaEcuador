import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts";
import { AlertTriangle } from "lucide-react";
import ChartCard, { Notes } from "../ChartCard";
import DataTable from "../DataTable";
import { reliability, reliabilityOf } from "../../theme";
import { fmt, fmtPct } from "../../services/format";
import { isUnstable } from "../../services/mapScale";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTranslation } from "../../i18n/useTranslation";

function Tick({ x, y, payload, rows }) {
  const { text } = useTranslation();
  const row = rows.find((r) => r.provincia === payload.value);
  const rel = row?.rel;
  const name = text(payload.value);
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={-6} y={4} textAnchor="end" fontSize={12.5} fill="var(--ec-text)" fontWeight={row?.flagged ? 700 : 400}>
        {row?.flagged ? "⚠ " : ""}{name.length > 22 ? `${name.slice(0, 21)}…` : name}
        <tspan fill={rel?.color} dx={5}>{rel?.symbol}</tspan>
      </text>
    </g>
  );
}

function buildProvinceRows(data) {
  return (data?.provincias || [])
    .filter((p) => p.total != null)
    .map((p) => ({ ...p, rel: reliabilityOf(p.n_muestra), flagged: isUnstable(p) }))
    .sort((a, b) => b.total - a.total);
}

export default function ProvinceCard({ prov, openId, onToggle }) {
  const reduced = useReducedMotion();
  const { t, text } = useTranslation();
  const rows = buildProvinceRows(prov.data);
  const counts = Object.values(reliability).map((r) => ({ ...r, n: rows.filter((p) => p.rel.key === r.key).length }));
  const flagged = rows.filter((r) => r.flagged);
  const anio = prov.data?.anio;

  return (
    <ChartCard
      id="territorio-provincias" eyebrow="Territorio" title="Ranking provincial de hogares con internet"
      description={flagged.length ? t("desc_flagged", { list: flagged.map((f) => `${text(f.provincia)} (${fmtPct(f.total)}, n = ${f.n_muestra}, ${fmt(f.peso_max_sector)} %)`).join(", ") }) : text("Cada barra se colorea según el tamaño de muestra de la provincia.")}
      preview={
        <span className="preview" aria-hidden="true">
          <span className="legend-row">
            {counts.map((c) => (
              <span key={c.key}><b style={{ color: c.color }}>{c.symbol}</b> {text(c.label)}: {c.n}</span>
            ))}
          </span>
        </span>
      }
      loading={prov.loading} error={prov.error || prov.data?.error} open={openId === "territorio-provincias"} onToggle={() => onToggle("territorio-provincias")} color="var(--ec-warning)"
    >
      <div className="legend-row" aria-label={text("Confiabilidad según tamaño de muestra")}>
        {Object.values(reliability).map((r) => (
          <span key={r.key}><b style={{ color: r.color }}>{r.symbol}</b> {text(r.label)} ({r.rule})</span>
        ))}
      </div>

      {flagged.map((f) => (
        <div key={f.provincia} className="warning" role="note">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>
            <b>{t("flagged_title", { name: text(f.provincia) })}</b> {t("flagged_body", { value: fmtPct(f.total), n: f.n_muestra, share: fmt(f.peso_max_sector) })}
          </span>
        </div>
      ))}

      <div role="img" aria-label={`${text("Hogares con internet por provincia")}, ${anio}. ${rows.map((r) => `${text(r.provincia)} ${fmt(r.total)} %, ${text(r.rel.label)}`).join("; ")}`}>
        <ResponsiveContainer width="100%" height={rows.length * 30 + 20}>
          <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 56, left: 0, bottom: 0 }} barCategoryGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--ec-grid)" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 12.5, fill: "var(--ec-muted)" }} />
            <YAxis type="category" dataKey="provincia" width={176} tick={<Tick rows={rows} />} interval={0} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v, _n, item) => [`${fmt(v)} % · n = ${item.payload.n_muestra} · ${text(item.payload.rel.label)}`, text("Hogares con internet")]} />
            <Bar dataKey="total" radius={[0, 2, 2, 0]} isAnimationActive={!reduced}>
              {rows.map((r) => <Cell key={r.provincia} fill={r.rel.color} fillOpacity={r.flagged ? 0.55 : 1} stroke={r.flagged ? r.rel.color : "none"} strokeDasharray={r.flagged ? "4 3" : undefined} strokeWidth={r.flagged ? 2 : 0} />)}
              <LabelList dataKey="total" position="right" formatter={(v) => fmt(v)} style={{ fontSize: 12.5, fontWeight: 700, fill: "var(--ec-ink)" }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <Notes
        method="Porcentaje de hogares con acceso a internet en cada provincia. El color indica la confiabilidad de la estimación según el número de hogares encuestados (n): cuanto menor es la muestra, mayor es la incertidumbre."
        source={t("province_source", { year: anio ?? "", nat: fmtPct(prov.data?.nacional) })}
        extra="Una estimación se marca como inestable cuando un solo sector censal concentra más del 40 % del peso de expansión de la provincia; n se muestra como información. Las estimaciones inestables deben leerse como orden de magnitud, no como posición exacta en el ranking."
      />
      <DataTable caption="Hogares con internet por provincia" rows={rows}
        columns={[{ key: "provincia", label: "Provincia" }, { key: "total", label: "Total (%)", text: (r) => fmt(r.total) }, { key: "urbana", label: "Urbana (%)", text: (r) => (r.urbana == null ? "—" : fmt(r.urbana)) }, { key: "rural", label: "Rural (%)", text: (r) => (r.rural == null ? "—" : fmt(r.rural)) }, { key: "n_muestra", label: "n", text: (r) => String(r.n_muestra) }, { key: "rel", label: "Confiabilidad", text: (r) => `${r.rel.symbol} ${r.flagged ? t("unstable_concentrated") : text(r.rel.label)}` }]} />
    </ChartCard>
  );
}
