import { Children, cloneElement, isValidElement, useState } from "react";
import { ResponsiveContainer as RechartsResponsiveContainer, Line, Area, Bar, Scatter, Tooltip } from "recharts";
import { useReducedMotion } from "../hooks/useReducedMotion";

const SERIES = [Line, Area, Bar, Scatter];
const DRAW_MS = 500;

// Applies one animation policy to every series of a chart: draw in once (short,
// ease-out) and then switch animation off, so later data/filter changes update in
// place instead of redrawing from zero. Charts that opt out explicitly keep their choice.
function applyMotion(nodes, { reduced, settled, onDone }) {
  return Children.map(nodes, (child) => {
    if (!isValidElement(child)) return child;
    if (SERIES.includes(child.type)) {
      const props = {};
      if (child.props.isAnimationActive === undefined) {
        props.isAnimationActive = !reduced && !settled;
        props.animationDuration = DRAW_MS;
        props.animationEasing = "ease-out";
        props.onAnimationEnd = onDone;
      }
      return cloneElement(child, props);
    }
    if (child.type === Tooltip && child.props.isAnimationActive === undefined) {
      return cloneElement(child, { isAnimationActive: !reduced, animationDuration: 120, animationEasing: "ease-out" });
    }
    return child;
  });
}

// Drop-in replacement for recharts' ResponsiveContainer. Charts are a visual layer whose
// accessible form is a text summary or data table, so recharts' own focusable layer is off
// unless a chart opts in with accessibilityLayer. `debounce` keeps the chart
// at its previous size while a parent is still animating (sidebar, card, figure) and
// redraws once at the final size, instead of squashing on every frame.
export default function ChartFrame({ children, debounce = 140, ...props }) {
  const reduced = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const chart = isValidElement(children)
    ? cloneElement(children, { accessibilityLayer: children.props.accessibilityLayer ?? false }, applyMotion(children.props.children, { reduced, settled, onDone: () => setSettled(true) }))
    : children;
  return <RechartsResponsiveContainer debounce={debounce} {...props}>{chart}</RechartsResponsiveContainer>;
}
