
import { Link } from "react-router-dom";
import { BookOpen, Star } from "lucide-react";

export default function TaskCard({ task }) {
  return (
    <article className="cs-task-card">
      <div className="cs-task-card-top">
        <span className="cs-task-category">{task.technology || "HTML"}</span>
        <span className="cs-task-xp"><Star size={14} /> {task.xp_reward || 10} XP</span>
      </div>

      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="cs-task-card-bottom">
        <span>{task.difficulty || "beginner"}</span>
        <Link to={`/codespace/tasks/${task.id}`}>
          <BookOpen size={15} /> Кушодан
        </Link>
      </div>
    </article>
  );
}