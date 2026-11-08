import { useId } from "react";

// Minimal inline-SVG sparkline. `points` is [{ x, y }] sorted by x; gaps in x
// (e.g. no 2021 survey) are respected because positions are proportional to x.
export default function Sparkline({ points, color = "var(--ec-blue)", width = 132, height = 44, label }) {
  const gid = useId();
  const clean = (points || []).filter((p) => p.y != null);
  if (clean.length < 2) return null;
  const pad = 4;
  const xs = clean.map((p) => p.x);
  const ys = clean.map((p) => p.y);
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  const [y0, y1] = [Math.min(...ys), Math.max(...ys)];
  const sx = (x) => pad + ((x - x0) / (x1 - x0 || 1)) * (width - pad * 2);
  const sy = (y) => height - pad - ((y - y0) / (y1 - y0 || 1)) * (height - pad * 2);
  const path = clean.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  const last = clean[clean.length - 1];
  const area = `${path} L${sx(last.x).toFixed(1)},${height} L${sx(clean[0].x).toFixed(1)},${height} Z`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} style={{ display: "block", flexShrink: 0 }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={sx(last.x)} cy={sy(last.y)} r="3.5" fill="var(--ec-bg)" stroke={color} strokeWidth="2" />
    </svg>
  );
}
