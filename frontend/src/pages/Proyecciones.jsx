import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote } from "../components/ui";
import { ResponsiveContainer } from "../components/ResponsiveContainer";
import { axisProps, gridProps, legendProps, responsiveTwoCol } from "../components/chartUtils";
import { colors, series, chart as chartPalette } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { ARTICLE_URL } from "../services/kpiDefs";
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ReferenceLine,
} from "recharts";

const HORIZONTES = [3, 5, 7, 10];

// Holt es el método central del pronóstico; OLS y ARIMA se ejecutan en paralelo
// como algoritmos de contraste. La media móvil no es un contraste: es una base
// ingenua que solo sirve para comprobar que los tres anteriores no se desvían.
const METODOS_CONTRASTE = [
  {
    id: "holt", clave: "holt", etiqueta: "Holt",
    nombre: "Holt (suavizado exponencial doble)", rol: "Método central",
    leyenda: "Holt — método central", color: chartPalette[2],
  },
  {
    id: "regresion_lineal", clave: "lineal", etiqueta: "OLS",
    nombre: "OLS (regresión lineal)", rol: "Algoritmo de contraste",
    leyenda: "OLS — algoritmo de contraste", color: chartPalette[0],
  },
  {
    id: "arima", clave: "arima", etiqueta: "ARIMA",
    nombre: "ARIMA", rol: "Algoritmo de contraste",
    leyenda: "ARIMA — algoritmo de contraste", color: chartPalette[3],
  },
];

const METODO_CORDURA = {
  id: "media_movil", clave: "media_movil", etiqueta: "Media móvil (3 años)",
  nombre: "Media móvil (3 años)", rol: "Verificación de cordura",
  leyenda: "Media móvil — verificación de cordura", color: "var(--ec-chart-comparator)",
};

const METODOS = [...METODOS_CONTRASTE, METODO_CORDURA];

