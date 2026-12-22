
import { Terminal, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CodeConsole({ messages = [], onClear }) {
  const { t } = useTranslation();

  const styles = {
    log: "text-slate-300",
    info: "text-sky-300",
    warn: "text-amber-300",
    error: "text-red-400",
    debug: "text-violet-300"
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex min-h-[58px] items-center justify-between border-b border-slate-100 px-5 py-3">
        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
          <Terminal size={18} className="text-indigo-500" />
          {t("codespace.console.title")}
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!messages.length}
          title={t("codespace.console.clear")}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="min-h-[120px] max-h-[280px] overflow-y-auto bg-slate-950 p-4 font-mono text-xs sm:text-sm">
        {!messages.length ? (
          <div className="flex min-h-[85px] items-center justify-center text-center text-slate-500">
            {t("codespace.console.empty")}
          </div>
        ) : (
          <div className="space-y-2">
            {messages.map((item, index) => {
              const message =
                typeof item === "string"
                  ? { type: "log", message: item }
                  : item;

              return (
                <div
                  key={index}
                  className={`flex gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 ${styles[message.type] || styles.log}`}
                >
                  <span className="shrink-0 text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 whitespace-pre-wrap break-words">
                    {message.message}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
