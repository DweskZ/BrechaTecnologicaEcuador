import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer, Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote } from "../components/ui";
import { axisProps, gridProps, legendProps, responsiveTwoCol } from "../components/chartUtils";
import { colors, series, chart as chartPalette } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ReferenceLine,
} from "recharts";

const HORIZONTES = [3, 5, 7, 10];

export default function Proyecciones() {
  const { text } = useTranslation();
  const [serieId, setSerieId] = useState("hogares_internet");
  const [horizonte, setHorizonte] = useState(5);

  const catalogo = useApi(() => api.prediccionCatalogo());
  const pred = useApi(() => api.prediccion(serieId, horizonte), [serieId, horizonte]);
  const cierre = useApi(() => api.cierreBrecha("internet"));
  const regresion = useApi(() => api.regresionMultiple());
  const externa = useApi(() => api.validacionExterna());

  const grupos = groupByFuente(catalogo.data);

  return (
    <div>
      <PageHeader
        title="Proyecciones al Futuro"
        subtitle="Estimaciones del comportamiento futuro de los indicadores tecnológicos y socioeconómicos con tres modelos (regresión lineal con intervalos de confianza, suavizado de Holt y ARIMA), validados mediante backtesting"
      />

      <div className="projection-controls" style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <label style={{ fontSize: 13 }}>
          {text("Indicador")}:{" "}
          <select value={serieId} onChange={(e) => setSerieId(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--ec-border)", fontSize: 13, minWidth: 280 }}>
            {Object.entries(grupos).map(([fuente, items]) => (
              <optgroup key={fuente} label={text(fuente)}>
                {items.map((it) => <option key={it.id} value={it.id}>{text(it.nombre)}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <label style={{ fontSize: 13 }}>
          {text("Horizonte")}:{" "}
          <select value={horizonte} onChange={(e) => setHorizonte(Number(e.target.value))}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--ec-border)", fontSize: 13 }}>
            {HORIZONTES.map((h) => <option key={h} value={h}>{h} {text("años")}</option>)}
          </select>
        </label>
      </div>

      {pred.loading ? <Loading /> : pred.error ? <ErrorMsg message={pred.error} /> : pred.data?.error ? (
        <ErrorMsg message={pred.data.error} />
      ) : (
        <div className="analysis-two-column projection-layout">
          {(() => {
            const ultimoAnio = pred.data.historico[pred.data.historico.length - 1].anio;
            const chartData = buildChartData(pred.data);
            const unidad = extractUnit(pred.data.nombre);
            const recomendado = pred.data.validacion.metodo_recomendado;
            const modelos = [
              { key: "lineal", id: "regresion_lineal", nombre: "Regresión lineal", color: chartPalette[0] },
              { key: "holt", id: "holt", nombre: "Holt", color: chartPalette[2] },
              { key: "arima", id: "arima", nombre: "ARIMA", color: chartPalette[3] },
              { key: "media_movil", id: "media_movil", nombre: "Media móvil (3 años)", color: chartPalette[4] },
            ].filter((m) => chartData.some((row) => row[m.key] != null));
            return (
              <Card title={`Proyección: ${pred.data.nombre} (al ${ultimoAnio + horizonte})`}>
                <ChartNote>
                  Línea sólida: datos históricos · líneas punteadas: proyección de cada modelo
                  (regresión lineal, Holt, ARIMA y media móvil) · banda sombreada: intervalo de confianza 80%
                  de la regresión lineal · el modelo recomendado por backtesting se marca en la leyenda.
                </ChartNote>
                <ResponsiveContainer width="100%" height={360}>
                  <ComposedChart data={chartData} margin={{ top: 8, right: 64, bottom: 0, left: 0 }}>
                    <CartesianGrid {...gridProps} />
                    <XAxis dataKey="anio" {...axisProps} />
                    <YAxis {...axisProps} />
                    <Tooltip formatter={(value, name) => [`${value}${unidad}`, name]} />
                    <Legend {...legendProps} />
                    <ReferenceLine x={ultimoAnio} stroke={colors.neutral} strokeDasharray="3 3"
                      label={{ value: text("Proyección →"), position: "insideTopRight", fontSize: 11, fill: colors.neutral }} />
                    <Area dataKey="pesimista" stackId="banda" stroke="none" fill="transparent" name={text("IC 80% inferior")} legendType="none" />
                    <Area dataKey="rango" stackId="banda" stroke="none" fill={series.intervalo} fillOpacity={0.15} name={text("Intervalo de confianza 80%")} />
                    <Line dataKey="historico" stroke={series.historico} strokeWidth={2.5} dot={{ r: 3 }} name={text("Histórico")} connectNulls />
                    {modelos.map((m) => (
                      <Line key={m.key} dataKey={m.key} stroke={m.color} strokeWidth={m.id === recomendado ? 2.75 : 1.75}
                        strokeDasharray="6 4" dot={{ r: m.id === recomendado ? 3 : 2 }}
                        name={m.id === recomendado ? `${text(m.nombre)} (${text("recomendado")})` : text(m.nombre)} connectNulls
                        label={m.id === recomendado ? lastPointLabel(chartData, m.key, m.color, unidad) : undefined} />
                    ))}
                  </ComposedChart>
                </ResponsiveContainer>
                <MetricasModelos validacion={pred.data.validacion} recomendado={recomendado} />
                <FuenteNote fuente={pred.data.fuente || "Serie historica del backend"} periodo={periodFromHistorico(pred.data.historico)} unidad={unidad || "valor"} />
              </Card>
            );
          })()}

          <Card title="Metodología y validación">
            <MetodologiaPanel data={pred.data} />
          </Card>
        </div>
      )}

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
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

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="Validación externa: PIB per cápita vs. proyección del FMI">
          {externa.loading ? <Loading /> : externa.error ? <ErrorMsg message={externa.error} /> : (
            <PibVsFmiPanel data={externa.data.pib_vs_fmi} />
          )}
        </Card>

        <Card title="Meta de conectividad universal 2030 (UIT/ONU)">
          {externa.loading ? <Loading /> : externa.error ? <ErrorMsg message={externa.error} /> : (
            <MetaUitPanel data={externa.data.internet_vs_meta_uit} />
          )}
        </Card>
      </div>
    </div>
  );
}

function MetricasModelos({ validacion, recomendado }) {
  const { text, formatNumber } = useTranslation();
  const filas = [
    ["regresion_lineal", "Regresión lineal"],
    ["holt", "Holt"],
    ["arima", "ARIMA"],
    ["media_movil", "Media móvil (3 años)"],
  ].filter(([key]) => validacion?.[key]);

  return (
    <div style={{ marginTop: 18 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--ec-control-text)", margin: "0 0 8px" }}>
        {text("Comparativo de modelos — backtesting")}
      </p>
      <div tabIndex={0} role="region" aria-label={text("Tabla desplazable")} style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
          <thead>
            <tr style={{ textAlign: "right", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
              <th scope="col" style={{ padding: "7px 8px", textAlign: "left" }}>{text("Modelo")}</th>
              <th scope="col" style={{ padding: "7px 8px" }}>MAE</th>
              <th scope="col" style={{ padding: "7px 8px" }}>RMSE</th>
              <th scope="col" style={{ padding: "7px 8px" }}>sMAPE (%)</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(([key, nombre]) => {
              const metricas = validacion[key];
              const isRecommended = key === recomendado;
              return (
                <tr key={key} style={{ background: isRecommended ? colors.accentSoftBg : "transparent", borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: "7px 8px", fontWeight: isRecommended ? 700 : 500, textAlign: "left" }}>
                    {text(nombre)}{isRecommended ? ` · ${text("recomendado")}` : ""}
                  </td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.mae, { maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.rmse, { maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.smape, { maximumFractionDigits: 3 })}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11, color: "var(--ec-muted)", margin: "8px 0 0" }}>
        {text("Menor valor = menor error. La validación usa los últimos dos años disponibles como prueba.")}
      </p>
    </div>
  );
}

function PibVsFmiPanel({ data }) {
  const { text, formatNumber } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: "0 0 12px", lineHeight: 1.5 }}>
        {text("Proyección propia (método:")} {text(formatMetodo(data.metodo_sistema))}
        {") "}{text("contrastada contra el")} <strong>{text(data.fuente_externa)}</strong> {text("del FMI.")}
        {" "}{text("Diferencia absoluta promedio:")} <strong>{data.diferencia_absoluta_pct_promedio}%</strong>.
      </p>
      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
            <th scope="col" style={{ padding: "6px 4px" }}>{text("Año")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Sistema (USD)")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("FMI WEO (USD)")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Dif. %")}</th>
          </tr>
        </thead>
        <tbody>
          {data.comparacion.map((f) => (
            <tr key={f.anio} style={{ borderBottom: "1px solid var(--ec-border)" }}>
              <td style={{ padding: "6px 4px", fontWeight: 600 }}>{f.anio}</td>
              <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatNumber(f.sistema)}</td>
              <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatNumber(f.fmi_weo)}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600, color: Math.abs(f.diferencia_pct) <= 5 ? colors.positive : colors.warning }}>
                {f.diferencia_pct > 0 ? "+" : ""}{f.diferencia_pct}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "10px 0 0", lineHeight: 1.5 }}>
        {text("La cercanía con un pronóstico institucional independiente respalda la plausibilidad de la extrapolación propia; no implica que ambas vayan a cumplirse.")}
      </p>
    </div>
  );
}

function MetaUitPanel({ data }) {
  const { text } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.serie_id} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(r.indicador.replace(/ \(.*/, ""))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label={`${text("Último dato")} (${r.ultimo_observado.anio})`} value={`${r.ultimo_observado.valor}%`} />
            <MiniStat label="Proyección 2030" value={`${r.proyeccion_2030_tendencial}%`} />
            <MiniStat label="Meta UIT (≥95%)" value={r.cumpliria_meta_2030 ? "Alcanzaría la meta" : "No la alcanzaría"} />
            <MiniStat label="Año estimado de alcance" value={r.anio_estimado_alcance_meta ?? "Fuera de horizonte"} />
          </div>
        </div>
      ))}
      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: 0, lineHeight: 1.5 }}>
        {text(data.referencia)} {text("La meta es un referente normativo, no un pronóstico.")}
      </p>
    </div>
  );
}

