import { useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "../i18n/useTranslation";

// Card that expands in place to span the full grid width.
// - The header is a real <button> (aria-expanded / aria-controls) so Enter/Space work natively.
// - Expanded content is mounted only while open (charts measure correctly) and animated
//   with a CSS grid-template-rows transition (no JS layout measuring).
// - `open` is controlled by the parent (URL hash), `onToggle` flips it.
export default function ExpandableCard({ id, title, summary, open, onToggle, accent, children }) {
  const { t } = useTranslation();
  const triggerRef = useRef(null);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  const panelId = `${id}-panel`;

  const collapse = () => {
    onToggle();
    triggerRef.current?.focus();
  };

  return (
    <article id={id} className={`xcard${open ? " is-open" : ""}`} style={accent ? { "--accent": accent } : undefined}>
      {accent && <span className="xcard-accent" aria-hidden="true" />}
      <button
        ref={triggerRef}
        type="button"
        className="xcard-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${title}. ${open ? t("card_collapse_detail") : t("card_expand_detail")}`}
        onClick={onToggle}
      >
        {summary}
        <span className="xcard-cta" aria-hidden="true">
          {open ? t("card_close") : t("card_view")} <ChevronDown size={15} />
        </span>
      </button>
      <div
        id={panelId}
        className="xcard-panel"
        role="region"
        aria-label={`${t("card_detail")}: ${title}`}
        data-open={open}
        inert={!open}
        onTransitionEnd={(e) => { if (e.target === e.currentTarget && !open) setMounted(false); }}
      >
        <div className="xcard-panel-inner">
          {mounted && (
            <div className="xcard-body">
              {children}
              <div>
                <button type="button" className="btn-ghost" onClick={collapse}>
                  <ChevronUp size={15} aria-hidden="true" /> {t("card_collapse_btn")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
