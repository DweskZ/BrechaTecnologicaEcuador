import { lazy, Suspense, useState } from "react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { Card, KpiCard, Loading, ErrorMsg, PageHeader, SectionTitle, ChartNote, FuenteNote, SegmentedControl, ChartDataTable } from "../components/ui";
import { ResponsiveContainer } from "../components/ResponsiveContainer";
import { axisProps, gridProps, legendProps, responsiveTwoCol } from "../components/chartUtils";
import { colors, chart, clusterPalette } from "../theme";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
  LineChart, Line, Legend, ReferenceLine,
} from "recharts";
import { Link } from "react-router-dom";
import HogarSimulador from "../components/HogarSimulador";
import { FAIRLIE } from "../services/defensaData";
import { useTranslation } from "../i18n/useTranslation";
import { useInView } from "../hooks/useInView";

const EcuadorMap = lazy(() => import("../components/EcuadorMap"));

export default function ModeloIA() {
  const { t, language } = useTranslation();
  const [anio, setAnio] = useState(null);
  const [evolucionRef, evolucionVisible] = useInView({ rootMargin: "320px" });
  const [clusteringRef, clusteringVisible] = useInView({ rootMargin: "320px" });
  const modelo = useApi(() => api.mlModeloAcceso(anio), [anio]);
  const evolucion = useApi(() => api.mlEvolucionDeterminantes(), [evolucionVisible], evolucionVisible);
  const clustering = useApi(() => api.mlClusteringProvincias(), [clusteringVisible], clusteringVisible);

  return (
    <div>
      <PageHeader
        title="Modelo predictivo (aprendizaje automático)"
        subtitle="Clasificación supervisada del acceso a internet del hogar a partir de sus características socioeconómicas, entrenada sobre microdatos ENEMDU-TIC ponderados por factor de expansión. Se excluye el equipamiento tecnológico como predictor para evitar fuga de información."
      />
      <section className="explainer" aria-labelledby="ai-explainer-title">
        <div className="kicker">{t("ai_explainer_kicker")}</div>
        <h2 id="ai-explainer-title">{t("ai_explainer_title")}</h2>
        <p>{t("ai_explainer_body")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <a href="#fairlie" className="link-cta">{language === "en" ? "View Fairlie decomposition" : "Ver descomposición de Fairlie"}</a>
          <Link to="/proyecciones" className="link-cta">{t("ai_explainer_link")}</Link>
        </div>
      </section>

      <HogarSimulador />

      {modelo.loading && <Loading />}
      {modelo.error && <ErrorMsg message={modelo.error} />}
      {modelo.data && !modelo.loading && !modelo.error && (
        <div className="refreshable" data-refreshing={modelo.refreshing || undefined} aria-busy={modelo.refreshing}>
          <ContenidoModelo data={modelo.data} anio={anio} setAnio={setAnio} />
        </div>
      )}

      <section id="fairlie" aria-label="Fairlie" style={{ margin: "28px 0" }}>
        <SectionTitle hint="Descomposición de brechas de acceso en hogares, 2022–2025">
          Descomposición de Fairlie
        </SectionTitle>
        <FairlieResults />
      </section>

      <section ref={evolucionRef}>
        <SectionTitle hint="Regresión logística reentrenada por ola anual">
          Evolución de los determinantes (2022-2025)
        </SectionTitle>
        {evolucion.loading && <Loading />}
        {evolucion.error && <ErrorMsg message={evolucion.error} />}
        {evolucion.data && !evolucion.loading && !evolucion.error && (
          <EvolucionDeterminantes data={evolucion.data} />
        )}
      </section>

      <section ref={clusteringRef}>
        <SectionTitle hint="K-means sobre el perfil de brecha digital provincial (no supervisado)">
          Perfiles territoriales de brecha digital
        </SectionTitle>
        {clustering.loading && <Loading />}
        {clustering.error && <ErrorMsg message={clustering.error} />}
        {clustering.data && !clustering.loading && !clustering.error && (
          <ClusteringProvincias data={clustering.data} />
        )}
      </section>
    </div>
  );
}

function FairlieResults() {
  const { text, t } = useTranslation();
  const rows = [
    { name: "Zona urbana–rural", ...FAIRLIE.urbanRural },
    { name: "Quintil Q5–Q1", ...FAIRLIE.quintiles },
  ];
  const groups = FAIRLIE.groups.map((row) => ({
    name: t(`def_s11_g_${row.key}`),
    "Zona urbana–rural": row.urbanRural,
    "Quintiles de ingreso": row.quintiles,
  }));
  const th = { textAlign: "left", padding: "9px 10px", borderBottom: `1px solid ${colors.border}`, color: colors.faint };
  const td = { padding: "9px 10px", borderBottom: `1px solid ${colors.border}`, color: colors.text };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16 }}>
      <Card title="Componentes de las brechas">
        <div role="region" tabIndex={0} aria-label={text("Descomposición de brechas, tabla desplazable")} style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 460 }}>
            <caption style={{ textAlign: "left", padding: "8px 10px", color: colors.text }}>Diferencias de acceso y descomposición en puntos porcentuales</caption>
            <thead><tr>{["Comparación", "Brecha total", "Explicada", "Sin explicar", "Proporción explicada"].map((label) => <th scope="col" key={label} style={th}>{label}</th>)}</tr></thead>
            <tbody>{rows.map((row) => <tr key={row.name}>
              <th scope="row" style={{ ...td, textAlign: "left" }}>{row.name}</th>
              <td style={td}>{row.gap.toFixed(1)}</td><td style={td}>{row.explained.toFixed(1)}</td>
              <td style={td}>{row.unexplained.toFixed(1)}</td><td style={td}>{row.explainedPct}%</td>
            </tr>)}</tbody>
          </table>
        </div>
        <p style={{ color: colors.muted, fontSize: 13, lineHeight: 1.55, margin: "12px 0 0" }}>
          En la brecha urbana–rural, el componente sin explicar es 9,9 puntos (IC 95 %: 7,4–12,4). La descomposición atribuye partes de una diferencia observada a las características incluidas en el modelo. No identifica efectos causales ni permite concluir que cambiar una característica produzca ese cambio en el acceso.
        </p>
        <FuenteNote fuente="INEC, microdatos ENEMDU-TIC; descomposición de Fairlie" periodo="2022–2025" extra="Método de descomposición no lineal para resultados binarios · resultados agregados del estudio" />
      </Card>
      <Card title="Contribución de grupos de variables">
        <ChartNote>Contribuciones a la parte explicada, en puntos porcentuales. Valores negativos reducen el componente explicado neto. Las contribuciones dependen de la especificación y del orden de descomposición.</ChartNote>
        <ResponsiveContainer width="100%" height={330}>
          <BarChart data={groups} margin={{ top: 8, right: 18, bottom: 24, left: 8 }}>
            <CartesianGrid {...gridProps} vertical={false} />
            <XAxis dataKey="name" {...axisProps} angle={-15} textAnchor="end" interval={0} height={65} />
            <YAxis {...axisProps} unit=" pp" />
            <Tooltip formatter={(value, name) => [`${Number(value).toFixed(2)} pp`, name]} />
            <Legend />
            <ReferenceLine y={0} stroke={colors.ink} />
            <Bar dataKey="Zona urbana–rural" fill={chart[0]} isAnimationActive={false} />
            <Bar dataKey="Quintiles de ingreso" fill={chart[2]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
        <ChartDataTable data={groups} caption="Contribución de grupos de variables a la parte explicada, puntos porcentuales" />
        <FuenteNote fuente="INEC, microdatos ENEMDU-TIC; descomposición de Fairlie" periodo="2022–2025" />
      </Card>
    </div>
  );
}

