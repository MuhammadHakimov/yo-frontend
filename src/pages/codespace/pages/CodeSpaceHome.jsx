
import { Link } from "react-router-dom";
import {
  Code2,
  Atom,
  BookOpen,
  FolderKanban,
  ArrowRight,
  Wind
} from "lucide-react";

const sections = [
  {
    title: "HTML / CSS / JavaScript",
    description: "Бо HTML, CSS ва JavaScript вебсайт созед.",
    path: "/codespace/editor/css",
    Icon: Code2,
    label: "WEB DEVELOPMENT"
  },
  {
    title: "Tailwind CSS Editor",
    description: "Бо синфҳои Tailwind тарҳҳои зебо созед.",
    path: "/codespace/editor/tailwind",
    Icon: Wind,
    label: "TAILWIND CSS"
  },
  {
    title: "React Editor",
    description: "Лоиҳаҳои React-ро бо якчанд файл созед.",
    path: "/codespace/react",
    Icon: Atom,
    label: "REACT"
  },
  {
    title: "Вазифаҳо",
    description: "Бо иҷрои машқҳо малакаи худро беҳтар кунед.",
    path: "/codespace/tasks",
    Icon: BookOpen,
    label: "PRACTICE"
  },
  {
    title: "Лоиҳаҳои ман",
    description: "Лоиҳаҳои сабтшудаи худро идора кунед.",
    path: "/codespace/projects",
    Icon: FolderKanban,
    label: "MY PROJECTS"
  }
];

export default function CodeSpaceHome() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <section className="relative mb-10 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-indigo-50/70 p-7 shadow-sm sm:p-10">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-2 text-xs font-extrabold tracking-wider text-indigo-600">
              <Code2 size={15} />
              CODESPACE
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Муҳити барномасозии шумо
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Самти кориро интихоб кунед ва ғояҳои худро ба
              лоиҳаҳои воқеӣ табдил диҳед.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-indigo-100/60 blur-3xl" />
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Муҳити корӣ
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Асбоби лозимаро интихоб кунед.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {sections.map(({ title, description, path, Icon, label }) => (
              <Link
                to={path}
                key={path}
                className="group flex min-h-[220px] flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <span className="text-[10px] font-extrabold tracking-wider text-slate-400">
                    {label}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-800">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {description}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-indigo-600">
                  Кушодан
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
