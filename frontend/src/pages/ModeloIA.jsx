import { useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { ResponsiveContainer,
  Card, KpiCard, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote, FuenteNote, SegmentedControl, ChartDataTable,
} from "../components/ui";
import { axisProps, gridProps, legendProps, numberTick, responsiveTwoCol } from "../components/chartUtils";
import { colors, chart, clusterPalette } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
  LineChart, Line, Legend, ReferenceLine,
} from "recharts";
import { Link } from "react-router-dom";
import EcuadorMap from "../components/EcuadorMap";
import HogarSimulador from "../components/HogarSimulador";
import { useTranslation } from "../i18n/useTranslation";
import { fmt, fmtPct } from "../services/format";

export default function ModeloIA() {
  const { t } = useTranslation();
  const [anio, setAnio] = useState(null);
  const modelo = useApi(() => api.mlModeloAcceso(anio), [anio]);
  const evolucion = useApi(() => api.mlEvolucionDeterminantes(), []);
  const clustering = useApi(() => api.mlClusteringProvincias(), []);

  return (
    <div>
      <PageHeader
        title="Modelo predictivo (aprendizaje automático)"
        subtitle={t("pp_ai_dek")}
      />
      <section className="explainer" aria-labelledby="ai-explainer-title">
        <div className="kicker">{t("ai_explainer_kicker")}</div>
        <h2 id="ai-explainer-title">{t("ai_explainer_title")}</h2>
        <p>{t("ai_explainer_body")}</p>
        <Link to="/proyecciones" className="link-cta">{t("ai_explainer_link")}</Link>
      </section>

      <HogarSimulador />

      {modelo.loading && <Loading />}
      {modelo.error && <ErrorMsg message={modelo.error} />}
      {modelo.data && !modelo.loading && !modelo.error && (
        <div className="refreshable" data-refreshing={modelo.refreshing || undefined} aria-busy={modelo.refreshing}>
          <ContenidoModelo data={modelo.data} anio={anio} setAnio={setAnio} />
        </div>
      )}

      <SectionTitle hint={t("pp_ai_sections_hint_evo")}>
        Evolución de los determinantes (2022-2025)
      </SectionTitle>
      {evolucion.loading && <Loading />}
      {evolucion.error && <ErrorMsg message={evolucion.error} />}
      {evolucion.data && !evolucion.loading && !evolucion.error && (
        <EvolucionDeterminantes data={evolucion.data} />
      )}

      <SectionTitle hint={t("pp_ai_sections_hint_cluster")}>
        Perfiles territoriales de brecha digital
      </SectionTitle>
      {clustering.loading && <Loading />}
      {clustering.error && <ErrorMsg message={clustering.error} />}
      {clustering.data && !clustering.loading && !clustering.error && (
        <ClusteringProvincias data={clustering.data} />
      )}
    </div>
  );
}

function ContenidoModelo({ data, anio, setAnio }) {
  const { t, text, formatNumber } = useTranslation();
  const logistica = data.modelos.regresion_logistica;
  const bosque = data.modelos.random_forest;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <p style={{
          fontSize: 12, fontWeight: 700, color: colors.faint, margin: "0 0 8px",
          textTransform: "uppercase", letterSpacing: "0.04em",
        }}>
          {text("Ola de la encuesta")}
        </p>
        <SegmentedControl
          items={data.anios_disponibles.map((y) => ({ id: y, label: String(y) }))}
          value={anio ?? data.anio}
          onChange={setAnio}
          ariaLabel={text("Ola de la encuesta")}
        />
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <KpiCard title="Hogares analizados" value={formatNumber(data.datos.hogares)}
          subtitle={`${formatNumber(data.datos.hogares_entrenamiento)} entrenamiento / ${formatNumber(data.datos.hogares_prueba)} prueba`} />
        <KpiCard title="AUC · regresión logística" value={fmt(logistica.metricas.auc, 3)}
          subtitle="Área bajo la curva ROC (prueba)" color={chart[0]} />
        <KpiCard title="AUC · bosque aleatorio" value={fmt(bosque.metricas.auc, 3)}
          subtitle="Área bajo la curva ROC (prueba)" color={chart[2]} />
        <KpiCard title="Hogares con internet (muestra del modelo)" value={fmt(data.datos.pct_con_internet_ponderado, 1)} unit="%"
          subtitle={t("ai_weighted_sub", { year: data.anio })} color={chart[4]} />
      </div>

      <SectionTitle hint="Evaluadas sobre la partición de prueba (25 %), ponderadas por el factor de expansión">
        Comparación de modelos
      </SectionTitle>
      <Card style={{ marginBottom: 24 }}>
        <p className="chart-note">{t("ai_metrics_note")}</p>
        <TablaMetricas logistica={logistica} bosque={bosque} />
        <FuenteNote
          fuente="INEC, microdatos ENEMDU-TIC"
          periodo={String(data.anio)}
          extra={`Partición: ${data.metodologia.particion} · Semilla fija: ${data.metodologia.semilla}`}
        />
      </Card>

      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title="Determinantes del acceso — regresión logística" endpoint="/ml/modelo-acceso">
          <ChartNote>{t("pp_ai_coef_note")}</ChartNote>
          <GraficoCoeficientes coeficientes={logistica.coeficientes} />
        </Card>
        <Card title="Importancia de variables — bosque aleatorio" endpoint="/ml/modelo-acceso">
          <ChartNote>{t("pp_ai_imp_note")}</ChartNote>
          <GraficoImportancias importancias={bosque.importancias} />
        </Card>
      </div>

      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title="Matriz de confusión — regresión logística" endpoint="/ml/modelo-acceso">
          <MatrizConfusion matriz={logistica.metricas.matriz_confusion} />
        </Card>
        <Card title="Matriz de confusión — bosque aleatorio" endpoint="/ml/modelo-acceso">
          <MatrizConfusion matriz={bosque.metricas.matriz_confusion} />
        </Card>
      </div>
      <p className="chart-note" style={{ marginTop: -12, marginBottom: 24 }}>{t("pp_ai_cm_note")}</p>
    </div>
  );
}

