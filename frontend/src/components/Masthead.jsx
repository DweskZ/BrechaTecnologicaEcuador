import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { monthYear } from "../services/format";
import { useTranslation } from "../i18n/useTranslation";
import Ticker from "./Ticker";

// Newspaper masthead: title, double rule, a meta row (section · institution · data
// freshness badge) and the figures ticker. Everything comes from the API.
export default function Masthead({ section }) {
  const { t, language } = useTranslation();
  const quintil = useApi(() => api.brechaQuintil(), []);
  const [online, setOnline] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const ping = () => api.status().then(() => !cancelled && setOnline(true)).catch(() => !cancelled && setOnline(false));
    ping();
    const timer = setInterval(ping, 60000);
    return () => { cancelled = true; clearInterval(timer); };
  }, []);
  const periodo = Array.isArray(quintil.data) ? quintil.data[0]?.periodo : null;
  const year = periodo ? `20${String(periodo).slice(-2)}` : null;
  const state = online === false ? "offline" : online ? "online" : "pending";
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
          <span className="sr-only">{state === "online" ? ` · ${t("api_online")}` : ""}</span>
        </span>
      </div>
      <Ticker />
    </header>
  );
}
