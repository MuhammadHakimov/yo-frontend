import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Laptop,
  Smartphone,
  Monitor,
  BookOpen,
  ClipboardCheck,
  FileCode2,
  GraduationCap,
  Users,
  Radio,
  UserRound,
  Target,
  Layers3,
  CheckCircle2,
} from "lucide-react";
import { useTranslation } from "react-i18next";

function AboutPlatform() {
  const { t } = useTranslation();

  const platformParts = [
    {
      id: 1,
      name: t("aboutPlatform.parts.frontend.name"),
      title: t("aboutPlatform.parts.frontend.title"),
      description: t("aboutPlatform.parts.frontend.description"),
      icon: Globe,
      technologies: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
      status: t("aboutPlatform.status.completed"),
      completed: true,
    },
    {
      id: 2,
      name: t("aboutPlatform.parts.backend.name"),
      title: t("aboutPlatform.parts.backend.title"),
      description: t("aboutPlatform.parts.backend.description"),
      icon: Cpu,
      technologies: ["Node.js", "Express", "API", "Database"],
      status: t("aboutPlatform.status.planned"),
      completed: false,
    },
    {
      id: 3,
      name: t("aboutPlatform.parts.python.name"),
      title: t("aboutPlatform.parts.python.title"),
      description: t("aboutPlatform.parts.python.description"),
      icon: Code2,
      technologies: ["Python", "Algorithms", "Automation"],
      status: t("aboutPlatform.status.planned"),
      completed: false,
    },
    {
      id: 4,
      name: t("aboutPlatform.parts.csharp.name"),
      title: t("aboutPlatform.parts.csharp.title"),
      description: t("aboutPlatform.parts.csharp.description"),
      icon: Laptop,
      technologies: ["C#", ".NET", "OOP"],
      status: t("aboutPlatform.status.planned"),
      completed: false,
    },
    {
      id: 5,
      name: t("aboutPlatform.parts.cpp.name"),
      title: t("aboutPlatform.parts.cpp.title"),
      description: t("aboutPlatform.parts.cpp.description"),
      icon: BrainCircuit,
      technologies: ["C++", "Algorithms", "Data Structures"],
      status: t("aboutPlatform.status.planned"),
      completed: false,
    },
  ];

  const frontendFunctions = [
    {
      title: t("aboutPlatform.functions.lessons.title"),
      description: t("aboutPlatform.functions.lessons.description"),
      icon: BookOpen,
    },
    {
      title: t("aboutPlatform.functions.tests.title"),
      description: t("aboutPlatform.functions.tests.description"),
      icon: ClipboardCheck,
    },
    {
      title: t("aboutPlatform.functions.tasks.title"),
      description: t("aboutPlatform.functions.tasks.description"),
      icon: FileCode2,
    },
    {
      title: t("aboutPlatform.functions.figmas.title"),
      description: t("aboutPlatform.functions.figmas.description"),
      icon: FileCode2,
    },
    {
      title: t("aboutPlatform.functions.lectures.title"),
      description: t("aboutPlatform.functions.lectures.description"),
      icon: GraduationCap,
    },
    {
      title: t("aboutPlatform.functions.nicknames.title"),
      description: t("aboutPlatform.functions.nicknames.description"),
      icon: Users,
    },
    {
      title: t("aboutPlatform.functions.channels.title"),
      description: t("aboutPlatform.functions.channels.description"),
      icon: Radio,
    },
    {
      title: t("aboutPlatform.functions.youtube.title"),
      description: t("aboutPlatform.functions.youtube.description"),
      icon: FileCode2,
    },
  ];

const accessTypes = [
  {
    title: t("aboutPlatform.access.telegramTitle"),
    description: t("aboutPlatform.access.telegram"),
    icon: Bot,
  },
  {
    title: t("aboutPlatform.access.webTitle"),
    description: t("aboutPlatform.access.web"),
    icon: Globe,
  },
  {
    title: t("aboutPlatform.access.desktopTitle"),
    description: t("aboutPlatform.access.desktop"),
    icon: Monitor,
  },
  {
    title: t("aboutPlatform.access.mobileTitle"),
    description: t("aboutPlatform.access.mobile"),
    icon: Smartphone,
  },
];

  const benefits = [
    t("aboutPlatform.benefits.simple"),
    t("aboutPlatform.benefits.check"),
    t("aboutPlatform.benefits.practice"),
    t("aboutPlatform.benefits.progress"),
  ];

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-4 py-20 text-white">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <Layers3 size={18} />
              {t("aboutPlatform.hero.badge")}
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Ё-Барномасоз
            </h1>

            <p className="mt-5 text-xl font-medium text-blue-100 md:text-2xl">
              {t("aboutPlatform.hero.subtitle")}
            </p>

            <p className="mt-6 max-w-3xl text-base leading-8 text-blue-100 md:text-lg">
              {t("aboutPlatform.hero.description")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-indigo-700">
                {t("aboutPlatform.hero.directions")}
              </span>

              <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white">
                {t("aboutPlatform.hero.accessTypes")}
              </span>

              <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white">
                {t("aboutPlatform.hero.learningPractice")}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Target size={28} />
            </div>

            <h2 className="text-3xl font-extrabold">
              {t("aboutPlatform.purpose.title")}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {t("aboutPlatform.purpose.paragraph1")}
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              {t("aboutPlatform.purpose.paragraph2")}
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              {t("aboutPlatform.purpose.paragraph3")}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-sm md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <UserRound size={28} />
            </div>

            <h2 className="text-3xl font-extrabold">
              {t("aboutPlatform.creator.title")}
            </h2>

            <p className="mt-4 text-2xl font-bold text-blue-300">
              Ҳакимов Муҳаммад
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              {t("aboutPlatform.creator.description")}
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-wider text-slate-400">
                {t("aboutPlatform.creator.ideaLabel")}
              </p>

              <p className="mt-2 text-lg font-semibold leading-8">
                {t("aboutPlatform.creator.idea")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              {t("aboutPlatform.structure.label")}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              {t("aboutPlatform.structure.title")}
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              {t("aboutPlatform.structure.description")}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {platformParts.map((part) => {
              const Icon = part.icon;

              return (
                <article
                  key={part.id}
                  className={`rounded-2xl border p-5 ${
                    part.completed
                      ? "border-blue-200 bg-blue-50"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                      <Icon size={25} />
                    </div>

                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                        part.completed
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {part.status}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold">
                    {part.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-blue-700">
                    {part.title}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {part.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {part.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-slate-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 p-8 text-white md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-blue-100">
                {t("aboutPlatform.currentStatus.label")}
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                {t("aboutPlatform.currentStatus.title")}
              </h2>

              <p className="mt-4 max-w-3xl leading-8 text-blue-100">
                {t("aboutPlatform.currentStatus.description")}
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 p-6 text-center backdrop-blur">
              <div className="text-5xl font-extrabold">1/5</div>
              <p className="mt-2 text-sm font-semibold text-blue-100">
                {t("aboutPlatform.currentStatus.counter")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-violet-600">
              {t("aboutPlatform.access.label")}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              {t("aboutPlatform.access.title")}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {accessTypes.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
            {t("aboutPlatform.functions.label")}
          </span>

          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            {t("aboutPlatform.functions.title")}
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            {t("aboutPlatform.functions.description")}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {frontendFunctions.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            {t("aboutPlatform.future.title")}
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            {t("aboutPlatform.future.description")}
          </p>
        </div>
      </section>
    </main>
  );
}

export default AboutPlatform;