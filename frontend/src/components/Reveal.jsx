import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Mounts its children the first time they approach the viewport, so charts draw in
// (once) when they become visible. With reduced motion, or without IntersectionObserver,
// children render immediately.
export default function Reveal({ children, minHeight = 0 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen || reduced || typeof IntersectionObserver === "undefined") return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(node);
    return () => io.disconnect();
  }, [seen, reduced]);
  const show = seen || reduced || typeof IntersectionObserver === "undefined";
  return <div ref={ref} style={show ? undefined : { minHeight }}>{show ? children : null}</div>;
}