function TablaMetricas({ logistica, bosque }) {
  const { text } = useTranslation();
  const th = {
    textAlign: "left", padding: "10px 12px", fontSize: 12, fontWeight: 700,
    color: colors.faint, textTransform: "uppercase", letterSpacing: "0.04em",
    borderBottom: `2px solid ${colors.border}`,
  };
  const td = { padding: "9px 12px", fontSize: 13.5, color: colors.text, borderBottom: `1px solid ${colors.border}` };
  const num = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" };
  const filas = [
    ["AUC (ROC)", "auc", 3],
    ["Exactitud", "exactitud", 3],
    ["Precisión", "precision", 3],
    ["Sensibilidad", "sensibilidad", 3],
    ["Especificidad", "especificidad", 3],
    ["F1", "f1", 3],
    ["Tasa sin información (clase mayoritaria)", "tasa_sin_informacion", "pct"],
  ];
  return (
    <div tabIndex={0} role="region" aria-label={text("Tabla desplazable: métricas del modelo")} style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th scope="col" style={th}>{text("Métrica")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Regresión logística")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Bosque aleatorio")}</th>
          </tr>
        </thead>
        <tbody>
          {filas.map(([nombre, clave, formato]) => {
            const a = logistica.metricas[clave];
            const b = bosque.metricas[clave];
            if (a == null || b == null) return null;
            const comparable = formato !== "pct";
            const mejorA = comparable && a >= b;
            const mostrar = (v) => (formato === "pct" ? fmtPct(v * 100) : fmt(v, 3));
            return (
              <tr key={clave}>
                <td style={{ ...td, fontWeight: 600 }}>{text(nombre)}</td>
                <td style={{ ...num, fontWeight: comparable && mejorA ? 700 : 400, color: comparable && mejorA ? colors.ink : colors.text }}>{mostrar(a)}</td>
                <td style={{ ...num, fontWeight: comparable && !mejorA ? 700 : 400, color: comparable && !mejorA ? colors.ink : colors.text }}>{mostrar(b)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function GraficoCoeficientes({ coeficientes }) {
  const { text } = useTranslation();
  const top = coeficientes.slice(0, 12).map((c) => ({
    name: text(c.variable), valor: c.coeficiente, odds: c.odds_ratio,
  }));
  return (
    <>
    <ResponsiveContainer width="100%" height={Math.max(320, top.length * 30)}>
      <BarChart data={top} layout="vertical" margin={{ left: 10, right: 30 }}>
        <CartesianGrid {...gridProps} horizontal={false} />
        <XAxis type="number" {...axisProps} tickFormatter={numberTick} />
        <YAxis type="category" dataKey="name" {...axisProps} width={210} />
        <Tooltip formatter={(v, _n, item) => [`coef. ${fmt(v, 3)} · OR ${fmt(item.payload.odds, 3)}`, text("Coeficiente (asociación)")]} />
        <ReferenceLine x={0} stroke={colors.ink} />
        <Bar dataKey="valor" radius={[0, 4, 4, 0]} isAnimationActive={false}>
          {top.map((d) => (
            <Cell key={d.name} fill={d.valor >= 0 ? chart[0] : chart[1]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
    <ChartDataTable data={top} caption={text("Coeficientes de los determinantes del acceso")} />
    </>
  );
}

function GraficoImportancias({ importancias }) {
  const { text } = useTranslation();
  const top = importancias.slice(0, 12).map((i) => ({ name: text(i.variable), valor: i.importancia }));
  return (
    <>
    <ResponsiveContainer width="100%" height={Math.max(320, top.length * 30)}>
      <BarChart data={top} layout="vertical" margin={{ left: 10, right: 30 }}>
        <CartesianGrid {...gridProps} horizontal={false} />
        <XAxis type="number" {...axisProps} tickFormatter={numberTick} />
        <YAxis type="category" dataKey="name" {...axisProps} width={210} />
        <Tooltip formatter={(v) => [fmt(v, 3), text("Importancia")]} />
        <Bar dataKey="valor" fill={chart[2]} radius={[0, 4, 4, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
    <ChartDataTable data={top} caption={text("Importancia de variables — bosque aleatorio")} />
    </>
  );
}

function MatrizConfusion({ matriz }) {
  const { text, formatNumber } = useTranslation();
  const total = Object.values(matriz).reduce((a, b) => a + b, 0);
  const celdas = [
    { etiqueta: "Verdaderos negativos", valor: matriz.verdaderos_negativos, correcto: true, desc: "Sin internet, predicho sin internet" },
    { etiqueta: "Falsos positivos", valor: matriz.falsos_positivos, correcto: false, desc: "Sin internet, predicho con internet" },
    { etiqueta: "Falsos negativos", valor: matriz.falsos_negativos, correcto: false, desc: "Con internet, predicho sin internet" },
    { etiqueta: "Verdaderos positivos", valor: matriz.verdaderos_positivos, correcto: true, desc: "Con internet, predicho con internet" },
  ];
  return (
    <div>
      <div className="confusion-matrix-grid">
        {celdas.map((c) => (
          <div key={c.etiqueta} style={{
            padding: "14px 16px", borderRadius: 10,
            background: c.correcto ? "var(--ec-success-bg)" : "var(--ec-error-bg)",
            border: `1px solid ${c.correcto ? "var(--ec-success-border)" : "var(--ec-error-border)"}`,
          }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: c.correcto ? colors.positive : colors.danger, textTransform: "uppercase", letterSpacing: "0.03em" }}>
              {text(c.etiqueta)}
            </p>
            <p style={{ margin: "6px 0 2px", fontSize: 26, fontWeight: 700, color: colors.ink, fontVariantNumeric: "tabular-nums" }}>
              {formatNumber(c.valor)}
              <span style={{ fontSize: 13, fontWeight: 600, color: colors.muted, marginLeft: 6 }}>
                ({fmtPct((c.valor / total) * 100)})
              </span>
            </p>
            <p style={{ margin: 0, fontSize: 12, color: colors.muted }}>{text(c.desc)}</p>
          </div>
        ))}
      </div>
      <FuenteNote extra={`Hogares de prueba: ${formatNumber(total)} · Umbral de clasificación: ${formatNumber(0.5, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`} />
    </div>
  );
}

function EvolucionDeterminantes({ data }) {
  const { t, text } = useTranslation();
  const variables = data.variables.slice(0, 6);
  const anios = data.anios.map((a) => a.anio);
  const serie = anios.map((anio) => {
    const punto = { anio };
    variables.forEach((v) => {
      const registro = v.serie.find((s) => s.anio === anio);
      punto[v.variable] = registro ? registro.coeficiente : null;
    });
    return punto;
  });

  return (
    <Card style={{ marginBottom: 24 }}>
      <ChartNote>{t("pp_ai_evo_note")}</ChartNote>
      <p className="chart-note">{t("auc_wave_note", {
        single: data.anios.map((a) => `${a.anio}: ${fmt(a.auc, 3)}`).join(" · "),
        repeated: data.anios.map((a) => `${a.anio}: ${fmt(a.auc_particiones?.auc_media, 3)}`).join(" · "),
        n: data.anios[0]?.auc_particiones?.n_particiones ?? "",
        verdict: aucVerdict(data.anios, t),
      })}</p>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={serie} margin={{ left: 0, right: 30 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="anio" {...axisProps} />
          <YAxis {...axisProps} tickFormatter={numberTick} />
          <Tooltip formatter={(v) => fmt(v, 3)} />
          <Legend {...legendProps} />
          <ReferenceLine y={0} stroke={colors.ink} strokeDasharray="4 4" />
          {variables.map((v, i) => (
            <Line key={v.variable} type="monotone" dataKey={v.variable}
              name={text(v.variable)}
              stroke={chart[i % chart.length]} strokeWidth={2}
              strokeDasharray={i % 2 === 1 ? "6 3" : undefined}
              dot={{ r: 3.5 }} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <FuenteNote
        fuente="INEC, microdatos ENEMDU-TIC ponderados"
        periodo={`${anios[0]}-${anios[anios.length - 1]}`}
        extra="Las variables indicadoras de provincia se incluyen en el modelo como control, pero se omiten del gráfico."
      />
    </Card>
  );
}

// Single-split AUC against the mean over repeated splits: the thesis' reading (§4.5.3) is quoted only when the data show it.
function aucVerdict(anios, t) {
  const single = anios.map((a) => a.auc);
  const repeated = anios.map((a) => a.auc_particiones?.auc_media);
  const parts = anios.map((a) => a.auc_particiones).filter(Boolean);
  const falling = (v) => v.every((x, i) => i === 0 || x < v[i - 1]);
  const rising = (v) => v.every((x, i) => i === 0 || x > v[i - 1]);
  const overlap = parts.length === anios.length && Math.max(...parts.map((p) => p.auc_p025)) <= Math.min(...parts.map((p) => p.auc_p975));
  if (single.length > 1 && falling(single) && !falling(repeated) && !rising(repeated) && overlap) {
    return t("auc_verdict_nonmono", { first: fmt(single[0], 3), last: fmt(single.at(-1), 3), n: parts[0].n_particiones });
  }
  return t("auc_verdict_other");
}

function ClusteringProvincias({ data }) {
  const { t, text } = useTranslation();
  const valueByCode = {};
  const atipicas = data.clusters.filter((c) => c.estimacion_inestable);
  // The thesis' sensitivity result (§4.6) holds for the default choice of k, with a single unstable province apart.
  const sensitivityHolds = Boolean(data.siluetas_por_k) && data.n_clusters === 3 && atipicas.length === 1 && atipicas[0].n_provincias === 1;
  data.clusters.forEach((cluster) => {
    cluster.provincias.forEach((p) => {
      valueByCode[p.provincia_codigo] = { ...p, cluster: cluster.cluster, perfil: cluster.perfil };
    });
  });

  return (
    <div>
      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title={`Mapa de perfiles (${data.anio})`} endpoint="/ml/clustering-provincias">
          <p className="chart-note">{t("cluster_note", { k: data.n_clusters, sil: fmt(data.coeficiente_silueta, 2), from: data.anio_base_variacion, to: data.anio })}</p>
          {atipicas.map((c) => (
            <p key={c.cluster} className="warn-note" role="note" style={{ margin: "0 0 12px" }}>
              <b>{t("cluster_warn_title", { names: c.provincias.map((p) => text(p.provincia)).join(", ") })}</b>{" "}
              {t(sensitivityHolds ? "cluster_warn_body" : "cluster_warn_base")}
            </p>
          ))}
          <EcuadorMap
            valueByCode={valueByCode}
            colorFor={(d) => clusterPalette[d.cluster % clusterPalette.length]}
            labelFor={(nombre, d) => d
              ? `${nombre} — ${text(d.perfil)} · ${text("acceso")} ${fmtPct(d.acceso_total)} · ${text("rural")} ${fmtPct(d.acceso_rural)} · ${text("brecha U-R")} ${fmt(d.brecha_urbano_rural)} pp`
              : `${nombre} — ${text("sin datos")}`}
          />
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12 }}>
            {data.clusters.map((c) => (
              <span key={c.cluster} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: colors.text }}>
                <span style={{ width: 12, height: 12, borderRadius: 3, background: clusterPalette[c.cluster % clusterPalette.length], display: "inline-block" }} />
                {text(c.perfil)} ({c.n_provincias})
              </span>
            ))}
          </div>
          <FuenteNote fuente="INEC, ENEMDU-TIC microdatos ponderados" periodo={String(data.anio)} extra={data.algoritmo} />
        </Card>

        <Card title="Perfiles identificados" endpoint="/ml/clustering-provincias">
          {data.clusters.map((c) => (
            <div key={c.cluster} style={{
              padding: "12px 14px", borderRadius: 10, marginBottom: 10,
              border: `1px solid ${colors.border}`,
              borderLeft: `4px solid ${clusterPalette[c.cluster % clusterPalette.length]}`,
            }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: colors.ink }}>
                {text(c.perfil)}
                <span style={{ fontWeight: 500, color: colors.muted }}> · {c.n_provincias} {text(c.n_provincias !== 1 ? "provincias" : "provincia")}</span>
              </p>
              <p style={{ margin: "6px 0", fontSize: 12.5, color: colors.muted, lineHeight: 1.5 }}>
                {text("Acceso total")} {fmtPct(c.promedios.acceso_total)} · {text("rural")} {fmtPct(c.promedios.acceso_rural)} ·{" "}
                {text("brecha U-R")} {fmt(c.promedios.brecha_urbano_rural)} pp ·{" "}
                {text("variación")} {c.promedios.variacion_total > 0 ? "+" : ""}{fmt(c.promedios.variacion_total)} pp
              </p>
              <p style={{ margin: 0, fontSize: 12.5, color: colors.text, lineHeight: 1.5 }}>
                {c.provincias.map((p) => text(p.provincia)).join(", ")}
              </p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
