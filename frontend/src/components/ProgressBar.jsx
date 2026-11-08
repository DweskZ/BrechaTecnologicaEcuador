import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Thin tricolor reading-progress bar fixed at the top of the viewport.
export default function ProgressBar() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [pathname]);
  return <div className="read-progress" aria-hidden="true"><div ref={ref} className="read-progress-bar" /></div>;
}
