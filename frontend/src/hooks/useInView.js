import { useEffect, useRef, useState } from "react";

// True once the element has entered the viewport (never flips back: animate once).
export function useInView({ rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const supported = typeof IntersectionObserver !== "undefined";
  const [seenState, setSeen] = useState(false);
  const seen = seenState || !supported;
  useEffect(() => {
    if (seen) return undefined;
    const node = ref.current;
    if (!node) return undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { rootMargin });
    io.observe(node);
    return () => io.disconnect();
  }, [seen, rootMargin]);
  return [ref, seen];
}
