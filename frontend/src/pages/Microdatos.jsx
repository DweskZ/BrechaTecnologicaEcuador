import { useMemo, useState } from "react";
import { api } from "../services/api";
import { useApi } from "../services/useApi";
import { Card, ChartNote, ErrorMsg, KpiCard, Loading, PageHeader, SectionTitle } from "../components/ui";
import { chart, colors, font } from "../theme";
import {
  BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const sourceOptions = [
  { id: "tic", label: "TIC" },
  { id: "empleo", label: "Empleo" },
];

const dimensionOptions = ["total", "area", "provincia", "sexo", "edad_grupo", "area_sexo", "area_edad"];

export default function Microdatos() {
  const [source, setSource] = useState("tic");
  const [anio, setAnio] = useState("2025");
  const [dimension, setDimension] = useState("area");
  const [variable, setVariable] = useState("");

  const resumen = useApi(() => api.microdatosResumen());
  const catalogo = useApi(() => api.microdatosCatalogo());
  const resumenData = resumen.data ?? {};
  const catalogoData = useMemo(() => catalogo.data ?? {}, [catalogo.data]);

  const availableYears = useMemo(() => {
    const data = catalogoData[source]?.anios ?? [];
    return data.slice().sort((a, b) => b - a);
  }, [catalogoData, source]);

  const availableVariables = useMemo(() => {
    const data = catalogoData[source]?.variables ?? [];
    return data.slice().sort();
  }, [catalogoData, source]);

  const selectedVariable = variable || availableVariables[0] || "";
  const selectedYear = anio || String(availableYears[0] ?? "");

  const query = compactParams({
    anio: selectedYear,
    dimension,
    variable: selectedVariable,
    limit: 300,
  });

  const microdata = useApi(
    () => source === "tic" ? api.microdatosTic(query) : api.microdatosEmpleo(query),
    [source, selectedYear, dimension, selectedVariable],
  );

  const inventario = useApi(() => api.microdatosInventario({ limit: 80 }));

  const chartData = useMemo(() => buildChartData(microdata.data, dimension), [microdata.data, dimension]);

  return (
    <div>
      <PageHeader
        title="Microdatos INEC"
        subtitle="Capa analítica ponderada desde bases persona y hogar, conectada al backend sin reemplazar los tabulados oficiales"
      />

      {resumen.loading ? <Loading /> : resumen.error ? <ErrorMsg message={resumen.error} /> : (
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 24 }}>
          <KpiCard title="Archivos inventariados" value={formatNumber(resumenData.inventario?.registros)} subtitle="Bases persona/hogar" color={chart[4]} />
          <KpiCard title="Agregados TIC" value={formatNumber(resumenData.tic?.registros)} subtitle={`${formatNumber(resumenData.tic?.variables)} variables`} color={chart[0]} />
          <KpiCard title="Agregados empleo" value={formatNumber(resumenData.empleo?.registros)} subtitle={`${formatNumber(resumenData.empleo?.variables)} variables`} color={chart[2]} />
        </div>
      )}

      <SectionTitle hint="Filtros enviados directamente a /api/microdatos">Explorador</SectionTitle>
      <Card style={{ marginBottom: 20 }}>
        <div style={controlsGrid}>
          <Control label="Fuente">
            <div style={{ display: "flex", gap: 8 }}>
              {sourceOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSource(item.id);
                    setVariable("");
                    setAnio(item.id === "tic" ? "2025" : "2026");
                  }}
                  style={segmentedButton(source === item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </Control>

          <Control label="Año">
            <select value={selectedYear} onChange={(event) => setAnio(event.target.value)} style={selectStyle}>
              {availableYears.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </Control>

          <Control label="Dimensión">
            <select value={dimension} onChange={(event) => setDimension(event.target.value)} style={selectStyle}>
              {dimensionOptions.map((item) => <option key={item} value={item}>{labelFor(item)}</option>)}
            </select>
          </Control>

          <Control label="Variable">
            <select value={selectedVariable} onChange={(event) => setVariable(event.target.value)} style={selectStyle}>
              {availableVariables.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </Control>
        </div>
      </Card>

      {catalogo.loading || microdata.loading ? <Loading /> : catalogo.error || microdata.error ? (
        <ErrorMsg message={catalogo.error || microdata.error} />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.15fr) minmax(360px, 0.85fr)", gap: 20 }}>
          <Card title="Valores ponderados">
            <ChartNote>
              Valores ponderados con factor de expansión para la variable y dimensión seleccionadas, ordenados de mayor a menor; refleja el cálculo directo sobre los microdatos.
            </ChartNote>
            <ResponsiveContainer width="100%" height={360}>
              <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis type="number" fontSize={12} />
                <YAxis type="category" dataKey="name" fontSize={12} width={170} />
                <Tooltip formatter={(value) => [`${Number(value).toFixed(2)}%`, "Valor"]} />
                <Bar dataKey="valor" fill={source === "tic" ? chart[0] : chart[2]} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Muestra filtrada">
            <div style={{ maxHeight: 360, overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: `2px solid ${colors.border}`, color: colors.faint, textAlign: "left" }}>
                    <th style={th}>Indicador</th>
                    <th style={th}>Categoría</th>
                    <th style={th}>Corte</th>
                    <th style={th}>Valor</th>
                    <th style={th}>n</th>
                  </tr>
                </thead>
                <tbody>
                {asRows(microdata.data).slice(0, 80).map((row) => (
                    <tr key={`${row.fuente_archivo}-${row.variable}-${row.dimension}-${row.categoria}-${row.area}-${row.sexo}-${row.edad_grupo}`} style={{ borderBottom: `1px solid ${colors.border}` }}>
                      <td style={td}>{shortText(row.indicador, 34)}</td>
                      <td style={td}>{row.categoria}</td>
                      <td style={td}>{rowLabel(row, row.dimension)}</td>
                      <td style={{ ...td, fontWeight: 700, color: colors.ink }}>{formatPercent(row.valor)}</td>
                      <td style={td}>{formatNumber(row.n_muestra)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      <SectionTitle hint="Archivos crudos que alimentan la capa micro">Inventario</SectionTitle>
      {inventario.loading ? <Loading /> : inventario.error ? <ErrorMsg message={inventario.error} /> : (
        <Card>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${colors.border}`, color: colors.faint, textAlign: "left" }}>
                  <th style={th}>Tipo</th>
                  <th style={th}>Período</th>
                  <th style={th}>Filas</th>
                  <th style={th}>Factor</th>
                  <th style={th}>Variables</th>
                  <th style={th}>Archivo</th>
                </tr>
              </thead>
              <tbody>
                {asRows(inventario.data).map((row) => (
                  <tr key={row.archivo} style={{ borderBottom: `1px solid ${colors.border}` }}>
                    <td style={td}>{row.tipo}</td>
                    <td style={td}>{row.periodo}</td>
                    <td style={td}>{formatNumber(row.filas)}</td>
                    <td style={td}>{row.factor_col || "sin factor"}</td>
                    <td style={td}>{row.variables_utiles_count}</td>
                    <td style={{ ...td, color: colors.muted }}>{shortText(row.archivo, 76)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

function Control({ label, children }) {
  return (
    <label style={{ display: "grid", gap: 7 }}>
      <span style={{ fontSize: font.caption, color: colors.faint, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {label}
      </span>
      {children}
    </label>
  );
}

function compactParams(params) {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== "" && value !== null && value !== undefined));
}

function asRows(value) {
  return Array.isArray(value) ? value : [];
}

function buildChartData(rows, dimension) {
  return asRows(rows)
    .slice(0, 60)
    .map((row) => ({ name: rowLabel(row, dimension), valor: Number(row.valor) }))
    .filter((row) => Number.isFinite(row.valor))
    .sort((a, b) => b.valor - a.valor)
    .slice(0, 16);
}

function formatNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toLocaleString() : "0";
}

function formatPercent(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${number.toFixed(2)}%` : "Sin dato";
}

function rowLabel(row, dimension) {
  if (dimension === "total") return String(row.categoria ?? "Total");
  if (dimension === "area") return String(row.area ?? row.categoria ?? "Sin dato");
  if (dimension === "provincia") return `Provincia ${String(row.provincia_codigo ?? "Sin dato").padStart(2, "0")}`;
  if (dimension === "sexo") return [row.sexo, row.categoria].filter(Boolean).join(" · ");
  if (dimension === "edad_grupo") return [row.edad_grupo, row.categoria].filter(Boolean).join(" · ");
  if (dimension === "area_sexo") return [row.area, row.sexo, row.categoria].filter(Boolean).join(" · ");
  if (dimension === "area_edad") return [row.area, row.edad_grupo, row.categoria].filter(Boolean).join(" · ");
  return String(row.categoria ?? "Sin dato");
}

function labelFor(value) {
  const labels = {
    total: "Total",
    area: "Área",
    provincia: "Provincia",
    sexo: "Sexo",
    edad_grupo: "Edad",
    area_sexo: "Área + sexo",
    area_edad: "Área + edad",
  };
  return labels[value] || value;
}

function shortText(value, max) {
  const text = String(value ?? "");
  return text.length > max ? `${text.slice(0, max - 1)}...` : text;
}

const controlsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(160px, 1fr))",
  gap: 14,
  alignItems: "end",
};

const selectStyle = {
  height: 38,
  border: `1px solid ${colors.border}`,
  borderRadius: 8,
  background: colors.surface,
  color: colors.text,
  fontSize: font.body,
  padding: "0 10px",
  minWidth: 0,
};

function segmentedButton(active) {
  return {
    height: 38,
    padding: "0 15px",
    borderRadius: 8,
    border: `1px solid ${active ? colors.brand : colors.border}`,
    background: active ? colors.brand : colors.surface,
    color: active ? "#fff" : colors.text,
    fontSize: font.body,
    fontWeight: 700,
    cursor: "pointer",
  };
}

const th = { padding: "9px 10px", fontWeight: 700, whiteSpace: "nowrap" };
const td = { padding: "10px", verticalAlign: "top", color: colors.text };
