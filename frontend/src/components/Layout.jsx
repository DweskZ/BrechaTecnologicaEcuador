import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, BrainCircuit, Database, GitCompare, TrendingUp, Home, Rocket, Scale, MapPin } from "lucide-react";
import { chart, colors } from "../theme";

const links = [
  { to: "/", icon: Home, label: "Inicio" },
  { to: "/brechas", icon: BarChart3, label: "Brechas" },
  { to: "/correlaciones", icon: GitCompare, label: "Correlaciones" },
  { to: "/tendencias", icon: TrendingUp, label: "Tendencias" },
  { to: "/provincias", icon: MapPin, label: "Provincias" },
  { to: "/proyecciones", icon: Rocket, label: "Proyecciones" },
  { to: "/modelo-ia", icon: BrainCircuit, label: "Modelo IA" },
  { to: "/comparativo", icon: Scale, label: "Comparativo" },
  { to: "/microdatos", icon: Database, label: "Microdatos" },
];

export default function Layout() {
  return (
    <div className="app-shell">
      <nav style={{
        width: 240, background: "#1a1a2e", color: "#fff", padding: "24px 0",
        display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #2c2c44" }}>
          <h2 style={{ fontSize: 17, margin: 0, fontWeight: 700, color: "#aab0ff", letterSpacing: "-0.01em" }}>
            Analítica Ecuador
          </h2>
          <p style={{ fontSize: 12, margin: "5px 0 0", color: "#a8adc4" }}>
            Brecha Digital · ULEAM
          </p>
        </div>
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 2 }}>
          {links.map(({ to, icon: Icon, label }) => (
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
              {label}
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
