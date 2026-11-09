import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, StickyNote, Timer, Printer, X, Sun, Moon, Play, Pause, RotateCcw,
} from "lucide-react";
import { useApi } from "../services/useApi";
import { api } from "../services/api";
import { useTranslation } from "../i18n/useTranslation";
import { withViewTransition } from "../hooks/viewTransition";
import SlideBody from "../components/defensa/Slides";
import { SLIDES, TOTAL_SECONDS, formatClock } from "../components/defensa/slideMeta";
import "./defensa.css";

const STAGE_W = 1920;
const STAGE_H = 1080;
const IDLE_MS = 2800;

const parseHash = () => {
  const n = Number.parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isInteger(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0;
};

const isFormControl = (el) => Boolean(el?.closest?.("input, select, textarea, [contenteditable='true'], [role='slider']"));

export default function Defensa() {
  const { t, language, setLanguage } = useTranslation();
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const areaRef = useRef(null);
  const stageRef = useRef(null);
  const [index, setIndex] = useState(parseHash);
  const [pinned, setPinned] = useState(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [scale, setScale] = useState(0.6);
  const [idle, setIdle] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const [timer, setTimer] = useState({ shown: false, running: false, per: SLIDES.map(() => 0) });
  const indexRef = useRef(index);
  useLayoutEffect(() => { indexRef.current = index; }, [index]);

  // The live figures are fetched once for the whole deck (not on every slide change).
  const tic = useApi(() => api.ticSeries(), []);
  const porc = useApi(() => api.ticPorcentajes(), []);
  const prov = useApi(() => api.brechaProvincia(), []);
  const data = useMemo(() => ({ tic, porc, prov }), [tic, porc, prov]);

  const slide = SLIDES[index];
  const title = t(`def_s${slide.n}_title`);

  useEffect(() => { document.title = `${title} · ${t("def_doc_title")}`; }, [title, t]);

  // The URL hash keeps the position across refreshes (/defensa#7).
  useEffect(() => {
    const want = `#${index + 1}`;
    if (window.location.hash !== want) window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${want}`);
  }, [index]);
  useEffect(() => {
    const onHash = () => setIndex(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const goTo = useCallback((target, { instant } = {}) => {
    const next = Math.min(SLIDES.length - 1, Math.max(0, target));
    const current = indexRef.current;
    if (next === current) return;
    setPinned(null);
    const update = () => setIndex(next);
    if (instant) { update(); return; }
    withViewTransition(update, { names: stageRef.current ? [[stageRef.current, "def-stage"]] : [], root: next > current ? "slide-next" : "slide-prev" });
  }, []);

  // Fit the 1920x1080 stage into the free area (shrinks when the notes panel is open).
  useLayoutEffect(() => {
    const area = areaRef.current;
    if (!area) return undefined;
    const fit = () => setScale(Math.min(area.clientWidth / STAGE_W, area.clientHeight / STAGE_H) || 0.5);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  }, []);
  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    withViewTransition(() => {
      const root = document.documentElement;
      root.dataset.theme = next ? "dark" : "light";
      root.style.colorScheme = next ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#18181b" : "#ffffff");
      localStorage.setItem("theme", next ? "dark" : "light");
      setDark(next);
    }, { root: "theme" });
  };

  // Backup: render every slide, one landscape page each, and open the print dialog.
  // Dark theme is switched to light while printing so the PDF is ink-friendly.
  const printDeck = useCallback(() => {
    const wasDark = document.documentElement.dataset.theme === "dark";
    const restore = () => {
      if (wasDark) document.documentElement.dataset.theme = "dark";
      setPrinting(false);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    if (wasDark) document.documentElement.dataset.theme = "light";
    flushSync(() => setPrinting(true));
    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(() => setTimeout(() => window.print(), 1800));
  }, []);

  // Timer: counts the current slide and the whole talk while running.
  useEffect(() => {
    if (!timer.running) return undefined;
    const id = setInterval(() => {
      setTimer((prev) => ({ ...prev, per: prev.per.map((s, i) => (i === indexRef.current ? s + 1 : s)) }));
    }, 1000);
    return () => clearInterval(id);
  }, [timer.running]);
  const elapsed = timer.per.reduce((a, b) => a + b, 0);
  const slideElapsed = timer.per[index];
  const over = slideElapsed > slide.seconds;

  // Keyboard: clickers send PageUp/PageDown; the rest mirror common presentation tools.
  useEffect(() => {
    const onKey = (event) => {
      setIdle(false);
      if (event.ctrlKey || event.metaKey || event.altKey) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "p") { event.preventDefault(); printDeck(); }
        return;
      }
      const inForm = isFormControl(event.target);
      if (event.key === "Escape") {
        if (inForm) { event.target.blur?.(); return; }
        if (!document.fullscreenElement) navigate("/");
        return;
      }
      if (inForm) return;
      switch (event.key) {
        case "ArrowRight": case "PageDown": event.preventDefault(); goTo(indexRef.current + 1); break;
        case "ArrowLeft": case "PageUp": event.preventDefault(); goTo(indexRef.current - 1); break;
        case "Home": event.preventDefault(); goTo(0); break;
        case "End": event.preventDefault(); goTo(SLIDES.length - 1); break;
        case "f": case "F": toggleFullscreen(); break;
        case "n": case "N": setNotesOpen((v) => !v); break;
        case "t": case "T": setTimer((prev) => ({ ...prev, shown: !prev.shown })); break;
        default: break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, navigate, toggleFullscreen, printDeck]);

  // The toolbar fades out after a pause in pointer activity (it stays while it has focus).
  useEffect(() => {
    let id;
    const wake = () => { setIdle(false); clearTimeout(id); id = setTimeout(() => setIdle(true), IDLE_MS); };
    wake();
    window.addEventListener("pointermove", wake);
    window.addEventListener("pointerdown", wake);
    return () => { clearTimeout(id); window.removeEventListener("pointermove", wake); window.removeEventListener("pointerdown", wake); };
  }, []);

  const points = t(`def_s${slide.n}_notes`).split("\n");
  const announce = t("def_slide_label", { n: index + 1, total: SLIDES.length, title });
  const progress = (index + 1) / SLIDES.length;

  const stageStyle = { transform: `scale(${scale})`, width: STAGE_W, height: STAGE_H };
  const frameStyle = { width: STAGE_W * scale, height: STAGE_H * scale };

  return (
    <div ref={rootRef} className={`def-root${idle ? " is-idle" : ""}${notesOpen ? " has-notes" : ""}`}>
      <a className="skip-link" href="#main-content">{t("skip_to_content")}</a>
      <div className="def-progress" role="progressbar" aria-label={t("def_progress")} aria-valuemin={1} aria-valuemax={SLIDES.length} aria-valuenow={index + 1} aria-valuetext={announce}>
        <div className="def-progress-bar" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announce}</p>

      <div className="def-layout">
        <main id="main-content" className="def-area" ref={areaRef} tabIndex={-1} aria-label={t("def_deck_label")}>
          <div className="def-frame" style={frameStyle}>
            <div ref={stageRef} className="def-stage" style={stageStyle}>
              <SlideChrome index={index} />
              <section className="def-slide" aria-roledescription="slide" aria-label={announce} key={slide.n}>
                <SlideBody index={index} data={data} pinned={pinned} setPinned={setPinned} goTo={goTo} />
              </section>
            </div>
          </div>
        </main>

        {notesOpen && (
          <aside className="def-notes" aria-labelledby="def-notes-title">
            <div className="def-notes-head">
              <h2 id="def-notes-title">{t("def_notes_title")}</h2>
              <button type="button" className="def-icon" onClick={() => setNotesOpen(false)} aria-label={t("def_notes_close")} title={t("def_notes_close")}>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="def-notes-slide">{index + 1} / {SLIDES.length} · {title}</p>
            <p className={`def-notes-time${over ? " is-over" : ""}`}>{t("def_notes_time", { time: formatClock(slide.seconds) })}</p>
            <h3>{t("def_notes_points")}</h3>
            <ul>{points.map((line) => <li key={line}>{line}</li>)}</ul>
            <p className="def-notes-live">
              {slide.live ? t("def_notes_live") : t("def_notes_nolive")}
              {slide.live && <a href={slide.live} target="_blank" rel="noopener noreferrer">{slide.live}</a>}
            </p>
            <p className="def-notes-backup">{t("def_notes_backup")}</p>
          </aside>
        )}
      </div>

      <div className="def-bar" role="toolbar" aria-label={t("def_toolbar")}>
        <button type="button" className="def-icon" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={t("def_prev")} title={t("def_prev")}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <span className="def-counter" aria-hidden="true">{t("def_counter", { n: index + 1, total: SLIDES.length })}</span>
        <button type="button" className="def-icon" onClick={() => goTo(index + 1)} disabled={index === SLIDES.length - 1} aria-label={t("def_next")} title={t("def_next")}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
        <span className="def-sep" aria-hidden="true" />
        {timer.shown && (
          <span className="def-timer" role="group" aria-label={t("def_timer")}>
            <button type="button" className="def-icon" onClick={() => setTimer((p) => ({ ...p, running: !p.running }))}
              aria-label={timer.running ? t("def_timer_pause") : t("def_timer_start")} title={timer.running ? t("def_timer_pause") : t("def_timer_start")}>
              {timer.running ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
            <span className="def-clock" title={t("def_timer_total")}>{formatClock(elapsed)} / {formatClock(TOTAL_SECONDS)}</span>
            <span className={`def-clock${over ? " is-over" : ""}`} title={t("def_timer_slide")}>
              {formatClock(slideElapsed)} / {formatClock(slide.seconds)}
              {over && <span className="sr-only"> {t("def_timer_over", { time: formatClock(slideElapsed - slide.seconds) })}</span>}
              {over && <span aria-hidden="true"> +{formatClock(slideElapsed - slide.seconds)}</span>}
            </span>
            <button type="button" className="def-icon" onClick={() => setTimer((p) => ({ ...p, running: false, per: SLIDES.map(() => 0) }))}
              aria-label={t("def_timer_reset")} title={t("def_timer_reset")}>
              <RotateCcw size={18} aria-hidden="true" />
            </button>
          </span>
        )}
        <button type="button" className="def-icon" aria-pressed={timer.shown} onClick={() => setTimer((p) => ({ ...p, shown: !p.shown }))} aria-label={t("def_timer")} title={t("def_timer")}>
          <Timer size={20} aria-hidden="true" />
        </button>
        <button type="button" className="def-icon" aria-pressed={notesOpen} onClick={() => setNotesOpen((v) => !v)} aria-label={t("def_notes")} title={t("def_notes")}>
          <StickyNote size={20} aria-hidden="true" />
        </button>
        {document.fullscreenEnabled && (
          <button type="button" className="def-icon" aria-pressed={fullscreen} onClick={toggleFullscreen}
            aria-label={fullscreen ? t("def_fullscreen_exit") : t("def_fullscreen")} title={fullscreen ? t("def_fullscreen_exit") : t("def_fullscreen")}>
            {fullscreen ? <Minimize size={20} aria-hidden="true" /> : <Maximize size={20} aria-hidden="true" />}
          </button>
        )}
        <button type="button" className="def-icon" onClick={printDeck} aria-label={t("def_print")} title={`${t("def_print")} — ${t("def_backup")}`}>
          <Printer size={20} aria-hidden="true" />
        </button>
        <span className="def-sep" aria-hidden="true" />
        <div role="group" aria-label={t("language_label")} className="def-lang">
          {["es", "en"].map((value) => (
            <button key={value} type="button" className="def-lang-btn" aria-pressed={language === value} onClick={() => setLanguage(value)}>{value.toUpperCase()}</button>
          ))}
        </div>
        <button type="button" className="def-icon" onClick={toggleTheme} aria-label={dark ? t("theme_to_light") : t("theme_to_dark")} title={dark ? t("theme_to_light") : t("theme_to_dark")}>
          {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
        <button type="button" className="def-icon" onClick={() => navigate("/")} aria-label={t("def_exit")} title={t("def_exit")}>
          <X size={20} aria-hidden="true" />
        </button>
        <p className="def-hint">{t("def_shortcuts")}</p>
        <p className="def-hint def-hint-backup">{t("def_backup")}</p>
      </div>

      {printing && (
        <div className="def-print" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <div key={s.n} className="def-print-page">
              <div className="def-print-scale">
                <div className="def-stage def-stage-print" style={{ width: STAGE_W, height: STAGE_H }}>
                  <SlideChrome index={i} />
                  <section className="def-slide"><SlideBody index={i} data={data} pinned={null} setPinned={() => {}} goTo={() => {}} /></section>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Masthead stripe: tricolor band, brand line with the double rule of the newspaper edition.
function SlideChrome({ index }) {
  const { t } = useTranslation();
  return (
    <div className="def-chrome" aria-hidden="true">
      <div className="def-stripe" />
      <div className="def-masthead">
        <span className="def-brand">{t("brand")}</span>
        <span className="def-masthead-meta">ULEAM · Manta · {t("def_deck_label")}</span>
        <span className="def-masthead-meta">{t("def_counter", { n: index + 1, total: SLIDES.length })}</span>
      </div>
    </div>
  );
}
