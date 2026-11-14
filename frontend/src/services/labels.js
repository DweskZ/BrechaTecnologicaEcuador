// Presentation-boundary normalization for labels that arrive from the CSV/API
// without diacritics, with footnote markers glued on, or with inconsistent
// capitalization. The data files are left untouched; this is the only place
// where those fixes live. Fixes are explicit, not heuristic.

const FIXES = [
  // Footnote letters glued to the label (INEC table notes a/b/c) and the "*" marker.
  [/(digital|activado|inteligente)[abc](?=\s|$)/gi, "$1"],
  [/\*+/g, ""],
  // Missing accents.
  [/\btecnologico\b/gi, "tecnológico"],
  [/\bEducacion\b/g, "Educación"],
  [/(?<=Educación )Basica\b/g, "básica"],
  [/\bBasica\b/g, "Básica"],
  [/\bIndigena\b/g, "Indígena"],
  // Capitalization: sentence case for running labels.
  [/(?<=\S )Equipamiento\b/g, "equipamiento"],
  [/\bcon Internet\b/g, "con internet"],
  [/\ba Internet\b/g, "a internet"],
  [/\bRedes sociales\b/g, "redes sociales"],
  [/(?<=\S )Internet\b/g, "internet"],
  [/(?<=Analfabetismo )Digital\b/g, "digital"],
  [/\(% PIB\)/g, "(% del PIB)"],
  [/\bPobreza Extrema\b/g, "Pobreza extrema"],
  [/(?<=Educación )Media \/ Bachillerato\b/g, "media / bachillerato"],
];

export function cleanLabel(value) {
  let label = String(value ?? "");
  FIXES.forEach(([pattern, replacement]) => {
    label = label.replace(pattern, replacement);
  });
  return label.replace(/\s+/g, " ").trim();
}

// Indicator names from the TIC tables: drop the unit suffix "(%)" and normalize.
export function cleanIndicator(value) {
  return cleanLabel(String(value ?? "").replace(/\s*\(.*$/, ""));
}
