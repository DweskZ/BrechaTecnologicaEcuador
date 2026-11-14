import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer, Card, Loading, ErrorMsg, PageHeader, ChartNote, FuenteNote } from "../components/ui";
import { axisProps, gridProps, legendProps, numberTick, responsiveTwoCol } from "../components/chartUtils";
import { colors, series, chart as chartPalette } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { ARTICLE_URL } from "../services/kpiDefs";
import { fmt, fmtP, fmtPct } from "../services/format";
import { cleanLabel } from "../services/labels";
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
        title="Proyecciones"
        subtitle={t("pp_proj_dek")}
      />

      <div className="projection-controls" style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <label style={{ fontSize: 13 }}>
          {text("Indicador")}:{" "}
          <select value={serieId} onChange={(e) => setSerieId(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--ec-border)", fontSize: 13, minWidth: 280 }}>
            {Object.entries(grupos).map(([fuente, items]) => (
              <optgroup key={fuente} label={text(fuente)}>
                {items.map((it) => <option key={it.id} value={it.id}>{text(cleanLabel(it.nombre))}</option>)}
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
            const unidad = extractUnit(text(cleanLabel(pred.data.nombre)));
            const recomendado = pred.data.validacion.metodo_recomendado;
            const fmtValor = (v) => formatConUnidad(formatNumber, language, v, unidad);
            // La media móvil es una base ingenua: solo se dibuja si el usuario lo pide.
            const modelos = METODOS.filter((m) => (m.id !== METODO_CORDURA.id || mostrarBase)
              && chartData.some((row) => row[m.clave] != null));
            return (
              <Card title={`Proyección: ${cleanLabel(pred.data.nombre)} (al ${ultimoAnio + horizonte})`} endpoint={`/prediccion/${serieId}?horizonte=${horizonte}`}>
                <ChartNote>{t("proj_chart_note")}</ChartNote>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--ec-muted)", cursor: "pointer" }}>
                  <input type="checkbox" checked={mostrarBase} onChange={(e) => setMostrarBase(e.target.checked)} />
                  {text("Mostrar referencia mínima (media móvil)")}
                </label>
                <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "4px 0 8px", lineHeight: 1.5 }}>
                  {text("La media móvil es una referencia mínima, no un pronóstico de estancamiento: los modelos reales deben superarla en la validación retrospectiva.")}
                </p>
                <ResponsiveContainer width="100%" height={360}>
                  <ComposedChart data={chartData} margin={{ top: 8, right: 64, bottom: 0, left: 0 }}>
                    <CartesianGrid {...gridProps} />
                    <XAxis dataKey="anio" {...axisProps} />
                    <YAxis {...axisProps} tickFormatter={numberTick} />
                    <Tooltip formatter={(value, name) => [fmtValor(value), name]} />
                    <Legend {...legendProps} />
                    <ReferenceLine x={ultimoAnio} stroke={colors.neutral} strokeDasharray="3 3"
                      label={{ value: text("Proyección →"), position: "insideTopRight", fontSize: 11, fill: colors.neutral }} />
                    <Area dataKey="pesimista" stackId="banda" stroke="none" fill="transparent" name={text("IC 80 % inferior")} legendType="none" />
                    <Area dataKey="rango" stackId="banda" stroke="none" fill={series.intervalo} fillOpacity={0.15} name={text("Intervalo de confianza del 80 %")} />
                    <Line dataKey="historico" stroke={series.historico} strokeWidth={2.5} dot={{ r: 3 }} name={text("Histórico")} connectNulls />
                    {modelos.map((m) => (
                      <Line key={m.clave} dataKey={m.clave} stroke={m.color} strokeWidth={m.id === recomendado ? 2.75 : 1.75}
                        strokeDasharray="6 4" dot={{ r: m.id === recomendado ? 3 : 2 }}
                        name={m.id === recomendado ? `${text(m.leyenda)} (${text("menor error")})` : text(m.leyenda)} connectNulls
                        label={m.id === recomendado ? lastPointLabel(chartData, m.clave, m.color, fmtValor) : undefined} />
                    ))}
                  </ComposedChart>
                </ResponsiveContainer>
                <ContrasteMetodos validacion={pred.data.validacion} recomendado={recomendado} unidad={unidad} />
                <MetricasModelos validacion={pred.data.validacion} recomendado={recomendado} unidad={unidad} />
                <FuenteNote fuente={pred.data.fuente || catalogo.data?.find((it) => it.id === serieId)?.fuente || "Serie histórica del servidor"} periodo={periodFromHistorico(pred.data.historico)} unidad={unidad.trim() || "valor"} />
              </Card>
            );
          })()}

          <Card title="Metodología y validación" endpoint={`/prediccion/${serieId}?horizonte=${horizonte}`}>
            <MetodologiaPanel data={pred.data} unidad={extractUnit(text(cleanLabel(pred.data.nombre)))} />
          </Card>
        </div>
      )}

      <aside className="warn-note" role="note" style={{ marginTop: 4, marginBottom: 28 }}>
        <b>{t("proj_warn_title")}</b>
        {t("proj_warn_body")}{" "}
        <a href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">{t("see_article")}</a>
      </aside>

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="¿Permite la tendencia estimar el cierre de la brecha urbano-rural?" endpoint="/prediccion/cierre-brecha?indicador=internet">
          {cierre.loading ? <Loading /> : cierre.error ? <ErrorMsg message={cierre.error} /> : (
            <CierreBrechaPanel data={cierre.data} />
          )}
        </Card>

        <Card title={regresion.data?.anios ? t("reg_title", { years: `${regresion.data.anios.min}–${regresion.data.anios.max}` }) : t("reg_title_noyears")} endpoint="/analisis/regresion-multiple">
          {regresion.loading ? <Loading /> : regresion.error ? <ErrorMsg message={regresion.error} /> : (
            <RegresionPanel data={regresion.data} />
          )}
        </Card>
      </div>

      <div style={{ ...responsiveTwoCol, marginBottom: 20 }}>
        <Card title="Validación externa: PIB per cápita frente a la proyección del FMI" endpoint="/prediccion/validacion-externa">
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
function ContrasteMetodos({ validacion, recomendado, unidad }) {
  const { text, formatNumber } = useTranslation();
  const metodos = METODOS_CONTRASTE.filter((m) => validacion?.[m.id]);
  if (!metodos.length) return null;

  return (
    <div style={{ marginTop: 18 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--ec-control-text)", margin: "0 0 8px" }}>
        {text("Holt (central) frente a OLS y ARIMA (contrastes) — error de validación retrospectiva")}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12 }}>
        {metodos.map((m) => {
          const metricas = validacion[m.id];
          const esCentral = m.id === "holt";
          const sideColor = m.id === recomendado ? colors.accent : colors.border;
          return (
            <div key={m.id} style={{
              padding: "12px 14px", borderRadius: 8, background: "var(--ec-control)",
              borderStyle: "solid", borderWidth: "3px 1px 1px 1px",
              borderTopColor: m.color,
              borderRightColor: sideColor, borderBottomColor: sideColor, borderLeftColor: sideColor,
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
                    {formatNumber(metricas.mae, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}{errorUnit(unidad)}
                  </dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: "var(--ec-muted)", letterSpacing: 0.5 }}>MAPE</dt>
                  <dd style={{ fontSize: 15, fontWeight: 700, color: "var(--ec-ink)", margin: 0 }}>
                    {metricas.mape == null ? text("N/D") : fmtPct(metricas.mape, 2)}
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

function MetricasModelos({ validacion, recomendado, unidad }) {
  const { t, text, formatNumber } = useTranslation();
  const filas = METODOS.filter((m) => validacion?.[m.id]);

  return (
    <div style={{ marginTop: 18 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--ec-control-text)", margin: "0 0 8px" }}>
        {text("Comparativo de modelos — validación retrospectiva")}
      </p>
      <div tabIndex={0} role="region" aria-label={text("Tabla desplazable: comparativo de modelos")} style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
          <thead>
            <tr style={{ textAlign: "right", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
              <th scope="col" style={{ padding: "7px 8px", textAlign: "left" }}>{text("Modelo")}</th>
              <th scope="col" style={{ padding: "7px 8px", textAlign: "left" }}>{text("Rol")}</th>
              <th scope="col" style={{ padding: "7px 8px" }}>MAE{errorUnit(unidad)}</th>
              <th scope="col" style={{ padding: "7px 8px" }}>MAPE (%)</th>
              <th scope="col" style={{ padding: "7px 8px" }}>RMSE{errorUnit(unidad)}</th>
              <th scope="col" style={{ padding: "7px 8px" }}>sMAPE (%)</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((m) => {
              const metricas = validacion[m.id];
              const isRecommended = m.id === recomendado;
              return (
                <tr key={m.id} style={{ background: isRecommended ? colors.accentSoftBg : "transparent", borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: "7px 8px", fontWeight: isRecommended ? 700 : 500, textAlign: "left" }}>
                    {text(m.nombre)}{isRecommended ? ` · ${text("menor error")}` : ""}
                  </td>
                  <td style={{ padding: "7px 8px", textAlign: "left", color: "var(--ec-muted)" }}>{text(m.rol)}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.mae, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>
                    {metricas.mape == null ? text("N/D") : formatNumber(metricas.mape, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.rmse, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</td>
                  <td style={{ padding: "7px 8px", textAlign: "right" }}>{formatNumber(metricas.smape, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 11, color: "var(--ec-muted)", margin: "8px 0 0" }}>
        {t("proj_table_note")}
      </p>
    </div>
  );
}

function PibVsFmiPanel({ data }) {
  const { t, text, formatNumber, language } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const edicion = weoEdition(data.fuente_externa, language);
  const metodo = text(formatMetodo(data.metodo_sistema));
  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: "0 0 12px", lineHeight: 1.5 }}>
        {t("pib_intro", { method: metodo, edition: edicion })}{" "}
        {text("Diferencia absoluta promedio:")} <strong>{formatConUnidad(formatNumber, language, data.diferencia_absoluta_pct_promedio, "%")}</strong>.
      </p>
      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
            <th scope="col" style={{ padding: "6px 4px" }}>{text("Año")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{t("pib_col_own", { method: metodo })}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{t("pib_col_weo", { edition: edicion })}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Dif. (%)")}</th>
          </tr>
        </thead>
        <tbody>
          {data.comparacion.map((f) => (
            <tr key={f.anio} style={{ borderBottom: "1px solid var(--ec-border)" }}>
              <td style={{ padding: "6px 4px", fontWeight: 600 }}>{f.anio}</td>
              <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatNumber(f.sistema, { maximumFractionDigits: 0 })}</td>
              <td style={{ padding: "6px 4px", textAlign: "right" }}>{formatNumber(f.fmi_weo, { maximumFractionDigits: 0 })}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600, color: Math.abs(f.diferencia_pct) <= 5 ? colors.positive : colors.warning }}>
                {f.diferencia_pct > 0 ? "+" : ""}{fmtPct(f.diferencia_pct)}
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
  const { t, text, language, formatNumber } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const pct = (v) => formatConUnidad(formatNumber, language, v, "%");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.map((r) => (
        <div key={r.serie_id} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(cleanLabel(r.indicador.replace(/ \(.*/, "")))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label={`${text("Último dato")} (${r.ultimo_observado.anio})`} value={pct(r.ultimo_observado.valor)} />
            <MiniStat label="Proyección 2030" value={pct(r.proyeccion_2030_tendencial)} />
            <MiniStat label="Meta UIT (≥ 95 %)" value={r.cumpliria_meta_2030 ? "Alcanzaría la meta" : "No la alcanzaría"} />
            <MiniStat label="Año estimado de alcance (extrapolación)" value={r.anio_estimado_alcance_meta ?? "Fuera de horizonte"} />
          </div>
        </div>
      ))}
      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: 0, lineHeight: 1.5 }}>
        {text(data.referencia)} {t("meta_uit_note")}
      </p>
    </div>
  );
}

function MetodologiaPanel({ data, unidad }) {
  const { t, text } = useTranslation();
  const reg = data.regresion_lineal;
  const holt = data.holt;
  const arima = data.arima;
  const val = data.validacion;
  const recomendado = val.metodo_recomendado;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ padding: "12px 14px", background: colors.accentSoftBg, borderRadius: 8, border: `1px solid ${colors.accent}` }}>
        <p style={{ fontSize: 13, margin: 0, color: "var(--ec-text)", lineHeight: 1.5 }}>
          <strong style={{ color: colors.warning }}>{text("Método de menor error:")}</strong> {text(formatMetodo(recomendado))}
          {" "}({text("en la validación retrospectiva; referencia operativa, no un veredicto")})
        </p>
        <p style={{ fontSize: 12, margin: "6px 0 0", color: "var(--ec-control-text)", lineHeight: 1.5 }}>
          {text("Holt es el método central del pronóstico; OLS y ARIMA son los dos algoritmos de contraste con los que se verifica su resultado.")}
        </p>
      </div>

      <MetodoBloque titulo="Holt (suavizado exponencial doble)" rol="Método central" backtest={val.holt} unidad={unidad}>
        {holt.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(holt.error)}</p> : (
          <>
            <Stat label="α (nivel)" value={fmt(holt.alpha, 3)} />
            <Stat label="β (tendencia)" value={fmt(holt.beta, 3)} />
          </>
        )}
      </MetodoBloque>

      <MetodoBloque titulo="OLS (regresión lineal)" rol="Algoritmo de contraste" backtest={val.regresion_lineal} unidad={unidad}>
        <Stat label="Pendiente anual" value={`${fmt(reg.pendiente_anual, 3)}${slopeUnit(unidad)}`} />
        <Stat label="R²" value={fmt(reg.r2, 2)} />
        <Stat label="Valor p" value={fmtP(reg.p_value).replace(/^=\s*/, "")} />
      </MetodoBloque>

      <MetodoBloque titulo="ARIMA" rol="Algoritmo de contraste" backtest={val.arima} unidad={unidad}>
        {!arima || arima.error ? <p style={{ fontSize: 12, color: colors.danger }}>{text(arima?.error ?? "No disponible")}</p> : (
          <>
            <Stat label="Orden (p, d, q)" value={`(${arima.orden.join(", ")})`} />
            <Stat label="AIC" value={fmt(arima.aic, 1)} />
          </>
        )}
      </MetodoBloque>

      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: 0 }}>
        {t("proj_method_note")}
      </p>
    </div>
  );
}

function MetodoBloque({ titulo, rol, backtest, unidad, children }) {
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
        <Stat label="Validación retrospectiva (MAE / MAPE)" value={`${fmt(backtest.mae, 3)}${errorUnit(unidad)} / ${backtest.mape == null ? "N/D" : fmtPct(backtest.mape, 2)}`} />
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
  const { t, text, formatNumber } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const pp = (v) => `${formatNumber(Number(v), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} pp`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.resultados.every((r) => !r.significativo) && (
        <p style={{ fontSize: 13, margin: 0, lineHeight: 1.5, color: "var(--ec-text)" }}>{t("proj_cierre_none")}</p>
      )}
      {data.resultados.map((r) => (
        <div key={r.indicador} style={{ padding: "12px 14px", background: "var(--ec-control)", borderRadius: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ec-text)", marginBottom: 6 }}>
            {text(cleanLabel(r.indicador.replace(/ \(.*/, "")))}
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MiniStat label="Brecha actual" value={pp(r.brecha_actual_pp)} />
            <MiniStat label="Tendencia" value={r.tendencia} />
            <MiniStat label="Año de cierre (extrapolación lineal)"
              value={formatAnioCierre(r.anio_estimado_cierre, r.significativo)} />
            <MiniStat label="Brecha proyectada 2030 (extrapolación)" value={pp(r.brecha_proyectada_2030_pp)} />
          </div>
          {!r.significativo && (
            <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "8px 0 0" }}>
              {t("proj_trend_caution", { p: fmtP(r.p_value), r2: fmt(r.r2, 2) })}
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

function formatAnioCierre(anio, significativo) {
  if (!anio) return "No estimable";
  if (anio > LIMITE_ANIO_CONFIABLE) return `> ${LIMITE_ANIO_CONFIABLE} (no confiable)`;
  if (!significativo) return `${anio} (no confiable)`;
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
  const { t, text } = useTranslation();
  if (data?.error) return <ErrorMsg message={data.error} />;
  const edu = data.coeficientes.find((c) => c.codigo === "SE.XPD.TOTL.GD.ZS");
  const control = data.control_tendencia;
  return (
    <div>
      <p style={{ fontSize: 12.5, color: "var(--ec-text)", margin: "0 0 10px", lineHeight: 1.5 }}>{t("reg_intro", { n: data.n_observaciones })}</p>
      <p style={{ fontSize: 12, color: "var(--ec-faint)", margin: "0 0 12px" }}>
        {text("Variable dependiente:")} <strong>{text(cleanLabel(data.variable_dependiente))}</strong> ·
        n = {data.n_observaciones} ({data.anios.min}–{data.anios.max}) ·
        R² = {fmt(data.r2, 2)} ({text("ajustado")} {fmt(data.r2_ajustado, 2)})
      </p>
      <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", color: "var(--ec-muted)", borderBottom: "1px solid var(--ec-border)" }}>
            <th scope="col" style={{ padding: "6px 4px" }}>{text("Variable")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Coeficiente")}</th>
            <th scope="col" style={{ padding: "6px 4px", textAlign: "right" }}>{text("Valor p")}</th>
          </tr>
        </thead>
        <tbody>
          {data.coeficientes.map((c) => (
            <tr key={c.codigo} style={{ borderBottom: "1px solid var(--ec-border)" }}>
              <td style={{ padding: "6px 4px" }}>{text(cleanLabel(c.variable))}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600 }}>{fmt(c.coeficiente, 4)}</td>
              <td style={{ padding: "6px 4px", textAlign: "right", fontWeight: 600, color: c.significativo ? colors.positive : colors.neutral }}>
                {fmtP(c.p_value).replace(/^=\s*/, "")} {c.significativo ? "*" : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: 12, color: "var(--ec-muted)", margin: "8px 0 0" }}>{t("reg_star_note")}</p>
      <div style={{ fontSize: 12, color: "var(--ec-muted)", margin: "12px 0 0", lineHeight: 1.5, display: "grid", gap: 6 }}>
        <p style={{ margin: 0 }}>{t("reg_fit", { pct: fmt(data.r2 * 100, 1), r2: fmt(data.r2, 2), n: data.n_observaciones })}</p>
        {data.coeficientes.filter((c) => c.codigo !== "const").map((c) => (
          <p key={c.codigo} style={{ margin: 0 }}>
            {t("reg_coef", {
              variable: text(cleanLabel(c.variable)), coef: `${c.coeficiente > 0 ? "+" : "−"}${fmt(Math.abs(c.coeficiente), 4)}`,
              p: fmtP(c.p_value), sig: t(c.significativo ? "reg_significant" : "reg_not_significant"),
            })}
          </p>
        ))}
        {edu && edu.coeficiente < 0 && <p style={{ margin: 0 }}>{t("reg_edu_caveat", { p: fmtP(edu.p_value) })}</p>}
        {control && <p style={{ margin: 0 }}>{t(control.p_value > 0.05 ? "reg_trend_control_ns" : "reg_trend_control_sig", { p: fmt(control.p_value, 3), r2: fmt(control.r2, 2) })}</p>}
      </div>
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

// Unit of MAE/RMSE: the unit of the series (percentage points for series in %).
function errorUnit(unidad) {
  if (!unidad) return "";
  return unidad === "%" ? " pp" : unidad;
}

function slopeUnit(unidad) {
  if (!unidad) return "/año";
  return unidad === "%" ? " pp/año" : `${unidad}/año`;
}

const MESES_ES = { January: "enero", February: "febrero", March: "marzo", April: "abril", May: "mayo", June: "junio", July: "julio", August: "agosto", September: "septiembre", October: "octubre", November: "noviembre", December: "diciembre" };

// "World Economic Outlook (April 2026)" -> "abril de 2026" (ES) / "April 2026" (EN).
function weoEdition(fuente, language) {
  const m = /\((\w+) (\d{4})\)/.exec(String(fuente ?? ""));
  if (!m) return String(fuente ?? "");
  return language === "en" ? `${m[1]} ${m[2]}` : `${MESES_ES[m[1]] ?? m[1]} de ${m[2]}`;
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
  if (!years.length) return "sin período";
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
