
import { Link } from "react-router-dom";
import {
  Code2,
  Atom,
  BookOpen,
  FolderKanban,
  ArrowRight,
  Wind,
  Palette
} from "lucide-react";

const sections = [
  {
    title: "HTML / CSS / JavaScript",
    description: "Бо HTML, CSS ва JavaScript вебсайт созед.",
    path: "/codespace/editor/css",
    Icon: Code2
  },
  {
    title: "Tailwind CSS Editor",
    description: "Лоиҳаҳои худро бо Tailwind CSS созед.",
    path: "/codespace/editor/tailwind",
    Icon: Wind
  },
  {
    title: "React Editor",
    description: "Лоиҳаҳои React-ро бо якчанд файл созед.",
    path: "/codespace/react",
    Icon: Atom
  },
  {
    title: "Вазифаҳо",
    description: "Бо иҷрои машқҳо малакаи худро беҳтар кунед.",
    path: "/codespace/tasks",
    Icon: BookOpen
  },
  {
    title: "Лоиҳаҳои ман",
    description: "Лоиҳаҳои сабтшудаи худро идора кунед.",
    path: "/codespace/projects",
    Icon: FolderKanban
  }
];

export default function CodeSpaceHome() {
  return (
    <main className="cs-page">
      <section className="cs-section">
        <div className="cs-section-heading">
          <div>
            <h2>Муҳити корӣ</h2>
            <p>Самти кори худро интихоб кунед.</p>
          </div>
        </div>

        <div className="cs-feature-grid">
          {sections.map(({ title, description, path, Icon }) => (
            <Link
              to={path}
              className="cs-feature-card"
              key={path}
            >
              <div className="cs-feature-icon">
                <Icon size={23} />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>

              <span>
                Кушодан
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
