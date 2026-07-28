import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import {
  Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote, SegmentedControl,
} from "../components/ui";
import { axisProps, dotShapes, gridProps, legendProps } from "../components/chartUtils";
import { colors, series, chart as chartPalette } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line,
} from "recharts";

export default function Brechas() {
  const [tab, setTab] = useState("urbano-rural");
  const brecha = useApi(() => api.brechaUrbanoRural());
  const quintil = useApi(() => api.brechaQuintil());
  const etnia = useApi(() => api.brechaEtnia());
  const usoInternet = useApi(() => api.ticUsoInternet());

  const tabs = [
    { id: "urbano-rural", label: "Urbano vs Rural" },
    { id: "quintil", label: "Por quintil de ingreso" },
    { id: "etnia", label: "Por etnia" },
    { id: "uso", label: "Uso de internet" },
  ];

  return (
    <div>
      <PageHeader
        title="Analisis de brechas digitales"
        subtitle="Diferencias en el acceso tecnologico entre grupos poblacionales del Ecuador"
      />

      <div style={{ marginBottom: 20 }}>
        <SegmentedControl items={tabs} value={tab} onChange={setTab} ariaLabel="Tipo de brecha" />
      </div>

      {tab === "urbano-rural" && <BrechaUrbanoRural data={brecha} />}
      {tab === "quintil" && <BrechaQuintil data={quintil} />}
      {tab === "etnia" && <BrechaEtnia data={etnia} />}
      {tab === "uso" && <UsoInternet data={usoInternet} />}
    </div>
  );
}

