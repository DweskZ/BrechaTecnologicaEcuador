import { translate, translateText } from "./translations";
import { useContext } from "react";
import { LanguageContext } from "./language-context";

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation must be used inside LanguageProvider");
  const { language, setLanguage } = context;
  return {
    language,
    setLanguage,
    t: (key, values) => translate(language, key, values),
    text: (value) => translateText(language, value),
  };
}
