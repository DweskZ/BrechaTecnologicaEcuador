import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

// Animates from 0 to `target`; returns the target immediately when the user
// prefers reduced motion or the target is not available yet.
export function useCountUp(target, duration = 1400) {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduced || target == null) return undefined;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduced]);

  return reduced || target == null ? target : current;
}
