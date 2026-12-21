
import { Link } from "react-router-dom";
import { ArrowLeft, Folder, Trash2, Plus } from "lucide-react";
import useCodeProjects from "../hooks/useCodeProjects";

export default function MyProjects() {
  const {
    projects,
    loading,
    error,
    deleteProject
  } = useCodeProjects();

  return (
    <main className="cs-page">
      <Link to="/codespace" className="cs-back-link">
        <ArrowLeft size={16} />
        CodeSpace
      </Link>

      <div className="cs-page-title">
        <div>
          <h1>Лоиҳаҳои ман</h1>
          <p>Ҳамаи лоиҳаҳои сабтшудаи шумо.</p>
        </div>

        <Link
          to="/codespace/editor/css"
          className="cs-primary-button"
        >
          <Plus size={16} />
          Лоиҳаи нав
        </Link>
      </div>

      {error && (
        <p className="cs-status-message">{error}</p>
      )}

      {loading ? (
        <p>Бор шуда истодааст...</p>
      ) : projects.length ? (
        <div className="cs-project-grid">
          {projects.map((project) => (
            <article
              className="cs-project-card"
              key={project.id}
            >
              <Folder size={25} />

              <h3>{project.name}</h3>

              <p>
                {project.framework === "tailwind"
                  ? "Tailwind CSS"
                  : project.framework === "css"
                    ? "HTML / CSS / JavaScript"
                    : project.technology || "HTML"}
              </p>

              <div>
                <Link
                  to={`/codespace/projects/${project.id}`}
                >
                  Кушодан
                </Link>

                <button
                  onClick={() => deleteProject(project.id)}
                >
                  <Trash2 size={15} />
                  Нест кардан
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cs-empty-state">
          <Folder size={35} />

          <h3>Ҳоло лоиҳа надоред</h3>

          <p>
            Аввалин лоиҳаи худро созед ва сабт кунед.
          </p>

          <Link
            to="/codespace/editor/css"
            className="cs-primary-button"
          >
            Оғози кор
          </Link>
        </div>
      )}
    </main>
  );
}
