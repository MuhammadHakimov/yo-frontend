
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  Atom,
  Code2,
  Palette,
  Paintbrush,
  Settings,
  ArrowRight,
  Target,
  Layers,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import TestHistory from "../components/TestHistory";
import TestComponent from "../components/TestComponent";
import H2 from "../Typography/H2";
import { API_URL } from "../config/api";
import localTests from "./tests";

function getLocalized(value, language) {
  if (value === null || value === undefined) {
    return "";
  }

  if (Array.isArray(value)) {
    return value.map((item) => getLocalized(item, language));
  }

  if (typeof value === "object") {
    return (
      value[language] ??
      value.tj ??
      value.ru ??
      value.en ??
      ""
    );
  }

  return value;
}

function normalizeTests(data) {
  const groupedTests = {};

  let payload = data;

  if (payload?.data !== undefined) {
    payload = payload.data;
  }

  if (payload?.tests !== undefined) {
    payload = payload.tests;
  }

  if (Array.isArray(payload)) {
    payload.forEach((test, index) => {
      if (!test || !test.technology) {
        return;
      }

      const technology = test.technology;

      if (!groupedTests[technology]) {
        groupedTests[technology] = [];
      }

      groupedTests[technology].push({
        id: test.id ?? `${technology}-${index + 1}`,
        question: test.question ?? "",
        options: test.options ?? [],
        answer: Number(test.answer ?? 0),
        explanation: test.explanation ?? "",
      });
    });

    return groupedTests;
  }

  if (payload && typeof payload === "object") {
    Object.entries(payload).forEach(([technology, questions]) => {
      if (!Array.isArray(questions)) {
        return;
      }

      groupedTests[technology] = questions.map((test, index) => ({
        id: test.id ?? `${technology}-${index + 1}`,
        question: test.question ?? "",
        options: test.options ?? [],
        answer: Number(test.answer ?? 0),
        explanation: test.explanation ?? "",
      }));
    });
  }

  return groupedTests;
}

function mergeTests(backendTests, fallbackTests) {
  const merged = { ...fallbackTests };

  Object.entries(backendTests).forEach(([technology, questions]) => {
    if (Array.isArray(questions) && questions.length > 0) {
      merged[technology] = questions;
    }
  });

  return merged;
}

function Tests() {
  const { t, i18n } = useTranslation();
  const user = useSelector((state) => state.registr.login);
  const navigate = useNavigate();

  const [tests, setTests] = useState({});
  const [loadingTests, setLoadingTests] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [technology, setTechnology] = useState("");
  const [questionCount, setQuestionCount] = useState(10);
  const [retry, setRetry] = useState(0);

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "tj"
  ).split("-")[0];

  const loadTests = useCallback(async () => {
    setLoadingTests(true);
    setFetchError(false);

    const fallbackTests = normalizeTests(localTests);

    try {
      const response = await fetch(
        `${API_URL.replace(/\/+$/, "")}/api/tests`
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("Ҷавоби Backend JSON нест");
      }

      if (!response.ok) {
        console.error("BACKEND TEST ERROR:", data);

        throw new Error(
          data?.message || "Хатогӣ ҳангоми гирифтани тестҳо"
        );
      }

      const backendTests = normalizeTests(data);
      const mergedTests = mergeTests(
        backendTests,
        fallbackTests
      );

      setTests(mergedTests);

      if (Object.keys(mergedTests).length === 0) {
        setFetchError(true);
      }
    } catch (error) {
      console.error("TESTS FETCH ERROR:", error);

      setTests(fallbackTests);

      if (Object.keys(fallbackTests).length === 0) {
        setFetchError(true);
      }
    } finally {
      setLoadingTests(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests, retry]);

  function imageOfTest(name) {
    if (name === "JavaScript") {
      return <Settings size={24} />;
    }

    if (name === "HTML") {
      return <Code2 size={24} />;
    }

    if (name === "CSS") {
      return <Paintbrush size={24} />;
    }

    if (name === "Tailwind" || name === "Tailwind CSS") {
      return <Palette size={24} />;
    }

    if (name === "React") {
      return <Atom size={24} />;
    }

    return <Code2 size={24} />;
  }

  if (loadingTests) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

              <p className="mt-4 font-bold text-slate-500">
                {t("tests.loading")}
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (technology) {
    const localizedQuestions = Array.isArray(tests[technology])
      ? tests[technology].map((test) => ({
          ...test,
          question: getLocalized(
            test.question,
            currentLanguage
          ),
          options: getLocalized(
            test.options,
            currentLanguage
          ),
          explanation: getLocalized(
            test.explanation,
            currentLanguage
          ),
        }))
      : [];

    return (
      <TestComponent
        questions={localizedQuestions}
        technology={technology}
        testName={t("tests.testName", { technology })}
        questionCount={questionCount}
        onBack={() => setTechnology("")}
      />
    );
  }

  const technologyNames = Object.keys(tests);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <section className="mb-8 rounded-2xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <Target className="h-4 w-4" />
                <span>{t("tests.assessment")}</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t("tests.title")}
              </h1>

              <p className="pt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t("tests.description")}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-4 border-t border-slate-100 pt-4 md:items-end md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Layers className="h-4 w-4 text-slate-400" />

                <span>
                  {technologyNames.length} {t("tests.technologies")}
                </span>
              </div>

              <button
                className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-base font-black text-slate-800 outline-none transition hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                onClick={() => navigate("/mistakes")}
              >
                {t("tests.myMistakes")}
              </button>

              <select
                value={questionCount}
                onChange={(e) =>
                  setQuestionCount(Number(e.target.value))
                }
                className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-base font-black text-slate-800 outline-none transition hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              >
                <option value={10}>{t("tests.options.ten")}</option>
                <option value={15}>{t("tests.options.fifteen")}</option>
                <option value={20}>{t("tests.options.twenty")}</option>
                <option value={25}>{t("tests.options.twentyFive")}</option>
                <option value={30}>{t("tests.options.thirty")}</option>
              </select>
            </div>
          </div>
        </section>

        {fetchError ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="font-bold text-red-500">
              {t("tests.fetchError")}
            </p>

            <button
              onClick={() => setRetry((prev) => prev + 1)}
              className="mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              {t("tests.retry", "Аз нав кӯшиш кардан")}
            </button>
          </div>
        ) : technologyNames.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="font-bold text-slate-500">
              {t("tests.noTests")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {technologyNames.map((name) => (
              <button
                key={name}
                onClick={() => setTechnology(name)}
                className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  {imageOfTest(name)}
                </div>

                <H2>{name}</H2>

                <div>
                  <p className="mt-2 text-sm text-slate-500">
                    {t("tests.questionCount", {
                      count: tests[name].length,
                    })}
                  </p>

                  <div className="flex items-center text-sm font-bold text-blue-600">
                    {t("tests.startTest")}

                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <TestHistory userId={user?.id} />
      </div>
    </main>
  );
}

export default Tests;
