
import { useTranslation } from "react-i18next";


import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = async (language) => {
    await i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <select
      value={i18n.language?.split("-")[0] || "tj"}
      onChange={(e) => changeLanguage(e.target.value)}
      className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none"
    >
      <option value="tj">Тоҷикӣ</option>
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
  );
}

