import { createElement } from "react";
import { colors, font } from "../theme";
import { fmt, fmtPct, fmtTick } from "../services/format";

export const numberTick = fmtTick;

export const axisProps = { fontSize: font.axis, tick: { fill: colors.muted } };
export const legendProps = { wrapperStyle: { fontSize: font.legend, color: colors.text } };
export const gridProps = { strokeDasharray: "3 3", stroke: colors.border };

export const dotShapes = [
  { r: 3.5, strokeWidth: 1 },
  { r: 4, strokeWidth: 2 },
  { r: 3, strokeWidth: 1 },
  { r: 4.5, strokeWidth: 1 },
  { r: 3.5, strokeWidth: 2 },
  { r: 4, strokeWidth: 1 },
];

export const lineTypes = ["circle", "square", "triangle", "diamond", "cross", "star"];

export const responsiveTwoCol = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
  gap: 20,
};

export function lastPointLabel(data, key, color, unidad = "") {
  let targetIdx = -1;
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i][key] != null) { targetIdx = i; break; }
  }
  return ({ x, y, index, value }) => {
    if (index !== targetIdx || value == null) return null;
    return createElement(
      "text",
      { x: x + 8, y: y + 4, fontSize: 12, fontWeight: 700, fill: color },
      unidad === "%" ? fmtPct(value) : `${fmt(value)}${unidad}`,
    );
  };
}
