import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { useTranslation } from "../i18n/useTranslation";
import { ResponsiveContainer,
  Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote, SegmentedControl,
} from "../components/ui";
import { axisProps, dotShapes, gridProps, legendProps } from "../components/chartUtils";
import { colors, series, chart as chartPalette } from "../theme";
import { fmt, fmtPct, fmtAxisPct, periodLabel, periodShort } from "../services/format";
import { cleanIndicator, cleanLabel } from "../services/labels";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line,
} from "recharts";

export default function Brechas() {
  const { t, text } = useTranslation();
  const [tab, setTab] = useState("urbano-rural");
  const brecha = useApi(() => api.brechaUrbanoRural());
  const quintil = useApi(() => api.brechaQuintil());
  const etnia = useApi(() => api.brechaEtnia());
  const desagregaciones = useApi(() => api.brechaDesagregaciones());
  const resumen = useApi(() => api.resumenTic());
  const usoInternet = useApi(() => api.ticUsoInternet());

  const tabs = [
    { id: "urbano-rural", label: "Urbano vs. rural" },
    { id: "quintil", label: "Por quintil de ingreso" },
    { id: "etnia", label: "Por etnia" },
    { id: "sexo-educacion", label: "Sexo y educación" },
    { id: "resumen", label: "Resumen 2025" },
    { id: "uso", label: "Uso de internet" },
  ];

  return (
    <div>
      <PageHeader
        title="Análisis de brechas digitales"
        subtitle={t("pp_gaps_dek")}
      />

      <div style={{ marginBottom: 20 }}>
        <SegmentedControl items={tabs} value={tab} onChange={setTab} ariaLabel={text("Tipo de brecha")} />
      </div>

      {tab === "urbano-rural" && <BrechaUrbanoRural data={brecha} />}
      {tab === "quintil" && <BrechaQuintil data={quintil} />}
      {tab === "etnia" && <BrechaEtnia data={etnia} />}
      {tab === "sexo-educacion" && <BrechaSexoEducacion data={desagregaciones} />}
      {tab === "resumen" && <ResumenTic data={resumen} />}
      {tab === "uso" && <UsoInternet data={usoInternet} />}
    </div>
  );
}

