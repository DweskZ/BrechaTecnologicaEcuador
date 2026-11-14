import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer, Card, Loading, ErrorMsg, PageHeader, SectionTitle, FuenteNote } from "../components/ui";
import { axisProps, dotShapes, gridProps, legendProps, responsiveTwoCol } from "../components/chartUtils";
import { colors, chart } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { fmt, fmtPct } from "../services/format";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

export default function Comparativo() {
  const { text, formatNumber } = useTranslation();
  const comp = useApi(() => api.comparacionFuentes());

  return (
    <div>
      <PageHeader
        title="Comparativo de fuentes"
        subtitle="Banco Mundial (internacional) frente al INEC (nacional): dos fuentes que miden los mismos conceptos con metodologías distintas"
      />

      {comp.loading ? <Loading /> : comp.error ? <ErrorMsg message={comp.error} /> : (
        <>
          <SectionTitle hint="Qué mide cada una y cómo">Las dos fuentes de datos</SectionTitle>
          <Card style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 13, color: colors.muted, margin: "0 0 16px", lineHeight: 1.5 }}>
              {text("Ambas fuentes describen Ecuador, pero difieren en granularidad, cobertura temporal y metodología de medición. Por eso sus cifras no siempre coinciden.")}
            </p>
            <div tabIndex={0} role="region" aria-label={text("Tabla desplazable: fuentes de datos")} style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: colors.faint, borderBottom: `2px solid ${colors.border}` }}>
                    <th scope="col" style={th}>{text("Fuente")}</th>
                    <th scope="col" style={th}>{text("Cobertura")}</th>
                    <th scope="col" style={th}>{text("Registros")}</th>
                    <th scope="col" style={th}>{text("Indicadores")}</th>
                    <th scope="col" style={th}>{text("Granularidad")}</th>
                    <th scope="col" style={th}>{text("Metodología")}</th>
                  </tr>
                </thead>
                <tbody>
                  {comp.data.metadatos.map((m) => (
                    <tr key={m.fuente} style={{ borderBottom: `1px solid ${colors.border}` }}>
                      <td style={{ ...td, fontWeight: 700, color: colors.ink }}>{text(m.fuente)}</td>
                      <td style={td}>{text(m.cobertura)}</td>
                      <td style={td}>{formatNumber(m.registros)}</td>
                      <td style={td}>{m.indicadores}</td>
                      <td style={td}>{text(m.granularidad)}</td>
                      <td style={{ ...td, color: colors.muted }}>{text(m.metodologia)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <SectionTitle hint="Misma realidad, dos mediciones superpuestas">Indicadores en común</SectionTitle>
          <div style={responsiveTwoCol}>
            {comp.data.comparaciones.map((c) => (
              <Card key={c.clave} title={`${text(c.titulo)} (${text(c.unidad)})`} endpoint="/comparativo/fuentes">
                <p style={{ fontSize: 12, color: colors.muted, margin: "0 0 12px", lineHeight: 1.5 }}>
                  {text(c.descripcion)}
                </p>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={c.serie}>
                    <CartesianGrid {...gridProps} />
                    <XAxis dataKey="anio" {...axisProps} />
                    <YAxis {...axisProps} />
                    <Tooltip formatter={(v) => v == null ? text("Sin dato") : (c.unidad === "%" ? fmtPct(v) : fmt(v))} />
                    <Legend {...legendProps} />
                    <Line type="monotone" dataKey="banco_mundial" stroke={chart[0]} strokeWidth={2.5}
                      name={text("Banco Mundial")} dot={dotShapes[0]} legendType="circle" connectNulls />
                    <Line type="monotone" dataKey="inec" stroke={chart[2]} strokeWidth={2.5}
                      name={text("INEC")} dot={dotShapes[2]} legendType="triangle" connectNulls />
                  </LineChart>
                </ResponsiveContainer>
                <FuenteNote fuente="Banco Mundial WDI e INEC" periodo={periodFromSerie(c.serie)} unidad={c.unidad} />
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const th = { padding: "9px 12px", fontWeight: 700, whiteSpace: "nowrap", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" };
const td = { padding: "11px 12px", verticalAlign: "top", color: "var(--ec-control-text)" };

function periodFromSerie(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin período";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}