function MetodologiaPanel({ data }) {
  const { text } = useTranslation();
  const reg = data.regresion_lineal;
  const holt = data.holt;
  const arima = data.arima;
  const val = data.validacion;
  const recomendado = val.metodo_recomendado;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ padding: "12px 14px", background: colors.accentSoftBg, borderRadius: 8, border: `1px solid ${colors.accent}` }}>
        <p style={{ fontSize: 13, margin: 0, color: "var(--ec-text)", lineHeight: 1.5 }}>
          <strong style={{ color: colors.warning }}>{text("Método recomendado:")}</strong> {text(formatMetodo(recomendado))}
          {" "}({text("menor error en backtesting")})
        </p>
      </div>

      <div>
        <p style={{ fontSize: 12, fontWeight: 600, margin: "0 0 6px", color: "var(--ec-control-text)" }}>{text("Regresión lineal")}</p>
        <Stat label="Pendiente anual" value={`${reg.pendiente_anual} pp/año`} />
        <Stat label="R²" value={reg.r2} />
        <Stat label="p-value" value={reg.p_value} />
        {val.regresion_lineal && (
          <Stat label="Backtest (MAE / MAPE)" value={`${val.regresion_lineal.mae} / ${val.regresion_lineal.mape ?? "N/D"}%`} />
        )}
      </div>

      <div>
        <p style={{ fontSize: 12, fontWeight: 600, margin: "0 0 6px", color: "var(--ec-control-text)" }}>{text("Holt (suavizado exponencial)")}</p>
        {holt.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(holt.error)}</p> : (
          <>
            <Stat label="α (nivel)" value={holt.alpha} />
            <Stat label="β (tendencia)" value={holt.beta} />
            {val.holt && (
              <Stat label="Backtest (MAE / MAPE)" value={`${val.holt.mae} / ${val.holt.mape ?? "N/D"}%`} />
            )}
          </>
        )}
      </div>

      <div>
        <p style={{ fontSize: 12, fontWeight: 600, margin: "0 0 6px", color: "var(--ec-control-text)" }}>ARIMA</p>
        {!arima || arima.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(arima?.error ?? "No disponible")}</p> : (
          <>
            <Stat label="Orden (p, d, q)" value={`(${arima.orden.join(", ")})`} />
            <Stat label="AIC" value={arima.aic} />
            {val.arima && (
              <Stat label="Backtest (MAE / MAPE)" value={`${val.arima.mae} / ${val.arima.mape ?? "N/D"}%`} />
            )}
          </>
        )}
      </div>

      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: 0 }}>
        {text("Backtesting: se entrena con todos los datos excepto los últimos 2 años y se compara la predicción contra el valor real (MAE = error absoluto medio, MAPE = error porcentual absoluto medio). El orden ARIMA se selecciona por AIC entre candidatos aptos para series anuales cortas.")}
      </p>
    </div>
  );
}