function BrechaUrbanoRural({ data }) {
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
          <Card key={ind} title={label}>
            <ChartNote>
              Compara el indicador en area urbana y rural; la linea punteada muestra la brecha en puntos porcentuales.
            </ChartNote>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} unit="%" />
                <Tooltip formatter={(v, n) => [`${v}${n === "Brecha" ? " pp" : "%"}`, n]} />
                <Legend {...legendProps} />
                <Line type="monotone" dataKey="urbana" stroke={series.urbano} strokeWidth={2.25} name="Urbana" dot={dotShapes[0]} legendType="circle" />
                <Line type="monotone" dataKey="rural" stroke={series.rural} strokeWidth={2.25} name="Rural" dot={dotShapes[1]} legendType="square" />
                <Line type="monotone" dataKey="brecha" stroke={series.brecha} strokeWidth={2.25} name="Brecha" strokeDasharray="5 5" dot={dotShapes[2]} legendType="triangle" />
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
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const chart = data.data.map((d) => ({
    name: cleanIndicator(d.indicador),
    "Q1 (mas pobre)": d.quintil_1,
    "Q5 (mas rico)": d.quintil_5,
    Brecha: d.brecha_absoluta,
    "Ratio Q5/Q1": d.ratio_q5_q1,
  }));
  const periodo = periodFromRows(data.data);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
      <Card title={`Acceso tecnologico por quintil de ingreso (${periodo})`}>
        <ChartNote>
          Cada barra contrasta el 20% de hogares mas pobres (Q1) con el 20% mas rico (Q5).
        </ChartNote>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chart} layout="vertical">
            <CartesianGrid {...gridProps} />
            <XAxis type="number" {...axisProps} domain={[0, 100]} unit="%" />
            <YAxis type="category" dataKey="name" {...axisProps} width={160} />
            <Tooltip formatter={(v) => `${v}%`} />
            <Legend {...legendProps} />
            <Bar dataKey="Q1 (mas pobre)" fill={series.quintilBajo} radius={[0, 4, 4, 0]} />
            <Bar dataKey="Q5 (mas rico)" fill={series.quintilAlto} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodo} unidad="%" extra="n muestral: no disponible en tabulado porcentual" />
      </Card>

      <Card title="Ratio Q5/Q1">
        <p style={{ fontSize: 12, color: colors.muted, marginBottom: 12 }}>
          Cuantas veces mas acceso tiene el quintil mas rico respecto al mas pobre.
        </p>
        {chart.filter((d) => d["Ratio Q5/Q1"] > 0).map((d) => (
          <div key={d.name} style={{ marginBottom: 12, padding: "10px 14px", background: "#f8f8fc", borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: colors.text }}>{d.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: series.quintilAlto }}>{d["Ratio Q5/Q1"]}x</div>
            <div style={{ fontSize: 12, color: colors.muted }}>Brecha: {d.Brecha} pp</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function BrechaEtnia({ data }) {
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const chart = data.data
    .filter((d) => !d.indicador.toLowerCase().includes("analfab"))
    .map((d) => ({
      name: cleanIndicator(d.indicador),
      Mestizo: d.mestizo,
      Indigena: d.indigena,
      Afroecuatoriano: d.afroecuatoriano,
      Montubio: d.montubio,
    }));
  const periodo = periodFromRows(data.data);

  return (
    <Card title={`Acceso tecnologico por autoidentificacion etnica (${periodo})`}>
      <ChartNote>
        Acceso a cada tecnologia segun autoidentificacion etnica del hogar; permite ver que grupos quedan rezagados frente al promedio.
      </ChartNote>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chart} layout="vertical">
          <CartesianGrid {...gridProps} />
          <XAxis type="number" {...axisProps} domain={[0, 100]} unit="%" />
          <YAxis type="category" dataKey="name" {...axisProps} width={170} />
          <Tooltip formatter={(v) => `${v}%`} />
          <Legend {...legendProps} />
          <Bar dataKey="Mestizo" fill={series.mestizo} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Indigena" fill={series.indigena} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Afroecuatoriano" fill={series.afroecuatoriano} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Montubio" fill={series.montubio} radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodo} unidad="%" extra="n muestral: no disponible en tabulado porcentual" />
    </Card>
  );
}

function UsoInternet({ data }) {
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
    .map((d) => ({ name: d.categoria, Participacion: d.valor }));

  const evolucion = periodos.map((p) => {
    const fila = { periodo: p };
    rows.filter((d) => d.periodo === p).forEach((d) => { fila[d.categoria] = d.valor; });
    return fila;
  });

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", maxWidth: 1240, gap: 20 }}>
      <Card title={`Razon principal de uso de internet (${ultimo})`}>
        <ChartNote>
          Distribucion porcentual de la primera opcion de uso declarada por la poblacion de 5
          anios y mas que utilizo internet. Aproxima la dimension de aprovechamiento (segundo
          nivel de la brecha digital).
        </ChartNote>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={distribucion} layout="vertical">
            <CartesianGrid {...gridProps} />
            <XAxis type="number" {...axisProps} domain={[0, 100]} unit="%" />
            <YAxis type="category" dataKey="name" {...axisProps} width={190} />
            <Tooltip formatter={(v) => `${v}%`} />
            <Bar dataKey="Participacion" fill={series.acceso} radius={[0, 4, 4, 0]} name="Participacion" />
          </BarChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={ultimo} unidad="%" extra="Solo registra la primera opcion de uso; no excluye usos secundarios" />
      </Card>

      <Card title="Evolucion de la razon principal de uso">
        <ChartNote>
          Cambio en la participacion de cada uso entre los periodos disponibles; educacion cayo
          tras la pandemia mientras el entretenimiento crecio.
        </ChartNote>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={evolucion}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="periodo" {...axisProps} />
            <YAxis {...axisProps} unit="%" />
            <Tooltip formatter={(v) => `${v}%`} />
            <Legend {...legendProps} />
            {categorias.map((cat, i) => (
              <Line
                key={cat}
                type="monotone"
                dataKey={cat}
                stroke={chartPalette[i % chartPalette.length]}
                strokeWidth={2.25}
                dot={dotShapes[i % dotShapes.length]}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodos.join(", ")} unidad="%" />
      </Card>
    </div>
  );
}

function periodYear(periodo) {
  const match = /(\d{2})$/.exec(String(periodo || ""));
  return match ? Number(match[1]) : 0;
}

function cleanIndicator(value) {
  return String(value || "").replace(/ \(.*/, "").replace(/[a-c]$/, "").trim();
}

function periodFromRows(rows) {
  const periods = [...new Set((rows || []).map((row) => row.periodo).filter(Boolean))];
  return periods.length ? periods.join(", ") : "segun tabulado";
}

function periodFromYears(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin periodo";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}
