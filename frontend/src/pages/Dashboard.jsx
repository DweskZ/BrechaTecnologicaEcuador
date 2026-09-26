import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer,
  KpiCard, Card, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote, FuenteNote,
} from "../components/ui";
import { axisProps, dotShapes, gridProps, lastPointLabel, legendProps, lineTypes, responsiveTwoCol } from "../components/chartUtils";
import { chart as COLORS, colors, countryPalette, series } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, Cell,
} from "recharts";

const PAISES_NOMBRE = { ECU: "Ecuador", COL: "Colombia", PER: "Perú", BOL: "Bolivia", CHL: "Chile", LAC: "Am. Latina y Caribe" };

export default function Dashboard() {
  const { t, text } = useTranslation();
  const kpis = useApi(() => api.kpis());
  const ticSeries = useApi(() => api.ticSeries({ area: "Total" }));
  const brecha = useApi(() => api.brechaUrbanoRural());
  const quintil = useApi(() => api.brechaQuintil());
  const regional = useApi(() => api.comparacionRegional());
  const comparativo = useApi(() => api.comparacionFuentes());

  if (kpis.loading) return <Loading />;
  if (kpis.error) return <ErrorMsg message={kpis.error} />;

  const kpiData = kpis.data;
  const kpiCards = [
    { title: "Hogares con Internet", kpi: findKpi(kpiData, "hogares", "internet"), unit: "%", color: series.acceso, to: "/tendencias" },
    { title: "Usan Internet", kpi: findKpi(kpiData, "utilizan", "internet"), unit: "%", color: series.acceso, to: "/tendencias" },
    { title: "Smartphone", kpi: findKpi(kpiData, "inteligente"), unit: "%", color: series.acceso, to: "/tendencias#smartphone" },
    { title: "Analfabetismo Digital", kpi: findKpi(kpiData, "analfabetismo"), unit: "%", color: series.brecha, to: "/brechas" },
    { title: "Pobreza", kpi: kpiData?.pobreza, unit: "%", color: series.pobreza, to: "/correlaciones" },
    { title: "Desempleo", kpi: kpiData?.desempleo, unit: "%", color: series.empleo, to: "/correlaciones" },
  ];

  const seriesChart = buildSeriesChart(ticSeries.data, (value) => t(value));
  const brechaChart = buildBrechaChart(brecha.data);

  return (
    <div>
      <PageHeader
        title="Brecha Digital en el Ecuador"
        subtitle="Factores socioeconómicos y acceso a recursos tecnológicos · Datos INEC y Banco Mundial"
      />
      <p style={{ margin: "-16px 0 24px", fontSize: 12, color: colors.muted, fontStyle: "italic" }}>
        {t("authorship")}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
        {kpiCards.map((k) => (
          <KpiCard key={k.title} title={k.title} value={k.kpi?.valor ?? "N/D"} unit={k.unit} color={k.color}
            subtitle={k.kpi?.anio ? `Año ${k.kpi.anio}` : "Sin dato"} to={k.to} />
        ))}
      </div>

      <SectionTitle hint="Cómo evolucionan los indicadores en el país">Panorama nacional</SectionTitle>
      <div style={{ ...responsiveTwoCol, marginBottom: 28 }}>
        <Card title="Evolución de indicadores TIC (nacional)">
          <ChartNote>
            Tendencia de los principales indicadores tecnológicos del país; las líneas que suben reflejan mayor adopción de TIC con el tiempo.
          </ChartNote>
          {ticSeries.loading ? <Loading /> : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={seriesChart}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} domain={[0, 100]} unit="%" />
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend {...legendProps} />
                {Object.keys(seriesChart[0] || {}).filter(k => k !== "anio").map((k, i) => (
                  <Line key={k} type="monotone" dataKey={k} stroke={COLORS[i % COLORS.length]}
                    strokeWidth={2.25} dot={dotShapes[i % dotShapes.length]} legendType={lineTypes[i % lineTypes.length]}
                    name={text(k)} label={lastPointLabel(seriesChart, k, COLORS[i % COLORS.length], "%")} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
          <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromYears(seriesChart)} unidad="%" />
        </Card>

        <Card title="Brecha urbano vs rural (evolución histórica)">
          <ChartNote>
            Acceso a internet en hogares urbanos y rurales; la línea punteada (brecha) es su diferencia: cuanto más alta, mayor la desigualdad territorial.
          </ChartNote>
          {brecha.loading ? <Loading /> : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={brechaChart}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} unit="%" />
                <Tooltip formatter={(v, n) => [`${v}${n === "Brecha" || n === "Gap" ? " pp" : "%"}`, n]} />
                <Legend {...legendProps} />
                <Line type="monotone" dataKey="Urbana" name={t("Urbana")} stroke={series.urbano} strokeWidth={2.25} dot={dotShapes[0]} legendType="circle" />
                <Line type="monotone" dataKey="Rural" name={t("Rural")} stroke={series.rural} strokeWidth={2.25} dot={dotShapes[1]} legendType="square" />
                <Line type="monotone" dataKey="Brecha" name={t("Brecha")} stroke={series.brecha} strokeWidth={2.25} strokeDasharray="5 5" dot={dotShapes[2]} legendType="triangle"
                  label={lastPointLabel(brechaChart, "Brecha", series.brecha, " pp")} />
              </LineChart>
            </ResponsiveContainer>
          )}
          <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromYears(brechaChart)} unidad="% y puntos porcentuales" />
        </Card>
      </div>

      <SectionTitle hint="Quién queda atrás dentro del país">Desigualdad interna</SectionTitle>
      <Card title="Acceso tecnológico: Quintil 1 (más pobre) vs Quintil 5 (más rico)" style={{ marginBottom: 28 }}>
        <ChartNote>
          Compara el 20% de hogares más pobres (Q1) con el 20% más rico (Q5) en cada tecnología; a mayor separación entre barras, mayor la brecha por ingreso.
        </ChartNote>
        {quintil.loading ? <Loading /> : (
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={formatQuintil(quintil.data, (value) => t(value))} layout="vertical">
              <CartesianGrid {...gridProps} />
              <XAxis type="number" {...axisProps} domain={[0, 100]} unit="%" />
              <YAxis type="category" dataKey="name" {...axisProps} width={180} />
              <Tooltip formatter={(v) => `${v}%`} />
              <Legend {...legendProps} />
              <Bar dataKey="Quintil 1" name={t("Quintil 1")} fill={series.quintilBajo} radius={[0, 4, 4, 0]} />
              <Bar dataKey="Quintil 5" name={t("Quintil 5")} fill={series.quintilAlto} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
        <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromRows(quintil.data)} unidad="%" />
      </Card>

      <SectionTitle hint="Dónde está Ecuador frente a sus vecinos">Contexto regional</SectionTitle>
      <div style={responsiveTwoCol}>
        <Card title={`Ecuador vs la región: uso de Internet (${regional.data?.ranking_actual?.[0]?.anio ?? ""})`}>
          <ChartNote>
            Ranking del uso de internet frente a países vecinos; la barra resaltada es Ecuador, para ubicar su posición relativa en la región.
          </ChartNote>
          {regional.loading ? <Loading /> : regional.error || regional.data?.error ? (
            <ErrorMsg message={regional.error || regional.data.error} />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={buildRankingChart(regional.data, text)} layout="vertical">
                <CartesianGrid {...gridProps} />
                <XAxis type="number" {...axisProps} domain={[0, 100]} unit="%" />
                <YAxis type="category" dataKey="pais" {...axisProps} width={110} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="valor" radius={[0, 4, 4, 0]}>
                  {buildRankingChart(regional.data, text).map((entry, i) => (
                    <Cell key={i} fill={entry.pais_codigo === "ECU" ? series.ecuador : series.comparador} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card title="Evolución del uso de Internet: Ecuador vs región">
          <ChartNote>
            Trayectoria del uso de internet a lo largo del tiempo; la línea más gruesa es Ecuador, para comparar su ritmo de avance con el de la región.
          </ChartNote>
          {regional.loading ? <Loading /> : regional.error || regional.data?.error ? (
            <ErrorMsg message={regional.error || regional.data.error} />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={regional.data.evolucion_uso_internet}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} unit="%" />
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend {...legendProps} />
                {Object.keys(PAISES_NOMBRE).map((codigo, i) => (
                  <Line key={codigo} type="monotone" dataKey={codigo} name={text(PAISES_NOMBRE[codigo])}
                    stroke={resolveCountryColor(codigo, i)}
                    strokeWidth={codigo === "ECU" ? 3 : 1.5}
                    dot={codigo === "ECU" ? dotShapes[0] : false} legendType={lineTypes[i % lineTypes.length]} connectNulls />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <SectionTitle hint="Cómo dialogan las fuentes del estudio">Consistencia de fuentes</SectionTitle>
      {comparativo.loading ? <Loading /> : comparativo.error ? <ErrorMsg message={comparativo.error} /> : (
        <div style={responsiveTwoCol}>
          <Card title="INEC y Banco Mundial en esta investigación">
            <ChartNote>
              El INEC aporta el detalle nacional y social del Ecuador; el Banco Mundial aporta comparabilidad internacional y series macroeconómicas de contexto.
            </ChartNote>
            <div tabIndex={0} role="region" aria-label={text("Tabla desplazable")} style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ textAlign: "left", color: "var(--ec-muted)", borderBottom: "2px solid var(--ec-border)" }}>
                    <th scope="col" style={th}>{text("Fuente")}</th>
                    <th scope="col" style={th}>{text("Cobertura")}</th>
                    <th scope="col" style={th}>{text("Indicadores")}</th>
                    <th scope="col" style={th}>{text("Granularidad")}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativo.data.metadatos.map((row) => (
                    <tr key={row.fuente} style={{ borderBottom: "1px solid var(--ec-border)" }}>
                      <td style={{ ...td, fontWeight: 700 }}>{text(row.fuente)}</td>
                      <td style={td}>{text(row.cobertura)}</td>
                      <td style={td}>{row.indicadores}</td>
                      <td style={td}>{text(row.granularidad)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Indicadores comunes: misma realidad, distinta medición">
            <ChartNote>
              Esta lectura metodológica evita confundir diferencias de fuente con contradicciones sustantivas del fenómeno.
            </ChartNote>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={buildComparativoChart(comparativo.data)}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} />
                <Tooltip formatter={(v) => v == null ? text("Sin dato") : `${v}%`} />
                <Legend {...legendProps} />
                <Line type="monotone" dataKey="Banco Mundial" name={text("Banco Mundial")} stroke={series.bancoMundial} strokeWidth={2.5}
                  dot={dotShapes[0]} legendType="circle" connectNulls />
                <Line type="monotone" dataKey="INEC" name={text("INEC")} stroke={series.inec} strokeWidth={2.5}
                  dot={dotShapes[2]} legendType="triangle" connectNulls />
              </LineChart>
            </ResponsiveContainer>
            <FuenteNote fuente="Banco Mundial WDI e INEC" periodo={periodFromYears(buildComparativoChart(comparativo.data))} unidad="%" />
          </Card>
        </div>
      )}
    </div>
  );
}

function periodFromYears(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin periodo";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}

function periodFromRows(rows) {
  const periods = [...new Set((rows || []).map((row) => row.periodo).filter(Boolean))];
  return periods.length ? periods.join(", ") : "según tabulado";
}

// Busca un KPI por palabras clave dentro de su clave o de su nombre de indicador,
// para no depender de la forma exacta del identificador que genera el backend.
function findKpi(kpiData, ...keywords) {
  if (!kpiData) return undefined;
  const entry = Object.entries(kpiData).find(([key, value]) => {
    const haystack = `${key} ${value?.indicador ?? ""}`.toLowerCase();
    return keywords.every((kw) => haystack.includes(kw.toLowerCase()));
  });
  return entry?.[1];
}

function buildRankingChart(data, translate = (value) => value) {
  if (!data?.ranking_actual?.length) return [];
  const internet = data.ranking_actual.find((r) => r.indicador_codigo === "IT.NET.USER.ZS");
  if (!internet) return [];
  return internet.paises.map((p) => ({
    pais: translate(PAISES_NOMBRE[p.pais_codigo] || p.pais),
    pais_codigo: p.pais_codigo,
    valor: p.valor,
  }));
}

function buildSeriesChart(data, translate = (value) => value) {
  if (!data) return [];
  const byYear = {};
  data.forEach((d) => {
    if (!byYear[d.anio]) byYear[d.anio] = { anio: d.anio };
    const label = d.indicador.replace(/interneta/gi, "internet").replace(/ \(.*/, "").trim();
    byYear[d.anio][translate(label)] = d.valor;
  });
  return Object.values(byYear).sort((a, b) => a.anio - b.anio);
}

function buildBrechaChart(data) {
  if (!data) return [];
  const internet = data.filter((d) => d.indicador.toLowerCase().includes("internet") && !d.indicador.toLowerCase().includes("uso"));
  const byYear = {};
  internet.forEach((d) => {
    if (!byYear[d.anio]) byYear[d.anio] = { anio: d.anio };
    byYear[d.anio].Urbana = d.urbana;
    byYear[d.anio].Rural = d.rural;
    byYear[d.anio].Brecha = d.brecha;
  });
  return Object.values(byYear).sort((a, b) => a.anio - b.anio);
}

function formatQuintil(data, translate = (value) => value) {
  if (!data) return [];
  return data
    .filter((d) => !d.indicador.toLowerCase().includes("analfab"))
    .map((d) => ({
      name: translate(d.indicador.replace(/ \(.*/, "").replace(/[a-c]$/, "").trim()),
      "Quintil 1": d.quintil_1,
      "Quintil 5": d.quintil_5,
    }));
}

function buildComparativoChart(data) {
  const serie = data?.comparaciones?.find((item) => item.clave?.includes("internet"));
  if (!serie?.serie?.length) return [];
  return serie.serie.map((row) => ({
    anio: row.anio,
    "Banco Mundial": row.banco_mundial,
    INEC: row.inec,
  }));
}

function resolveCountryColor(codigo, index) {
  if (codigo === "ECU") return series.ecuador;
  if (codigo === "LAC") return series.region;
  return countryPalette[index % countryPalette.length];
}

const th = { padding: "9px 12px", fontWeight: 700, whiteSpace: "nowrap", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" };
const td = { padding: "11px 12px", verticalAlign: "top", color: "var(--ec-control-text)" };
