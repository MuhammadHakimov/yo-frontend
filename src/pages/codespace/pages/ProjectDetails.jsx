
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import useCodeProjects from "../hooks/useCodeProjects";
import { downloadProject } from "../utils/downloadProject";

export default function ProjectDetails() {
  const { id } = useParams();
  const { projects, loading } = useCodeProjects();

  const project = projects.find((item) => String(item.id) === id);

  if (loading) {
    return <main className="cs-page">Бор шуда истодааст...</main>;
  }

  if (!project) {
    return (
      <main className="cs-page">
        <Link to="/codespace/projects" className="cs-back-link">
          <ArrowLeft size={16} /> Лоиҳаҳо
        </Link>
        <h2>Лоиҳа ёфт нашуд</h2>
      </main>
    );
  }

  return (
    <main className="cs-page">
      <Link to="/codespace/projects" className="cs-back-link">
        <ArrowLeft size={16} /> Лоиҳаҳо
      </Link>

      <div className="cs-page-title">
        <div>
          <h1>{project.name}</h1>
          <p>Маълумоти лоиҳаи сабтшуда.</p>
        </div>

        <button
          className="cs-secondary-button"
          onClick={() => downloadProject(project.files || {}, project.name)}
        >
          <Download size={16} /> Зеркашӣ
        </button>
      </div>

      <div className="cs-project-files">
        {Object.entries(project.files || {}).map(([name, content]) => (
          <details key={name}>
            <summary>{name}</summary>
            <pre>{content}</pre>
          </details>
        ))}
      </div>
    </main>
  );
}