import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import {
  Card, KpiCard, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote, FuenteNote, SegmentedControl,
} from "../components/ui";
import { aboveAverageScale, belowAverageScale, colors } from "../theme";
import { scaleColor, isUnstable, provinceCallouts, provinceRankingRows, stableExtremes } from "../services/mapScale";
import ProvinceTooltip from "../components/ProvinceTooltip";
import { fmt, fmtPct } from "../services/format";
import EcuadorMap from "../components/EcuadorMap";
import ProvinceRanking from "../components/ProvinceRanking";
import { useTranslation } from "../i18n/useTranslation";

export default function Provincias() {
  const { t } = useTranslation();
  const [anio, setAnio] = useState(null);
  const { data, loading, refreshing, error } = useApi(() => api.brechaProvincia(anio), [anio]);

  return (
    <div>
      <PageHeader
        kicker="Territorio"
        title="Brecha digital por provincia"
        subtitle={t("pp_prov_dek")}
      />
      {loading && <Loading />}
      {error && <ErrorMsg message={error} />}
      {data && !loading && !error && (
        <div className="refreshable" data-refreshing={refreshing || undefined} aria-busy={refreshing}>
          <Contenido data={data} anio={anio} setAnio={setAnio} />
        </div>
      )}
    </div>
  );
}

function Contenido({ data, anio, setAnio }) {
  const { t, text } = useTranslation();
  const { provincias, resumen, nacional, anios_disponibles, anio: anioActual, indicador } = data;
  const valores = provincias.map((p) => p.total);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const { hash } = useLocation();
  const [selected, setSelected] = useState(() => (/^#\d{2}$/.test(hash) ? hash.slice(1) : null));
  const selectedName = selected ? provincias.find((p) => String(p.provincia_codigo).padStart(2, "0") === selected)?.provincia : null;
  const estables = stableExtremes(provincias, resumen);
  // Same province in the first available survey wave: the small Amazonian samples fluctuate between years.
  const anioBase = anios_disponibles?.[0];
  const base = useApi(() => api.brechaProvincia(anioBase), [anioBase]);
  const previo = anioBase !== anioActual ? base.data?.provincias?.find((p) => p.provincia === estables.peor.provincia) : null;
  const notaBaja = estables.peor.n_muestra != null && estables.peor.n_muestra < 150;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <p style={{
          fontSize: 12, fontWeight: 700, color: colors.faint, margin: "0 0 8px",
          textTransform: "uppercase", letterSpacing: "0.04em",
        }}>
          {text("Año de la encuesta")}
        </p>
        <SegmentedControl
          items={anios_disponibles.map((y) => ({ id: y, label: String(y) }))}
          value={anio ?? anioActual}
          onChange={setAnio}
          ariaLabel={text("Año de la encuesta")}
        />
        <p style={{ fontSize: 12, color: colors.muted, margin: "8px 0 0", lineHeight: 1.5 }}>
          {text("Corte anual de la ENEMDU-TIC (INEC). Indicador:")} {text(indicador ? indicador.toLowerCase() : "hogares con acceso a internet")}.
        </p>
      </div>

      {estables.nEstables > 0 && (
        <p className="chart-note" style={{ marginTop: 0, marginBottom: 20 }}>{t("pp_prov_lead", {
          year: anioActual, lo: fmtPct(estables.peor.total), lo_name: text(estables.peor.provincia),
          hi: fmtPct(estables.mejor.total), hi_name: text(estables.mejor.provincia), range: fmt(estables.brecha), n: estables.nEstables,
        })}</p>
      )}

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <KpiCard title="Promedio nacional" value={fmt(nacional)} unit="%" subtitle={`Hogares con internet, ${anioActual}`} />
        <KpiCard title="Mayor acceso" value={fmt(estables.mejor.total)} unit="%" subtitle={text(estables.mejor.provincia)} color={colors.positive} />
        <KpiCard title="Menor acceso (estimación estable)" value={fmt(estables.peor.total)} unit="%" subtitle={`${text(estables.peor.provincia)}${estables.peor.n_muestra != null ? ` · n = ${estables.peor.n_muestra}` : ""}`} color={colors.danger} />
        <KpiCard title="Rango entre provincias extremas" value={fmt(estables.brecha)} unit="pp" subtitle={t("prov_range_sub", { n: estables.nEstables })} color={colors.danger} />
      </div>
      {notaBaja && (
        <p style={{ fontSize: 12, color: colors.muted, margin: "-12px 0 20px", lineHeight: 1.5 }}>
          {t("prov_low_note", { name: text(estables.peor.provincia), n: estables.peor.n_muestra })}
          {previo ? ` ${t("prov_low_note_prev", { year: anioBase, value: fmtPct(previo.total) })}` : ""}
        </p>
      )}
      {estables.excluidas.length > 0 && (
        <p style={{ fontSize: 12, color: colors.muted, margin: "-12px 0 20px", lineHeight: 1.5 }}>
          {text("Excluidas de mayor/menor acceso y de la brecha por ser estimaciones inestables:")}{" "}
          {estables.excluidas.map((p) => `${text(p.provincia)} (${fmtPct(p.total)})`).join(", ")}.
        </p>
      )}

      <div className="analysis-two-column" style={{ gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)", marginBottom: 24 }}>
      <Card title="Mapa del acceso a internet en el hogar" endpoint="/analisis/brecha-provincia">
        <ChartNote>
          Rojo: debajo del promedio nacional; el resto de la escala, por encima (más intenso, más lejos del promedio). Trama: estimación inestable (un solo sector censal concentra más del 40 % del peso de expansión provincial).
          Pase el cursor o use el teclado sobre una provincia; el clic o Enter la fija y la resalta en el ranking.
        </ChartNote>
        <MapaAcceso provincias={provincias} min={min} max={max} nacional={nacional} anio={anioActual} selected={selected} onSelect={setSelected} />
        <FuenteNote fuente="INEC, ENEMDU-TIC microdatos ponderados" periodo={String(anioActual)} unidad="%" />
      </Card>

      <Card title="Ranking de acceso a internet en el hogar" endpoint="/analisis/brecha-provincia">
        <ChartNote>
          Provincias ordenadas de mayor a menor. Las barras rojas están por debajo del promedio nacional y las demás, por encima; la línea vertical marca ese promedio.
        </ChartNote>
        <ProvinceRanking data={provinceRankingRows(provincias, text)} nacional={nacional} selectedName={selectedName} height={Math.max(420, provincias.length * 26)} />
        <FuenteNote fuente="INEC, ENEMDU-TIC microdatos ponderados" periodo={String(anioActual)} unidad="%" extra={`n provincias: ${provincias.length}`} />
      </Card>
      </div>

      <Card title="Detalle por provincia y área" kind="table" expandable={false}>
        <TablaProvincias provincias={provincias} min={min} max={max} nacional={nacional} selectedName={selectedName} height={Math.max(420, provincias.length * 26)} />
        <p className="chart-note" style={{ marginTop: 10 }}>{t("pp_prov_table_note")}</p>
      </Card>
    </div>
  );
}

function MapaAcceso({ provincias, min, max, nacional, anio, selected, onSelect }) {
  const { text } = useTranslation();
  const valueByCode = {};
  provincias.forEach((p) => {
    valueByCode[String(p.provincia_codigo).padStart(2, "0")] = p;
  });
  const leyenda = [...belowAverageScale].reverse().concat(aboveAverageScale);
  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <EcuadorMap
        valueByCode={valueByCode}
        colorFor={(p) => scaleColor(p.total, min, max, nacional)}
        hatchFor={isUnstable}
        callouts={provinceCallouts(provincias, text, text("inestable"))}
        selected={selected}
        onSelect={onSelect}
        tooltipFor={(name, p) => <ProvinceTooltip name={name} p={p} nacional={nacional} />}
        labelFor={(nombre, p) => p
          ? `${nombre} — ${fmtPct(p.total)} ${text("de hogares con internet")} (${anio})${p.brecha_urbano_rural != null ? ` · ${text("brecha U-R")} ${fmt(p.brecha_urbano_rural)} pp` : ""}`
          : `${nombre} — ${text("sin datos")}`}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10, justifyContent: "center" }}>
        <span style={{ fontSize: 12, color: colors.muted, marginRight: 4 }}>{fmtPct(min)}</span>
        {leyenda.map((c, i) => (
          <span key={`${c}-${i}`} style={{ width: 24, height: 12, background: c, display: "inline-block", borderRadius: 2 }} />
        ))}
        <span style={{ fontSize: 12, color: colors.muted, marginLeft: 4 }}>{fmtPct(max)}</span>
      </div>
      <p style={{ fontSize: 11, color: colors.muted, textAlign: "center", margin: "6px 0 0" }}>
        {text("Rojo: por debajo del promedio nacional")} ({fmtPct(nacional)}) · {text("resto de la escala: por encima.")}
      </p>
    </div>
  );
}

