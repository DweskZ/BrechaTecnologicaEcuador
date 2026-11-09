import { useId, useMemo, useRef, useState } from "react";
import geo from "../assets/ecuador_provincias.json";
import { useTranslation } from "../i18n/useTranslation";

// Mapa coroplético de Ecuador por provincia (SVG, proyección equirrectangular).
// Galápagos se dibuja en un recuadro aparte para no comprimir el continente.
//
// Props:
//   valueByCode:  { "01": {...}, ... } — datos por código de provincia (DPA INEC).
//   colorFor:     (datos) => color de relleno.
//   hatchFor:     (datos) => true si la estimación es inestable (se dibuja con trama).
//   labelFor:     (nombre, datos) => texto accesible / lista de datos.
//   tooltipFor:   (nombre, datos) => nodo del tooltip (hover, foco y fijado).
//   callouts:     [{ code, title, subtitle }] — etiquetas con línea guía (extremos).
//   selected / onSelect: provincia fijada (clic o Enter/Espacio) controlada desde fuera.

const GALAPAGOS = "20";
const MAIN_W = 600;
const MARGIN = 112;
const INSET = { w: 150, h: 118 };

function collectRings(geometry) {
  if (geometry.type === "Polygon") return geometry.coordinates;
  return geometry.coordinates.flat();
}

function bounds(features) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  features.forEach((f) => {
    collectRings(f.geometry).forEach((ring) => {
      ring.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      });
    });
  });
  return { minX, maxX, minY, maxY };
}

function projector(b, width, height, pad = 6, dx = 0) {
  const scale = Math.min((width - pad * 2) / (b.maxX - b.minX), (height - pad * 2) / (b.maxY - b.minY));
  const offsetX = dx + (width - (b.maxX - b.minX) * scale) / 2;
  const offsetY = (height - (b.maxY - b.minY) * scale) / 2;
  return ([lon, lat]) => [offsetX + (lon - b.minX) * scale, offsetY + (b.maxY - lat) * scale];
}

function toPath(geometry, project) {
  return collectRings(geometry)
    .map((ring) => "M" + ring.map((p) => project(p).map((v) => v.toFixed(1)).join(",")).join("L") + "Z")
    .join("");
}

// Centroid of the largest ring (good enough to anchor a label).
function anchorOf(geometry, project) {
  const rings = collectRings(geometry);
  const big = rings.reduce((a, r) => (r.length > a.length ? r : a), rings[0]);
  const pts = big.map(project);
  const x = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const y = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return [x, y];
}

