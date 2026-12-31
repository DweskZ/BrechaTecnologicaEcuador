// Slide plan for the thesis defence (tesis/defensa/GUIA-DEFENSA.md, section 2), compressed to 18 minutes:
// slides 7 and 8 of the guide share a 3:00 budget (map + census check), the socioeconomic
// relationship slide shrinks to 30 s and the live demos stay under 5 minutes in total.
// `live` is the dashboard view the speaker may open in a tab for the live demo.
export const SLIDES = [
  { n: 1, seconds: 30, live: null, ref: "" },
  { n: 2, seconds: 90, live: null, ref: "§1.2" },
  { n: 3, seconds: 60, live: null, ref: "§1.3, §1.5" },
  { n: 4, seconds: 90, live: null, ref: "§3.4, §3.6" },
  { n: 5, seconds: 90, live: "/tendencias", ref: "§4.1" },
  { n: 6, seconds: 60, live: "/detalles", ref: "§4.2.1–4.2.4" },
  { n: 7, seconds: 105, live: "/provincias", ref: "§4.2.5" },
  { n: 8, seconds: 75, live: null, ref: "§4.2.6" },
  { n: 9, seconds: 30, live: null, ref: "§4.3" },
  { n: 10, seconds: 120, live: "/modelo-ia", ref: "§4.5, §3.8.1" },
  { n: 11, seconds: 90, live: null, ref: "§4.8" },
  { n: 12, seconds: 60, live: "/proyecciones", ref: "§4.4" },
  { n: 13, seconds: 60, live: null, ref: "§5.2" },
  { n: 14, seconds: 90, live: "/", ref: "§5.1, §5.3" },
  { n: 15, seconds: 30, live: null, ref: "" },
];

export const TOTAL_SECONDS = SLIDES.reduce((sum, slide) => sum + slide.seconds, 0);

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
