import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { KpiCard, Card, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote } from "../components/ui";
import { chart as COLORS } from "../theme";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, Cell,
} from "recharts";

const PAISES_NOMBRE = { ECU: "Ecuador", COL: "Colombia", PER: "Perú", BOL: "Bolivia", CHL: "Chile", LAC: "Am. Latina y Caribe" };

export default function Dashboard() {
  const kpis = useApi(() => api.kpis());
  const series = useApi(() => api.ticSeries({ area: "Total" }));
  const brecha = useApi(() => api.brechaUrbanoRural());
  const quintil = useApi(() => api.brechaQuintil());
  const regional = useApi(() => api.comparacionRegional());

  if (kpis.loading) return <Loading />;
  if (kpis.error) return <ErrorMsg message={kpis.error} />;

  const kpiData = kpis.data;
  const kpiCards = [
    { title: "Hogares con Internet", kpi: findKpi(kpiData, "hogares", "internet"), unit: "%", color: COLORS[0] },
    { title: "Usan Internet", kpi: findKpi(kpiData, "utilizan", "internet"), unit: "%", color: COLORS[2] },
    { title: "Smartphone", kpi: findKpi(kpiData, "inteligente"), unit: "%", color: COLORS[4] },
    { title: "Analfabetismo Digital", kpi: findKpi(kpiData, "analfabetismo"), unit: "%", color: COLORS[1] },
    { title: "Pobreza", kpi: kpiData?.pobreza, unit: "%", color: COLORS[3] },
    { title: "Desempleo", kpi: kpiData?.desempleo, unit: "%", color: COLORS[5] },
  ];

  const seriesChart = buildSeriesChart(series.data);
  const brechaChart = buildBrechaChart(brecha.data);

  return (
    <div>
      <PageHeader
        title="Brecha Digital en el Ecuador"
        subtitle="Factores socioeconómicos y acceso a recursos tecnológicos · Datos INEC y Banco Mundial"
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
        {kpiCards.map((k) => (
          <KpiCard key={k.title} title={k.title} value={k.kpi?.valor ?? "N/D"} unit={k.unit} color={k.color}
            subtitle={k.kpi?.anio ? `Año ${k.kpi.anio}` : "Sin dato"} />
        ))}
      </div>

      <SectionTitle hint="Cómo evolucionan los indicadores en el país">Panorama nacional</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        <Card title="Evolución de indicadores TIC (nacional)">
          <ChartNote>
            Tendencia de los principales indicadores tecnológicos del país; las líneas que suben reflejan mayor adopción de TIC con el tiempo.
          </ChartNote>
          {series.loading ? <Loading /> : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={seriesChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} domain={[0, 100]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {Object.keys(seriesChart[0] || {}).filter(k => k !== "anio").map((k, i) => (
                  <Line key={k} type="monotone" dataKey={k} stroke={COLORS[i % COLORS.length]}
                    strokeWidth={2} dot={{ r: 3 }} name={k} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card title="Brecha urbano vs rural (evolución histórica)">
          <ChartNote>
            Acceso a internet en hogares urbanos y rurales; la línea punteada (brecha) es su diferencia: cuanto más alta, mayor la desigualdad territorial.
          </ChartNote>
          {brecha.loading ? <Loading /> : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={brechaChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Urbana" stroke={COLORS[0]} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Rural" stroke={COLORS[1]} strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Brecha" stroke={COLORS[3]} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <SectionTitle hint="Quién queda atrás dentro del país">Desigualdad interna</SectionTitle>
      <Card title="Acceso tecnológico: Quintil 1 (más pobre) vs Quintil 5 (más rico)" style={{ marginBottom: 28 }}>
        <ChartNote>
          Compara el 20% de hogares más pobres (Q1) con el 20% más rico (Q5) en cada tecnología; a mayor separación entre barras, mayor la brecha por ingreso.
        </ChartNote>
        {quintil.loading ? <Loading /> : (
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={formatQuintil(quintil.data)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
              <XAxis type="number" fontSize={12} domain={[0, 100]} />
              <YAxis type="category" dataKey="name" fontSize={12} width={180} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Quintil 1" fill={COLORS[1]} radius={[0, 4, 4, 0]} />
              <Bar dataKey="Quintil 5" fill={COLORS[0]} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>

      <SectionTitle hint="Dónde está Ecuador frente a sus vecinos">Contexto regional</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card title={`Ecuador vs la región: uso de Internet (${regional.data?.ranking_actual?.[0]?.anio ?? ""})`}>
          <ChartNote>
            Ranking del uso de internet frente a países vecinos; la barra resaltada es Ecuador, para ubicar su posición relativa en la región.
          </ChartNote>
          {regional.loading ? <Loading /> : regional.error || regional.data?.error ? (
            <ErrorMsg message={regional.error || regional.data.error} />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={buildRankingChart(regional.data)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis type="number" fontSize={12} domain={[0, 100]} unit="%" />
                <YAxis type="category" dataKey="pais" fontSize={12} width={110} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="valor" radius={[0, 4, 4, 0]}>
                  {buildRankingChart(regional.data).map((entry, i) => (
                    <Cell key={i} fill={entry.pais_codigo === "ECU" ? COLORS[0] : "#cdd2e3"} />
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
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} unit="%" />
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {Object.keys(PAISES_NOMBRE).map((codigo, i) => (
                  <Line key={codigo} type="monotone" dataKey={codigo} name={PAISES_NOMBRE[codigo]}
                    stroke={codigo === "ECU" ? COLORS[0] : COLORS[(i + 1) % COLORS.length]}
                    strokeWidth={codigo === "ECU" ? 3 : 1.5}
                    dot={false} connectNulls />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>
    </div>
  );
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

function buildRankingChart(data) {
  if (!data?.ranking_actual?.length) return [];
  const internet = data.ranking_actual.find((r) => r.indicador_codigo === "IT.NET.USER.ZS");
  if (!internet) return [];
  return internet.paises.map((p) => ({
    pais: PAISES_NOMBRE[p.pais_codigo] || p.pais,
    pais_codigo: p.pais_codigo,
    valor: p.valor,
  }));
}

function buildSeriesChart(data) {
  if (!data) return [];
  const byYear = {};
  data.forEach((d) => {
    if (!byYear[d.anio]) byYear[d.anio] = { anio: d.anio };
    const label = d.indicador.replace(/interneta/gi, "internet").replace(/ \(.*/, "").trim();
    byYear[d.anio][label.length > 30 ? label.slice(0, 28) + "…" : label] = d.valor;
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

function formatQuintil(data) {
  if (!data) return [];
  return data
    .filter((d) => !d.indicador.toLowerCase().includes("analfab"))
    .map((d) => ({
      name: d.indicador.replace(/ \(.*/, "").replace(/[a-c]$/, "").trim(),
      "Quintil 1": d.quintil_1,
      "Quintil 5": d.quintil_5,
    }));
}