function ResumenTic({ data }) {
  const { t, text, formatNumber } = useTranslation();
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <Card title={`Resumen de indicadores TIC (${periodFromRows([{ periodo: data.data.periodo }])})`} endpoint="/analisis/resumen-tic">
        <ChartNote>{t("pp_gaps_resumen_note")}</ChartNote>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
          <SummaryStat label="Total de hogares" value={formatNumber(data.data.hogares.total)} />
          <SummaryStat label="Hogares con internet" value={formatNumber(data.data.hogares.con_acceso_internet)} />
          <SummaryStat label="Hogares sin internet" value={formatNumber(data.data.hogares.sin_acceso_internet)} />
          <SummaryStat label="Población 5+" value={formatNumber(data.data.referencias_poblacion.uso_internet_5_mas)} />
          <SummaryStat label="Población 15–49" value={formatNumber(data.data.referencias_poblacion.analfabetismo_15_49)} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: "left", color: colors.muted, borderBottom: `2px solid ${colors.border}` }}>
              <th scope="col" style={{ padding: "9px 12px" }}>{text("Indicador")}</th>
              <th scope="col" style={{ padding: "9px 12px", textAlign: "right" }}>{text("Nacional")}</th>
            </tr>
          </thead>
          <tbody>
            {data.data.indicadores.map((row) => (
              <tr key={row.indicador} style={{ borderBottom: `1px solid ${colors.border}` }}>
                <td style={{ padding: "10px 12px" }}>{text(cleanIndicator(row.indicador))}</td>
                <td style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700 }}>{fmtPct(row.valor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <FuenteNote fuente={data.data.fuente} periodo={periodFromRows([{ periodo: data.data.periodo }])} unidad="%" />
      </Card>
      <Card title="Definiciones metodológicas" endpoint="/analisis/resumen-tic">
        <div style={{ display: "grid", gap: 12 }}>
          {data.data.definiciones.map((item) => (
            <div key={item.clave} style={{ padding: "11px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
              <strong style={{ color: colors.text }}>{text(item.titulo)}</strong>
              <p style={{ margin: "4px 0 0", color: colors.muted, fontSize: 13, lineHeight: 1.5 }}>{text(item.texto)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SummaryStat({ label, value }) {
  const { text } = useTranslation();
  return (
    <div style={{ padding: "13px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
      <div style={{ color: colors.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4 }}>{text(label)}</div>
      <div style={{ color: colors.text, fontSize: 20, fontWeight: 700, marginTop: 5 }}>{value}</div>
    </div>
  );
}

function BrechaSexoEducacion({ data }) {
  const { t, text } = useTranslation();
  const [indicador, setIndicador] = useState("");
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const selected = indicador || data.data.indicadores[0];
  const sex = data.data.sexo.filter((row) => row.indicador === selected);
  const education = data.data.educacion.filter((row) => row.indicador === selected);
  const chart = (rows) => rows.map((row) => ({ name: text(cleanLabel(row.categoria)), valor: row.valor }));

  return (
    <div>
      <Card title={`Desagregación por sexo y nivel educativo (${periodFromRows([{ periodo: data.data.periodo }])})`} endpoint="/analisis/brecha-desagregaciones" style={{ marginBottom: 20 }}>
        <ChartNote>{t("pp_gaps_sex_note")}</ChartNote>
        <label style={{ display: "grid", gap: 7, maxWidth: 440, fontSize: 13, marginBottom: 20 }}>
          <span style={{ fontSize: 11, color: colors.muted, fontWeight: 700, textTransform: "uppercase" }}>{text("Indicador")}</span>
          <select value={selected} onChange={(event) => setIndicador(event.target.value)} style={{ height: 38, border: `1px solid ${colors.border}`, borderRadius: 8, padding: "0 10px", fontSize: 13 }}>
            {data.data.indicadores.map((item) => <option key={item} value={item}>{text(cleanIndicator(item))}</option>)}
          </select>
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 20 }}>
          <Card title="Por sexo del jefe del hogar" endpoint="/analisis/brecha-desagregaciones">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chart(sex)}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="name" {...axisProps} />
                <YAxis {...axisProps} domain={[0, 100]} tickFormatter={fmtAxisPct} />
                <Tooltip formatter={(value) => [fmtPct(value), text("Porcentaje")]} />
                <Bar dataKey="valor" fill={series.urbano} radius={[4, 4, 0, 0]} name={text("Porcentaje")} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card title="Por nivel educativo" endpoint="/analisis/brecha-desagregaciones">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chart(education)}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="name" {...axisProps} angle={-18} textAnchor="end" height={70} />
                <YAxis {...axisProps} domain={[0, 100]} tickFormatter={fmtAxisPct} />
                <Tooltip formatter={(value) => [fmtPct(value), text("Porcentaje")]} />
                <Bar dataKey="valor" fill={series.quintilAlto} radius={[4, 4, 0, 0]} name={text("Porcentaje")} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromRows([{ periodo: data.data.periodo }])} unidad="%" extra="Población y hogares según el indicador" />
      </Card>
      <Card title="Notas metodológicas del informe TIC">
        <ul style={{ margin: 0, paddingLeft: 20, color: colors.muted, fontSize: 13, lineHeight: 1.7 }}>
          <li>{text("Los indicadores de uso y telefonía corresponden a población de 5 años y más.")}</li>
          <li>{text("El analfabetismo digital corresponde a población de 15 a 49 años.")}</li>
          <li>{text("Las series 2016–2017 y 2022–2025 provienen de ENEMDU; 2018–2020 corresponden a MULTIPROPÓSITO.")}</li>
          <li>{text("Los porcentajes se interpretan respecto del total de cada grupo.")}</li>
        </ul>
      </Card>
    </div>
  );
}

function BrechaUrbanoRural({ data }) {
  const { t, text } = useTranslation();
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const indicadores = [...new Set(data.data.map((d) => d.indicador))];
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
    maxWidth: 1240,
    gap: 20,
  };

  return (
    <div style={gridStyle}>
      {indicadores.map((ind) => {
        const chartData = data.data
          .filter((d) => d.indicador === ind)
          .sort((a, b) => a.anio - b.anio);
        const label = cleanIndicator(ind);
        return (
          <Card key={ind} title={label} endpoint="/analisis/brecha-urbano-rural">
            <ChartNote>{t("pp_gaps_ur_note")}</ChartNote>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} tickFormatter={fmtAxisPct} />
                <Tooltip formatter={(v, n) => [n === "Brecha" || n === "Gap" ? `${fmt(v)} pp` : fmtPct(v), n]} />
                <Legend {...legendProps} />
                <Line type="monotone" dataKey="urbana" stroke={series.urbano} strokeWidth={2.25} name={text("Urbana")} dot={dotShapes[0]} legendType="circle" />
                <Line type="monotone" dataKey="rural" stroke={series.rural} strokeWidth={2.25} name={text("Rural")} dot={dotShapes[1]} legendType="square" />
                <Line type="monotone" dataKey="brecha" stroke={series.brecha} strokeWidth={2.25} name={text("Brecha")} strokeDasharray="5 5" dot={dotShapes[2]} legendType="triangle" />
              </LineChart>
            </ResponsiveContainer>
            <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromYears(chartData)} unidad="% y puntos porcentuales" />
          </Card>
        );
      })}
    </div>
  );
}

function BrechaQuintil({ data }) {
  const { t, text } = useTranslation();
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const chart = data.data.map((d) => ({
    name: text(cleanIndicator(d.indicador)),
    "Q1 (más pobre)": d.quintil_1,
    "Q5 (más rico)": d.quintil_5,
    Brecha: d.brecha_absoluta,
    "Razón Q5/Q1": d.ratio_q5_q1,
  }));
  const periodo = periodFromRows(data.data);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
      <Card title={`Acceso tecnológico por quintil de ingreso (${periodo})`} endpoint="/analisis/brecha-quintil">
        <ChartNote>{t("pp_gaps_q_note")}</ChartNote>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chart} layout="vertical">
            <CartesianGrid {...gridProps} />
            <XAxis type="number" {...axisProps} domain={[0, 100]} tickFormatter={fmtAxisPct} />
            <YAxis type="category" dataKey="name" {...axisProps} width={160} />
            <Tooltip formatter={(v) => fmtPct(v)} />
            <Legend {...legendProps} />
            <Bar dataKey="Q1 (más pobre)" name={text("Q1 (más pobre)")} fill={series.quintilBajo} radius={[0, 4, 4, 0]} />
            <Bar dataKey="Q5 (más rico)" name={text("Q5 (más rico)")} fill={series.quintilAlto} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodo} unidad="%" extra="n muestral: no disponible en tabulado porcentual" />
      </Card>

      <Card title="Razón Q5/Q1" endpoint="/analisis/brecha-quintil">
        <p style={{ fontSize: 12, color: colors.muted, marginBottom: 12 }}>
          {t("pp_gaps_ratio")}
        </p>
        {chart.filter((d) => d["Razón Q5/Q1"] > 0).map((d) => (
          <div key={d.name} style={{ marginBottom: 12, padding: "10px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: colors.text }}>{d.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: series.quintilAlto }}>{fmt(d["Razón Q5/Q1"], 2)}×</div>
            <div style={{ fontSize: 12, color: colors.muted }}>{text("Brecha")}: {fmt(d.Brecha)} pp</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function BrechaEtnia({ data }) {
  const { t, text } = useTranslation();
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const chart = data.data
    .filter((d) => !d.indicador.toLowerCase().includes("analfab"))
    .map((d) => ({
      name: text(cleanIndicator(d.indicador)),
      Mestizo: d.mestizo,
      Indigena: d.indigena,
      Afroecuatoriano: d.afroecuatoriano,
      Montubio: d.montubio,
    }));
  const periodo = periodFromRows(data.data);

  return (
    <Card title={`Acceso tecnológico por autoidentificación étnica (${periodo})`} endpoint="/analisis/brecha-etnia">
      <ChartNote>{t("pp_gaps_e_note")}</ChartNote>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chart} layout="vertical">
          <CartesianGrid {...gridProps} />
          <XAxis type="number" {...axisProps} domain={[0, 100]} tickFormatter={fmtAxisPct} />
          <YAxis type="category" dataKey="name" {...axisProps} width={170} />
          <Tooltip formatter={(v) => fmtPct(v)} />
          <Legend {...legendProps} />
          <Bar dataKey="Mestizo" name={text("Mestizo")} fill={series.mestizo} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Indigena" name={text("Indígena")} fill={series.indigena} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Afroecuatoriano" name={text("Afroecuatoriano")} fill={series.afroecuatoriano} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Montubio" name={text("Montubio")} fill={series.montubio} radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodo} unidad="%" extra="n muestral: no disponible en tabulado porcentual" />
    </Card>
  );
}

function UsoInternet({ data }) {
  const { t, text } = useTranslation();
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const rows = data.data || [];
  const periodos = [...new Set(rows.map((d) => d.periodo))].sort(
    (a, b) => periodYear(a) - periodYear(b)
  );
  const ultimo = periodos[periodos.length - 1] || "";
  const categorias = [...new Set(rows.map((d) => d.categoria))];

  const distribucion = rows
    .filter((d) => d.periodo === ultimo)
    .sort((a, b) => b.valor - a.valor)
    .map((d) => ({ name: text(cleanLabel(d.categoria)), Participacion: d.valor }));

  const evolucion = periodos.map((p) => {
    const fila = { periodo: p };
    rows.filter((d) => d.periodo === p).forEach((d) => { fila[d.categoria] = d.valor; });
    return fila;
  });

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", maxWidth: 1240, gap: 20 }}>
      <Card title={`Razón principal de uso de internet (${periodLabel(ultimo)})`} endpoint="/tic/uso-internet">
        <ChartNote>{t("pp_gaps_uso_note1")}</ChartNote>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={distribucion} layout="vertical">
            <CartesianGrid {...gridProps} />
            <XAxis type="number" {...axisProps} domain={[0, 100]} tickFormatter={fmtAxisPct} />
            <YAxis type="category" dataKey="name" {...axisProps} width={190} />
            <Tooltip formatter={(v) => fmtPct(v)} />
            <Bar dataKey="Participacion" fill={series.acceso} radius={[0, 4, 4, 0]} name={text("Participación")} />
          </BarChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodLabel(ultimo)} unidad="%" extra="Solo registra la primera opción de uso; no excluye usos secundarios" />
      </Card>

      <Card title="Evolución de la razón principal de uso" endpoint="/tic/uso-internet">
        <ChartNote>{t("pp_gaps_uso_note2")}</ChartNote>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={evolucion}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="periodo" {...axisProps} tickFormatter={periodShort} />
            <YAxis {...axisProps} tickFormatter={fmtAxisPct} />
            <Tooltip formatter={(v) => fmtPct(v)} labelFormatter={periodShort} />
            <Legend {...legendProps} />
            {categorias.map((cat, i) => (
              <Line
                key={cat}
                type="monotone"
                dataKey={cat}
                name={text(cleanLabel(cat))}
                stroke={chartPalette[i % chartPalette.length]}
                strokeWidth={2.25}
                dot={dotShapes[i % dotShapes.length]}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodos.map(periodLabel).join(", ")} unidad="%" />
      </Card>
    </div>
  );
}

function periodYear(periodo) {
  const match = /(\d{2})$/.exec(String(periodo || ""));
  return match ? Number(match[1]) : 0;
}

function periodFromRows(rows) {
  const periods = [...new Set((rows || []).map((row) => row.periodo).filter(Boolean))];
  return periods.length ? periods.map(periodLabel).join(", ") : "según tabulado";
}

function periodFromYears(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin período";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}
