import { fmtPct } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";

// Compact CSS-only bars used as a card preview (no recharts, so cheap to render many).
export default function MiniBars({ items, max = 100, format = fmtPct }) {
  const { text } = useTranslation();
  return (
    <span className="preview" aria-hidden="true">
      {items.map((it) => (
        <span key={it.label} className="mini-row">
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{text(it.label)}</span>
          <span className="mini-track">
            <span className="mini-fill blk" style={{ width: `${Math.max(2, (it.value / max) * 100)}%`, background: it.color || "var(--ec-blue)" }} />
          </span>
          <span className="mini-val">{format(it.value)}</span>
        </span>
      ))}
    </span>
  );
}
