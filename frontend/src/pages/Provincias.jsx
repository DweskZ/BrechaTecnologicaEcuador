import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, KpiCard, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote } from "../components/ui";
import { colors } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from "recharts";

// Escala de color por intensidad de acceso (rojo → ámbar → verde).
function scaleColor(value, min, max) {
  if (max === min) return "#6b73ff";
  const t = (value - min) / (max - min);
  const stops = [
    [192, 41, 74],   // rojo (menor acceso)
    [245, 158, 11],  // ámbar
    [16, 185, 129],  // verde (mayor acceso)
  ];
  const seg = t < 0.5 ? 0 : 1;
  const localT = t < 0.5 ? t / 0.5 : (t - 0.5) / 0.5;
  const [a, b] = [stops[seg], stops[seg + 1]];
  const mix = (i) => Math.round(a[i] + (b[i] - a[i]) * localT);
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`;
}

export default function Provincias() {
  const [anio, setAnio] = useState(null);
  const { data, loading, error } = useApi(() => api.brechaProvincia(anio), [anio]);

  return (
    <div>
      <PageHeader
        title="Brecha Digital por Provincia"
        subtitle="Acceso a internet en el hogar por provincia, re-agregado desde los microdatos ENEMDU-TIC con factor de expansión y validado contra las cifras oficiales nacionales del INEC."
      />
      {loading && <Loading />}
      {error && <ErrorMsg message={error} />}
      {data && !loading && !error && <Contenido data={data} anio={anio} setAnio={setAnio} />}
    </div>
  );
}

function Contenido({ data, anio, setAnio }) {
  const { provincias, resumen, nacional, anios_disponibles, anio: anioActual, indicador } = data;
  const valores = provincias.map((p) => p.total);
  const min = Math.min(...valores);
  const max = Math.max(...valores);

  const chartData = provincias.map((p) => ({
    name: p.provincia,
    valor: p.total,
  }));

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <p style={{
          fontSize: 12, fontWeight: 700, color: colors.faint, margin: "0 0 8px",
          textTransform: "uppercase", letterSpacing: "0.04em",
        }}>
          Año de la encuesta
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {anios_disponibles.map((y) => (
            <button
              key={y}
              onClick={() => setAnio(y)}
              style={{
                padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer",
                fontSize: 13.5, fontWeight: 600,
                background: y === anioActual ? colors.brand : "#e7e9f2",
                color: y === anioActual ? "#fff" : "#374151",
              }}
            >
              {y}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 12, color: colors.muted, margin: "8px 0 0", lineHeight: 1.5 }}>
          Corte anual de la ENEMDU-TIC (INEC) · Indicador: {indicador ? indicador.toLowerCase() : "hogares con acceso a internet"}.
        </p>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <KpiCard title="Promedio nacional" value={nacional} unit="%" subtitle={`Hogares con internet · ${anioActual}`} />
        <KpiCard
          title="Mayor acceso"
          value={resumen.valor_mayor}
          unit="%"
          subtitle={resumen.provincia_mayor_acceso}
          color={colors.positive}
        />
        <KpiCard
          title="Menor acceso"
          value={resumen.valor_menor}
          unit="%"
          subtitle={resumen.provincia_menor_acceso}
          color={colors.danger}
        />
        <KpiCard
          title="Brecha territorial"
          value={resumen.brecha_territorial_pp}
          unit="pp"
          subtitle="Entre la mejor y la peor provincia"
          color="#f59e0b"
        />
      </div>

      <SectionTitle hint={`${provincias.length} provincias · ${anioActual}`}>
        Ranking de acceso a internet en el hogar
      </SectionTitle>
      <Card style={{ marginBottom: 24 }}>
        <ChartNote>
          Hogares con internet por provincia, ordenadas de mayor a menor; el color va de rojo (menor acceso) a verde (mayor) y la línea vertical marca el promedio nacional para ver quién está por encima o por debajo.
        </ChartNote>
        <ResponsiveContainer width="100%" height={Math.max(420, provincias.length * 22)}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} fontSize={12} unit="%" />
            <YAxis type="category" dataKey="name" fontSize={11} width={185} />
            <Tooltip formatter={(v) => [`${v}%`, "Hogares con internet"]} />
            <ReferenceLine x={nacional} stroke={colors.ink} strokeDasharray="4 4"
              label={{ value: `Nacional ${nacional}%`, position: "top", fontSize: 11, fill: colors.ink }} />
            <Bar dataKey="valor" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              {chartData.map((d, i) => (
                <Cell key={i} fill={scaleColor(d.valor, min, max)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <SectionTitle>Detalle por provincia y área</SectionTitle>
      <Card>
        <TablaProvincias provincias={provincias} min={min} max={max} />
      </Card>
    </div>
  );
}

function TablaProvincias({ provincias, min, max }) {
  const th = {
    textAlign: "left", padding: "10px 12px", fontSize: 12, fontWeight: 700,
    color: colors.faint, textTransform: "uppercase", letterSpacing: "0.04em",
    borderBottom: `2px solid ${colors.border}`,
  };
  const td = { padding: "9px 12px", fontSize: 13.5, color: colors.text, borderBottom: `1px solid ${colors.border}` };
  const num = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" };

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>#</th>
            <th style={th}>Provincia</th>
            <th style={{ ...th, textAlign: "right" }}>Total</th>
            <th style={{ ...th, textAlign: "right" }}>Urbana</th>
            <th style={{ ...th, textAlign: "right" }}>Rural</th>
            <th style={{ ...th, textAlign: "right" }}>Brecha U-R</th>
          </tr>
        </thead>
        <tbody>
          {provincias.map((p, i) => (
            <tr key={p.provincia_codigo}>
              <td style={{ ...td, color: colors.faint }}>{i + 1}</td>
              <td style={{ ...td, fontWeight: 600 }}>
                <span style={{
                  display: "inline-block", width: 10, height: 10, borderRadius: 3, marginRight: 8,
                  background: scaleColor(p.total, min, max),
                }} />
                {p.provincia}
              </td>
              <td style={{ ...num, fontWeight: 700, color: colors.ink }}>{p.total}%</td>
              <td style={num}>{p.urbana ?? "—"}{p.urbana != null ? "%" : ""}</td>
              <td style={num}>{p.rural ?? "—"}{p.rural != null ? "%" : ""}</td>
              <td style={{ ...num, color: p.brecha_urbano_rural > 20 ? colors.danger : colors.muted, fontWeight: 600 }}>
                {p.brecha_urbano_rural != null ? `${p.brecha_urbano_rural} pp` : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
