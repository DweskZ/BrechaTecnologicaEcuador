import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, GitCompare, TrendingUp, Home, Rocket } from "lucide-react";

const links = [
  { to: "/", icon: Home, label: "Dashboard" },
  { to: "/brechas", icon: BarChart3, label: "Brechas" },
  { to: "/correlaciones", icon: GitCompare, label: "Correlaciones" },
  { to: "/tendencias", icon: TrendingUp, label: "Tendencias" },
  { to: "/proyecciones", icon: Rocket, label: "Proyecciones" },
];

export default function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f0f2f5" }}>
      <nav style={{
        width: 240, background: "#1a1a2e", color: "#fff", padding: "24px 0",
        display: "flex", flexDirection: "column", flexShrink: 0,
      }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #333" }}>
          <h2 style={{ fontSize: 16, margin: 0, fontWeight: 700, color: "#7c83ff" }}>
            Analítica Ecuador
          </h2>
          <p style={{ fontSize: 11, margin: "4px 0 0", color: "#888" }}>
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
                padding: "10px 20px", textDecoration: "none", fontSize: 14,
                color: isActive ? "#fff" : "#999",
                background: isActive ? "#7c83ff22" : "transparent",
                borderLeft: isActive ? "3px solid #7c83ff" : "3px solid transparent",
                transition: "all 0.15s",
              })}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
      <main style={{ flex: 1, padding: 28, overflow: "auto" }}>
        <Outlet />
      </main>
    </div>
  );
}
