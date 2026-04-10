export function KpiCard({ title, value, unit, subtitle, color = "#7c83ff" }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "20px 24px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08)", flex: "1 1 200px", minWidth: 180,
    }}>
      <p style={{ fontSize: 12, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>
        {title}
      </p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 8 }}>
        <span style={{ fontSize: 32, fontWeight: 700, color }}>{value}</span>
        {unit && <span style={{ fontSize: 14, color: "#888" }}>{unit}</span>}
      </div>
      {subtitle && <p style={{ fontSize: 11, color: "#aaa", margin: "6px 0 0" }}>{subtitle}</p>}
    </div>
  );
}

export function Card({ title, children, style = {} }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: 24,
      boxShadow: "0 1px 3px rgba(0,0,0,0.08)", ...style,
    }}>
      {title && <h3 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px", color: "#333" }}>{title}</h3>}
      {children}
    </div>
  );
}

export function Loading() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 40, color: "#888" }}>
      Cargando datos...
    </div>
  );
}

export function ErrorMsg({ message }) {
  return (
    <div style={{
      background: "#fff0f0", color: "#c33", padding: 16, borderRadius: 8,
      border: "1px solid #fcc", fontSize: 14,
    }}>
      Error: {message}
    </div>
  );
}
