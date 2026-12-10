
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Code2, ArrowUpRight } from "lucide-react";
import LOP from "../assets/LOP.png";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-[92%] max-w-7xl py-6">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">
            <img
              src={LOP}
              alt="Ё-Барномасоз"
              className="h-10 w-10 object-contain"
            />

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Ё-Барномасоз
              </h3>
              <p className="text-xs text-slate-500">
                {t("footer.description")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
            <Link
              to="/about"
              className="transition hover:text-blue-600"
            >
              {t("footer.about")}
            </Link>

            <Link
              to="/guides"
              className="transition hover:text-blue-600"
            >
              {t("footer.guides")}
            </Link>

            <Code2 size={19} className="text-blue-600" />
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-400">
            © 2026 Ё-Барномасоз. {t("footer.rights")}
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
