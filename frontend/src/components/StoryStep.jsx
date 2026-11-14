import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "../i18n/useTranslation";

// One numbered finding of the data story: claim (headline) + annotated figure + footnote + deep link.
export default function StoryStep({ number, id, title, lead, source, to, figure, endpoint, children }) {
  const { t } = useTranslation();
  const headingId = id ?? `story-${number}`;
  return (
    <section className="finding" aria-labelledby={headingId}>
      <div className="finding-head">
        {number != null && <span className="finding-num" aria-hidden="true">{number}</span>}
        <div style={{ minWidth: 0 }}>
          <h2 id={headingId}>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
      </div>
      <div style={{ marginTop: 18 }}>
        {figure && <div className="fig-num" style={{ marginBottom: 2 }}>{figure}</div>}
        {children}
      </div>
      <div className="finding-foot">
        {source && <p className="figure-note" style={{ maxWidth: "46rem" }}><b>{t("note_label")}</b> {source}</p>}
        {endpoint && <code className="api-chip" title={t("fig_api_endpoint")}>GET /api{endpoint}</code>}
        {to && (
          <Link to={to} className="link-cta">
            {t("see_detail")} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
