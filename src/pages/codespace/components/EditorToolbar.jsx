
import { Save, Download, RotateCcw } from "lucide-react";

export default function EditorToolbar({
  onSave,
  onDownload,
  onReset,
  projectName,
  setProjectName
}) {
  return (
    <div className="cs-toolbar">
      <input
        value={projectName}
        onChange={(event) => setProjectName(event.target.value)}
        placeholder="Номи лоиҳа"
        aria-label="Номи лоиҳа"
      />

      <div>
        <button onClick={onSave}>
          <Save size={16} /> Сабт
        </button>
        <button onClick={onDownload}>
          <Download size={16} /> ZIP
        </button>
        <button onClick={onReset}>
          <RotateCcw size={16} /> Аз нав
        </button>
      </div>
    </div>
  );
}