export default function Proyecciones() {
  const { text, t, language, formatNumber } = useTranslation();
  const [mostrarBase, setMostrarBase] = useState(false);
  const [serieId, setSerieId] = useState("hogares_internet");
  const [horizonte, setHorizonte] = useState(5);
  const endpointPrediccion = `/prediccion/${encodeURIComponent(serieId)}?horizonte=${horizonte}`;

  const catalogo = useApi(() => api.prediccionCatalogo());
  const pred = useApi(() => api.prediccion(serieId, horizonte), [serieId, horizonte]);
  const cierre = useApi(() => api.cierreBrecha("internet"));
  const regresion = useApi(() => api.regresionMultiple());
  const externa = useApi(() => api.validacionExterna());

  const grupos = groupByFuente(catalogo.data);

  return (
    <div>
      <PageHeader
        kicker="Proyección"
        title="Proyecciones al Futuro"
        subtitle="Estimaciones del comportamiento futuro de los indicadores tecnológicos y socioeconómicos con el suavizado exponencial doble de Holt como método central y dos algoritmos de contraste, OLS (regresión lineal con intervalos de confianza) y ARIMA, validados mediante backtesting con MAE y MAPE"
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
        <div className="analysis-two-column projection-layout refreshable" data-refreshing={pred.refreshing || undefined} aria-busy={pred.refreshing}>
          {(() => {
            const ultimoAnio = pred.data.historico[pred.data.historico.length - 1].anio;
            const chartData = buildChartData(pred.data);
            const unidad = extractUnit(pred.data.nombre);
            const recomendado = pred.data.validacion.metodo_recomendado;
            const fmtValor = (v) => formatConUnidad(formatNumber, language, v, unidad);
            const tituloIndicador = text(pred.data.nombre);
            // La media móvil es una base ingenua: solo se dibuja si el usuario lo pide.
            const modelos = METODOS.filter((m) => (m.id !== METODO_CORDURA.id || mostrarBase)
              && chartData.some((row) => row[m.clave] != null));
            return (
              <Card title={`Proyección de ${tituloIndicador} hasta ${ultimoAnio + horizonte}`} endpoint={endpointPrediccion}>
                <ChartNote>
                  Línea sólida: datos históricos · líneas punteadas: proyección de Holt (método central)
                  y de los dos algoritmos de contraste, OLS y ARIMA · banda sombreada: intervalo de
                  confianza 80% de OLS · el modelo con menor error en el backtesting se marca en la leyenda.
                </ChartNote>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--ec-muted)", cursor: "pointer" }}>
                  <input type="checkbox" checked={mostrarBase} onChange={(e) => setMostrarBase(e.target.checked)} />
                  {text("Mostrar línea base (media móvil)")}
                </label>
                <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "4px 0 8px", lineHeight: 1.5 }}>
                  {text("La media móvil es una línea base ingenua, no un pronóstico de estancamiento: los modelos reales deben superarla en el backtesting.")}
                </p>
                <ResponsiveContainer width="100%" height={360}>
                  <ComposedChart data={chartData} margin={{ top: 8, right: 64, bottom: 0, left: 0 }}>
                    <CartesianGrid {...gridProps} />
                    <XAxis dataKey="anio" {...axisProps} />
                    <YAxis {...axisProps} />
                    <Tooltip formatter={(value, name) => [fmtValor(value), name]} />
                    <Legend {...legendProps} />
                    <ReferenceLine x={ultimoAnio} stroke={colors.neutral} strokeDasharray="3 3"
                      label={{ value: text("Proyección →"), position: "insideTopRight", fontSize: 11, fill: colors.neutral }} />
                    <Area dataKey="pesimista" stackId="banda" stroke="none" fill="transparent" name={text("IC 80% inferior")} legendType="none" />
                    <Area dataKey="rango" stackId="banda" stroke="none" fill={series.intervalo} fillOpacity={0.15} name={text("Intervalo de confianza 80%")} />
                    <Line dataKey="historico" stroke={series.historico} strokeWidth={2.5} dot={{ r: 3 }} name={text("Histórico")} connectNulls />
                    {modelos.map((m) => (
                      <Line key={m.clave} dataKey={m.clave} stroke={m.color} strokeWidth={m.id === recomendado ? 2.75 : 1.75}
                        strokeDasharray="6 4" dot={{ r: m.id === recomendado ? 3 : 2 }}
                        name={m.id === recomendado ? `${text(m.leyenda)} (${text("recomendado")})` : text(m.leyenda)} connectNulls
                        label={m.id === recomendado ? lastPointLabel(chartData, m.clave, m.color, fmtValor) : undefined} />
                    ))}
                  </ComposedChart>
                </ResponsiveContainer>
                <ContrasteMetodos validacion={pred.data.validacion} recomendado={recomendado} />
                <MetricasModelos validacion={pred.data.validacion} recomendado={recomendado} />
                <FuenteNote fuente={pred.data.fuente || "Serie historica del backend"} periodo={periodFromHistorico(pred.data.historico)} unidad={unidad || "valor"} />
              </Card>
            );
          })()}

          <Card title="Metodología y validación" endpoint={endpointPrediccion}>
            <MetodologiaPanel data={pred.data} />
          </Card>
        </div>
      )}

      <aside className="warn-note" role="note" style={{ marginTop: 4, marginBottom: 28 }}>
        <b>{t("proj_warn_title")}</b>
        {t("proj_warn_body")}{" "}
        <a href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">{t("see_article")}</a>
      </aside>

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="¿Cuándo se cerraría la brecha urbano-rural de internet?" endpoint="/prediccion/cierre-brecha?indicador=internet">
          {cierre.loading ? <Loading /> : cierre.error ? <ErrorMsg message={cierre.error} /> : (
            <CierreBrechaPanel data={cierre.data} />
          )}
        </Card>

        <Card title="Regresión múltiple y factores asociados al uso de internet" endpoint="/analisis/regresion-multiple">
          {regresion.loading ? <Loading /> : regresion.error ? <ErrorMsg message={regresion.error} /> : (
            <RegresionPanel data={regresion.data} />
          )}
        </Card>
      </div>

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="Validación externa: PIB per cápita vs. proyección del FMI" endpoint="/prediccion/validacion-externa">
          {externa.loading ? <Loading /> : externa.error ? <ErrorMsg message={externa.error} /> : (
            <PibVsFmiPanel data={externa.data.pib_vs_fmi} />
          )}
        </Card>

        <Card title="Meta de conectividad universal 2030 (UIT/ONU)" endpoint="/prediccion/validacion-externa">
          {externa.loading ? <Loading /> : externa.error ? <ErrorMsg message={externa.error} /> : (
            <MetaUitPanel data={externa.data.internet_vs_meta_uit} />
          )}
        </Card>
      </div>
    </div>
  );
}

