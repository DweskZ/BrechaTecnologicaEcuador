import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, ChartNote } from "../components/ui";
import { colors, chart as C } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line,
} from "recharts";

export default function Brechas() {
  const [tab, setTab] = useState("urbano-rural");
  const brecha = useApi(() => api.brechaUrbanoRural());
  const quintil = useApi(() => api.brechaQuintil());
  const etnia = useApi(() => api.brechaEtnia());

  const tabs = [
    { id: "urbano-rural", label: "Urbano vs Rural" },
    { id: "quintil", label: "Por Quintil de Ingreso" },
    { id: "etnia", label: "Por Etnia" },
  ];

  return (
    <div>
      <PageHeader
        title="Análisis de Brechas Digitales"
        subtitle="Diferencias en el acceso tecnológico entre grupos poblacionales del Ecuador"
      />

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "9px 18px", borderRadius: 8, border: "none", cursor: "pointer",
            fontSize: 13.5, fontWeight: 600,
            background: tab === t.id ? colors.brand : "#e7e9f2",
            color: tab === t.id ? "#fff" : "#374151",
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "urbano-rural" && <BrechaUrbanoRural data={brecha} />}
      {tab === "quintil" && <BrechaQuintil data={quintil} />}
      {tab === "etnia" && <BrechaEtnia data={etnia} />}
    </div>
  );
}

function BrechaUrbanoRural({ data }) {
  if (data.loading) return <Loading />;
  if (data.error) return <ErrorMsg message={data.error} />;

  const indicadores = [...new Set(data.data.map((d) => d.indicador))];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {indicadores.map((ind) => {
        const series = data.data
          .filter((d) => d.indicador === ind)
          .sort((a, b) => a.anio - b.anio);
        const label = ind.replace(/ \(.*/, "").trim();
        return (
          <Card key={ind} title={label}>
            <ChartNote>
              Compara el indicador en el área urbana y rural; la línea punteada (brecha) es la diferencia entre ambas: cuanto más alta, mayor la desigualdad territorial.
            </ChartNote>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="urbana" stroke={C[0]} strokeWidth={2} name="Urbana" dot={{ r: 2 }} />
                <Line type="monotone" dataKey="rural" stroke={C[1]} strokeWidth={2} name="Rural" dot={{ r: 2 }} />
                <Line type="monotone" dataKey="brecha" stroke={C[3]} strokeWidth={2} name="Brecha" strokeDasharray="5 5" dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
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
    name: d.indicador.replace(/ \(.*/, "").replace(/[a-c]$/, "").trim(),
    "Q1 (más pobre)": d.quintil_1,
    "Q5 (más rico)": d.quintil_5,
    "Brecha": d.brecha_absoluta,
    "Ratio Q5/Q1": d.ratio_q5_q1,
  }));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <Card title="Acceso tecnológico por quintil de ingreso (jul-2025)">
        <ChartNote>
          Cada barra contrasta el 20% de hogares más pobres (Q1) con el 20% más rico (Q5); a mayor distancia entre ambas barras, mayor la brecha por nivel de ingreso.
        </ChartNote>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chart} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
            <XAxis type="number" fontSize={12} domain={[0, 100]} />
            <YAxis type="category" dataKey="name" fontSize={12} width={160} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Q1 (más pobre)" fill={C[1]} radius={[0, 4, 4, 0]} />
            <Bar dataKey="Q5 (más rico)" fill={C[0]} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Ratio Q5/Q1">
        <p style={{ fontSize: 12, color: colors.muted, marginBottom: 12 }}>
          Cuántas veces más acceso tiene el quintil más rico respecto al más pobre
        </p>
        {chart.filter(d => d["Ratio Q5/Q1"] > 0).map((d, i) => (
          <div key={i} style={{ marginBottom: 12, padding: "10px 14px", background: "#f8f8fc", borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: "#374151" }}>{d.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C[0] }}>{d["Ratio Q5/Q1"]}x</div>
            <div style={{ fontSize: 11, color: "#6b7280" }}>Brecha: {d.Brecha} p.p.</div>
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
      name: d.indicador.replace(/ \(.*/, "").replace(/[a-c]$/, "").trim(),
      Mestizo: d.mestizo,
      Indígena: d.indigena,
      Afroecuatoriano: d.afroecuatoriano,
      Montubio: d.montubio,
    }));

  return (
    <Card title="Acceso tecnológico por autoidentificación étnica (jul-2025)">
      <ChartNote>
        Acceso a cada tecnología según la autoidentificación étnica del hogar; permite ver qué grupos quedan rezagados frente al promedio.
      </ChartNote>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chart} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
          <XAxis type="number" fontSize={12} domain={[0, 100]} />
          <YAxis type="category" dataKey="name" fontSize={12} width={170} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Mestizo" fill={C[0]} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Indígena" fill={C[1]} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Afroecuatoriano" fill={C[2]} radius={[0, 3, 3, 0]} />
          <Bar dataKey="Montubio" fill={C[3]} radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
