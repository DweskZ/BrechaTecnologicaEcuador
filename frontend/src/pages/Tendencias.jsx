import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, ChartNote } from "../components/ui";
import { chart as C } from "../theme";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

export default function Tendencias() {
  const pobrezaInternet = useApi(() => api.pobrezaVsInternet());
  const empleoInternet = useApi(() => api.empleoVsInternet());
  const pobreza = useApi(() => api.pobreza({ tipo: "Pobreza" }));

  return (
    <div>
      <PageHeader
        title="Tendencias Temporales"
        subtitle="Evolución de los indicadores socioeconómicos y tecnológicos a lo largo del tiempo"
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card title="Pobreza vs Acceso a Internet (tendencias cruzadas)">
          {pobrezaInternet.loading ? <Loading /> : pobrezaInternet.error ? <ErrorMsg message={pobrezaInternet.error} /> : (
            <div>
              <ChartNote>
                A medida que la pobreza disminuye, el acceso a internet aumenta. Ambas curvas se cruzan, evidenciando la relación inversa.
              </ChartNote>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pobrezaInternet.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                  <XAxis dataKey="anio" fontSize={12} />
                  <YAxis fontSize={12} domain={[0, 100]} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="pobreza" stroke={C[1]} strokeWidth={2.5}
                    name="Pobreza (%)" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="internet" stroke={C[0]} strokeWidth={2.5}
                    name="Hogares con Internet (%)" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <Card title="Empleo Adecuado vs Acceso a Internet">
          {empleoInternet.loading ? <Loading /> : empleoInternet.error ? <ErrorMsg message={empleoInternet.error} /> : (
            <div>
              <ChartNote>
                El empleo adecuado muestra una relación menos directa con el acceso a internet que la pobreza.
              </ChartNote>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={empleoInternet.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                  <XAxis dataKey="anio" fontSize={12} />
                  <YAxis fontSize={12} domain={[0, 100]} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="empleo_adecuado" stroke={C[2]} strokeWidth={2.5}
                    name="Empleo Adecuado (%)" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="internet" stroke={C[0]} strokeWidth={2.5}
                    name="Hogares con Internet (%)" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      <Card title="Evolución de la Pobreza por Área Geográfica">
        {pobreza.loading ? <Loading /> : pobreza.error ? <ErrorMsg message={pobreza.error} /> : (
          <div>
            <ChartNote>
              La pobreza rural se mantiene consistentemente por encima de la urbana y nacional, reflejando la desigualdad estructural.
            </ChartNote>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={buildPobrezaByArea(pobreza.data)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} domain={[0, 70]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Nacional" stroke={C[0]} strokeWidth={2.5} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="Urbana" stroke={C[2]} strokeWidth={2} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="Rural" stroke={C[1]} strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </div>
  );
}

function buildPobrezaByArea(data) {
  if (!data) return [];
  const dic = data.filter((d) => d.mes === "dic");
  const byYear = {};
  dic.forEach((d) => {
    if (!byYear[d.anio]) byYear[d.anio] = { anio: d.anio };
    byYear[d.anio][d.area] = d.valor;
  });
  return Object.values(byYear).sort((a, b) => a.anio - b.anio);
}
