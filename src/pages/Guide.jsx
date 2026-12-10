import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  Code2,
  Bot,
  Trophy,
  Target,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Layers,
  BrainCircuit,
  UserRound,
  Sparkles,
  Monitor,
  Smartphone,
  CircleHelp,
  Rocket,
} from "lucide-react";

export default function Guide() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(0);

  const tracks = [
    {
      name: "Ё-Frontend",
      description: t("guide.tracks.frontend"),
      technologies: "HTML, CSS, Tailwind, JavaScript, React",
      icon: Monitor,
      available: true,
    },
    {
      name: "Ё-Backend",
      description: t("guide.tracks.backend"),
      technologies: "Node.js, Express, PostgreSQL",
      icon: Layers,
      available: false,
    },
    {
      name: "Ё-Python",
      description: t("guide.tracks.python"),
      technologies: "Python",
      icon: Code2,
      available: false,
    },
    {
      name: "Ё-C++",
      description: t("guide.tracks.cpp"),
      technologies: "C++",
      icon: Code2,
      available: false,
    },
    {
      name: "Ё-C#",
      description: t("guide.tracks.csharp"),
      technologies: "C#",
      icon: Code2,
      available: false,
    },
  ];

  const steps = [
    {
      number: "01",
      title: t("guide.steps.choose.title"),
      description: t("guide.steps.choose.description"),
      icon: Target,
    },
    {
      number: "02",
      title: t("guide.steps.lessons.title"),
      description: t("guide.steps.lessons.description"),
      icon: BookOpen,
    },
    {
      number: "03",
      title: t("guide.steps.tests.title"),
      description: t("guide.steps.tests.description"),
      icon: CheckCircle2,
    },
    {
      number: "04",
      title: t("guide.steps.tasks.title"),
      description: t("guide.steps.tasks.description"),
      icon: Code2,
    },
    {
      number: "05",
      title: t("guide.steps.xp.title"),
      description: t("guide.steps.xp.description"),
      icon: Trophy,
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: t("guide.features.lessons.title"),
      description: t("guide.features.lessons.description"),
    },
    {
      icon: CheckCircle2,
      title: t("guide.features.tests.title"),
      description: t("guide.features.tests.description"),
    },
    {
      icon: Code2,
      title: t("guide.features.tasks.title"),
      description: t("guide.features.tasks.description"),
    },
    {
      icon: Trophy,
      title: t("guide.features.xp.title"),
      description: t("guide.features.xp.description"),
    },
    {
      icon: BrainCircuit,
      title: "Ё-Aql",
      description: t("guide.features.ai.description"),
    },
    {
      icon: UserRound,
      title: t("guide.features.profile.title"),
      description: t("guide.features.profile.description"),
    },
  ];

  const faqs = [
    {
      question: t("guide.faq.platform.question"),
      answer: t("guide.faq.platform.answer"),
    },
    {
      question: t("guide.faq.experience.question"),
      answer: t("guide.faq.experience.answer"),
    },
    {
      question: t("guide.faq.xp.question"),
      answer: t("guide.faq.xp.answer"),
    },
    {
      question: t("guide.faq.ai.question"),
      answer: t("guide.faq.ai.answer"),
    },
    {
      question: t("guide.faq.phone.question"),
      answer: t("guide.faq.phone.answer"),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              <Sparkles size={16} />
              {t("guide.hero.badge")}
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {t("guide.hero.title")}
              <span className="block text-indigo-600">
                {t("guide.hero.highlight")}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              {t("guide.hero.description")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/lessons"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
              >
                {t("guide.hero.start")}
                <ArrowRight size={19} />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50"
              >
                {t("guide.hero.howToUse")}
                <CircleHelp size={19} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                {t("guide.hero.stepByStep")}
              </span>
              <span className="flex items-center gap-2">
                <Smartphone size={17} className="text-indigo-600" />
                {t("guide.hero.devices")}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
              {t("guide.about.label")}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t("guide.about.title")}
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              {t("guide.about.description1")}
            </p>
            <p className="mt-3 leading-8 text-slate-600">
              {t("guide.about.description2")}
            </p>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6 sm:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <GraduationCap size={29} />
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-900">
              {t("guide.about.cardTitle")}
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              {t("guide.about.cardDescription")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                t("guide.about.tags.learning"),
                t("guide.about.tags.practice"),
                t("guide.about.tags.testing"),
                t("guide.about.tags.progress"),
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-indigo-100 bg-white px-3 py-2 text-sm font-medium text-indigo-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tracks" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
              {t("guide.tracks.label")}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t("guide.tracks.title")}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              {t("guide.tracks.description")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => {
              const Icon = track.icon;

              return (
                <div
                  key={track.name}
                  className={`rounded-2xl border p-5 transition ${
                    track.available
                      ? "border-indigo-200 bg-indigo-50/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                      <Icon size={24} />
                    </div>

                    {track.available ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {t("guide.tracks.available")}
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                        {t("guide.tracks.soon")}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {track.name}
                  </h3>
                  <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600">
                    {track.description}
                  </p>
                  <p className="mt-4 text-xs font-medium text-slate-500">
                    {track.technologies}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
            {t("guide.steps.label")}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t("guide.steps.title")}
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            {t("guide.steps.description")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={24} />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
              {t("guide.features.label")}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t("guide.features.title")}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="flex gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:bg-indigo-50/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-indigo-600 p-7 text-white sm:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Trophy size={25} />
              </div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {t("guide.xp.title")}
              </h2>
              <p className="mt-4 leading-7 text-indigo-100">
                {t("guide.xp.description")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {["Beginner", "Junior", "Middle", "Senior"].map(
                (level, index) => (
                  <div
                    key={level}
                    className="rounded-xl border border-white/15 bg-white/10 p-4"
                  >
                    <div className="text-xs text-indigo-100">
                      {t("guide.xp.level", { number: index + 1 })}
                    </div>
                    <div className="mt-1 font-bold">{level}</div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-3xl border border-indigo-100 bg-indigo-50/60 p-6 sm:p-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                <Bot size={30} />
              </div>
              <p className="mt-5 text-sm font-bold uppercase tracking-wider text-indigo-600">
                {t("guide.ai.label")}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {t("guide.ai.title")}
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                {t("guide.ai.description")}
              </p>
              <Link
                to="/chatbot"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                <Bot size={19} />
                {t("guide.ai.button")}
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <Bot size={23} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Ё-Aql</div>
                  <div className="text-xs text-green-600">
                    {t("guide.ai.assistant")}
                  </div>
                </div>
              </div>
              <div className="mt-5 rounded-2xl rounded-tl-none bg-slate-100 p-4 text-sm leading-6 text-slate-700">
                {t("guide.ai.greeting")}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-400">
                {t("guide.ai.placeholder")}
                <Sparkles size={17} className="ml-auto text-indigo-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
            {t("guide.faq.label")}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t("guide.faq.title")}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-slate-800">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp
                      size={20}
                      className="shrink-0 text-indigo-600"
                    />
                  ) : (
                    <ChevronDown
                      size={20}
                      className="shrink-0 text-slate-400"
                    />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Rocket size={28} />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
            {t("guide.final.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            {t("guide.final.description")}
          </p>
          <Link
            to="/lessons"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
          >
            {t("guide.final.button")}
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}