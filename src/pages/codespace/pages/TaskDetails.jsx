
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { codeSpaceApi } from "../services/codeSpaceApi";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    codeSpaceApi.getTask(id)
      .then((result) => setTask(result.task || result))
      .catch(() => setMessage("Вазифа аз backend дастрас нест."))
      .finally(() => setLoading(false));
  }, [id]);

  const submit = async () => {
    setMessage("");

    try {
      const result = await codeSpaceApi.submitTask(id, code);
      setMessage(result.message || "Ҷавоб фиристода шуд.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (loading) return <main className="cs-page">Бор шуда истодааст...</main>;

  return (
    <main className="cs-page">
      <Link to="/codespace/tasks" className="cs-back-link">
        <ArrowLeft size={16} /> Бозгашт ба вазифаҳо
      </Link>

      {task ? (
        <section className="cs-detail-card">
          <span className="cs-task-category">{task.technology}</span>
          <h1>{task.title}</h1>
          <p>{task.description}</p>

          <div className="cs-task-info">
            <span>Сатҳ: {task.difficulty}</span>
            <span>Мукофот: {task.xp_reward || 0} XP</span>
          </div>

          <h3>Коди худро ворид кунед</h3>
          <textarea
            className="cs-task-code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Коди худро дар ин ҷо нависед..."
            spellCheck="false"
          />

          <button className="cs-primary-button" onClick={submit}>
            <Send size={16} /> Фиристодани ҷавоб
          </button>

          {message && <p className="cs-status-message">{message}</p>}
        </section>
      ) : (
        <p className="cs-empty">{message || "Вазифа ёфт нашуд."}</p>
      )}
    </main>
  );
}