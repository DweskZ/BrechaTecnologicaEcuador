import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer,
  Card, KpiCard, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote, FuenteNote, SegmentedControl,
} from "../components/ui";
import { axisProps, gridProps } from "../components/chartUtils";
import { aboveAverageScale, belowAverageScale, colors } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ReferenceLine,
} from "recharts";
import EcuadorMap from "../components/EcuadorMap";
import { useTranslation } from "../i18n/useTranslation";

function scaleColor(value, min, max, pivot) {
  if (max === min) return aboveAverageScale[2];

  if (value >= pivot) {
    const upperDenominator = Math.max(max - pivot, 1);
    const t = (value - pivot) / upperDenominator;
    const index = Math.min(aboveAverageScale.length - 1, Math.max(0, Math.floor(t * aboveAverageScale.length)));
    return aboveAverageScale[index];
  }

  const lowerDenominator = Math.max(pivot - min, 1);
  const t = (pivot - value) / lowerDenominator;
  const index = Math.min(belowAverageScale.length - 1, Math.max(0, Math.floor(t * belowAverageScale.length)));
  return belowAverageScale[index];
}

export default function Provincias() {
  const [anio, setAnio] = useState(null);
  const { data, loading, error } = useApi(() => api.brechaProvincia(anio), [anio]);

  return (
    <div>
      <PageHeader
        title="Brecha digital por provincia"
        subtitle="Acceso a internet en el hogar por provincia, re-agregado desde microdatos ENEMDU-TIC con factor de expansion."
      />
      {loading && <Loading />}
      {error && <ErrorMsg message={error} />}
      {data && !loading && !error && <Contenido data={data} setAnio={setAnio} />}
    </div>
  );
}

