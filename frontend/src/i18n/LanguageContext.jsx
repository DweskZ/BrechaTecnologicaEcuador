import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";
import { setNumberLocale } from "../services/format";

const STORAGE_KEY = "brecha-language";

function initialLanguage() {
  if (typeof window === "undefined") return "es";
  const language = window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
  setNumberLocale(language);
  return language;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);
  // Set synchronously so number formatting is already correct when children render.
  setNumberLocale(language);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage: (next) => setLanguage(next === "en" ? "en" : "es"),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
