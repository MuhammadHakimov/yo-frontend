
import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Code2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import useCodeEditor from "../hooks/useCodeEditor";
import useCodeProjects from "../hooks/useCodeProjects";
import CodeEditor from "../components/CodeEditor";
import LivePreview from "../components/LivePreview";
import CodeConsole from "../components/CodeConsole";
import DevicePreview from "../components/DevicePreview";
import EditorToolbar from "../components/EditorToolbar";
import ConfirmDialog from "../components/ConfirmDialog";
import { downloadProject } from "../utils/downloadProject";

export default function Editor() {
  const { t } = useTranslation();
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
  const [downloading, setDownloading] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);

  const addMessage = useCallback((message, type = "info") => {
    setMessages((current) => [
      ...current,
      { type, message: String(message) }
    ]);
  }, []);

  const handleConsoleMessage = useCallback((item) => {
    setMessages((current) => [
      ...current,
      {
        type: item.type || "log",
        message: item.message || ""
      }
    ]);
  }, []);

  const save = async () => {
    if (saving) return;

    if (!projectName.trim()) {
      addMessage(t("codespace.editor.nameRequired"), "error");
      return;
    }

    setSaving(true);

    try {
      await saveProject({
        name: projectName.trim(),
        description: "",
        technology: framework === "tailwind" ? "tailwind" : "html",
        framework,
        files: editor.files
      });

      addMessage(t("codespace.editor.saved"), "info");
    } catch (error) {
      addMessage(
        error.message || t("codespace.editor.saveError"),
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    if (downloading) return;

    setDownloading(true);

    try {
      await downloadProject(
        editor.files,
        projectName.trim() || "codespace-project",
        framework
      );

      addMessage(t("codespace.editor.downloadReady"), "info");
    } catch (error) {
      addMessage(
        error.message || t("codespace.editor.downloadError"),
        "error"
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleReset = () => {
    editor.resetFiles();
    setMessages([]);
    setShowResetDialog(false);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6">
          <Link
            to="/codespace"
            className="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            CodeSpace
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600">
                <Code2 size={15} />
                CODESPACE EDITOR
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {framework === "tailwind"
                  ? "Tailwind CSS Editor"
                  : "HTML / CSS / JavaScript Editor"}
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                {framework === "tailwind"
                  ? t("codespace.editor.tailwindDescription")
                  : t("codespace.editor.cssDescription")}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t("codespace.editor.active")}
              </div>
            </div>
          </div>
        </div>

        <EditorToolbar
          projectName={projectName}
          setProjectName={setProjectName}
          onSave={save}
          onDownload={handleDownload}
          onReset={() => setShowResetDialog(true)}
        />

        {(saving || downloading) && (
          <div className="mb-4 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-700">
            {saving
              ? t("codespace.editor.saving")
              : t("codespace.editor.downloading")}
          </div>
        )}

        <div className="mb-4">
          <DevicePreview
            value={editor.device}
            onChange={editor.setDevice}
          />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
          <CodeEditor
            {...editor}
            framework={framework}
          />

          <LivePreview
            document={editor.previewDocument}
            device={editor.device}
            onConsoleMessage={handleConsoleMessage}
          />
        </div>

        <div className="mt-5">
          <CodeConsole
            messages={messages}
            onClear={() => setMessages([])}
          />
        </div>
      </div>

      <ConfirmDialog
        open={showResetDialog}
        title={t("codespace.editor.resetTitle")}
        message={t("codespace.editor.resetMessage")}
        confirmLabel={t("codespace.editor.resetConfirm")}
        cancelLabel={t("common.cancel")}
        danger
        onCancel={() => setShowResetDialog(false)}
        onConfirm={handleReset}
      />
    </main>
  );
}
