import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote } from "../components/ui";
import { ResponsiveContainer } from "../components/ResponsiveContainer";
import { axisProps, gridProps } from "../components/chartUtils";
import { colors, series } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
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
  const { text } = useTranslation();
  const [varX, setVarX] = useState("NY.GDP.PCAP.CD");
  const [varY, setVarY] = useState("IT.NET.USER.ZS");
  const corr = useApi(() => api.correlacion(varX, varY), [varX, varY]);

  const indicators = Object.keys(INDICATOR_LABELS);

  return (
    <div>
      <PageHeader
        title="Explorador de Correlaciones"
        subtitle="Relación estadística entre factores socioeconómicos e indicadores tecnológicos (2000-2025)"
      />

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {DEFAULT_PAIRS.map((p) => (
          <button key={p.label} onClick={() => { setVarX(p.x); setVarY(p.y); }} style={{
            padding: "7px 14px", borderRadius: 6, border: "none", cursor: "pointer",
            fontSize: 12.5, fontWeight: 600,
            background: varX === p.x && varY === p.y ? colors.brand : "var(--ec-control)",
            color: varX === p.x && varY === p.y ? "var(--ec-active-text)" : "var(--ec-control-text)",
          }}>
            {text(p.label)}
          </button>
        ))}
      </div>

      <div className="correlation-controls">
        <label style={{ fontSize: 13 }}>
          {text("Variable X")}:{" "}
          <select value={varX} onChange={(e) => {
            if (e.target.value === varY) setVarY(varX);
            setVarX(e.target.value);
          }}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--ec-border)", fontSize: 13 }}>
            {indicators.map((k) => <option key={k} value={k}>{text(INDICATOR_LABELS[k])}</option>)}
          </select>
        </label>
        <label style={{ fontSize: 13 }}>
          {text("Variable Y")}:{" "}
          <select value={varY} onChange={(e) => {
            if (e.target.value === varX) setVarX(varY);
            setVarY(e.target.value);
          }}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--ec-border)", fontSize: 13 }}>
            {indicators.map((k) => <option key={k} value={k}>{text(INDICATOR_LABELS[k])}</option>)}
          </select>
        </label>
      </div>

      {corr.loading ? <Loading /> : corr.error ? <ErrorMsg message={corr.error} /> : (
        <div className="analysis-two-column refreshable" data-refreshing={corr.refreshing || undefined} aria-busy={corr.refreshing}>
          <Card title={`${text(INDICATOR_LABELS[varX])} vs. ${text(INDICATOR_LABELS[varY])}`} endpoint={`/analisis/correlacion?var_x=${encodeURIComponent(varX)}&var_y=${encodeURIComponent(varY)}`}>
            <ChartNote>
              Cada punto representa un año y su tamaño permite distinguir el período. Una alineación diagonal sugiere asociación entre las variables. El panel derecho resume la fuerza y la significancia estadística. La correlación no establece causalidad y las tendencias comunes en el tiempo pueden influir en la asociación observada.
            </ChartNote>
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey={varX} name={text(INDICATOR_LABELS[varX])} {...axisProps}
                  label={{ value: text(INDICATOR_LABELS[varX]), position: "bottom", offset: -5, fontSize: 13 }} />
                <YAxis dataKey={varY} name={text(INDICATOR_LABELS[varY])} {...axisProps}
                  label={{ value: text(INDICATOR_LABELS[varY]), angle: -90, position: "insideLeft", offset: 10, fontSize: 13 }} />
                <ZAxis dataKey="anio" range={[40, 200]} name={text("Año")} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }}
                  formatter={(val, name) => [typeof val === "number" ? val.toFixed(2) : val, name]} />
                <Scatter data={corr.data?.datos || []} fill={series.ecuador} fillOpacity={0.7} />
              </ScatterChart>
            </ResponsiveContainer>
            <FuenteNote fuente="Banco Mundial, WDI" periodo={periodFromDatos(corr.data?.datos)} unidad="según indicador" extra={`n: ${corr.data?.n_observaciones ?? "N/D"}`} />
          </Card>

          <Card title="Resultado del análisis" endpoint={`/analisis/correlacion?var_x=${encodeURIComponent(varX)}&var_y=${encodeURIComponent(varY)}`}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ padding: "14px 16px", background: colors.brandSoftBg, borderRadius: 10, border: `1px solid ${colors.border}` }}>
                <p style={{ fontSize: 11, fontWeight: 700, margin: "0 0 6px", color: colors.brandStrong, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {text("Interpretación")}
                </p>
                <p style={{ fontSize: 14, fontWeight: 600, margin: 0, color: "var(--ec-text)", lineHeight: 1.5 }}>
                  {text(corr.data?.interpretacion)}
                </p>
              </div>

              <StatBox label="Pearson (r)" value={corr.data?.pearson?.r}
                pValue={corr.data?.pearson?.p_value}
                desc="Mide la fuerza de la relación lineal" />
              <StatBox label="Spearman (ρ)" value={corr.data?.spearman?.rho}
                pValue={corr.data?.spearman?.p_value}
                desc="Mide la relación monotónica (no requiere linealidad)" />

              <div style={{ padding: 12, background: "var(--ec-control)", borderRadius: 8 }}>
                <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: 0 }}>
                  {text(`N = ${corr.data?.n_observaciones} observaciones`)}
                </p>
              </div>
              <p role="note" style={{ fontSize: 12, lineHeight: 1.5, color: "var(--ec-muted)", margin: 0 }}>
                {text("Las asociaciones observadas no demuestran que una variable cause cambios en la otra. La tendencia compartida de las series y los años disponibles también pueden influir en los resultados.")}
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function periodFromDatos(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin periodo";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}

function StatBox({ label, value, pValue, desc }) {
  const { text } = useTranslation();
  const sig = pValue < 0.001 ? "***" : pValue < 0.01 ? "**" : pValue < 0.05 ? "*" : "ns";
  return (
    <div style={{ padding: 14, background: "var(--ec-control)", borderRadius: 8 }}>
      <div style={{ fontSize: 12, color: "var(--ec-muted)" }}>{text(label)}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "var(--ec-ink)" }}>
        {value?.toFixed(4)} <span style={{ fontSize: 15, fontWeight: 700, color: sig === "ns" ? colors.neutral : colors.positive }}>{sig}</span>
      </div>
      <div style={{ fontSize: 12, color: "var(--ec-muted)" }}>p = {pValue?.toFixed(6)} · {text(desc)}</div>
    </div>
  );
}
