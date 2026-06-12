import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg } from "../components/ui";
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const HORIZONTES = [3, 5, 7, 10];

export default function Proyecciones() {
  const [serieId, setSerieId] = useState("hogares_internet");
  const [horizonte, setHorizonte] = useState(5);

  const catalogo = useApi(() => api.prediccionCatalogo());
  const pred = useApi(() => api.prediccion(serieId, horizonte), [serieId, horizonte]);
  const cierre = useApi(() => api.cierreBrecha("internet"));
  const regresion = useApi(() => api.regresionMultiple());

  const grupos = groupByFuente(catalogo.data);

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: "#1a1a2e" }}>
        Proyecciones al Futuro
      </h1>
      <p style={{ fontSize: 13, color: "#888", margin: "0 0 20px" }}>
        Estimaciones del comportamiento futuro de los indicadores tecnológicos y socioeconómicos,
        validadas mediante backtesting (regresión lineal con intervalos de confianza vs. suavizado de Holt)
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <label style={{ fontSize: 13 }}>
          Indicador:{" "}
          <select value={serieId} onChange={(e) => setSerieId(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, minWidth: 280 }}>
            {Object.entries(grupos).map(([fuente, items]) => (
              <optgroup key={fuente} label={fuente}>
                {items.map((it) => <option key={it.id} value={it.id}>{it.nombre}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label style={{ fontSize: 13 }}>
          Horizonte:{" "}
          <select value={horizonte} onChange={(e) => setHorizonte(Number(e.target.value))}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13 }}>
            {HORIZONTES.map((h) => <option key={h} value={h}>{h} años</option>)}
          </select>
        </label>
      </div>

      {pred.loading ? <Loading /> : pred.error ? <ErrorMsg message={pred.error} /> : pred.data?.error ? (
        <ErrorMsg message={pred.data.error} />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
          <Card title={`Proyección: ${pred.data.nombre} (al ${pred.data.historico[pred.data.historico.length - 1].anio + horizonte})`}>
            <p style={{ fontSize: 12, color: "#888", margin: "0 0 12px" }}>
              Línea sólida: datos históricos · línea punteada: proyección tendencial ·
              banda sombreada: intervalo de confianza 80%
            </p>
            <ResponsiveContainer width="100%" height={360}>
              <ComposedChart data={buildChartData(pred.data)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="anio" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area dataKey="pesimista" stackId="banda" stroke="none" fill="transparent" name="IC 80% inferior" legendType="none" />
                <Area dataKey="rango" stackId="banda" stroke="none" fill="#7c83ff" fillOpacity={0.15} name="Intervalo de confianza 80%" />
                <Line dataKey="historico" stroke="#1a1a2e" strokeWidth={2.5} dot={{ r: 3 }} name="Histórico" connectNulls />
                <Line dataKey="tendencial" stroke="#7c83ff" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3 }} name="Proyección (tendencial)" connectNulls />
              </ComposedChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Metodología y validación">
            <MetodologiaPanel data={pred.data} />
          </Card>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card title="¿Cuándo se cerraría la brecha urbano-rural de internet?">
          {cierre.loading ? <Loading /> : cierre.error ? <ErrorMsg message={cierre.error} /> : (
            <CierreBrechaPanel data={cierre.data} />
          )}
        </Card>

        <Card title="Modelo explicativo: factores que impulsan el uso de internet">
          {regresion.loading ? <Loading /> : regresion.error ? <ErrorMsg message={regresion.error} /> : (
            <RegresionPanel data={regresion.data} />
          )}
        </Card>
      </div>
    </div>
  );
}

function MetodologiaPanel({ data }) {
  const reg = data.regresion_lineal;
  const holt = data.holt;
  const val = data.validacion;
  const recomendado = val.metodo_recomendado;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ padding: 12, background: "#f0f0ff", borderRadius: 8, borderLeft: "4px solid #7c83ff" }}>
        <p style={{ fontSize: 12, margin: 0, color: "#333" }}>
          <strong>Método recomendado:</strong> {recomendado === "holt" ? "Suavizado exponencial de Holt" : "Regresión lineal"}
          {" "}(menor error en backtesting)
        </p>
      </div>

      <div>
        <p style={{ fontSize: 12, fontWeight: 600, margin: "0 0 6px", color: "#555" }}>Regresión lineal</p>
        <Stat label="Pendiente anual" value={`${reg.pendiente_anual} pp/año`} />
        <Stat label="R²" value={reg.r2} />
        <Stat label="p-value" value={reg.p_value} />
        {val.regresion_lineal && (
          <Stat label="Backtest (MAE / MAPE)" value={`${val.regresion_lineal.mae} / ${val.regresion_lineal.mape ?? "N/D"}%`} />
        )}
      </div>

      <div>
        <p style={{ fontSize: 12, fontWeight: 600, margin: "0 0 6px", color: "#555" }}>Holt (suavizado exponencial)</p>
        {holt.error ? <p style={{ fontSize: 11, color: "#c33" }}>{holt.error}</p> : (
          <>
            <Stat label="α (nivel)" value={holt.alpha} />
            <Stat label="β (tendencia)" value={holt.beta} />
            {val.holt && (
              <Stat label="Backtest (MAE / MAPE)" value={`${val.holt.mae} / ${val.holt.mape ?? "N/D"}%`} />
            )}
          </>
        )}
      </div>

      <p style={{ fontSize: 11, color: "#aaa", margin: 0 }}>
        Backtesting: se entrena con todos los datos excepto los últimos 2 años
        y se compara la predicción contra el valor real (MAE = error absoluto medio,
        MAPE = error porcentual absoluto medio).
      </p>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid #f5f5f5" }}>
      <span style={{ fontSize: 12, color: "#888" }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{String(value)}</span>
    </div>
  );
}

