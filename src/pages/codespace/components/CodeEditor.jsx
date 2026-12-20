
import { FileCode2, Plus, Trash2 } from "lucide-react";

export default function CodeEditor({
  files,
  activeFile,
  setActiveFile,
  updateFile,
  addFile,
  deleteFile
}) {
  const handleAddFile = () => {
    const name = window.prompt("Номи файлро ворид кунед:");

    if (name) {
      addFile(name.trim());
    }
  };

  return (
    <section className="cs-editor-panel">
      <div className="cs-panel-heading">
        <span>
          <FileCode2 size={17} />
          Файлҳо
        </span>

        <button onClick={handleAddFile} title="Файли нав">
          <Plus size={17} />
        </button>
      </div>

      <div className="cs-file-list">
        {Object.keys(files).map((name) => (
          <div
            key={name}
            className={`cs-file-item ${
              activeFile === name ? "active" : ""
            }`}
          >
            <button onClick={() => setActiveFile(name)}>
              <FileCode2 size={15} />
              {name}
            </button>

            {name !== "index.html" && (
              <button
                className="cs-icon-button"
                onClick={() => deleteFile(name)}
                title="Нест кардан"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="cs-code-area">
        <div className="cs-code-title">{activeFile}</div>

        <textarea
          spellCheck="false"
          value={files[activeFile] || ""}
          onChange={(event) =>
            updateFile(activeFile, event.target.value)
          }
          placeholder="Коди худро нависед..."
        />
      </div>
    </section>
  );
}
