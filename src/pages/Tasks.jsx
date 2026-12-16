import { useEffect, useState } from "react";
import {
  Code2,
  Palette,
  Braces,
  Wind,
  Atom,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Trophy,
  LoaderCircle,
} from "lucide-react";
import H2 from "../Typography/H2";
import P from "../Typography/P";
import { API_URL } from "../config/api";

const technologies = [
  {
    id: "html",
    name: "HTML",
    description: "Сохтори саҳифаҳои веб",
    icon: Code2,
    className:
      "border-orange-200 bg-orange-50 hover:border-orange-400 hover:bg-orange-100",
    iconClass: "bg-orange-500 text-white",
  },
  {
    id: "css",
    name: "CSS",
    description: "Дизайн ва намуди веб",
    icon: Palette,
    className:
      "border-blue-200 bg-blue-50 hover:border-blue-400 hover:bg-blue-100",
    iconClass: "bg-blue-500 text-white",
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Мантиқ ва интерактивӣ",
    icon: Braces,
    className:
      "border-yellow-200 bg-yellow-50 hover:border-yellow-400 hover:bg-yellow-100",
    iconClass: "bg-yellow-400 text-slate-900",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    description: "UI бо utility classes",
    icon: Wind,
    className:
      "border-cyan-200 bg-cyan-50 hover:border-cyan-400 hover:bg-cyan-100",
    iconClass: "bg-cyan-500 text-white",
  },
  {
    id: "react",
    name: "React",
    description: "Сохтани интерфейсҳои муосир",
    icon: Atom,
    className: "border-sky-200 bg-sky-50 hover:border-sky-400 hover:bg-sky-100",
    iconClass: "bg-sky-600 text-white",
  },
];

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [technology, setTechnology] = useState("");
  const [taskIndex, setTaskIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [taskCount, setTaskCount] = useState(10);

  useEffect(() => {
    async function loadTasks() {
      setLoading(true);
      setError("");
      setTasks([]);
      setTaskIndex(0);
      setShowAnswer(false);

      try {
        const response = await fetch(
          `${API_URL}/api/tasks?technology=${technology}&count=${taskCount}`,
        );

        if (!response.ok) {
          throw new Error("Хатогӣ ҳангоми гирифтани масъалаҳо");
        }

        const data = await response.json();

        const selectedTasks = Array.isArray(data)
          ? data
          : data[technology.toUpperCase()] || [];

        setTasks(selectedTasks);
      } catch (err) {
        setTasks([]);
        setError(err.message || "Масъалаҳоро гирифтан имконнопазир аст.");
      } finally {
        setLoading(false);
      }
    }

    if (technology) {
      loadTasks();
    }
  }, [technology]);

  function chooseTechnology(value) {
    setTechnology(value);
    setTaskIndex(0);
    setShowAnswer(false);
    setError("");
  }

  function nextTask() {
    if (taskIndex + 1 >= tasks.length) {
      setTechnology("");
      setTasks([]);
      setTaskIndex(0);
      setShowAnswer(false);
      return;
    }

    setTaskIndex((previousIndex) => previousIndex + 1);
    setShowAnswer(false);
  }

  function changeTechnology() {
    setTechnology("");
    setTasks([]);
    setTaskIndex(0);
    setShowAnswer(false);
    setError("");
  }

  const task = tasks[taskIndex];

  if (!technology) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <section className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 px-6 py-12 text-white sm:px-10">
              <div className="mx-auto max-w-3xl text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                  <Trophy size={32} />
                </div>

                <H2 textColor="text-white">Масъалаҳоро оғоз кунед</H2>

                <H2 textColor="text-slate-300" size="text-[1rem]">
                  Технологияро интихоб кунед ва малакаҳои худро бо масъалаҳои
                  амалии худ санҷед.
                </H2>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="mb-6 flex items-center justify-between gap-4">
                <P>Технологияро интихоб кунед</P>
                <select
                  value={taskCount}
                  onChange={(e) => setTaskCount(Number(e.target.value))}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-base font-black text-slate-800 outline-none transition hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                >
                  <option value={10}>10 савол</option>
                  <option value={15}>15 савол</option>
                  <option value={20}>20 савол</option>
                  <option value={25}>25 савол</option>
                  <option value={30}>30 савол</option>
                </select>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {technologies.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => chooseTechnology(item.id)}
                      className={`group rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${item.className}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                        >
                          <Icon size={24} />
                        </div>

                        <ArrowRight
                          size={20}
                          className="text-slate-400 transition-transform group-hover:translate-x-1"
                        />
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-slate-900">
                        {item.name}
                      </h3>

                      <p className="mt-1 hidden text-sm text-slate-500 sm:inline-block">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10">
        <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center">
          <div className="rounded-3xl bg-white px-10 py-12 text-center shadow-xl ring-1 ring-slate-200">
            <LoaderCircle
              size={42}
              className="mx-auto animate-spin text-blue-600"
            />

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Масъалаҳо бор шуда истодаанд
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Лутфан каме интизор шавед...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600">
              !
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Хатогӣ рӯй дод
            </h2>

            <p className="mt-2 text-sm text-red-500">{error}</p>

            <button
              onClick={changeTechnology}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Тағйир додани технология
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
            <h2 className="text-2xl font-bold text-slate-900">
              Масъалаҳо ёфт нашуданд
            </h2>

            <p className="mt-3 text-slate-500">
              Барои
              <span className="font-semibold text-slate-700">
                {technology.toUpperCase()}
              </span>
              ҳоло масъала мавҷуд нест.
            </p>

            <button
              onClick={changeTechnology}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Интихоби технологияи дигар
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            onClick={changeTechnology}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            <RotateCcw size={17} />
            Тағйир додани технология
          </button>

          <div className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200">
            {technology.toUpperCase()}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
          <div className="border-b border-slate-100 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-6 text-white sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Масъала
                </span>

                <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  {task.title}
                </h1>
              </div>

              <div className="rounded-2xl bg-white/10 px-4 py-3 text-center backdrop-blur">
                <p className="text-xs text-blue-100">Пешрафт</p>

                <p className="mt-1 font-bold">
                  {taskIndex + 1} / {tasks.length}
                </p>
              </div>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-300"
                style={{
                  width: `${((taskIndex + 1) / tasks.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-base leading-8 text-slate-600">
              {task.description}
            </p>

            {Array.isArray(task.requirements) &&
              task.requirements.length > 0 && (
                <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <CheckCircle2 size={20} className="text-blue-600" />
                    Талабот
                  </h2>

                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                    {task.requirements.map((requirement, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <div className="mt-7 border-t border-slate-100 pt-6">
              <button
                onClick={() => setShowAnswer((value) => !value)}
                className="flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
              >
                {showAnswer ? (
                  <>
                    <EyeOff size={18} />
                    Пинҳон кардани ҷавоб
                  </>
                ) : (
                  <>
                    <Eye size={18} />
                    Нишон додани ҷавоб
                  </>
                )}
              </button>

              {showAnswer && (
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-5 text-sm leading-7 text-green-300 shadow-inner">
                    {task.answer}
                  </pre>
              )}
            </div>

            <div className="mt-7 flex justify-end border-t border-slate-100 pt-6">
              <button
                onClick={nextTask}
                className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white shadow-md transition hover:bg-green-700"
              >
                {taskIndex + 1 >= tasks.length
                  ? "Ба интихоби масъалаҳо"
                  : "Масъалаи навбатӣ"}

                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Tasks;



// import { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   Code2,
//   Palette,
//   Braces,
//   Wind,
//   Atom,
//   ArrowRight,
//   CheckCircle2,
//   Eye,
//   EyeOff,
//   RotateCcw,
//   Trophy,
//   LoaderCircle,
// } from "lucide-react";
// import H2 from "../Typography/H2";
// import P from "../Typography/P";
// import { API_URL } from "../config/api";

// const technologies = [
//   {
//     id: "html",
//     name: "HTML",
//     icon: Code2,
//     className:
//       "border-orange-200 bg-orange-50 hover:border-orange-400 hover:bg-orange-100",
//     iconClass: "bg-orange-500 text-white",
//   },
//   {
//     id: "css",
//     name: "CSS",
//     icon: Palette,
//     className:
//       "border-blue-200 bg-blue-50 hover:border-blue-400 hover:bg-blue-100",
//     iconClass: "bg-blue-500 text-white",
//   },
//   {
//     id: "javascript",
//     name: "JavaScript",
//     icon: Braces,
//     className:
//       "border-yellow-200 bg-yellow-50 hover:border-yellow-400 hover:bg-yellow-100",
//     iconClass: "bg-yellow-400 text-slate-900",
//   },
//   {
//     id: "tailwind",
//     name: "Tailwind CSS",
//     icon: Wind,
//     className:
//       "border-cyan-200 bg-cyan-50 hover:border-cyan-400 hover:bg-cyan-100",
//     iconClass: "bg-cyan-500 text-white",
//   },
//   {
//     id: "react",
//     name: "React",
//     icon: Atom,
//     className:
//       "border-sky-200 bg-sky-50 hover:border-sky-400 hover:bg-sky-100",
//     iconClass: "bg-sky-600 text-white",
//   },
// ];

// const translations = {
//   tj: {
//     start: "Масъалаҳоро оғоз кунед",
//     startDescription:
//       "Технологияро интихоб кунед ва малакаҳои худро бо масъалаҳои амалии худ санҷед.",
//     chooseTechnology: "Технологияро интихоб кунед",
//     count10: "10 масъала",
//     count15: "15 масъала",
//     count20: "20 масъала",
//     count25: "25 масъала",
//     count30: "30 масъала",
//     htmlDescription: "Сохтори саҳифаҳои веб",
//     cssDescription: "Дизайн ва намуди веб",
//     javascriptDescription: "Мантиқ ва интерактивӣ",
//     tailwindDescription: "UI бо utility classes",
//     reactDescription: "Сохтани интерфейсҳои муосир",
//     loading: "Масъалаҳо бор шуда истодаанд",
//     wait: "Лутфан каме интизор шавед...",
//     error: "Хатогӣ рӯй дод",
//     loadError: "Хатогӣ ҳангоми гирифтани масъалаҳо",
//     generalError: "Масъалаҳоро гирифтан имконнопазир аст.",
//     changeTechnology: "Тағйир додани технология",
//     noTasks: "Масъалаҳо ёфт нашуданд",
//     for: "Барои",
//     noTasksAvailable: "ҳоло масъала мавҷуд нест.",
//     chooseAnother: "Интихоби технологияи дигар",
//     task: "Масъала",
//     progress: "Пешрафт",
//     requirements: "Талабот",
//     hideAnswer: "Пинҳон кардани ҷавоб",
//     showAnswer: "Нишон додани ҷавоб",
//     nextTask: "Масъалаи навбатӣ",
//     backToTasks: "Ба интихоби масъалаҳо",
//   },
//   ru: {
//     start: "Начать решать задачи",
//     startDescription:
//       "Выберите технологию и проверьте свои навыки на практических задачах.",
//     chooseTechnology: "Выберите технологию",
//     count10: "10 задач",
//     count15: "15 задач",
//     count20: "20 задач",
//     count25: "25 задач",
//     count30: "30 задач",
//     htmlDescription: "Структура веб-страниц",
//     cssDescription: "Дизайн и оформление веб-страниц",
//     javascriptDescription: "Логика и интерактивность",
//     tailwindDescription: "UI с помощью utility classes",
//     reactDescription: "Создание современных интерфейсов",
//     loading: "Загрузка задач",
//     wait: "Пожалуйста, подождите...",
//     error: "Произошла ошибка",
//     loadError: "Ошибка при получении задач",
//     generalError: "Не удалось загрузить задачи.",
//     changeTechnology: "Изменить технологию",
//     noTasks: "Задачи не найдены",
//     for: "Для",
//     noTasksAvailable: "пока нет доступных задач.",
//     chooseAnother: "Выбрать другую технологию",
//     task: "Задача",
//     progress: "Прогресс",
//     requirements: "Требования",
//     hideAnswer: "Скрыть ответ",
//     showAnswer: "Показать ответ",
//     nextTask: "Следующая задача",
//     backToTasks: "Вернуться к выбору задач",
//   },
//   en: {
//     start: "Start solving tasks",
//     startDescription:
//       "Choose a technology and test your skills with practical tasks.",
//     chooseTechnology: "Choose a technology",
//     count10: "10 tasks",
//     count15: "15 tasks",
//     count20: "20 tasks",
//     count25: "25 tasks",
//     count30: "30 tasks",
//     htmlDescription: "Structure of web pages",
//     cssDescription: "Web design and styling",
//     javascriptDescription: "Logic and interactivity",
//     tailwindDescription: "UI with utility classes",
//     reactDescription: "Building modern interfaces",
//     loading: "Loading tasks",
//     wait: "Please wait...",
//     error: "An error occurred",
//     loadError: "Error while loading tasks",
//     generalError: "Unable to load tasks.",
//     changeTechnology: "Change technology",
//     noTasks: "No tasks found",
//     for: "For",
//     noTasksAvailable: "there are currently no available tasks.",
//     chooseAnother: "Choose another technology",
//     task: "Task",
//     progress: "Progress",
//     requirements: "Requirements",
//     hideAnswer: "Hide answer",
//     showAnswer: "Show answer",
//     nextTask: "Next task",
//     backToTasks: "Back to task selection",
//   },
// };

// function Tasks() {
//   const { i18n } = useTranslation();

//   const language = (
//     i18n.resolvedLanguage ||
//     i18n.language ||
//     "tj"
//   ).split("-")[0];

//   const currentLanguage = translations[language]
//     ? language
//     : "tj";

//   const text = translations[currentLanguage];

//   const getLocalized = (value) => {
//     if (value === null || value === undefined) return "";

//     if (typeof value === "object" && !Array.isArray(value)) {
//       return (
//         value[currentLanguage] ??
//         value.tj ??
//         value.ru ??
//         value.en ??
//         ""
//       );
//     }

//     return value;
//   };

//   const getLocalizedArray = (value) => {
//     const result = getLocalized(value);
//     return Array.isArray(result) ? result : [];
//   };

//   const [tasks, setTasks] = useState([]);
//   const [technology, setTechnology] = useState("");
//   const [taskIndex, setTaskIndex] = useState(0);
//   const [showAnswer, setShowAnswer] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [taskCount, setTaskCount] = useState(10);

//   useEffect(() => {
//     let isMounted = true;

//     async function loadTasks() {
//       setLoading(true);
//       setError("");
//       setTasks([]);
//       setTaskIndex(0);
//       setShowAnswer(false);

//       try {
//         const response = await fetch(
//           `${API_URL}/api/tasks?technology=${encodeURIComponent(
//             technology,
//           )}&count=${taskCount}`,
//         );

//         if (!response.ok) {
//           throw new Error(text.loadError);
//         }

//         const data = await response.json();

//         const selectedTasks = Array.isArray(data)
//           ? data
//           : data?.[technology.toUpperCase()] || [];

//         if (isMounted) {
//           setTasks(selectedTasks);
//         }
//       } catch (err) {
//         if (isMounted) {
//           setTasks([]);
//           setError(err.message || text.generalError);
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     }

//     if (technology) {
//       loadTasks();
//     }

//     return () => {
//       isMounted = false;
//     };
//   }, [technology, taskCount]);

//   function chooseTechnology(value) {
//     setTechnology(value);
//     setTaskIndex(0);
//     setShowAnswer(false);
//     setError("");
//   }

//   function nextTask() {
//     if (taskIndex + 1 >= tasks.length) {
//       changeTechnology();
//       return;
//     }

//     setTaskIndex((previousIndex) => previousIndex + 1);
//     setShowAnswer(false);
//   }

//   function changeTechnology() {
//     setTechnology("");
//     setTasks([]);
//     setTaskIndex(0);
//     setShowAnswer(false);
//     setError("");
//   }

//   const task = tasks[taskIndex];

//   if (!technology) {
//     return (
//       <main className="min-h-screen bg-slate-100 px-4 py-10">
//         <div className="mx-auto max-w-5xl">
//           <section className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
//             <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 px-6 py-12 text-white sm:px-10">
//               <div className="mx-auto max-w-3xl text-center">
//                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
//                   <Trophy size={32} />
//                 </div>

//                 <H2 textColor="text-white">
//                   {text.start}
//                 </H2>

//                 <H2
//                   textColor="text-slate-300"
//                   size="text-[1rem]"
//                 >
//                   {text.startDescription}
//                 </H2>
//               </div>
//             </div>

//             <div className="p-6 sm:p-10">
//               <div className="mb-6 flex items-center justify-between gap-4">
//                 <P>{text.chooseTechnology}</P>

//                 <select
//                   value={taskCount}
//                   onChange={(e) =>
//                     setTaskCount(Number(e.target.value))
//                   }
//                   className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-bold text-slate-800 outline-none transition hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:px-5 sm:text-base"
//                 >
//                   <option value={10}>{text.count10}</option>
//                   <option value={15}>{text.count15}</option>
//                   <option value={20}>{text.count20}</option>
//                   <option value={25}>{text.count25}</option>
//                   <option value={30}>{text.count30}</option>
//                 </select>
//               </div>

//               <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//                 {technologies.map((item) => {
//                   const Icon = item.icon;

//                   const descriptionKey = `${item.id}Description`;

//                   return (
//                     <button
//                       key={item.id}
//                       type="button"
//                       onClick={() => chooseTechnology(item.id)}
//                       className={`group rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${item.className}`}
//                     >
//                       <div className="flex items-start justify-between gap-4">
//                         <div
//                           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${item.iconClass}`}
//                         >
//                           <Icon size={23} />
//                         </div>

//                         <ArrowRight
//                           size={20}
//                           className="text-slate-400 transition-transform group-hover:translate-x-1"
//                         />
//                       </div>

//                       <h3 className="mt-4 text-base font-bold text-slate-900 sm:mt-5 sm:text-lg">
//                         {item.name}
//                       </h3>

//                       <p className="mt-1 text-xs text-slate-500 sm:text-sm">
//                         {text[descriptionKey]}
//                       </p>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>
//     );
//   }

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-slate-100 px-4 py-10">
//         <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center">
//           <div className="rounded-3xl bg-white px-8 py-12 text-center shadow-xl ring-1 ring-slate-200">
//             <LoaderCircle
//               size={42}
//               className="mx-auto animate-spin text-blue-600"
//             />

//             <h2 className="mt-5 text-xl font-bold text-slate-900">
//               {text.loading}
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               {text.wait}
//             </p>
//           </div>
//         </div>
//       </main>
//     );
//   }

//   if (error) {
//     return (
//       <main className="min-h-screen bg-slate-100 px-4 py-10">
//         <div className="mx-auto max-w-3xl">
//           <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600">
//               !
//             </div>

//             <h2 className="mt-5 text-xl font-bold text-slate-900">
//               {text.error}
//             </h2>

//             <p className="mt-2 text-sm text-red-500">
//               {error}
//             </p>

//             <button
//               onClick={changeTechnology}
//               className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
//             >
//               {text.changeTechnology}
//             </button>
//           </div>
//         </div>
//       </main>
//     );
//   }

//   if (!task) {
//     return (
//       <main className="min-h-screen bg-slate-100 px-4 py-10">
//         <div className="mx-auto max-w-3xl">
//           <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
//             <h2 className="text-2xl font-bold text-slate-900">
//               {text.noTasks}
//             </h2>

//             <p className="mt-3 text-slate-500">
//               {text.for}{" "}
//               <span className="font-semibold text-slate-700">
//                 {technology.toUpperCase()}
//               </span>{" "}
//               {text.noTasksAvailable}
//             </p>

//             <button
//               onClick={changeTechnology}
//               className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
//             >
//               {text.chooseAnother}
//             </button>
//           </div>
//         </div>
//       </main>
//     );
//   }

//   const requirements = getLocalizedArray(task.requirements);

//   return (
//     <main className="min-h-screen bg-slate-100 px-4 py-6 sm:py-10">
//       <div className="mx-auto max-w-4xl">
//         <div className="mb-5 flex items-center justify-between gap-3">
//           <button
//             onClick={changeTechnology}
//             className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 sm:px-4 sm:text-sm"
//           >
//             <RotateCcw size={16} />
//             {text.changeTechnology}
//           </button>

//           <div className="rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200 sm:px-4 sm:text-sm">
//             {technology.toUpperCase()}
//           </div>
//         </div>

//         <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
//           <div className="border-b border-slate-100 bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-6 text-white sm:px-8">
//             <div className="flex items-center justify-between gap-4">
//               <div className="min-w-0">
//                 <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
//                   {text.task}
//                 </span>

//                 <h1 className="mt-3 break-words text-xl font-extrabold sm:text-3xl">
//                   {getLocalized(task.title)}
//                 </h1>
//               </div>

//               <div className="shrink-0 rounded-2xl bg-white/10 px-3 py-3 text-center backdrop-blur sm:px-4">
//                 <p className="text-xs text-blue-100">
//                   {text.progress}
//                 </p>

//                 <p className="mt-1 font-bold">
//                   {taskIndex + 1} / {tasks.length}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
//               <div
//                 className="h-full rounded-full bg-white transition-all duration-300"
//                 style={{
//                   width: `${((taskIndex + 1) / tasks.length) * 100}%`,
//                 }}
//               />
//             </div>
//           </div>

//           <div className="p-5 sm:p-8">
//             <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
//               {getLocalized(task.description)}
//             </p>

//             {requirements.length > 0 && (
//               <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
//                 <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg">
//                   <CheckCircle2
//                     size={20}
//                     className="text-blue-600"
//                   />
//                   {text.requirements}
//                 </h2>

//                 <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
//                   {requirements.map((requirement, index) => (
//                     <li
//                       key={index}
//                       className="flex gap-3"
//                     >
//                       <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

//                       <span>{getLocalized(requirement)}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}

//             <div className="mt-7 border-t border-slate-100 pt-6">
//               <button
//                 onClick={() =>
//                   setShowAnswer((value) => !value)
//                 }
//                 className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 sm:px-5 sm:text-sm"
//               >
//                 {showAnswer ? (
//                   <>
//                     <EyeOff size={18} />
//                     {text.hideAnswer}
//                   </>
//                 ) : (
//                   <>
//                     <Eye size={18} />
//                     {text.showAnswer}
//                   </>
//                 )}
//               </button>

//               {showAnswer && (
//                 <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-4 text-xs leading-7 text-green-300 shadow-inner sm:p-5 sm:text-sm">
//                   {getLocalized(task.answer)}
//                 </pre>
//               )}
//             </div>

//             <div className="mt-7 flex justify-end border-t border-slate-100 pt-6">
//               <button
//                 onClick={nextTask}
//                 className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-700 sm:px-6 sm:py-3.5"
//               >
//                 {taskIndex + 1 >= tasks.length
//                   ? text.backToTasks
//                   : text.nextTask}

//                 <ArrowRight size={18} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default Tasks;