// Los tres métodos del pronóstico, uno junto a otro, con el error de
// backtesting (MAE y MAPE) que publica la API para cada uno.
function ContrasteMetodos({ validacion, recomendado }) {
  const { text, formatNumber } = useTranslation();
  const metodos = METODOS_CONTRASTE.filter((m) => validacion?.[m.id]);
  if (!metodos.length) return null;

  return (
    <div style={{ marginTop: 18 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--ec-control-text)", margin: "0 0 8px" }}>
        {text("Holt (central) frente a OLS y ARIMA (contrastes) — error de backtesting")}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12 }}>
        {metodos.map((m) => {
          const metricas = validacion[m.id];
          const esCentral = m.id === "holt";
          return (
            <div key={m.id} style={{
              padding: "12px 14px", borderRadius: 8, background: "var(--ec-control)",
              border: `1px solid ${m.id === recomendado ? colors.accent : colors.border}`,
              borderTop: `3px solid ${m.color}`,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ec-ink)" }}>{text(m.etiqueta)}</div>
              <div style={{
                display: "inline-block", marginTop: 4, padding: "2px 7px", borderRadius: 999,
                fontSize: 11, fontWeight: 700, letterSpacing: 0.3,
                background: esCentral ? colors.accentSoftBg : "transparent",
                border: `1px solid ${esCentral ? colors.accent : colors.border}`,
                color: "var(--ec-control-text)",
              }}>
                {text(m.rol)}
              </div>
              <dl style={{ display: "flex", gap: 16, margin: "10px 0 0" }}>
                <div>
                  <dt style={{ fontSize: 11, color: "var(--ec-muted)", letterSpacing: 0.5 }}>MAE</dt>
                  <dd style={{ fontSize: 15, fontWeight: 700, color: "var(--ec-ink)", margin: 0 }}>
                    {formatNumber(metricas.mae, { maximumFractionDigits: 3 })}
                  </dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: "var(--ec-muted)", letterSpacing: 0.5 }}>MAPE</dt>
                  <dd style={{ fontSize: 15, fontWeight: 700, color: "var(--ec-ink)", margin: 0 }}>
                    {metricas.mape == null ? text("N/D") : `${formatNumber(metricas.mape, { maximumFractionDigits: 2 })}%`}
                  </dd>
                </div>
              </dl>
              {m.id === recomendado && (
                <p style={{ fontSize: 11, fontWeight: 700, color: colors.warning, margin: "8px 0 0" }}>
                  {text("Menor error en este indicador")}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MetricasModelos({ validacion, recomendado }) {
  const { text, formatNumber } = useTranslation();
  const filas = METODOS.filter((m) => validacion?.[m.id]);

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
              <th scope="col" style={{ padding: "7px 8px", textAlign: "left" }}>{text("Rol")}</th>
              <th scope="col" style={{ padding: "7px 8px" }}>MAE</th>
              <th scope="col" style={{ padding: "7px 8px" }}>MAPE (%)</th>
              <th scope="col" style={{ padding: "7px 8px" }}>RMSE</th>
              <th scope="col" style={{ padding: "7px 8px" }}>sMAPE (%)</th>
              <th scope="col" style={{ padding: "7px 8px" }}>{text("Orígenes")}</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((m) => {
              const metricas = validacion[m.id];
              const isRecommended = m.id === recomendado;
              return (
                <tr key={m.id} style={{ background: isRecommended ? colors.accentSoftBg : "transparent", borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: "7px 8px", fontWeight: isRecommended ? 700 : 500, textAlign: "left" }}>
                    {text(m.nombre)}{isRecommended ? ` · ${text("recomendado")}` : ""}
                  </td>
                  <td style={{ padding: "7px 8px", textAlign: "left", color: "var(--ec-muted)" }}>{text(m.rol)}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.mae, { maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>
                    {metricas.mape == null ? text("N/D") : formatNumber(metricas.mape, { maximumFractionDigits: 2 })}
                  </td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.rmse, { maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.smape, { maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{metricas.n_origenes ?? "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11, color: "var(--ec-muted)", margin: "8px 0 0" }}>
        {text("Menor valor = menor error. La validación agrega predicciones de hasta cinco cortes temporales; cada corte prueba los dos años siguientes. La media móvil se incluye como verificación de cordura frente a una base ingenua, no como algoritmo de contraste.")}
      </p>
    </div>
  );
}

function PibVsFmiPanel({ data }) {
  const { text, formatNumber, language } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: "0 0 12px", lineHeight: 1.5 }}>
        {text("Proyección propia (método:")} {text(formatMetodo(data.metodo_sistema))}
        {") "}{text("contrastada contra el")} <strong>{text(data.fuente_externa)}</strong> {text("del FMI.")}
        {" "}{text("Diferencia absoluta promedio:")} <strong>{formatConUnidad(formatNumber, language, data.diferencia_absoluta_pct_promedio, "%")}</strong>.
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
  const { text, language, formatNumber } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const pct = (v) => formatConUnidad(formatNumber, language, v, "%");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.serie_id} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(r.indicador.replace(/ \(.*/, ""))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label={`${text("Último dato")} (${r.ultimo_observado.anio})`} value={pct(r.ultimo_observado.valor)} />
            <MiniStat label="Proyección 2030" value={pct(r.proyeccion_2030_tendencial)} />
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
        <p style={{ fontSize: 12, margin: "6px 0 0", color: "var(--ec-control-text)", lineHeight: 1.5 }}>
          {text("Holt es el método central del pronóstico; OLS y ARIMA son los dos algoritmos de contraste con los que se verifica su resultado.")}
        </p>
      </div>

      <MetodoBloque titulo="Holt (suavizado exponencial doble)" rol="Método central" backtest={val.holt}>
        {holt.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(holt.error)}</p> : (
          <>
            <Stat label="α (nivel)" value={holt.alpha} />
            <Stat label="β (tendencia)" value={holt.beta} />
          </>
        )}
      </MetodoBloque>

      <MetodoBloque titulo="OLS (regresión lineal)" rol="Algoritmo de contraste" backtest={val.regresion_lineal}>
        <Stat label="Pendiente anual" value={`${reg.pendiente_anual} pp/año`} />
        <Stat label="R²" value={reg.r2} />
        <Stat label="p-value" value={reg.p_value} />
      </MetodoBloque>

      <MetodoBloque titulo="ARIMA" rol="Algoritmo de contraste" backtest={val.arima}>
        {!arima || arima.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(arima?.error ?? "No disponible")}</p> : (
          <>
            <Stat label="Orden (p, d, q)" value={`(${arima.orden.join(", ")})`} />
            <Stat label="AIC" value={arima.aic} />
          </>
        )}
      </MetodoBloque>

      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: 0 }}>
        {text("Los tres métodos se ajustan sobre la misma serie: Holt es el método central del pronóstico y OLS y ARIMA son algoritmos de contraste. Backtesting de origen creciente: hasta cinco cortes temporales, con dos años de prueba por corte; MAE = error absoluto medio y MAPE = error porcentual absoluto medio, agregados sobre todas las predicciones. El orden ARIMA se selecciona por AIC entre candidatos aptos para series anuales cortas. La media móvil de tres años acompaña el comparativo como verificación de cordura, no como contraste.")}
      </p>
    </div>
  );
}

function MetodoBloque({ titulo, rol, backtest, children }) {
  const { text } = useTranslation();
  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap", margin: "0 0 6px" }}>
        <p style={{ fontSize: 12, fontWeight: 600, margin: 0, color: "var(--ec-control-text)" }}>{text(titulo)}</p>
        <span style={{
          fontSize: 11, fontWeight: 700, padding: "1px 7px", borderRadius: 999,
          border: `1px solid ${rol === "Método central" ? colors.accent : colors.border}`,
          background: rol === "Método central" ? colors.accentSoftBg : "transparent",
          color: "var(--ec-control-text)",
        }}>
          {text(rol)}
        </span>
      </div>
      {children}
      {backtest && (
        <Stat label="Backtest (MAE / MAPE)" value={`${backtest.mae} / ${backtest.mape ?? "N/D"}%`} />
      )}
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
  const { text, formatNumber } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const pp = (v) => `${formatNumber(Number(v), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} pp`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.indicador} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(r.indicador.replace(/ \(.*/, ""))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label="Brecha actual" value={pp(r.brecha_actual_pp)} />
            <MiniStat label="Tendencia" value={r.tendencia} />
            <MiniStat label="Año de cierre estimado"
              value={formatAnioCierre(r.anio_estimado_cierre)} />
            <MiniStat label="Brecha proyectada 2030" value={pp(r.brecha_proyectada_2030_pp)} />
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
      <p role="note" style={{ fontSize: 12, color: "var(--ec-muted)", margin: "10px 0 0", lineHeight: 1.5 }}>
        {text("Estos coeficientes describen asociaciones observadas en datos agregados. El diseño observacional no permite atribuir un efecto causal a los predictores.")}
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

const NOMBRES_METODO = Object.fromEntries(METODOS.map((m) => [m.id, m.nombre]));

function formatMetodo(metodo) {
  return NOMBRES_METODO[metodo] || metodo;
}

// Valor con separador decimal local (1 decimal) y su unidad: "94,5 %" (ES) / "94.5%" (EN).
function formatConUnidad(formatNumber, language, value, unidad) {
  if (value == null || Number.isNaN(Number(value))) return "";
  const n = formatNumber(Number(value), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (unidad === "%") return language === "en" ? `${n}%` : `${n} %`;
  return `${n}${unidad}`;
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
function lastPointLabel(data, key, color, fmtValor) {
  let targetIdx = -1;
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i][key] != null) { targetIdx = i; break; }
  }
  return (props) => {
    const { x, y, index, value } = props;
    if (index !== targetIdx || value == null) return null;
    return (
      <text x={x + 8} y={y + 4} fontSize={11} fontWeight={700} fill={color}>
        {fmtValor(value)}
      </text>
    );
  };
}
