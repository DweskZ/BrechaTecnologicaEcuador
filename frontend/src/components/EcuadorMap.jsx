import { useMemo, useState } from "react";
import geo from "../assets/ecuador_provincias.json";
import { colors } from "../theme";
import { useTranslation } from "../i18n/useTranslation";

// Mapa coroplético de Ecuador por provincia (SVG, proyección equirrectangular).
// Galápagos se dibuja en un recuadro aparte para no comprimir el continente.
//
// Props:
//   valueByCode:  { "01": {...}, ... } — datos por código de provincia (DPA INEC).
//   colorFor:     (datos) => color de relleno.
//   labelFor:     (provincia, datos) => texto del tooltip.

const GALAPAGOS = "20";
const W = 760;
const H = 640;
const INSET = { x: 12, y: H - 172, w: 190, h: 160 };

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

function projector(b, width, height, pad = 8) {
  const scale = Math.min(
    (width - pad * 2) / (b.maxX - b.minX),
    (height - pad * 2) / (b.maxY - b.minY),
  );
  const offsetX = (width - (b.maxX - b.minX) * scale) / 2;
  const offsetY = (height - (b.maxY - b.minY) * scale) / 2;
  return ([lon, lat]) => [
    offsetX + (lon - b.minX) * scale,
    offsetY + (b.maxY - lat) * scale,
  ];
}

function toPath(geometry, project) {
  return collectRings(geometry)
    .map((ring) => "M" + ring.map((p) => project(p).map((v) => v.toFixed(1)).join(",")).join("L") + "Z")
    .join("");
}

export default function EcuadorMap({ valueByCode, colorFor, labelFor }) {
  const [hover, setHover] = useState(null);
  const { text } = useTranslation();

  const { mainlandPaths, galapagosPaths } = useMemo(() => {
    const mainland = geo.features.filter((f) => f.properties.provincia_codigo !== GALAPAGOS);
    const galapagos = geo.features.filter((f) => f.properties.provincia_codigo === GALAPAGOS);
    const projMain = projector(bounds(mainland), W, H);
    const projGal = projector(bounds(galapagos), INSET.w, INSET.h, 10);
    return {
      mainlandPaths: mainland.map((f) => ({
        code: f.properties.provincia_codigo,
        name: f.properties.provincia,
        d: toPath(f.geometry, projMain),
      })),
      galapagosPaths: galapagos.map((f) => ({
        code: f.properties.provincia_codigo,
        name: f.properties.provincia,
        d: toPath(f.geometry, projGal),
      })),
    };
  }, []);

  const renderProvince = (p, keyPrefix = "") => {
    const datos = valueByCode[p.code];
    const activo = hover === p.code;
    return (
      <path
        key={keyPrefix + p.code}
        d={p.d}
        fill={datos ? colorFor(datos) : colors.control}
        stroke={activo ? colors.ink : colors.surface}
        strokeWidth={activo ? 2 : 0.8}
        style={{ cursor: "pointer", transition: "stroke 0.1s" }}
        onMouseEnter={() => setHover(p.code)}
        onMouseLeave={() => setHover(null)}
      >
        <title>{labelFor(text(p.name), datos)}</title>
      </path>
    );
  };

  const provinces = [...mainlandPaths, ...galapagosPaths];
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={text("Mapa de Ecuador por provincia")}
        style={{ width: "100%", height: "auto", display: "block" }}>
        {mainlandPaths.map((p) => renderProvince(p))}
        <g>
          <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx={8}
            fill="var(--ec-control)" stroke={colors.border} />
          <text x={INSET.x + 10} y={INSET.y + 18} fontSize={11} fontWeight={700} fill={colors.faint}>
            {text("GALÁPAGOS")}
          </text>
          <g transform={`translate(${INSET.x}, ${INSET.y + 8})`}>
            {galapagosPaths.map((p) => renderProvince(p, "inset-"))}
          </g>
        </g>
      </svg>
      <details className="map-data-details">
        <summary>{text("Ver datos del mapa")}</summary>
        <ul>
          {provinces.map((p) => (
            <li key={p.code}>{labelFor(text(p.name), valueByCode[p.code])}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
