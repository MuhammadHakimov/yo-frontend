import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import tj from "./locales/tj.json";
import ru from "./locales/ru.json";
import en from "./locales/en.json";

const savedLanguage = localStorage.getItem("language");
const supportedLanguages = ["tj", "ru", "en"];

const initialLanguage = supportedLanguages.includes(savedLanguage)
  ? savedLanguage
  : "tj";

i18n.use(initReactI18next).init({
  resources: {
    tj: { translation: tj },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: "tj",
  supportedLngs: supportedLanguages,
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (language) => {
  localStorage.setItem("language", language);
});

export default i18n;