export default function EcuadorMap({ valueByCode, colorFor, hatchFor, labelFor, tooltipFor, callouts = [], selected = null, onSelect }) {
  const [hover, setHover] = useState(null);
  const [pos, setPos] = useState(null);
  const wrapRef = useRef(null);
  const { text, t } = useTranslation();
  const hatchId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const model = useMemo(() => {
    const mainland = geo.features.filter((f) => f.properties.provincia_codigo !== GALAPAGOS);
    const galapagos = geo.features.filter((f) => f.properties.provincia_codigo === GALAPAGOS);
    const b = bounds(mainland);
    const H = Math.round(MAIN_W * (b.maxY - b.minY) / (b.maxX - b.minX));
    const W = MAIN_W + MARGIN * 2;
    const projMain = projector(b, MAIN_W, H, 4, MARGIN);
    const projGal = projector(bounds(galapagos), INSET.w, INSET.h, 14);
    const build = (f, project) => ({
      code: f.properties.provincia_codigo,
      name: f.properties.provincia,
      d: toPath(f.geometry, project),
      anchor: anchorOf(f.geometry, project),
    });
    return { W, H, main: mainland.map((f) => build(f, projMain)), gal: galapagos.map((f) => build(f, projGal)) };
  }, []);

  const { W, H } = model;
  // Bottom-right corner: empty sea/Amazon space south of Morona Santiago, so the
  // inset never overlaps mainland provinces (bottom-left would cover El Oro/Loja).
  const insetPos = { x: W - INSET.w - 4, y: H - INSET.h - 4 };

  const placeAt = (event) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top, w: rect.width });
  };
  const placeFromElement = (code, el) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (rect) setPos({ x: box.left + box.width / 2 - rect.left, y: box.top + box.height / 2 - rect.top, w: rect.width });
    setHover(code);
  };

  const active = hover ?? selected;
  const activeData = active ? valueByCode[active] : null;
  const activeName = active ? text([...model.main, ...model.gal].find((p) => p.code === active)?.name ?? "") : "";

  const renderProvince = (p, galapagos = false) => {
    const datos = valueByCode[p.code];
    const isActive = hover === p.code;
    const isSelected = selected === p.code;
    const hatched = datos && hatchFor?.(datos);
    const stroke = isSelected || isActive ? "var(--ec-ink)" : "var(--ec-bg)";
    return (
      <g key={p.code} transform={galapagos ? `translate(${insetPos.x},${insetPos.y})` : undefined}>
        <path
          d={p.d}
          fill={datos ? colorFor(datos) : "var(--ec-control)"}
          stroke={stroke}
          strokeWidth={isSelected ? 3 : isActive ? 2.4 : 1.2}
          strokeLinejoin="round"
          role={onSelect ? "button" : "img"}
          tabIndex={0}
          aria-label={labelFor(text(p.name), datos)}
          aria-pressed={onSelect ? isSelected : undefined}
          className="map-province"
          style={{ cursor: onSelect ? "pointer" : "default", outlineOffset: 1 }}
          onMouseEnter={() => setHover(p.code)}
          onMouseMove={placeAt}
          onMouseLeave={() => setHover(null)}
          onFocus={(event) => placeFromElement(p.code, event.currentTarget)}
          onBlur={() => setHover(null)}
          onClick={() => onSelect?.(isSelected ? null : p.code)}
          onKeyDown={(event) => {
            if (onSelect && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              onSelect(isSelected ? null : p.code);
            }
          }}
        />
        {hatched && <path d={p.d} fill={`url(#${hatchId})`} stroke="none" pointerEvents="none" />}
        {(isSelected || isActive) && <path d={p.d} fill="none" stroke="var(--ec-ink)" strokeWidth={isSelected ? 3 : 2.4} pointerEvents="none" />}
      </g>
    );
  };

  // Leader-line callouts: west provinces label to the left margin, east to the right.
  const placed = callouts
    .map((c) => ({ ...c, anchor: model.main.find((p) => p.code === c.code)?.anchor }))
    .filter((c) => c.anchor)
    .sort((a, b) => a.anchor[1] - b.anchor[1]);
  const labelled = placed.reduce((acc, c) => {
    const y = Math.max(c.anchor[1], (acc.at(-1)?.y ?? -Infinity) + 58);
    return [...acc, { ...c, y, left: c.anchor[0] < W / 2 }];
  }, []);

  const provinces = [...model.main, ...model.gal];
  return (
    <div>
      <div ref={wrapRef} style={{ position: "relative" }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={text("Mapa de Ecuador por provincia")}
          style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}>
          <defs>
            <pattern id={hatchId} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="var(--ec-bg)" strokeWidth="3.4" />
            </pattern>
          </defs>
          {model.main.map((p) => renderProvince(p))}
          <g>
            <rect x={insetPos.x} y={insetPos.y} width={INSET.w} height={INSET.h} fill="none" stroke="var(--ec-border)" />
            <text x={insetPos.x + 8} y={insetPos.y + 18} fontSize={14} fontWeight={700} fill="var(--ec-faint)" letterSpacing="0.08em">{text("GALÁPAGOS")}</text>
            {model.gal.map((p) => renderProvince(p, true))}
          </g>
          {labelled.map((c) => {
            const x = c.left ? 6 : W - 6;
            const anchor = c.left ? "start" : "end";
            const lineEndX = c.left ? 6 + 100 : W - 6 - 100;
            return (
              <g key={c.code} pointerEvents="none" aria-hidden="true">
                <polyline points={`${c.anchor[0]},${c.anchor[1]} ${lineEndX},${c.y} ${x},${c.y}`} fill="none" stroke="var(--ec-ink)" strokeWidth="1.2" />
                <circle cx={c.anchor[0]} cy={c.anchor[1]} r="4" fill="var(--ec-ink)" stroke="var(--ec-bg)" strokeWidth="1.5" />
                <text x={x} y={c.y - 8} textAnchor={anchor} fontSize={21} fontWeight={800} fill="var(--ec-ink)">{c.title}</text>
                <text x={x} y={c.y + 16} textAnchor={anchor} fontSize={19} fill="var(--ec-muted)">{c.subtitle}</text>
              </g>
            );
          })}
        </svg>
        {active && pos && activeData && tooltipFor && (
          <div className="map-tooltip" role="presentation"
            style={{ left: Math.min(Math.max(pos.x + 14, 4), (pos.w ?? 400) - 214), top: Math.max(pos.y - 12, 0) }}>
            {tooltipFor(activeName, activeData)}
          </div>
        )}
      </div>
      <details className="map-data-details">
        <summary>{t("map_data_summary")}</summary>
        <ul>
          {provinces.map((p) => (
            <li key={p.code}>{labelFor(text(p.name), valueByCode[p.code])}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
