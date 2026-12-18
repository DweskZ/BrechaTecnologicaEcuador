import { useEffect, useMemo } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote } from "../components/ui";
import { ResponsiveContainer } from "../components/ResponsiveContainer";
import { axisProps, dotShapes, gridProps, lastPointLabel, legendProps, responsiveTwoCol } from "../components/chartUtils";
import { series } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";

export default function Tendencias() {
  const { text } = useTranslation();
  const pobrezaInternet = useApi(() => api.pobrezaVsInternet());
  const empleoInternet = useApi(() => api.empleoVsInternet());
  const pobreza = useApi(() => api.pobreza({ tipo: "Pobreza" }));
  const corrPobrezaInternet = useApi(() => api.correlacion("SI.POV.DDAY", "IT.NET.USER.ZS"));
  const smartphone = useApi(() => api.ticSeries({ indicador: "inteligente" }));
  const smartphoneByArea = useMemo(() => buildTicByArea(smartphone.data), [smartphone.data]);
  const povertyByArea = useMemo(() => buildPobrezaByArea(pobreza.data), [pobreza.data]);

  // Si se llega con ancla (p. ej. desde la tarjeta KPI del Dashboard),
  // desplaza la vista hasta el gráfico correspondiente una vez cargado.
  useEffect(() => {
    if (!smartphone.loading && window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [smartphone.loading]);

  return (
    <div>
      <PageHeader
        title="Tendencias temporales"
        subtitle="Evolucion de indicadores socioeconomicos y tecnologicos a lo largo del tiempo"
      />

      <div id="smartphone" style={{ marginBottom: 20, scrollMarginTop: 16 }}>
        <Card title="Tenencia de teléfono inteligente por área" endpoint="/tic/series?indicador=inteligente">
          {smartphone.loading ? <Loading /> : smartphone.error ? <ErrorMsg message={smartphone.error} /> : (
            <div>
              <ChartNote>
                Porcentaje de personas de 5 años y más con teléfono inteligente; la distancia entre
                la línea urbana y la rural muestra la brecha territorial en la tenencia del dispositivo.
              </ChartNote>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={smartphoneByArea}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="anio" {...axisProps} />
                  <YAxis {...axisProps} domain={[0, 100]} unit="%" />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Legend {...legendProps} />
                  <Line type="monotone" dataKey="Total" name={text("Total")} stroke={series.nacional} strokeWidth={2.5} dot={dotShapes[0]} legendType="circle"
                    label={lastPointLabel(smartphoneByArea, "Total", series.nacional, "%")} />
                  <Line type="monotone" dataKey="Urbana" name={text("Urbana")} stroke={series.urbano} strokeWidth={2} dot={dotShapes[2]} legendType="triangle" />
                  <Line type="monotone" dataKey="Rural" name={text("Rural")} stroke={series.rural} strokeWidth={2} dot={dotShapes[1]} legendType="square" />
                </LineChart>
              </ResponsiveContainer>
              <FuenteNote fuente="INEC, ENEMDU-TIC" periodo={periodFromYears(smartphoneByArea)} unidad="%" />
            </div>
          )}
        </Card>
      </div>

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="Pobreza vs acceso a internet" endpoint="/analisis/pobreza-vs-internet">
          {pobrezaInternet.loading ? <Loading /> : pobrezaInternet.error ? <ErrorMsg message={pobrezaInternet.error} /> : (
            <div>
              <ChartNote>
                La relación visual se contrasta con Pearson: {formatCorr(corrPobrezaInternet.data)}.
              </ChartNote>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pobrezaInternet.data}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="anio" {...axisProps} />
                  <YAxis {...axisProps} domain={[0, 100]} unit="%" />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Legend {...legendProps} />
                  <Line type="monotone" dataKey="pobreza" stroke={series.pobreza} strokeWidth={2.5}
                    name={text("Pobreza (%)")} dot={dotShapes[1]} legendType="square"
                    label={lastPointLabel(pobrezaInternet.data || [], "pobreza", series.pobreza, "%")} />
                  <Line type="monotone" dataKey="internet" stroke={series.acceso} strokeWidth={2.5}
                    name={text("Hogares con internet (%)")} dot={dotShapes[0]} legendType="circle"
                    label={lastPointLabel(pobrezaInternet.data || [], "internet", series.acceso, "%")} />
                </LineChart>
              </ResponsiveContainer>
              <FuenteNote fuente="INEC, ENEMDU-Pobreza y ENEMDU-TIC" periodo={periodFromYears(pobrezaInternet.data)} unidad="%" />
            </div>
          )}
        </Card>

        <Card title="Empleo adecuado vs acceso a internet" endpoint="/analisis/empleo-vs-internet">
          {empleoInternet.loading ? <Loading /> : empleoInternet.error ? <ErrorMsg message={empleoInternet.error} /> : (
            <div>
              <ChartNote>
                El empleo adecuado se compara con el acceso a internet sin asumir causalidad directa.
              </ChartNote>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={empleoInternet.data}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="anio" {...axisProps} />
                  <YAxis {...axisProps} domain={[0, 100]} unit="%" />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Legend {...legendProps} />
                  <Line type="monotone" dataKey="empleo_adecuado" stroke={series.empleo} strokeWidth={2.5}
                    name={text("Empleo adecuado (%)")} dot={dotShapes[2]} legendType="triangle" />
                  <Line type="monotone" dataKey="internet" stroke={series.acceso} strokeWidth={2.5}
                    name={text("Hogares con internet (%)")} dot={dotShapes[0]} legendType="circle" />
                </LineChart>
              </ResponsiveContainer>
              <FuenteNote fuente="INEC, ENEMDU-Empleo y ENEMDU-TIC" periodo={periodFromYears(empleoInternet.data)} unidad="%" />
            </div>
          )}
        </Card>
      </div>

      <Card title="Evolucion de la pobreza por area geografica" endpoint="/pobreza?tipo=Pobreza">
        {pobreza.loading ? <Loading /> : pobreza.error ? <ErrorMsg message={pobreza.error} /> : (
          <div>
            <ChartNote>
              La pobreza rural se mantiene por encima de la urbana y nacional; la lectura se muestra como brecha estructural, no como explicacion causal unica.
            </ChartNote>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={povertyByArea}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="anio" {...axisProps} />
                <YAxis {...axisProps} domain={[0, 70]} unit="%" />
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend {...legendProps} />
                <Line type="monotone" dataKey="Nacional" name={text("Nacional")} stroke={series.nacional} strokeWidth={2.5} dot={dotShapes[0]} legendType="circle" />
                <Line type="monotone" dataKey="Urbana" name={text("Urbana")} stroke={series.urbano} strokeWidth={2} dot={dotShapes[2]} legendType="triangle" />
                <Line type="monotone" dataKey="Rural" name={text("Rural")} stroke={series.rural} strokeWidth={2} dot={dotShapes[1]} legendType="square" />
              </LineChart>
            </ResponsiveContainer>
            <FuenteNote fuente="INEC, ENEMDU-Pobreza" periodo={periodFromYears(povertyByArea)} unidad="%" />
          </div>
        )}
      </Card>
    </div>
  );
}

function buildTicByArea(data) {
  if (!data) return [];
  const byYear = {};
  data.forEach((d) => {
    if (!byYear[d.anio]) byYear[d.anio] = { anio: d.anio };
    byYear[d.anio][d.area] = d.valor;
  });
  return Object.values(byYear).sort((a, b) => a.anio - b.anio);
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

function formatCorr(data) {
  if (!data?.pearson) return "estadistico cargando";
  return `r = ${data.pearson.r}, p = ${data.pearson.p_value}, n = ${data.n_observaciones}`;
}

function periodFromYears(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin periodo";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}
