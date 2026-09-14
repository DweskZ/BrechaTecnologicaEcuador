import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./language-context";
import { translate } from "./translations";

const STORAGE_KEY = "brecha-language";

function initialLanguage() {
  if (typeof window === "undefined") return "es";
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.title = translate(language, "document_title");
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage: (next) => setLanguage(next === "en" ? "en" : "es"),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
