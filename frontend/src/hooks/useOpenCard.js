import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useReducedMotion } from "./useReducedMotion";
import { withViewTransition } from "./viewTransition";

const parseHash = (hash) => (hash.length > 1 ? decodeURIComponent(hash.slice(1)) : null);

// The URL hash stays the shareable record of which card is expanded
// (`/detalles#hogares-internet`), but the open card lives in local state so the
// change can be applied inside a View Transition: every card morphs smoothly to its
// new grid position/size. One card open at a time; Esc collapses it; the open card is
// scrolled into view (also on first load from a deep link).
export function useOpenCard(ready = true) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState(() => parseHash(hash));
  const [seenHash, setSeenHash] = useState(hash);
  const placed = useRef(null);
  // Inbound changes (palette links, back/forward, pasted URLs) win over local state.
  if (hash !== seenHash) {
    setSeenHash(hash);
    setOpenId(parseHash(hash));
  }

  const setOpen = useCallback((id) => {
    const names = [...document.querySelectorAll(".xcard[id]")].map((el) => [el, `xc-${el.id}`, "xcard"]);
    placed.current = null;
    withViewTransition(() => setOpenId(id), {
      names,
      // With a transition the new layout is already committed here: snap the card into
      // view so the morph runs from the old box to the final, visible one.
      after: () => {
        if (!id) return;
        placed.current = id;
        document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
      },
    });
    navigate({ hash: id ? `#${id}` : "" }, { replace: true, preventScrollReset: true });
  }, [navigate]);
  const toggle = useCallback((id) => setOpen(openId === id ? null : id), [openId, setOpen]);
  const close = useCallback(() => setOpen(null), [setOpen]);

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openId, close]);

  useEffect(() => {
    if (!openId || !ready || placed.current === openId) return undefined;
    const t = setTimeout(() => {
      document.getElementById(openId)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(t);
  }, [openId, ready, reduced]);

  return { openId, toggle, close };
}