function TablaProvincias({ provincias, min, max, nacional, selectedName }) {
  const { text } = useTranslation();
  const th = {
    textAlign: "left", padding: "10px 12px", fontSize: 12, fontWeight: 700,
    color: colors.faint, textTransform: "uppercase", letterSpacing: "0.04em",
    borderBottom: `2px solid ${colors.border}`,
  };
  const td = { padding: "9px 12px", fontSize: 13.5, color: colors.text, borderBottom: `1px solid ${colors.border}` };
  const num = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" };

  return (
    <div tabIndex={0} role="region" aria-label={text("Tabla desplazable: detalle por provincia")} style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th scope="col" style={th}>#</th>
            <th scope="col" style={th}>{text("Provincia")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Total")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Urbana")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Rural")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Brecha U-R")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>n</th>
          </tr>
        </thead>
        <tbody>
          {provincias.map((p, i) => (
            <tr key={p.provincia_codigo} style={selectedName === p.provincia ? { background: "var(--ec-hover)", boxShadow: "inset 3px 0 0 var(--ec-ink)" } : undefined}>
              <td style={{ ...td, color: colors.faint }}>{i + 1}</td>
              <td style={{ ...td, fontWeight: 600 }}>
                <span style={{
                  display: "inline-block", width: 10, height: 10, borderRadius: 3, marginRight: 8,
                  background: scaleColor(p.total, min, max, nacional),
                }} />
                {text(p.provincia)}
              </td>
              <td style={{ ...num, fontWeight: 700, color: colors.ink }}>{fmtPct(p.total)}</td>
              <td style={num}>{p.urbana != null ? fmtPct(p.urbana) : "-"}</td>
              <td style={num}>{p.rural != null ? fmtPct(p.rural) : "-"}</td>
              <td style={{ ...num, color: p.brecha_urbano_rural > 20 ? colors.danger : colors.muted, fontWeight: 600 }}>
                {p.brecha_urbano_rural != null ? `${fmt(p.brecha_urbano_rural)} pp` : "-"}
              </td>
              <td style={num}>{p.n_muestra ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