function Contenido({ data, setAnio }) {
  const { text } = useTranslation();
  const { provincias, resumen, nacional, anios_disponibles, anio: anioActual, indicador } = data;
  const valores = provincias.map((p) => p.total);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const chartData = provincias.map((p) => ({ name: text(p.provincia), valor: p.total }));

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
          value={anioActual}
          onChange={setAnio}
          ariaLabel={text("Año de la encuesta")}
        />
        <p style={{ fontSize: 12, color: colors.muted, margin: "8px 0 0", lineHeight: 1.5 }}>
          {text("Corte anual de la ENEMDU-TIC (INEC). Indicador:")} {text(indicador ? indicador.toLowerCase() : "hogares con acceso a internet")}.
        </p>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <KpiCard title="Promedio nacional" value={nacional} unit="%" subtitle={`Hogares con internet, ${anioActual}`} />
        <KpiCard title="Mayor acceso" value={resumen.valor_mayor} unit="%" subtitle={resumen.provincia_mayor_acceso} color={colors.positive} />
        <KpiCard title="Menor acceso" value={resumen.valor_menor} unit="%" subtitle={resumen.provincia_menor_acceso} color={colors.danger} />
        <KpiCard title="Brecha territorial" value={resumen.brecha_territorial_pp} unit="pp" subtitle="Entre la mejor y la peor provincia" color={colors.danger} />
      </div>

      <SectionTitle hint={`${provincias.length} provincias, ${anioActual}`}>
        Mapa del acceso a internet en el hogar
      </SectionTitle>
      <Card style={{ marginBottom: 24 }}>
        <ChartNote>
          Intensidad azul proporcional al porcentaje de hogares con internet: más oscuro, mayor acceso.
          La escala de un solo tono sobrevive daltonismo e impresión en blanco y negro.
        </ChartNote>
        <MapaAcceso provincias={provincias} min={min} max={max} nacional={nacional} anio={anioActual} />
        <FuenteNote fuente="INEC, ENEMDU-TIC microdatos ponderados" periodo={String(anioActual)} unidad="%" />
      </Card>

      <SectionTitle hint={`${provincias.length} provincias, ${anioActual}`}>
        Ranking de acceso a internet en el hogar
      </SectionTitle>
      <Card style={{ marginBottom: 24 }}>
        <ChartNote>
          Provincias ordenadas de mayor a menor. Los tonos frios muestran provincias por encima del promedio nacional y los tonos calidos, por debajo; la linea vertical marca ese promedio.
        </ChartNote>
        <ResponsiveContainer width="100%" height={Math.max(420, provincias.length * 22)}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid {...gridProps} horizontal={false} />
            <XAxis type="number" domain={[0, 100]} {...axisProps} unit="%" />
            <YAxis type="category" dataKey="name" {...axisProps} width={185} />
            <Tooltip formatter={(v) => [`${v}%`, text("Hogares con internet")]} />
            <ReferenceLine x={nacional} stroke={colors.ink} strokeDasharray="4 4"
              label={{ value: `${text("Nacional")} ${nacional}%`, position: "top", fontSize: 12, fill: colors.ink }} />
              <Bar dataKey="valor" radius={[0, 4, 4, 0]} isAnimationActive={false}>
              {chartData.map((d) => (
                <Cell key={d.name} fill={scaleColor(d.valor, min, max, nacional)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <FuenteNote fuente="INEC, ENEMDU-TIC microdatos ponderados" periodo={String(anioActual)} unidad="%" extra={`n provincias: ${provincias.length}`} />
      </Card>

      <SectionTitle>Detalle por provincia y area</SectionTitle>
      <Card>
        <TablaProvincias provincias={provincias} min={min} max={max} nacional={nacional} />
      </Card>
    </div>
  );
}

function MapaAcceso({ provincias, min, max, nacional, anio }) {
  const { text } = useTranslation();
  const valueByCode = {};
  provincias.forEach((p) => {
    valueByCode[String(p.provincia_codigo).padStart(2, "0")] = p;
  });
  const leyenda = [...belowAverageScale].reverse().concat(aboveAverageScale);
  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <EcuadorMap
        valueByCode={valueByCode}
        colorFor={(p) => scaleColor(p.total, min, max, nacional)}
        labelFor={(nombre, p) => p
          ? `${nombre} — ${p.total}% ${text("de hogares con internet")} (${anio})${p.brecha_urbano_rural != null ? ` · ${text("brecha U-R")} ${p.brecha_urbano_rural} pp` : ""}`
          : `${nombre} — ${text("sin datos")}`}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10, justifyContent: "center" }}>
        <span style={{ fontSize: 12, color: colors.muted, marginRight: 4 }}>{min}%</span>
        {leyenda.map((c, i) => (
          <span key={`${c}-${i}`} style={{ width: 24, height: 12, background: c, display: "inline-block", borderRadius: 2 }} />
        ))}
        <span style={{ fontSize: 12, color: colors.muted, marginLeft: 4 }}>{max}%</span>
      </div>
      <p style={{ fontSize: 11, color: colors.muted, textAlign: "center", margin: "6px 0 0" }}>
        {text("Tonos cálidos: por debajo del promedio nacional")} ({nacional}%) · {text("tonos fríos: por encima.")}
      </p>
    </div>
  );
}

function TablaProvincias({ provincias, min, max, nacional }) {
  const { text } = useTranslation();
  const th = {
    textAlign: "left", padding: "10px 12px", fontSize: 12, fontWeight: 700,
    color: colors.faint, textTransform: "uppercase", letterSpacing: "0.04em",
    borderBottom: `2px solid ${colors.border}`,
  };
  const td = { padding: "9px 12px", fontSize: 13.5, color: colors.text, borderBottom: `1px solid ${colors.border}` };
  const num = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" };

  return (
    <div tabIndex={0} role="region" aria-label={text("Tabla desplazable")} style={{ overflowX: "auto" }}>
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
            <tr key={p.provincia_codigo}>
              <td style={{ ...td, color: colors.faint }}>{i + 1}</td>
              <td style={{ ...td, fontWeight: 600 }}>
                <span style={{
                  display: "inline-block", width: 10, height: 10, borderRadius: 3, marginRight: 8,
                  background: scaleColor(p.total, min, max, nacional),
                }} />
                {text(p.provincia)}
              </td>
              <td style={{ ...num, fontWeight: 700, color: colors.ink }}>{p.total}%</td>
              <td style={num}>{p.urbana ?? "-"}{p.urbana != null ? "%" : ""}</td>
              <td style={num}>{p.rural ?? "-"}{p.rural != null ? "%" : ""}</td>
              <td style={{ ...num, color: p.brecha_urbano_rural > 20 ? colors.danger : colors.muted, fontWeight: 600 }}>
                {p.brecha_urbano_rural != null ? `${p.brecha_urbano_rural} pp` : "-"}
              </td>
              <td style={num}>{p.n_muestra ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
