import { scaleColor, isUnstable, provinceCallouts } from "../services/mapScale";
import { fmtPct } from "../services/format";
import ProvinceTooltip from "./ProvinceTooltip";
import EcuadorMap from "./EcuadorMap";
import { useTranslation } from "../i18n/useTranslation";

// Provincial access map with the instability hatch and the extreme-province callouts.
// `data` is the GET /analisis/brecha-provincia payload.
export default function ProvinceMap({ data, pinned, setPinned }) {
  const { t, text } = useTranslation();
  const { provincias, nacional } = data;
  const valores = provincias.map((p) => p.total);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const valueByCode = {};
  provincias.forEach((p) => { valueByCode[String(p.provincia_codigo).padStart(2, "0")] = p; });
  return (
    <EcuadorMap
      valueByCode={valueByCode}
      colorFor={(p) => scaleColor(p.total, min, max, nacional)}
      hatchFor={isUnstable}
      callouts={provinceCallouts(provincias, text, t("unstable_short"))}
      selected={pinned}
      onSelect={setPinned}
      labelFor={(name, p) => (p ? `${name}: ${fmtPct(p.total)}${isUnstable(p) ? ` (${t("unstable_short")})` : ""}` : `${name}: ${t("no_data_short")}`)}
      tooltipFor={(name, p) => <ProvinceTooltip name={name} p={p} nacional={nacional} />}
    />
  );
}
