
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import { codeSpaceApi } from "../services/codeSpaceApi";
import TaskCard from "../components/TaskCard";

const demoTasks = [
  {
    id: "demo-1",
    title: "Сохтани сарлавҳаи HTML",
    description: "Бо истифода аз h1 ва p як саҳифаи одӣ созед.",
    technology: "HTML",
    difficulty: "beginner",
    xp_reward: 10
  },
  {
    id: "demo-2",
    title: "Тарҳрезии тугма",
    description: "Бо CSS тугмаи зебо созед.",
    technology: "CSS",
    difficulty: "beginner",
    xp_reward: 15
  },
  {
    id: "demo-3",
    title: "Ҳодисаи JavaScript",
    description: "Бо пахши тугма матнро тағйир диҳед.",
    technology: "JavaScript",
    difficulty: "junior",
    xp_reward: 20
  }
];

export default function Tasks() {
  const [tasks, setTasks] = useState(demoTasks);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    codeSpaceApi.getTasks()
      .then((result) => {
        const list = Array.isArray(result) ? result : result.tasks;
        if (Array.isArray(list)) setTasks(list);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = tasks.filter((task) =>
    `${task.title} ${task.description} ${task.technology}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="cs-page">
      <Link to="/codespace" className="cs-back-link">
        <ArrowLeft size={16} /> CodeSpace
      </Link>

      <div className="cs-page-title">
        <div>
          <h1>Вазифаҳои барномасозӣ</h1>
          <p>Вазифаҳоро иҷро кунед ва XP ба даст оред.</p>
        </div>
      </div>

      <label className="cs-search">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Ҷустуҷӯи вазифа..."
        />
      </label>

      {loading && <p>Маълумот бор шуда истодааст...</p>}

      <div className="cs-task-grid">
        {filtered.map((task) => (
          <TaskCard task={task} key={task.id} />
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <p className="cs-empty">Вазифа ёфт нашуд.</p>
      )}
    </main>
  );
}