function ContenidoModelo({ data, anio, setAnio }) {
  const { text, formatNumber } = useTranslation();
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
        <KpiCard title="AUC · Reg. logística" value={logistica.metricas.auc}
          subtitle="Área bajo la curva ROC (prueba)" color={chart[0]} />
        <KpiCard title="AUC · Random Forest" value={bosque.metricas.auc}
          subtitle="Área bajo la curva ROC (prueba)" color={chart[2]} />
        <KpiCard title="Hogares con internet" value={data.datos.pct_con_internet_ponderado} unit="%"
          subtitle={`Ponderado por fexp, ${data.anio}`} color={chart[4]} />
      </div>

      <SectionTitle hint="Evaluadas sobre la partición de prueba (25%), ponderadas por fexp">
        Comparación de modelos
      </SectionTitle>
      <Card style={{ marginBottom: 24 }}>
        <TablaMetricas logistica={logistica} bosque={bosque} />
        <FuenteNote
          fuente="INEC, microdatos ENEMDU-TIC"
          periodo={String(data.anio)}
          extra={`Partición: ${data.metodologia.particion} · Semilla fija: ${data.metodologia.semilla}`}
        />
      </Card>

      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title="Determinantes del acceso — regresión logística" endpoint="/ml/modelo-acceso">
          <ChartNote>
            Coeficientes estandarizados: barras a la derecha indican asociación con la clase «con
            internet»; a la izquierda, asociación negativa. El odds ratio se interpreta respecto a
            la categoría de referencia cuando corresponde y no equivale a puntos porcentuales de probabilidad.
          </ChartNote>
          <GraficoCoeficientes coeficientes={logistica.coeficientes} />
        </Card>
        <Card title="Importancia de variables — Random Forest" endpoint="/ml/modelo-acceso">
          <ChartNote>
            Importancia por reducción media de impureza (Gini); las barras suman 1. No indica
            dirección del efecto, solo cuánto usa el modelo cada variable.
          </ChartNote>
          <GraficoImportancias importancias={bosque.importancias} />
        </Card>
      </div>

      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title="Matriz de confusión — regresión logística" endpoint="/ml/modelo-acceso">
          <MatrizConfusion matriz={logistica.metricas.matriz_confusion} />
        </Card>
        <Card title="Matriz de confusión — Random Forest" endpoint="/ml/modelo-acceso">
          <MatrizConfusion matriz={bosque.metricas.matriz_confusion} />
        </Card>
      </div>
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
    ["AUC (ROC)", "auc"],
    ["Exactitud", "exactitud"],
    ["Precisión", "precision"],
    ["Sensibilidad (recall)", "sensibilidad"],
    ["F1", "f1"],
  ];
  return (
    <div tabIndex={0} role="region" aria-label={text("Tabla desplazable")} style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th scope="col" style={th}>{text("Métrica")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Regresión logística")}</th>
            <th scope="col" style={{ ...th, textAlign: "right" }}>{text("Random Forest")}</th>
          </tr>
        </thead>
        <tbody>
          {filas.map(([nombre, clave]) => {
            const a = logistica.metricas[clave];
            const b = bosque.metricas[clave];
            const mejorA = a >= b;
            return (
              <tr key={clave}>
                <td style={{ ...td, fontWeight: 600 }}>{text(nombre)}</td>
                <td style={{ ...num, fontWeight: mejorA ? 700 : 400, color: mejorA ? colors.ink : colors.text }}>{a}</td>
                <td style={{ ...num, fontWeight: mejorA ? 400 : 700, color: mejorA ? colors.text : colors.ink }}>{b}</td>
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
        <XAxis type="number" {...axisProps} />
        <YAxis type="category" dataKey="name" {...axisProps} width={210} />
        <Tooltip formatter={(v, _n, item) => [`coef ${v} · OR ${item.payload.odds}`, text("Efecto")]} />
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
        <XAxis type="number" {...axisProps} />
        <YAxis type="category" dataKey="name" {...axisProps} width={210} />
        <Tooltip formatter={(v) => [v, text("Importancia")]} />
        <Bar dataKey="valor" fill={chart[2]} radius={[0, 4, 4, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
    <ChartDataTable data={top} caption={text("Importancia de variables — Random Forest")} />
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
                ({((c.valor / total) * 100).toFixed(1)}%)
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
  const { text } = useTranslation();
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
      <ChartNote>
        Coeficientes estandarizados de la regresión logística reentrenada de forma independiente
        para cada ola anual. Un coeficiente que se acerca a cero pierde peso como determinante;
        uno que se aleja, lo gana. El signo indica asociación con la clase "con internet"; no representa causalidad. AUC por año: {data.anios.map((a) => `${a.anio}: ${a.auc}`).join(" · ")}.
      </ChartNote>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={serie} margin={{ left: 0, right: 30 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="anio" {...axisProps} />
          <YAxis {...axisProps} />
          <Tooltip />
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
        extra="Las dummies de provincia se incluyen en el modelo como control, pero se omiten del gráfico."
      />
    </Card>
  );
}

function ClusteringProvincias({ data }) {
  const { text } = useTranslation();
  const valueByCode = {};
  data.clusters.forEach((cluster) => {
    cluster.provincias.forEach((p) => {
      valueByCode[p.provincia_codigo] = { ...p, cluster: cluster.cluster, perfil: cluster.perfil };
    });
  });

  return (
    <div>
      <div style={{ ...responsiveTwoCol, marginBottom: 24 }}>
        <Card title={`Mapa de perfiles · ${data.anio}`} endpoint="/ml/clustering-provincias">
          <ChartNote>
            Cada provincia se colorea según el clúster asignado por K-means (k = {data.n_clusters},
            coeficiente de silueta {data.coeficiente_silueta}). Rasgos: acceso total, acceso rural,
            brecha urbano-rural y variación {data.anio_base_variacion}-{data.anio}.
          </ChartNote>
          <Suspense fallback={<Loading height={380} />}>
            <EcuadorMap
              valueByCode={valueByCode}
              colorFor={(d) => clusterPalette[d.cluster % clusterPalette.length]}
              labelFor={(nombre, d) => d
                ? `${nombre} — ${text(d.perfil)} · ${text("acceso")} ${d.acceso_total}% · ${text("rural")} ${d.acceso_rural}% · ${text("brecha U-R")} ${d.brecha_urbano_rural} pp`
                : `${nombre} — ${text("sin datos")}`}
            />
          </Suspense>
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
                {text("Acceso total")} {c.promedios.acceso_total}% · {text("rural")} {c.promedios.acceso_rural}% ·
                {text("brecha U-R")} {c.promedios.brecha_urbano_rural} pp ·
                {text("variación")} {c.promedios.variacion_total > 0 ? "+" : ""}{c.promedios.variacion_total} pp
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
