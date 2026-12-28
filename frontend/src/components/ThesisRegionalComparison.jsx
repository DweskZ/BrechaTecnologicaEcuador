import { Card } from "./ui";
import { useTranslation } from "../i18n/useTranslation";
import { colors } from "../theme";

// Valores reproducidos de la Tabla 28 de la tesis. La comparación usa el año 2022, salvo Bolivia (2021).
const rows = [
  { pais: "Ecuador", anio: 2022, urbana: 70.1, rural: 38.0, brechaZona: 32.1, q1: 28.1, q5: 93.1, brechaIngreso: 65.0 },
  { pais: "Colombia", anio: 2022, urbana: 67.2, rural: 32.2, brechaZona: 35.0, q1: 36.2, q5: 82.2, brechaIngreso: 46.0 },
  { pais: "Perú", anio: 2022, urbana: 64.6, rural: 20.1, brechaZona: 44.5, q1: 24.8, q5: 79.2, brechaIngreso: 54.4 },
  { pais: "Bolivia", anio: 2021, urbana: 71.1, rural: 25.0, brechaZona: 46.1, q1: 35.0, q5: 70.7, brechaIngreso: 35.7 },
  { pais: "Chile", anio: 2022, urbana: 95.6, rural: 85.6, brechaZona: 10.0, q1: 93.5, q5: 98.0, brechaIngreso: 4.5 },
  { pais: "América Latina y el Caribe", anio: 2022, urbana: 76.7, rural: 39.3, brechaZona: 37.4, q1: 51.3, q5: 85.5, brechaIngreso: 34.1 },
];

export default function ThesisRegionalComparison() {
  const { language } = useTranslation();
  const en = language === "en";
  const title = en ? "Regional comparison of household internet access" : "Acceso de los hogares a internet en la región";
  const columns = en
    ? ["Country or region", "Year", "Urban (%)", "Rural (%)", "Urban–rural (pp)", "Q1 (%)", "Q5 (%)", "Q5–Q1 (pp)"]
    : ["País o región", "Año", "Urbano (%)", "Rural (%)", "Urbano–rural (pp)", "Q1 (%)", "Q5 (%)", "Q5–Q1 (pp)"];
  const number = new Intl.NumberFormat(en ? "en-US" : "es-EC", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const cell = { padding: "10px", textAlign: "right", fontVariantNumeric: "tabular-nums" };
  return (
    <Card title={title}>
      <p style={{ marginTop: 0, lineHeight: 1.6 }}>
        {en
          ? "Ecuador’s urban–rural gap was 32.1 percentage points, below the regional gap of 37.4. Its income gap was 65.0 points, the largest among the five countries shown."
          : "En Ecuador, la brecha urbano-rural fue de 32,1 puntos porcentuales, menor que la regional de 37,4. La diferencia entre los hogares de mayores y menores ingresos alcanzó 65,0 puntos, la más alta de los cinco países comparados."}
      </p>
      <div role="region" tabIndex={0} aria-label={title} style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", minWidth: 740, borderCollapse: "collapse", fontSize: 14 }}>
          <thead><tr style={{ borderBottom: `2px solid ${colors.border}` }}>
            {columns.map((label, i) => <th scope="col" key={label} style={{ ...cell, textAlign: i ? "right" : "left" }}>{label}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.pais} style={{ borderBottom: `1px solid ${colors.border}`, background: r.pais === "Ecuador" ? "var(--ec-control)" : "transparent" }}>
                <th scope="row" style={{ ...cell, textAlign: "left" }}>{en ? ({"Perú":"Peru","América Latina y el Caribe":"Latin America and the Caribbean"}[r.pais] ?? r.pais) : r.pais}</th>
                <td style={cell}>{r.anio}</td>
                {[r.urbana, r.rural, r.brechaZona, r.q1, r.q5, r.brechaIngreso].map((v, i) => <td key={columns[i+2]} style={cell}>{number.format(v)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ lineHeight: 1.5, fontSize: 13 }}>
        {en ? "Gaps are in percentage points (pp). Q1 and Q5 are the lowest and highest income quintiles. Table 28 reports 34.1 pp for the region. Subtracting the displayed rates gives 34.2 pp." : "Las brechas se expresan en puntos porcentuales (pp). Q1 y Q5 son los quintiles de menor y mayor ingreso. La Tabla 28 informa 34,1 pp para la región. Al restar los porcentajes visibles se obtienen 34,2 pp."}
      </p>
      <p style={{ color: colors.muted, lineHeight: 1.55, fontSize: 13 }}>
        {en ? "Source · Thesis, Table 28. ECLAC (2025a), BADEHOG indicators 4891 and 4052, May 2025. Bolivia’s last available year was 2021. Peru’s series breaks in 2023." : "Fuente · Tabla 28 de la tesis. CEPAL (2025a), indicadores 4891 y 4052, BADEHOG, mayo de 2025. El último dato disponible para Bolivia es de 2021. La serie de Perú presenta un quiebre en 2023."}
      </p>
    </Card>
  );
}
