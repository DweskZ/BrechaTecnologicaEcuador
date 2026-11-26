import { Suspense, cloneElement, isValidElement, lazy, useContext } from "react";
import { FigureScaleContext } from "./figureScale";
import { useInView } from "../hooks/useInView";

const ChartFrame = lazy(() => import("./ChartFrame"));

// Keeps chart rendering out of the shared UI bundle used by non-chart routes.
export function ResponsiveContainer({ children, height, ...props }) {
  const scale = useContext(FigureScaleContext);
  const [ref, seen] = useInView({ rootMargin: "240px" });
  const visual = isValidElement(children) ? cloneElement(children, { accessibilityLayer: false }) : children;
  const scaledHeight = typeof height === "number" ? Math.round(height * scale) : height;
  return (
    <div ref={ref} aria-hidden="true" style={typeof scaledHeight === "number" ? { height: scaledHeight } : undefined}>
      {seen && (
        <Suspense fallback={null}>
          <ChartFrame {...props} height={scaledHeight}>{visual}</ChartFrame>
        </Suspense>
      )}
    </div>
  );
}

ResponsiveContainer.displayName = "ResponsiveContainer";