function CierreBrechaPanel({ data }) {
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.indicador} style={{ padding: "12px 14px", background: "#f8f8fc", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#333", marginBottom: 6 }}>
            {r.indicador.replace(/ \(.*/, "")}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label="Brecha actual" value={`${r.brecha_actual_pp} pp`} />
            <MiniStat label="Tendencia" value={r.tendencia} />
            <MiniStat label="Año de cierre estimado"
              value={r.anio_estimado_cierre ? r.anio_estimado_cierre : "No se proyecta cierre"} />
            <MiniStat label="Brecha proyectada 2030" value={`${r.brecha_proyectada_2030_pp} pp`} />
          </div>
          {!r.significativo && (
            <p style={{ fontSize: 11, color: "#aaa", margin: "8px 0 0" }}>
              ⚠ La tendencia no es estadísticamente significativa (p = {r.p_value}, R² = {r.r2}),
              por lo que esta proyección debe interpretarse con cautela.
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: "#aaa", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>{value}</div>
    </div>
  );
}

function RegresionPanel({ data }) {
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div>
      <p style={{ fontSize: 12, color: "#666", margin: "0 0 12px" }}>
        Variable dependiente: <strong>{data.variable_dependiente}</strong> ·
        N = {data.n_observaciones} ({data.anios.min}-{data.anios.max}) ·
        R² = {data.r2} (ajustado {data.r2_ajustado})
      </p>
      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", color: "#888", borderBottom: "1px solid #eee" }}>
            <th style={{ padding: "6px 4px" }}>Variable</th>
            <th style={{ padding: "6px 4px", textAlign: "right" }}>Coeficiente</th>
            <th style={{ padding: "6px 4px", textAlign: "right" }}>p-value</th>
          </tr>
        </thead>
        <tbody>
          {data.coeficientes.map((c) => (
            <tr key={c.codigo} style={{ borderBottom: "1px solid #f5f5f5" }}>
              <td style={{ padding: "6px 4px" }}>{c.variable}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600 }}>{c.coeficiente}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", color: c.significativo ? "#36d399" : "#ccc" }}>
                {c.p_value} {c.significativo ? "*" : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 11, color: "#888", margin: "12px 0 0", lineHeight: 1.5 }}>
        {data.interpretacion}
      </p>
    </div>
  );
}

function groupByFuente(catalogo) {
  if (!catalogo) return {};
  const grupos = {};
  for (const item of catalogo) {
    if (!grupos[item.fuente]) grupos[item.fuente] = [];
    grupos[item.fuente].push(item);
  }
  return grupos;
}

function buildChartData(pred) {
  const historico = pred.historico.map((p) => ({ anio: p.anio, historico: p.valor }));
  const ultimo = historico[historico.length - 1];

  const tendencial = pred.escenarios.tendencial;
  const optimista = pred.escenarios.optimista;
  const pesimista = pred.escenarios.pesimista;

  const futuro = tendencial.map((p, i) => ({
    anio: p.anio,
    tendencial: p.valor,
    optimista: optimista[i].valor,
    pesimista: pesimista[i].valor,
    rango: round2(optimista[i].valor - pesimista[i].valor),
  }));

  const puente = {
    anio: ultimo.anio,
    historico: ultimo.historico,
    tendencial: ultimo.historico,
    pesimista: ultimo.historico,
    rango: 0,
  };

  return [...historico.slice(0, -1), puente, ...futuro];
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
