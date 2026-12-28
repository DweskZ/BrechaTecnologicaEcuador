import { useTranslation } from "../i18n/useTranslation";
import "./ResearchGuide.css";

const sections = {
  "/": ["1–4", "INEC · Banco Mundial", "¿Cómo se distribuye el acceso a la tecnología en Ecuador?", "How is access to technology distributed in Ecuador?", "Compare la evolución del acceso, las diferencias entre hogares y las proyecciones. Tener conexión en casa y usar internet son indicadores distintos.", "Compare access over time, gaps between households and projections. Home connectivity and individual internet use are different measures."],
  "/detalles": ["1 · OE2", "INEC · Banco Mundial", "Indicadores y comparabilidad", "Indicators and comparability", "Compruebe la unidad, el año y la población de cada indicador antes de comparar países o territorios.", "Check each indicator’s unit, year and population before comparing countries or territories."],
  "/tendencias": ["1", "INEC · Banco Mundial", "Evolución del acceso", "Access over time", "Compare los cambios en las tasas urbana y rural. Si la tasa urbana disminuye, la brecha puede reducirse aunque el acceso rural siga igual.", "Compare changes in urban and rural rates. A falling urban rate can narrow the gap even if rural access stays the same."],
  "/brechas": ["2", "INEC · CEPAL", "Desigualdad entre hogares y territorios", "Inequality across households and territories", "Compare grupos dentro del mismo período. Las diferencias entre porcentajes se expresan en puntos porcentuales. La Tabla 28 compara 2022, salvo Bolivia (2021).", "Compare groups within the same period. Differences between rates are in percentage points. Table 28 compares 2022, except for Bolivia (2021)."],
  "/provincias": ["2", "INEC", "Distribución territorial", "Geographic distribution", "Compare provincias para el mismo indicador y revise la estabilidad de las estimaciones antes de interpretar su posición.", "Compare provinces on the same indicator and check the estimates’ stability before interpreting rankings."],
  "/correlaciones": ["3", "Banco Mundial", "Asociaciones socioeconómicas", "Socioeconomic associations", "Revise los años comunes y la dirección de cada relación. Dos series pueden crecer juntas por una tendencia temporal compartida.", "Check overlapping years and the direction of each relationship. Two series may rise together because of a shared time trend."],
  "/modelo-ia": ["3", "INEC · ENEMDU-TIC", "Acceso según el perfil del hogar", "Access by household profile", "Compare las probabilidades estimadas para distintos perfiles. La clasificación y la descomposición describen patrones observados y no prueban efectos causales.", "Compare estimated probabilities across profiles. Classification and decomposition describe observed patterns and cannot establish causation."],
  "/proyecciones": ["4", "INEC · Banco Mundial · FMI · UIT", "Escenarios hasta 2030", "Scenarios through 2030", "Compare escenarios y errores históricos. Una tendencia incierta impide fijar una fecha fiable para el cierre de la brecha.", "Compare scenarios and historical errors. An uncertain trend precludes a reliable date for closing the gap."],
};

export default function ResearchGuide({ path }) {
  const { language } = useTranslation();
  const section = sections[path];
  if (!section) return null;
  const [id, source, es, en, note, explanation] = section;
  const english = language === "en";
  return (
    <details className="research-guide">
      <summary>
        <strong>{english ? "SO" : "OE"}{english ? id.replace("OE", "SO") : id}</strong>
        {" "}{english ? en : es}
      </summary>
      <p>{english ? explanation : note}</p>
      <small>{english ? "Sources" : "Fuentes"} · {source}</small>
    </details>
  );
}
