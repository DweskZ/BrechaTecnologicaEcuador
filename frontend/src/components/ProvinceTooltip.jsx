import { reliabilityOf } from "../theme";
import { fmt, fmtPct, fmtPp, round1 } from "../services/format";
import { isUnstable } from "../services/mapScale";
import { useTranslation } from "../i18n/useTranslation";

export default function ProvinceTooltip({ name, p, nacional }) {
  const { t, text } = useTranslation();
  const rel = reliabilityOf(p.n_muestra ?? 0);
  const diff = round1(p.total - nacional);
  return (
    <>
      <strong>{name}</strong>
      <div className="tt-value">{fmtPct(p.total)}</div>
      <div>{t("tt_vs_national", { diff: fmtPp(diff) })}</div>
      <div>n = {p.n_muestra ?? "—"} · <span style={{ color: rel.color }}>{rel.symbol} {text(rel.label)}</span></div>
      {isUnstable(p) && <div className="tt-warn">{t("tt_unstable", { share: fmt(p.peso_max_sector) })}</div>}
    </>
  );
}