function Stat({ label, value }) {
  const { text } = useTranslation();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid var(--ec-border)" }}>
      <span style={{ fontSize: 12, color: "var(--ec-muted)" }}>{text(label)}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)" }}>{text(String(value))}</span>
    </div>
  );
}

function CierreBrechaPanel({ data }) {
  const { text } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.indicador} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(r.indicador.replace(/ \(.*/, ""))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label="Brecha actual" value={`${r.brecha_actual_pp} pp`} />
            <MiniStat label="Tendencia" value={r.tendencia} />
            <MiniStat label="Año de cierre estimado"
              value={formatAnioCierre(r.anio_estimado_cierre)} />
            <MiniStat label="Brecha proyectada 2030" value={`${r.brecha_proyectada_2030_pp} pp`} />
          </div>
          {!r.significativo && (
            <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "8px 0 0" }}>
              {text(`⚠ La tendencia no es estadísticamente significativa (p = ${r.p_value}, R² = ${r.r2}), por lo que esta proyección debe interpretarse con cautela.`)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// Un ajuste sobre una serie corta y poco significativa puede arrojar un año
// de cierre matemáticamente correcto pero sin ningún valor interpretativo
// (p. ej. el año 2482); en vez de mostrar esa cifra como si fuera una
// estimación confiable, se acota a partir de medio siglo hacia adelante.
const LIMITE_ANIO_CONFIABLE = 2075;

function formatAnioCierre(anio) {
  if (!anio) return "No se proyecta cierre";
  if (anio > LIMITE_ANIO_CONFIABLE) return `> ${LIMITE_ANIO_CONFIABLE} (no confiable)`;
  return String(anio);
}

function MiniStat({ label, value }) {
  const { text } = useTranslation();
  return (
    <div>
      <div style={{ fontSize: 12, color: "var(--ec-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{text(label)}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ec-ink)" }}>{text(String(value))}</div>
    </div>
  );
}

function RegresionPanel({ data }) {
  const { text } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: "0 0 12px" }}>
        {text("Variable dependiente:")} <strong>{text(data.variable_dependiente)}</strong> ·
        N = {data.n_observaciones} ({data.anios.min}-{data.anios.max}) ·
        R² = {data.r2} ({text("ajustado")} {data.r2_ajustado})
      </p>
      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
            <th scope="col" style={{ padding: "6px 4px" }}>{text("Variable")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Coeficiente")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>p-value</th>
          </tr>
        </thead>
        <tbody>
          {data.coeficientes.map((c) => (
            <tr key={c.codigo} style={{ borderBottom: "1px solid var(--ec-border)" }}>
              <td style={{ padding: "6px 4px" }}>{text(c.variable)}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600 }}>{c.coeficiente}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600, color: c.significativo ? colors.positive : colors.neutral }}>
                {c.p_value} {c.significativo ? "*" : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "12px 0 0", lineHeight: 1.5 }}>
        {text(data.interpretacion)}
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

  // Una fila por año futuro con la proyección de cada modelo disponible.
  const porAnio = {};
  const agregar = (proyeccion, clave) => {
    (proyeccion || []).forEach((p) => {
      if (!porAnio[p.anio]) porAnio[p.anio] = { anio: p.anio };
      porAnio[p.anio][clave] = p.valor;
    });
  };
  agregar(pred.regresion_lineal?.proyeccion, "lineal");
  agregar(pred.holt?.proyeccion, "holt");
  agregar(pred.arima?.proyeccion, "arima");
  agregar(pred.media_movil?.proyeccion, "media_movil");

  // Banda de confianza 80% de la regresión lineal.
  (pred.regresion_lineal?.proyeccion || []).forEach((p) => {
    porAnio[p.anio].pesimista = p.ic_80[0];
    porAnio[p.anio].rango = round2(p.ic_80[1] - p.ic_80[0]);
  });

  const futuro = Object.values(porAnio).sort((a, b) => a.anio - b.anio);

  // Punto puente: conecta el último dato histórico con las tres proyecciones.
  const puente = {
    anio: ultimo.anio,
    historico: ultimo.historico,
    lineal: ultimo.historico,
    holt: pred.holt?.proyeccion ? ultimo.historico : undefined,
    arima: pred.arima?.proyeccion ? ultimo.historico : undefined,
    media_movil: pred.media_movil?.proyeccion ? ultimo.historico : undefined,
    pesimista: ultimo.historico,
    rango: 0,
  };

  return [...historico.slice(0, -1), puente, ...futuro];
}

