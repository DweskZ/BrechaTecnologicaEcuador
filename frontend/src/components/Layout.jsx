import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BarChart3, BrainCircuit, GitCompare, TrendingUp, Home, Rocket, MapPin, Sun, Moon, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { colors } from "../theme";
import { useTranslation } from "../i18n/useTranslation";
import { translate } from "../i18n/translations";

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
  const { t, text, language, setLanguage } = useTranslation();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("sidebar-collapsed") === "true");
  useEffect(() => localStorage.setItem("sidebar-collapsed", String(collapsed)), [collapsed]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#07182c" : "#062b52");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    const page = links.find((link) => link.to === pathname);
    document.title = `${translate(language, page?.key ?? "not_found_title")} · ${translate(language, "document_title")}`;
  }, [language, pathname]);
  useEffect(() => {
    if (previousPath.current !== pathname) mainRef.current?.focus();
    previousPath.current = pathname;
  }, [pathname]);
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">{text("Saltar al contenido")}</a>
      <nav className={collapsed ? "sidebar sidebar-collapsed" : "sidebar"} aria-label={language === "es" ? "Navegación principal" : "Main navigation"} style={{
        width: collapsed ? 76 : 248, background: colors.navBg, color: colors.navText, padding: "24px 0",
        display: "flex", flexDirection: "column", flexShrink: 0,
        boxShadow: "8px 0 28px rgba(6, 43, 82, 0.12)", zIndex: 1,
      }}>
        <div className="sidebar-header" style={{ padding: collapsed ? "0 14px 20px" : "0 20px 20px", borderBottom: `1px solid ${colors.navBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            {!collapsed && <>
              <span style={{
                width: 48, height: 48, display: "grid", placeItems: "center", flexShrink: 0,
                background: "rgba(255,255,255,0.96)", borderRadius: 12,
                boxShadow: `0 0 0 2px ${colors.accent}, 0 6px 16px rgba(0,0,0,0.18)`,
              }}>
                <img src="/analitica-ecuador-logo.png" alt="" width="42" height="42" style={{ objectFit: "contain" }} />
              </span>
              <span style={{ fontSize: 17, margin: 0, fontWeight: 750, color: colors.navText, letterSpacing: "-0.01em", lineHeight: 1.15 }}>
                {t("brand")}
              </span>
            </>}
            <button type="button" className="sidebar-toggle" onClick={() => setCollapsed((value) => !value)}
              aria-label={collapsed ? (language === "es" ? "Expandir menú" : "Expand menu") : (language === "es" ? "Colapsar menú" : "Collapse menu")}
              aria-controls="sidebar-navigation"
              title={collapsed ? (language === "es" ? "Expandir menú" : "Expand menu") : (language === "es" ? "Colapsar menú" : "Collapse menu")}
              style={{ marginLeft: "auto", width: 44, minWidth: 44, height: 44, padding: 0, display: "grid", placeItems: "center", border: `1px solid ${colors.navBorder}`, borderRadius: 8, background: colors.navSurface, color: colors.navText, cursor: "pointer" }}>
              {collapsed ? <PanelLeftOpen size={20} aria-hidden="true" /> : <PanelLeftClose size={20} aria-hidden="true" />}
            </button>
          </div>
          {!collapsed && <><p style={{ fontSize: 12, margin: "5px 0 0", color: colors.navMuted, lineHeight: 1.45 }}>
            {t("brand_subtitle")}
          </p>
          <div className="brand-signature" aria-hidden="true" /></>}
        </div>
        {!collapsed && <div className="sidebar-preferences" style={{ padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 6 }}>
          <div role="group" aria-label={t("language_label")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span aria-hidden="true" style={{ fontSize: 11, color: colors.navMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginRight: 2 }}>{t("language_label")}</span>
            {["es", "en"].map((value) => (
            <button key={value} type="button" onClick={() => setLanguage(value)}
              className="language-button"
              aria-pressed={language === value}
              style={{
                border: `1px solid ${language === value ? colors.accent : colors.navBorder}`,
                width: 44, minHeight: 44, borderRadius: 8, padding: "4px 8px", cursor: "pointer",
                color: language === value ? colors.navBg : colors.navText,
                background: language === value ? colors.accent : colors.navSurface,
                fontSize: 11, fontWeight: 800,
              }}>
              {value.toUpperCase()}
            </button>
            ))}
          </div>
          <button type="button" className="theme-button" onClick={() => setDark((value) => !value)}
            aria-label={dark ? (language === "es" ? "Activar modo claro" : "Switch to light mode") : (language === "es" ? "Activar modo oscuro" : "Switch to dark mode")}
            title={dark ? (language === "es" ? "Activar modo claro" : "Switch to light mode") : (language === "es" ? "Activar modo oscuro" : "Switch to dark mode")}
            style={{ marginLeft: "auto", width: 44, minWidth: 44, height: 44, padding: 0, display: "grid", placeItems: "center",
              border: `1px solid ${colors.navBorder}`, borderRadius: 8, background: colors.navSurface,
              color: colors.navText, cursor: "pointer" }}>
            {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
        </div>}
        <div id="sidebar-navigation" className="sidebar-navigation" style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 2 }}>
          {links.map(({ to, icon: Icon, key }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="nav-link"
              aria-label={collapsed ? t(key) : undefined}
              title={collapsed ? t(key) : undefined}
              style={({ isActive }) => ({
                display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: 10,
                padding: collapsed ? "11px 0" : "11px 20px", textDecoration: "none", fontSize: 14.5,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? colors.navText : colors.navMuted,
                background: isActive ? colors.navSurface : "transparent",
                boxShadow: isActive ? `inset 4px 0 0 ${colors.accent}` : "none",
              })}
            >
              <Icon size={18} aria-hidden="true" />
              {!collapsed && t(key)}
            </NavLink>
          ))}
        </div>
      </nav>
      <main id="main-content" ref={mainRef} tabIndex="-1" style={{ flex: 1, minWidth: 0, padding: 28, overflow: "auto", background: "transparent" }}>
        <Outlet />
      </main>
    </div>
  );
}
