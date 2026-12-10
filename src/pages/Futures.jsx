import { useTranslation } from "react-i18next";
import H2 from "./../Typography/H2";
import {
  BrainCircuit,
  BookOpenCheck,
  Code2,
  FileCheck,
  Lightbulb,
  Puzzle,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";

function FuturePlans() {
  const { t } = useTranslation();

  const aiFeatures = [
    {
      icon: BookOpenCheck,
      title: t("futurePlans.aiFeatures.lessons.title"),
      description: t("futurePlans.aiFeatures.lessons.description"),
    },
    {
      icon: Target,
      title: t("futurePlans.aiFeatures.mistakes.title"),
      description: t("futurePlans.aiFeatures.mistakes.description"),
    },
    {
      icon: Puzzle,
      title: t("futurePlans.aiFeatures.extraLesson.title"),
      description: t("futurePlans.aiFeatures.extraLesson.description"),
    },
    {
      icon: FileCheck,
      title: t("futurePlans.aiFeatures.homework.title"),
      description: t("futurePlans.aiFeatures.homework.description"),
    },
    {
      icon: Lightbulb,
      title: t("futurePlans.aiFeatures.examples.title"),
      description: t("futurePlans.aiFeatures.examples.description"),
    },
    {
      icon: Trophy,
      title: t("futurePlans.aiFeatures.personal.title"),
      description: t("futurePlans.aiFeatures.personal.description"),
    },
  ];

  const platformPlans = [
    {
      title: "Frontend",
      status: t("futurePlans.platform.current"),
      description: t("futurePlans.platform.frontend"),
      icon: Code2,
      active: true,
    },
    {
      title: "Python",
      status: t("futurePlans.platform.future"),
      description: t("futurePlans.platform.python"),
      icon: Code2,
    },
    {
      title: "C#",
      status: t("futurePlans.platform.future"),
      description: t("futurePlans.platform.csharp"),
      icon: Code2,
    },
    {
      title: t("futurePlans.platform.otherTitle"),
      status: t("futurePlans.platform.future"),
      description: t("futurePlans.platform.other"),
      icon: Sparkles,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-7xl">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl md:p-12">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Sparkles size={18} />
              {t("futurePlans.hero.badge")}
            </div>

            <H2 className="text-4xl font-black leading-tight md:text-5xl">
              {t("futurePlans.hero.title")}
            </H2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              {t("futurePlans.hero.description")}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6">
            <p className="font-semibold uppercase tracking-wide text-blue-600">
              {t("futurePlans.firstPlan.label")}
            </p>

            <h2 className="mt-2 text-3xl font-black">
              {t("futurePlans.firstPlan.title")}
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              {t("futurePlans.firstPlan.description")}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold">{feature.title}</h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <BrainCircuit size={34} />
            </div>

            <div>
              <h2 className="text-2xl font-black">
                {t("futurePlans.mistakeSystem.title")}
              </h2>

              <p className="mt-2 leading-7 text-slate-600">
                {t("futurePlans.mistakeSystem.description")}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {["test", "analysis", "fiveMistakes", "newLesson"].map(
              (step, index) => (
                <div key={step} className="rounded-2xl bg-slate-50 p-5">
                  <span className="text-3xl font-black text-blue-600">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-bold">
                    {t(`futurePlans.mistakeSystem.steps.${step}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {t(`futurePlans.mistakeSystem.steps.${step}.description`)}
                  </p>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <p className="font-semibold uppercase tracking-wide text-blue-600">
              {t("futurePlans.secondPlan.label")}
            </p>

            <h2 className="mt-2 text-3xl font-black">
              {t("futurePlans.secondPlan.title")}
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              {t("futurePlans.secondPlan.description")}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {platformPlans.map((plan, index) => {
              const Icon = plan.icon;

              return (
                <article
                  key={index}
                  className={`rounded-3xl border p-6 shadow-sm ${
                    plan.active
                      ? "border-blue-300 bg-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                      <Icon size={25} />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        plan.active
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {plan.status}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black">{plan.title}</h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {plan.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-10 rounded-3xl bg-gradient-to-br from-indigo-300 via-green-200 to-violet-500 p-8 text-center shadow-sm">
          <h2 className="text-2xl font-black">
            {t("futurePlans.goal.title")}
          </h2>

          <p className="mx-auto mt-3 max-w-3xl leading-8 text-slate-600">
            {t("futurePlans.goal.description")}
          </p>
        </section>
      </div>
    </main>
  );
}

export default FuturePlans;