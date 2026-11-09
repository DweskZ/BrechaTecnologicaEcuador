import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

// Count-up only plays when the user has just arrived on a page. Changing a
// filter on the same page (e.g. the survey year) remounts the KPI cards, but
// the numbers should then switch instantly instead of counting up again.
const ENTRY_WINDOW_MS = 3000;
const pageEntry = { path: null, at: 0 };

function registerPage() {
  const path = window.location.pathname;
  if (pageEntry.path !== path) {
    pageEntry.path = path;
    pageEntry.at = performance.now();
  }
}

const withinEntryWindow = () => performance.now() - pageEntry.at < ENTRY_WINDOW_MS;

// Animates from 0 to `target` once `start` is true, but only right after the
// user enters the page. Otherwise (reduced motion, filter change on the same
// page, late data) it returns the final value immediately, with no 0 flash.
export function useCountUp(target, { start = true, duration = 1400 } = {}) {
  const reduced = useReducedMotion();
  const [eligible] = useState(() => {
    registerPage();
    return withinEntryWindow();
  });
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);
  const played = useRef(false);
  const animate = eligible && !reduced && !done && target != null;

  useEffect(() => {
    if (!animate || !start || played.current) return undefined;
    played.current = true;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      setCurrent(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      // Interrupted (StrictMode remount, target change): allow a clean restart
      // instead of leaving the number frozen mid-animation.
      cancelAnimationFrame(raf);
      played.current = false;
    };
  }, [animate, start, target, duration]);

  if (!animate) return target;
  return start ? current : 0;
}
