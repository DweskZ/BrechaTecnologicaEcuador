import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, BrainCircuit, GitCompare, TrendingUp, Home, Rocket, MapPin } from "lucide-react";
import { chart, colors } from "../theme";
import { useTranslation } from "../i18n/useTranslation";

const links = [
  { to: "/", icon: Home, key: "nav_home" },
  { to: "/brechas", icon: BarChart3, key: "nav_gaps" },
  { to: "/correlaciones", icon: GitCompare, key: "nav_correlations" },
  { to: "/tendencias", icon: TrendingUp, key: "nav_trends" },
  { to: "/provincias", icon: MapPin, key: "nav_provinces" },
  { to: "/proyecciones", icon: Rocket, key: "nav_projections" },
  { to: "/modelo-ia", icon: BrainCircuit, key: "nav_ai" },
];

export default function Layout() {
  const { t, language, setLanguage } = useTranslation();
  return (
    <div className="app-shell">
      <nav style={{
        width: 240, background: "#1a1a2e", color: "#fff", padding: "24px 0",
        display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #2c2c44" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <img
              src="/analitica-ecuador-logo.png"
              alt=""
              width="42"
              height="42"
              style={{ objectFit: "contain", flexShrink: 0 }}
            />
            <h2 style={{ fontSize: 17, margin: 0, fontWeight: 700, color: "#aab0ff", letterSpacing: "-0.01em" }}>
              {t("brand")}
            </h2>
          </div>
          <p style={{ fontSize: 12, margin: "5px 0 0", color: "#a8adc4" }}>
            {t("brand_subtitle")}
          </p>
        </div>
        <div style={{ padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 11, color: "#a8adc4", textTransform: "uppercase" }}>{t("language_label")}</span>
          {["es", "en"].map((value) => (
            <button key={value} type="button" onClick={() => setLanguage(value)}
              aria-pressed={language === value}
              style={{ border: 0, borderRadius: 5, padding: "4px 7px", cursor: "pointer", color: "#fff", background: language === value ? chart[0] : "#2c2c44", fontSize: 11, fontWeight: 700 }}>
              {value.toUpperCase()}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 2 }}>
          {links.map(({ to, icon: Icon, key }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              style={({ isActive }) => ({
                display: "flex", alignItems: "center", gap: 10,
                padding: "11px 20px", textDecoration: "none", fontSize: 14.5,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? "#fff" : "#c4c8da",
                background: isActive ? `${chart[0]}2e` : "transparent",
                boxShadow: isActive ? `inset 3px 0 0 ${chart[0]}` : "none",
                transition: "all 0.15s",
              })}
            >
              <Icon size={18} />
              {t(key)}
            </NavLink>
          ))}
        </div>
      </nav>
      <main style={{ flex: 1, padding: 28, overflow: "auto", background: colors.bg }}>
        <Outlet />
      </main>
    </div>
  );
}
