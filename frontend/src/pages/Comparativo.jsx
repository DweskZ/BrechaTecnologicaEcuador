import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, SectionTitle } from "../components/ui";
import { colors, chart } from "../theme";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

export default function Comparativo() {
  const comp = useApi(() => api.comparacionFuentes());

  return (
    <div>
      <PageHeader
        title="Comparativo de Fuentes"
        subtitle="Banco Mundial (internacional) frente al INEC (nacional): dos fuentes que miden los mismos conceptos con metodologías distintas"
      />

      {comp.loading ? <Loading /> : comp.error ? <ErrorMsg message={comp.error} /> : (
        <>
          <SectionTitle hint="Qué mide cada una y cómo">Las dos fuentes de datos</SectionTitle>
          <Card style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 13, color: colors.muted, margin: "0 0 16px", lineHeight: 1.5 }}>
              Ambas fuentes describen Ecuador, pero difieren en granularidad, cobertura temporal y
              metodología de medición. Por eso sus cifras no siempre coinciden.
            </p>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: colors.faint, borderBottom: `2px solid ${colors.border}` }}>
                    <th style={th}>Fuente</th>
                    <th style={th}>Cobertura</th>
                    <th style={th}>Registros</th>
                    <th style={th}>Indicadores</th>
                    <th style={th}>Granularidad</th>
                    <th style={th}>Metodología</th>
                  </tr>
                </thead>
                <tbody>
                  {comp.data.metadatos.map((m) => (
                    <tr key={m.fuente} style={{ borderBottom: `1px solid ${colors.border}` }}>
                      <td style={{ ...td, fontWeight: 700, color: colors.ink }}>{m.fuente}</td>
                      <td style={td}>{m.cobertura}</td>
                      <td style={td}>{m.registros.toLocaleString()}</td>
                      <td style={td}>{m.indicadores}</td>
                      <td style={td}>{m.granularidad}</td>
                      <td style={{ ...td, color: colors.muted }}>{m.metodologia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <SectionTitle hint="Misma realidad, dos mediciones superpuestas">Indicadores en común</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {comp.data.comparaciones.map((c) => (
              <Card key={c.clave} title={`${c.titulo} (${c.unidad})`}>
                <p style={{ fontSize: 12, color: colors.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
                  {c.descripcion}
                </p>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={c.serie}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                    <XAxis dataKey="anio" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="banco_mundial" stroke={chart[0]} strokeWidth={2.5}
                      name="Banco Mundial" dot={{ r: 3 }} connectNulls />
                    <Line type="monotone" dataKey="inec" stroke={chart[2]} strokeWidth={2.5}
                      name="INEC" dot={{ r: 3 }} connectNulls />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const th = { padding: "9px 12px", fontWeight: 700, whiteSpace: "nowrap", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" };
const td = { padding: "11px 12px", verticalAlign: "top", color: "#374151" };
