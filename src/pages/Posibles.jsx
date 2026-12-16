
import { useTranslation } from "react-i18next";
import TelegramBanner from "../components/banners/TelegramBanner";
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Gamepad2,
  LayoutDashboard,
  LockKeyhole,
  MessageCircle,
  Rocket,
  School2,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: BookOpen,
      title: t("features.cards.lessons.title"),
      description: t("features.cards.lessons.description"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Code2,
      title: t("features.cards.tasks.title"),
      description: t("features.cards.tasks.description"),
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: BrainCircuit,
      title: t("features.cards.smartLearning.title"),
      description: t("features.cards.smartLearning.description"),
      color: "from-fuchsia-500 to-pink-500",
    },
    {
      icon: Trophy,
      title: t("features.cards.xp.title"),
      description: t("features.cards.xp.description"),
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Gamepad2,
      title: t("features.cards.gamification.title"),
      description: t("features.cards.gamification.description"),
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Users,
      title: t("features.cards.community.title"),
      description: t("features.cards.community.description"),
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: LayoutDashboard,
      title: t("features.cards.profile.title"),
      description: t("features.cards.profile.description"),
      color: "from-slate-500 to-slate-700",
    },
    {
      icon: MessageCircle,
      title: t("features.cards.ai.title"),
      description: t("features.cards.ai.description"),
      color: "from-rose-500 to-red-500",
    },
  ];

  const benefits = [
    t("features.benefits.stepByStep"),
    t("features.benefits.levelTests"),
    t("features.benefits.practicalTasks"),
    t("features.benefits.xpSystem"),
    t("features.benefits.profile"),
    t("features.benefits.anytime"),
  ];

  const levels = [
    {
      name: "Beginner",
      range: "0–1500 XP",
      width: "w-1/4",
      color: "bg-emerald-500",
    },
    {
      name: "Junior",
      range: "1501–3100 XP",
      width: "w-2/4",
      color: "bg-blue-500",
    },
    {
      name: "Middle",
      range: "3101–4700 XP",
      width: "w-3/4",
      color: "bg-violet-500",
    },
    {
      name: "Senior",
      range: "4700+ XP",
      width: "w-full",
      color: "bg-amber-500",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <section className="w-full px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
              {t("features.academy.badge")}
            </span>

            <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
              {t("features.academy.title")}
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
              {t("features.academy.description")}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="group rounded-3xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:border-purple-300 hover:shadow-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                  <School2 />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {t("features.academy.name")}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {t("features.academy.subtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-gray-600">
                {[
                  t("features.academy.steps.complete"),
                  t("features.academy.steps.finalTest"),
                  t("features.academy.steps.results"),
                ].map((step) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-purple-500" />
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="group rounded-3xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:border-blue-300 hover:shadow-xl">
              <div className="mt-6 space-y-3 text-gray-600">
                <h3 className="text-xl font-bold text-gray-900">
                  {t("features.certificate.title")}
                </h3>

                <p>{t("features.certificate.description")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TelegramBanner />

      <section className="border-t border-slate-200 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              {t("features.opportunities.label")}
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              {t("features.opportunities.title")}
            </h2>

            <p className="mt-4 text-slate-600">
              {t("features.opportunities.description")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:bg-white hover:shadow-xl hover:shadow-slate-200"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-20 group-hover:bg-blue-500" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              {t("features.why.label")}
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              {t("features.why.title")}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {t("features.why.description")}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                    <Zap size={17} />
                  </div>

                  <span className="text-sm font-medium text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                <LockKeyhole size={24} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {t("features.levels.title")}
                </h3>

                <p className="text-sm text-slate-500">
                  {t("features.levels.subtitle")}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {levels.map((level) => (
                <div key={level.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">
                      {level.name}
                    </span>
                    <span className="text-slate-500">{level.range}</span>
                  </div>

                  <div className="h-2 rounded-full bg-slate-200">
                    <div
                      className={`h-2 rounded-full ${level.width} ${level.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-700">
              {t("features.levels.note")}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-violet-50 to-cyan-50 p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <Rocket size={32} />
          </div>

          <h2 className="mt-6 text-3xl font-black text-slate-900 sm:text-4xl">
            {t("features.final.title")}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            {t("features.final.description")}
          </p>

          <a
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            {t("features.final.button")}
            <Sparkles size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default Features;
