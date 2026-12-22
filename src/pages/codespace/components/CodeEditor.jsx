
import { useState } from "react";
import {
  FileCode2,
  Plus,
  Trash2,
  Lightbulb,
  Pencil
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { starterTemplates } from "../utils/codeTemplates";
import ConfirmDialog from "./ConfirmDialog";

export default function CodeEditor({
  files,
  activeFile,
  setActiveFile,
  updateFile,
  addFile,
  deleteFile,
  framework = "css"
}) {
  const { t } = useTranslation();
  const [mode, setMode] = useState("hints");
  const [dialog, setDialog] = useState(null);
  const [newFileName, setNewFileName] = useState("");

  const templates =
    framework === "tailwind"
      ? starterTemplates.tailwind
      : starterTemplates.css;

  const openAddFile = () => {
    setNewFileName("");
    setDialog({ type: "add" });
  };

  const confirmAddFile = () => {
    const name = newFileName.trim();

    if (!name) return;

    if (Object.prototype.hasOwnProperty.call(files, name)) {
      setDialog({ type: "duplicate" });
      return;
    }

    addFile(name);
    setDialog(null);
  };

  const changeMode = (nextMode) => {
    if (nextMode === mode) return;

    setDialog({ type: "mode", nextMode });
  };

  const confirmModeChange = () => {
    Object.keys(files).forEach((name) => {
      updateFile(
        name,
        dialog.nextMode === "hints"
          ? templates[name] || ""
          : ""
      );
    });

    setMode(dialog.nextMode);
    setDialog(null);
  };

  const confirmDelete = () => {
    deleteFile(dialog.fileName);
    setDialog(null);
  };

  return (
    <>
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex min-h-[60px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
          <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
            <FileCode2 size={19} className="text-indigo-500" />
            {t("codespace.editor.title")}
          </div>

          <button
            type="button"
            onClick={openAddFile}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Plus size={16} />
            {t("codespace.editor.addFile")}
          </button>
        </div>

        <div className="mx-4 mt-4 inline-flex max-w-[calc(100%-2rem)] gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => changeMode("empty")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              mode === "empty"
                ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200"
                : "text-slate-500 hover:bg-white"
            }`}
          >
            <Pencil size={16} />
            {t("codespace.editor.withoutHints")}
          </button>

          <button
            type="button"
            onClick={() => changeMode("hints")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              mode === "hints"
                ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200"
                : "text-slate-500 hover:bg-white"
            }`}
          >
            <Lightbulb size={16} />
            {t("codespace.editor.withHints")}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 px-4 pb-4 pt-4">
          {Object.keys(files).map((name) => (
            <div
              key={name}
              className={`flex items-center gap-1 rounded-lg border py-1 pl-2.5 pr-1 ${
                activeFile === name
                  ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 bg-white text-slate-500"
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveFile(name)}
                className="flex items-center gap-2 py-1 text-xs font-medium"
              >
                <FileCode2 size={14} />
                {name}
              </button>

              <button
                type="button"
                onClick={() => setDialog({ type: "delete", fileName: name })}
                title={t("codespace.editor.deleteFile")}
                disabled={Object.keys(files).length <= 1}
                className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50">
          <div className="flex min-h-10 items-center gap-2 border-b border-slate-100 bg-slate-50 px-4">
            <FileCode2 size={15} className="text-indigo-500" />
            <span className="text-xs font-bold text-slate-600">
              {activeFile}
            </span>
            <span className="ml-auto text-[10px] font-bold tracking-wider text-slate-400">
              CODE EDITOR
            </span>
          </div>

          <textarea
            spellCheck="false"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            value={files[activeFile] || ""}
            onChange={(event) => updateFile(activeFile, event.target.value)}
            placeholder={
              mode === "empty"
                ? t("codespace.editor.emptyPlaceholder")
                : t("codespace.editor.hintsPlaceholder")
            }
            className="block min-h-[430px] w-full resize-y border-0 bg-white p-5 font-mono text-sm leading-7 text-slate-800 outline-none placeholder:text-slate-300 focus:ring-0"
          />
        </div>
      </section>

      {dialog?.type === "add" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold text-slate-900">
              {t("codespace.editor.addFileTitle")}
            </h2>

            <input
              autoFocus
              value={newFileName}
              onChange={(event) => setNewFileName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") confirmAddFile();
              }}
              placeholder={t("codespace.editor.fileNamePlaceholder")}
              className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDialog(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600"
              >
                {t("common.cancel")}
              </button>

              <button
                type="button"
                onClick={confirmAddFile}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                {t("codespace.editor.add")}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={dialog?.type === "mode"}
        title={t("codespace.editor.modeConfirmTitle")}
        message={t("codespace.editor.modeConfirmMessage")}
        confirmLabel={t("common.confirm")}
        cancelLabel={t("common.cancel")}
        onCancel={() => setDialog(null)}
        onConfirm={confirmModeChange}
      />

      <ConfirmDialog
        open={dialog?.type === "delete"}
        title={t("codespace.editor.deleteConfirmTitle")}
        message={t("codespace.editor.deleteConfirmMessage", {
          file: dialog?.fileName || ""
        })}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        danger
        onCancel={() => setDialog(null)}
        onConfirm={confirmDelete}
      />

      <ConfirmDialog
        open={dialog?.type === "duplicate"}
        title={t("codespace.editor.duplicateTitle")}
        message={t("codespace.editor.duplicateMessage")}
        confirmLabel={t("common.ok")}
        cancelLabel={t("common.close")}
        onCancel={() => setDialog(null)}
        onConfirm={() => setDialog(null)}
      />
    </>
  );
}
