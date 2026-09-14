import { formatLocaleNumber, numberLocale, translate, translateText } from "./translations";
import { useContext } from "react";
import { LanguageContext } from "./language-context";

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation must be used inside LanguageProvider");
  const { language, setLanguage } = context;
  return {
    language,
    locale: numberLocale(language),
    setLanguage,
    t: (key, values) => {
      const translated = translate(language, key, values);
      return translated === key ? translateText(language, key) : translated;
    },
    text: (value) => translateText(language, value),
    formatNumber: (value, options) => formatLocaleNumber(language, value, options),
  };
}
