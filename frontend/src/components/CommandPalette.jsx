import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";
import geo from "../assets/ecuador_provincias.json";
import { KPI_DEFS } from "../services/kpiDefs";
import { useTranslation } from "../i18n/useTranslation";

const PAGES = [
  ["/", "nav_home"], ["/detalles", "nav_details"], ["/brechas", "nav_gaps"], ["/correlaciones", "nav_correlations"],
  ["/tendencias", "nav_trends"], ["/provincias", "nav_provinces"], ["/proyecciones", "nav_projections"], ["/modelo-ia", "nav_ai"],
];
const FIGURES = [
  ["evolucion-tic", "Evolución de los indicadores TIC"], ["brecha-territorial", "Brecha urbano–rural"],
  ["brecha-quintil", "Quintil 1 (más pobre) vs Quintil 5 (más rico)"], ["territorio-provincias", "Ranking provincial de hogares con internet"],
  ["contexto-regional", "Ecuador frente a sus vecinos"], ["evolucion-regional", "Uso de internet: Ecuador vs la región"],
  ["fuentes-metadatos", "INEC y Banco Mundial en esta investigación"], ["fuentes-comparacion", "Uso de internet: misma realidad, distinta medición"],
];

// Ctrl/Cmd+K palette built on the native <dialog> (modal: focus trap, Esc, inert page).
export default function CommandPalette({ onClose }) {
  const { t, text } = useTranslation();
  const navigate = useNavigate();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const entries = useMemo(() => [
    ...PAGES.map(([to, key]) => ({ id: `p${to}`, group: t("palette_pages"), label: t(key), to })),
    ...KPI_DEFS.map((d) => ({ id: `k${d.id}`, group: t("palette_indicators"), label: t(`kpi_${d.slug}_title`), to: `/detalles#${d.id}` })),
    ...FIGURES.map(([id, label]) => ({ id: `f${id}`, group: t("palette_figures"), label: text(label), to: `/detalles#${id}` })),
    ...geo.features.map((f) => ({ id: `v${f.properties.provincia_codigo}`, group: t("palette_provinces"), label: text(f.properties.provincia), to: `/provincias#${f.properties.provincia_codigo}` })),
  ], [t, text]);
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const results = useMemo(() => {
    const q = norm(query.trim());
    return (q ? entries.filter((e) => norm(e.label).includes(q)) : entries.filter((e) => e.group === t("palette_pages"))).slice(0, 12);
  }, [entries, query, t]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    inputRef.current?.focus();
  }, []);

  const go = (entry) => { onClose(); navigate(entry.to); };
  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (event.key === "Enter" && results[index]) { event.preventDefault(); go(results[index]); }
  };

  return (
    <dialog ref={dialogRef} className="palette" aria-label={t("palette_title")} onClose={onClose} onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}>
      <div className="palette-box">
        <div className="palette-input">
          <Search size={17} aria-hidden="true" />
          <input ref={inputRef} value={query} onChange={(e) => { setQuery(e.target.value); setIndex(0); }} onKeyDown={onKeyDown}
            placeholder={t("palette_placeholder")} aria-label={t("palette_placeholder")} role="combobox" aria-expanded="true"
            aria-controls="palette-list" aria-activedescendant={results[index] ? `pal-${results[index].id}` : undefined} />
          <kbd>Esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="palette-list">
          {results.length === 0 && <li className="palette-empty">{t("palette_empty")}</li>}
          {results.map((e, i) => (
            <li key={e.id} id={`pal-${e.id}`} role="option" aria-selected={i === index} className={i === index ? "on" : undefined}
              onMouseEnter={() => setIndex(i)} onClick={() => go(e)}>
              <span className="palette-group">{e.group}</span>
              <span className="palette-label">{e.label}</span>
              {i === index && <CornerDownLeft size={14} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
