
import { Save, Download, RotateCcw } from "lucide-react";

export default function EditorToolbar({
  onSave,
  onDownload,
  onReset,
  projectName,
  setProjectName
}) {
  return (
    <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full sm:max-w-sm">
        <label className="mb-2 block text-xs font-bold text-slate-500">
          Номи лоиҳа
        </label>

        <input
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
          placeholder="Номи лоиҳа"
          aria-label="Номи лоиҳа"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
        >
          <Save size={16} />
          Сабт
        </button>

        <button
          type="button"
          onClick={onDownload}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
        >
          <Download size={16} />
          ZIP
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95"
        >
          <RotateCcw size={16} />
          Аз нав
        </button>
      </div>
    </div>
  );
}
