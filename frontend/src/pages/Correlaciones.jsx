import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg } from "../components/ui";
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ZAxis,
} from "recharts";

const INDICATOR_LABELS = {
  "IT.NET.USER.ZS": "Uso de Internet (%)",
  "IT.CEL.SETS.P2": "Suscripciones móviles (por 100 hab.)",
  "IT.NET.BBND.P2": "Banda ancha fija (por 100 hab.)",
  "NY.GDP.PCAP.CD": "PIB per cápita (USD)",
  "SI.POV.DDAY": "Pobreza < $2.15/día (%)",
  "SE.ADT.LITR.ZS": "Alfabetización adultos (%)",
  "SE.XPD.TOTL.GD.ZS": "Gasto educación (% PIB)",
  "SL.UEM.TOTL.ZS": "Desempleo (%)",
  "SP.URB.TOTL.IN.ZS": "Población urbana (%)",
};

const DEFAULT_PAIRS = [
  { x: "NY.GDP.PCAP.CD", y: "IT.NET.USER.ZS", label: "PIB per cápita vs Uso de Internet" },
  { x: "SI.POV.DDAY", y: "IT.NET.USER.ZS", label: "Pobreza vs Uso de Internet" },
  { x: "SL.UEM.TOTL.ZS", y: "IT.NET.USER.ZS", label: "Desempleo vs Uso de Internet" },
  { x: "SP.URB.TOTL.IN.ZS", y: "IT.NET.USER.ZS", label: "Urbanización vs Uso de Internet" },
];

export default function Correlaciones() {
  const [varX, setVarX] = useState("NY.GDP.PCAP.CD");
  const [varY, setVarY] = useState("IT.NET.USER.ZS");
  const corr = useApi(() => api.correlacion(varX, varY), [varX, varY]);

  const indicators = Object.keys(INDICATOR_LABELS);

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: "#1a1a2e" }}>
        Explorador de Correlaciones
      </h1>
      <p style={{ fontSize: 13, color: "#888", margin: "0 0 20px" }}>
        Relación estadística entre factores socioeconómicos e indicadores tecnológicos (2000-2025)
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {DEFAULT_PAIRS.map((p) => (
          <button key={p.label} onClick={() => { setVarX(p.x); setVarY(p.y); }} style={{
            padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer",
            fontSize: 12, fontWeight: 500,
            background: varX === p.x && varY === p.y ? "#7c83ff" : "#e8e8ee",
            color: varX === p.x && varY === p.y ? "#fff" : "#555",
          }}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <label style={{ fontSize: 13 }}>
          Variable X:{" "}
          <select value={varX} onChange={(e) => setVarX(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13 }}>
            {indicators.map((k) => <option key={k} value={k}>{INDICATOR_LABELS[k]}</option>)}
          </select>
        </label>
        <label style={{ fontSize: 13 }}>
          Variable Y:{" "}
          <select value={varY} onChange={(e) => setVarY(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13 }}>
            {indicators.map((k) => <option key={k} value={k}>{INDICATOR_LABELS[k]}</option>)}
          </select>
        </label>
      </div>

      {corr.loading ? <Loading /> : corr.error ? <ErrorMsg message={corr.error} /> : (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          <Card title={`${INDICATOR_LABELS[varX]} vs ${INDICATOR_LABELS[varY]}`}>
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey={varX} name={INDICATOR_LABELS[varX]} fontSize={11}
                  label={{ value: INDICATOR_LABELS[varX], position: "bottom", offset: -5, fontSize: 11 }} />
                <YAxis dataKey={varY} name={INDICATOR_LABELS[varY]} fontSize={11}
                  label={{ value: INDICATOR_LABELS[varY], angle: -90, position: "insideLeft", offset: 10, fontSize: 11 }} />
                <ZAxis dataKey="anio" range={[40, 200]} name="Año" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }}
                  formatter={(val, name) => [typeof val === "number" ? val.toFixed(2) : val, name]} />
                <Scatter data={corr.data?.datos || []} fill="#7c83ff" fillOpacity={0.7} />
              </ScatterChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Resultado del Análisis">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ padding: 16, background: "#f0f0ff", borderRadius: 10, borderLeft: "4px solid #7c83ff" }}>
                <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", color: "#333" }}>
                  {corr.data?.interpretacion}
                </p>
              </div>

              <StatBox label="Pearson (r)" value={corr.data?.pearson?.r}
                pValue={corr.data?.pearson?.p_value}
                desc="Mide la fuerza de la relación lineal" />
              <StatBox label="Spearman (ρ)" value={corr.data?.spearman?.rho}
                pValue={corr.data?.spearman?.p_value}
                desc="Mide la relación monotónica (no requiere linealidad)" />

              <div style={{ padding: 12, background: "#f8f8f8", borderRadius: 8 }}>
                <p style={{ fontSize: 12, color: "#666", margin: 0 }}>
                  <strong>N =</strong> {corr.data?.n_observaciones} observaciones
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function StatBox({ label, value, pValue, desc }) {
  const sig = pValue < 0.001 ? "***" : pValue < 0.01 ? "**" : pValue < 0.05 ? "*" : "ns";
  return (
    <div style={{ padding: 14, background: "#fafafa", borderRadius: 8 }}>
      <div style={{ fontSize: 12, color: "#888" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#1a1a2e" }}>
        {value?.toFixed(4)} <span style={{ fontSize: 14, color: sig === "ns" ? "#ccc" : "#36d399" }}>{sig}</span>
      </div>
      <div style={{ fontSize: 11, color: "#aaa" }}>p = {pValue?.toFixed(6)} · {desc}</div>
    </div>
  );
}
