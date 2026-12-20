
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Search, BookOpen, FileText } from "lucide-react";
import { API_URL } from "../config/api";

const technologies = [
  { id: "python", name: "Python" },
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "tailwind", name: "Tailwind CSS" },
  { id: "javascript", name: "JavaScript" },
  { id: "react", name: "React" }
];

function Library() {
  const { t, i18n } = useTranslation();

  const [books, setBooks] = useState([]);
  const [activeTechnology, setActiveTechnology] = useState("python");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentLanguage = ["tj", "ru", "en"].includes(
    i18n.resolvedLanguage
  )
    ? i18n.resolvedLanguage
    : "tj";

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          technology: activeTechnology,
          search: search.trim()
        });

        const response = await fetch(
          `${API_URL}/api/books?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        setBooks(Array.isArray(data.books) ? data.books : []);
      } catch (error) {
        console.error("Library fetch error:", error);
        setError(t("library.loadError"));
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchBooks, 300);

    return () => clearTimeout(timeout);
  }, [activeTechnology, search, t]);

  const getLocalizedText = (value) => {
    if (typeof value === "string") {
      return value;
    }

    if (!value || typeof value !== "object") {
      return "";
    }

    return (
      value[currentLanguage] ||
      value.tj ||
      value.ru ||
      value.en ||
      ""
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-blue-100 rounded-xl">
            <BookOpen className="text-blue-600" size={28} />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {t("library.title")}
          </h1>
        </div>

        <p className="text-gray-500">
          {t("library.description")}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-7">
        {technologies.map((tech) => (
          <button
            key={tech.id}
            type="button"
            onClick={() => setActiveTechnology(tech.id)}
            className={`px-5 py-3 rounded-xl font-semibold transition ${
              activeTechnology === tech.id
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tech.name}
          </button>
        ))}
      </div>

      <div className="relative mb-7 max-w-md">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("library.search")}
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-xl text-gray-800">
          {
            technologies.find(
              (tech) => tech.id === activeTechnology
            )?.name
          }
        </h2>

        <span className="text-sm text-gray-500">
          {t("library.count")}: {books.length}
        </span>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500">
          {t("library.loading")}
        </div>
      ) : error ? (
        <div className="text-center py-16 text-red-500">
          {error}
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <BookOpen
            size={42}
            className="mx-auto mb-4 text-gray-300"
          />

          <p className="text-gray-500">
            {t("library.empty")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <div className="h-48 bg-blue-50 flex items-center justify-center">
                <FileText size={65} className="text-blue-500" />
              </div>

              <div className="p-5">
                <span className="text-xs font-bold text-blue-600 uppercase">
                  {book.technology}
                </span>

                <h3 className="font-bold text-lg text-gray-900 mt-2 mb-3">
                  {getLocalizedText(book.title)}
                </h3>

                <p className="text-sm text-gray-500 mb-4">
                  {getLocalizedText(book.description)}
                </p>

                <p className="text-sm text-gray-600 mb-4">
                  {t("library.author")}:{" "}
                  {book.author || t("library.original")}
                </p>

                <a
                  href={`${API_URL}${book.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
                >
                  {t("library.read")}
                </a>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Library;
