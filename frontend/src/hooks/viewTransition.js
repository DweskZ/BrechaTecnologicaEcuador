import { flushSync } from "react-dom";

const prefersReduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Runs a React state update inside a View Transition when the browser supports it
// (and the user has not asked for reduced motion); otherwise applies it directly.
// `names` is an optional list of [element, name, class] entries that get a temporary
// view-transition-name (and class, for shared styling) for the duration, so those
// elements morph between layouts.
// `after` runs inside the transition, once the new DOM is committed (e.g. to place the
// scroll). It is skipped when no transition runs, so callers keep an effect-based fallback.
export function withViewTransition(update, { names = [], after, root } = {}) {
  if (prefersReduced() || !document.startViewTransition) {
    update();
    return null;
  }
  names.forEach(([el, name, cls]) => {
    el.style.viewTransitionName = name;
    if (cls) el.style.viewTransitionClass = cls;
  });
  if (root) document.documentElement.dataset.vt = root;
  const transition = document.startViewTransition(() => {
    flushSync(update);
    after?.();
  });
  const cleanup = () => {
    names.forEach(([el]) => {
      el.style.viewTransitionName = "";
      el.style.viewTransitionClass = "";
    });
    if (root) delete document.documentElement.dataset.vt;
  };
  transition.finished.then(cleanup, cleanup);
  return transition;
}
