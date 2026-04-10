import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg } from "../components/ui";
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
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: "#1a1a2e" }}>
        Análisis de Brechas Digitales
      </h1>
      <p style={{ fontSize: 13, color: "#888", margin: "0 0 20px" }}>
        Diferencias en el acceso tecnológico entre grupos poblacionales del Ecuador
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
            fontSize: 13, fontWeight: 500,
            background: tab === t.id ? "#7c83ff" : "#e8e8ee",
            color: tab === t.id ? "#fff" : "#555",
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
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="anio" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="urbana" stroke="#7c83ff" strokeWidth={2} name="Urbana" dot={{ r: 2 }} />
                <Line type="monotone" dataKey="rural" stroke="#ff6b8a" strokeWidth={2} name="Rural" dot={{ r: 2 }} />
                <Line type="monotone" dataKey="brecha" stroke="#f7b955" strokeWidth={2} name="Brecha" strokeDasharray="5 5" dot={{ r: 2 }} />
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
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chart} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" fontSize={11} domain={[0, 100]} />
            <YAxis type="category" dataKey="name" fontSize={10} width={160} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="Q1 (más pobre)" fill="#ff6b8a" radius={[0, 4, 4, 0]} />
            <Bar dataKey="Q5 (más rico)" fill="#7c83ff" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Ratio Q5/Q1">
        <p style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>
          Cuántas veces más acceso tiene el quintil más rico respecto al más pobre
        </p>
        {chart.filter(d => d["Ratio Q5/Q1"] > 0).map((d, i) => (
          <div key={i} style={{ marginBottom: 12, padding: "10px 14px", background: "#f8f8fc", borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: "#555" }}>{d.name}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#7c83ff" }}>{d["Ratio Q5/Q1"]}x</div>
            <div style={{ fontSize: 11, color: "#aaa" }}>Brecha: {d.Brecha} p.p.</div>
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
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chart} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" fontSize={11} domain={[0, 100]} />
          <YAxis type="category" dataKey="name" fontSize={10} width={170} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="Mestizo" fill="#7c83ff" radius={[0, 3, 3, 0]} />
          <Bar dataKey="Indígena" fill="#ff6b8a" radius={[0, 3, 3, 0]} />
          <Bar dataKey="Afroecuatoriano" fill="#36d399" radius={[0, 3, 3, 0]} />
          <Bar dataKey="Montubio" fill="#f7b955" radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
