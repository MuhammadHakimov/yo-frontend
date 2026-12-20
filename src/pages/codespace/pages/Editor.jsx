
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useCodeEditor from "../hooks/useCodeEditor";
import useCodeProjects from "../hooks/useCodeProjects";
import CodeEditor from "../components/CodeEditor";
import LivePreview from "../components/LivePreview";
import CodeConsole from "../components/CodeConsole";
import FrameworkSelector from "../components/FrameworkSelector";
import DevicePreview from "../components/DevicePreview";
import EditorToolbar from "../components/EditorToolbar";
import { downloadProject } from "../utils/downloadProject";

export default function Editor() {
  const editor = useCodeEditor();
  const { saveProject } = useCodeProjects();

  const [projectName, setProjectName] = useState("Лоиҳаи ман");
  const [messages, setMessages] = useState([]);

  const save = async () => {
    try {
      await saveProject({
        name: projectName,
        type: "html",
        framework: editor.framework,
        files: editor.files
      });

      setMessages((current) => [
        ...current,
        "Лоиҳа бомуваффақият сабт карда шуд."
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        error.message || "Ҳангоми сабти лоиҳа хато рух дод."
      ]);
    }
  };

  const download = () => {
    downloadProject(editor.files, projectName);
  };

  const reset = () => {
    const confirmed = window.confirm(
      "Оё мехоҳед файлҳои лоиҳаро ба ҳолати аввал баргардонед?"
    );

    if (confirmed) {
      editor.resetFiles();
      setMessages((current) => [
        ...current,
        "Файлҳо ба ҳолати аввал баргардонида шуданд."
      ]);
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
          <h1>HTML / CSS / JavaScript Editor</h1>
          <p>
            Код нависед ва натиҷаи онро дар вақти воқеӣ бинед.
          </p>
        </div>
      </div>

      <EditorToolbar
        projectName={projectName}
        setProjectName={setProjectName}
        onSave={save}
        onDownload={download}
        onReset={reset}
      />

      <div className="cs-editor-controls">
        <FrameworkSelector
          value={editor.framework}
          onChange={editor.setFramework}
        />

        <DevicePreview
          value={editor.device}
          onChange={editor.setDevice}
        />
      </div>

      <div className="cs-workspace">
        <CodeEditor
          files={editor.files}
          activeFile={editor.activeFile}
          setActiveFile={editor.setActiveFile}
          updateFile={editor.updateFile}
          addFile={editor.addFile}
          deleteFile={editor.deleteFile}
        />

        <LivePreview
          document={editor.previewDocument}
          device={editor.device}
          framework={editor.framework}
        />
      </div>

      <CodeConsole
        messages={messages}
        onClear={() => setMessages([])}
      />
    </main>
  );
}
