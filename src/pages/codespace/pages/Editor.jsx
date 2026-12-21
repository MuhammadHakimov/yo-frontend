
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useCodeEditor from "../hooks/useCodeEditor";
import useCodeProjects from "../hooks/useCodeProjects";
import CodeEditor from "../components/CodeEditor";
import LivePreview from "../components/LivePreview";
import CodeConsole from "../components/CodeConsole";
import DevicePreview from "../components/DevicePreview";
import EditorToolbar from "../components/EditorToolbar";
import { downloadProject } from "../utils/downloadProject";

export default function Editor() {
  const { framework: routeFramework } = useParams();

  const framework =
    routeFramework === "tailwind" ? "tailwind" : "css";

  const editor = useCodeEditor(framework);
  const { saveProject } = useCodeProjects();

  const [projectName, setProjectName] = useState(
    framework === "tailwind"
      ? "Лоиҳаи Tailwind"
      : "Лоиҳаи CSS"
  );

  const [messages, setMessages] = useState([]);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving) return;

    setSaving(true);

    try {
      await saveProject({
        name: projectName.trim(),
        description: "",
        technology: "html",
        framework,
        files: editor.files
      });

      setMessages((current) => [
        ...current,
        "Лоиҳа бомуваффақият дар Backend сабт шуд."
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        error.message || "Хатои сабти лоиҳа."
      ]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="cs-page">
      <Link to="/codespace" className="cs-back-link">
        <ArrowLeft size={16} />
        CodeSpace
      </Link>

      <div className="cs-page-title">
        <div>
          <h1>
            {framework === "tailwind"
              ? "Tailwind CSS Editor"
              : "HTML / CSS / JavaScript Editor"}
          </h1>

          <p>
            {framework === "tailwind"
              ? "Лоиҳаҳои худро бо Tailwind CSS созед."
              : "Бо HTML, CSS ва JavaScript код нависед."}
          </p>
        </div>
      </div>

      <EditorToolbar
        projectName={projectName}
        setProjectName={setProjectName}
        onSave={save}
        onDownload={() =>
          downloadProject(editor.files, projectName)
        }
        onReset={editor.resetFiles}
      />

      {saving && (
        <p className="cs-status-message">
          Лоиҳа сабт шуда истодааст...
        </p>
      )}

      <div className="cs-editor-controls">
        <DevicePreview
          value={editor.device}
          onChange={editor.setDevice}
        />
      </div>

      <div className="cs-workspace">
        <CodeEditor {...editor} />

        <LivePreview
          document={editor.previewDocument}
          device={editor.device}
        />
      </div>

      <CodeConsole
        messages={messages}
        onClear={() => setMessages([])}
      />
    </main>
  );
}
