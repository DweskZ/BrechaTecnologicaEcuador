import ResearchGuide from "./ResearchGuide";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Search, BarChart3, BrainCircuit, GitCompare, TrendingUp, Newspaper, LayoutGrid, Rocket, MapPin, Presentation, Sun, Moon, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n/useTranslation";
import { translate } from "../i18n/translations";
import { withViewTransition } from "../hooks/viewTransition";
import Masthead from "./Masthead";
import ProgressBar from "./ProgressBar";
import CommandPalette from "./CommandPalette";
import { Loading } from "./ui";

const links = [
  { to: "/", icon: Newspaper, key: "nav_home" },
  { to: "/detalles", icon: LayoutGrid, key: "nav_details" },
  { to: "/brechas", icon: BarChart3, key: "nav_gaps" },
  { to: "/correlaciones", icon: GitCompare, key: "nav_correlations" },
  { to: "/tendencias", icon: TrendingUp, key: "nav_trends" },
  { to: "/provincias", icon: MapPin, key: "nav_provinces" },
  { to: "/proyecciones", icon: Rocket, key: "nav_projections" },
  { to: "/modelo-ia", icon: BrainCircuit, key: "nav_ai" },
  { to: "/defensa", icon: Presentation, key: "nav_defense", separated: true },
];

export default function Layout() {
  const { t, language, setLanguage } = useTranslation();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setPaletteOpen((v) => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("sidebar-collapsed") === "true");
  useEffect(() => localStorage.setItem("sidebar-collapsed", String(collapsed)), [collapsed]);
  const applyTheme = (isDark) => {
    const root = document.documentElement;
    root.dataset.theme = isDark ? "dark" : "light";
    root.style.colorScheme = isDark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#18181b" : "#ffffff");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };
  // The whole document cross-fades between themes in one transition (no per-element
  // transitions, so charts, text and surfaces never show a half-switched state).
  const toggleTheme = () => {
    const next = !dark;
    withViewTransition(() => { applyTheme(next); setDark(next); }, { root: "theme" });
  };
  useEffect(() => { applyTheme(dark); }, [dark]);
  useEffect(() => {
    const page = links.find((link) => link.to === pathname);
    document.title = `${translate(language, page?.key ?? "not_found_title")} · ${translate(language, "document_title")}`;
  }, [language, pathname]);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      mainRef.current?.focus({ preventScroll: true });
      // A new page starts at the top (unless the URL points at a card or figure).
      if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    previousPath.current = pathname;
  }, [pathname]);

  const toggleLabel = collapsed ? t("menu_expand") : t("menu_collapse");
  const themeLabel = dark ? t("theme_to_light") : t("theme_to_dark");
  const section = links.find((link) => link.to === pathname);

  return (
    <div className="app-shell">
      <ProgressBar />
      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
      <a className="skip-link" href="#main-content">{t("skip_to_content")}</a>
      <nav className={collapsed ? "sidebar sidebar-collapsed" : "sidebar"} aria-label={t("main_navigation")}>
        <div className="sidebar-header">
          <div className="brand-row">
            <span className="brand-logo"><img src="/analitica-ecuador-logo.png" alt="" width="42" height="42" /></span>
            <span className="brand-name" aria-hidden={collapsed || undefined}>{t("brand")}</span>
            <button type="button" className="icon-btn sidebar-toggle" onClick={() => setCollapsed((value) => !value)}
              aria-label={toggleLabel} aria-controls="sidebar-navigation" title={toggleLabel}>
              {collapsed ? <PanelLeftOpen size={20} aria-hidden="true" /> : <PanelLeftClose size={20} aria-hidden="true" />}
            </button>
          </div>
          <p className="brand-sub" aria-hidden={collapsed || undefined}>{t("brand_subtitle")}</p>
          <div className="brand-signature" aria-hidden="true" />
        </div>
        <div className="sidebar-prefs-wrap" aria-hidden={collapsed || undefined} inert={collapsed}>
          <div className="sidebar-preferences">
            <div role="group" aria-label={t("language_label")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span aria-hidden="true" className="pref-label">{t("language_label")}</span>
              {["es", "en"].map((value) => (
                <button key={value} type="button" onClick={() => setLanguage(value)} className="language-button" aria-pressed={language === value}>
                  {value.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="icon-btn theme-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
              {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <button type="button" className="palette-trigger" onClick={() => setPaletteOpen(true)} aria-keyshortcuts="Control+K Meta+K" aria-label={t("palette_open")} title={t("palette_open")}>
          <Search size={15} aria-hidden="true" />
          <span className="palette-label-text" aria-hidden={collapsed || undefined}>{t("palette_search")}</span><kbd>{navigator.platform.includes("Mac") ? "⌘K" : "Ctrl K"}</kbd>
        </button>
        <div id="sidebar-navigation" className="sidebar-navigation">
          {links.map(({ to, icon: Icon, key, separated }) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `nav-link${isActive ? " active" : ""}${separated ? " nav-link-defense" : ""}`}
              aria-label={collapsed ? t(key) : undefined} title={collapsed ? t(key) : undefined}>
              <Icon size={17} aria-hidden="true" />
              <span className="nav-label" aria-hidden={collapsed || undefined}>{t(key)}</span>
            </NavLink>
          ))}
        </div>
      </nav>
      <main id="main-content" ref={mainRef} tabIndex="-1" className="main">
        <div className="paper">
          <Masthead section={section ? t(section.key) : t("not_found_title")} />
          <div className="page-body">
            <Suspense fallback={<div className="page-enter"><Loading height={420} /></div>}>
              <div key={pathname} className="page-enter"><ResearchGuide path={pathname} /><Outlet /></div>
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
