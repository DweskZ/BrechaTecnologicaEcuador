import { useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useReducedMotion } from "./useReducedMotion";

// The URL hash is the single source of truth for which card is expanded:
// `/detalles#hogares-internet`. One card open at a time; Esc collapses it;
// the open card is scrolled into view (also on first load from a deep link).
export function useOpenCard(ready = true) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const openId = hash.length > 1 ? decodeURIComponent(hash.slice(1)) : null;

  const setOpen = useCallback(
    (id) => navigate({ hash: id ? `#${id}` : "" }, { replace: true, preventScrollReset: true }),
    [navigate],
  );
  const toggle = useCallback((id) => setOpen(openId === id ? null : id), [openId, setOpen]);
  const close = useCallback(() => setOpen(null), [setOpen]);

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openId, close]);

  useEffect(() => {
    if (!openId || !ready) return undefined;
    const t = setTimeout(() => {
      document.getElementById(openId)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(t);
  }, [openId, ready, reduced]);

  return { openId, toggle, close };
}
