import ExpandableCard from "./ExpandableCard";
import { Skeleton } from "./ui";
import { useTranslation } from "../i18n/useTranslation";

// Expandable card for chart sections: eyebrow + title + one-line reading + a cheap preview.
// The expanded body (full chart, table, notes) is passed as children.
export default function ChartCard({ id, eyebrow, title, description, preview, loading, error, color, endpoint, open, onToggle, children }) {
  const { t, text } = useTranslation();
  const summary = (
    <>
      <span className="eyebrow blk">{text(eyebrow)}</span>
      <span className="blk" style={{ fontSize: 18, fontWeight: 800, color: "var(--ec-headline)", marginTop: 6, letterSpacing: "-0.01em", lineHeight: 1.25 }}>{text(title)}</span>
      {loading ? (
        <span className="blk" style={{ marginTop: 14 }}><Skeleton height={140} /></span>
      ) : error ? (
        <span className="blk warning" style={{ marginTop: 12 }}>{t("load_failed")}: {text(error)}</span>
      ) : (
        <>
          {description && <span className="xcard-desc blk">{description}</span>}
          {preview}
        </>
      )}
    </>
  );
  return (
    <ExpandableCard id={id} title={text(title)} accent={color} endpoint={endpoint} summary={summary} open={open && !loading && !error} onToggle={onToggle}>
      {children}
    </ExpandableCard>
  );
}

export function Notes({ method, source, extra }) {
  const { text } = useTranslation();
  return (
    <div className="expanded-cols">
      <div className="method">
        <h4>{text("¿Cómo se lee?")}</h4>
        <p>{text(method)}</p>
      </div>
      <div className="method">
        <h4>{text("Fuente y período")}</h4>
        <p>{text(source)}</p>
        {extra && <p style={{ marginTop: 6, color: "var(--ec-muted)" }}>{text(extra)}</p>}
      </div>
    </div>
  );
}