const NOMBRES_METODO = {
  holt: "Suavizado exponencial de Holt",
  regresion_lineal: "Regresión lineal",
  arima: "ARIMA",
  media_movil: "Media móvil (3 años)",
};

function formatMetodo(metodo) {
  return NOMBRES_METODO[metodo] || metodo;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function extractUnit(nombre) {
  const m = /\(([^)]+)\)\s*$/.exec(nombre || "");
  if (!m) return "";
  return m[1] === "%" ? "%" : ` ${m[1]}`;
}

function periodFromHistorico(rows) {
  const years = (rows || []).map((row) => row.anio).filter(Boolean);
  if (!years.length) return "sin periodo";
  return `${Math.min(...years)}-${Math.max(...years)}`;
}

// Etiqueta directa con el valor en el último punto no nulo de una serie
// (evita repetir un número en cada punto; ver skill dataviz).
function lastPointLabel(data, key, color, unidad) {
  let targetIdx = -1;
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i][key] != null) { targetIdx = i; break; }
  }
  return (props) => {
    const { x, y, index, value } = props;
    if (index !== targetIdx || value == null) return null;
    return (
      <text x={x + 8} y={y + 4} fontSize={11} fontWeight={700} fill={color}>
        {value}{unidad}
      </text>
    );
  };
}
