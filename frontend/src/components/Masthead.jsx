import { Link } from "react-router-dom";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { monthYear } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";
import Ticker from "./Ticker";

// Newspaper masthead with the dataset edition and the figures ticker.
export default function Masthead({ section }) {
  const { t, language } = useTranslation();
  const quintil = useApi(() => api.brechaQuintil(), []);
  const periodo = Array.isArray(quintil.data) ? quintil.data[0]?.periodo : null;
  const year = periodo ? `20${String(periodo).slice(-2)}` : null;
  const state = quintil.error ? "offline" : periodo ? "online" : "pending";
  return (
    <header className="masthead">
      <Link to="/" className="masthead-title" aria-label={t("brand")}>{t("brand")}</Link>
      <div className="masthead-meta">
        <span>{section}{year ? ` · ${t("edition", { year })}` : ""}</span>
        <span>ULEAM · Manta</span>
        <span className={`fresh fresh-${state}`} role="status">
          <i className="fresh-dot" aria-hidden="true" />
          {state === "offline" ? t("api_offline") : periodo ? t("data_as_of", { date: monthYear(periodo, language) }) : (
            <><span className="skeleton fresh-skel" aria-hidden="true" /><span className="sr-only">{t("loading")}</span></>
          )}
        </span>
      </div>
      <Ticker />
    </header>
  );
}
