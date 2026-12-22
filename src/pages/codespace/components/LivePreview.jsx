
import { useEffect, useRef, useState } from "react";
import { ExternalLink, MonitorPlay, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function LivePreview({
  document: previewDocument,
  device,
  onConsoleMessage
}) {
  const { t } = useTranslation();
  const iframeRef = useRef(null);
  const latestDocument = useRef(previewDocument);
  const loaded = useRef(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const width = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px"
  }[device] || "100%";

  useEffect(() => {
    latestDocument.current = previewDocument;

    if (!loaded.current || !iframeRef.current?.contentWindow) return;

    const timeout = setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(
        {
          source: "codespace-update",
          document: latestDocument.current
        },
        "*"
      );
    }, 350);

    return () => clearTimeout(timeout);
  }, [previewDocument]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (event.data?.source !== "codespace-preview") return;

      onConsoleMessage?.({
        type: event.data.type || "log",
        message: (event.data.args || []).join(" ")
      });
    };

    window.addEventListener("message", handleMessage);

    return () => window.removeEventListener("message", handleMessage);
  }, [onConsoleMessage]);

  const handleLoad = () => {
    loaded.current = true;

    iframeRef.current?.contentWindow?.postMessage(
      {
        source: "codespace-update",
        document: latestDocument.current
      },
      "*"
    );
  };

  const refresh = () => {
    loaded.current = false;
    setRefreshKey((current) => current + 1);
  };

  const openInNewWindow = () => {
    const blob = new Blob([latestDocument.current], {
      type: "text/html"
    });

    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  return (
    <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex min-h-[60px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-3">
        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
          <MonitorPlay size={19} className="text-indigo-500" />
          {t("codespace.preview.title")}
          <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
            LIVE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refresh}
            title={t("codespace.preview.refresh")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <RefreshCw size={16} />
          </button>

          <button
            type="button"
            onClick={openInNewWindow}
            title={t("codespace.preview.open")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <ExternalLink size={16} />
          </button>
        </div>
      </div>

      <div className="flex min-h-[480px] justify-center overflow-auto bg-slate-100 p-3 sm:p-5">
        <iframe
          key={refreshKey}
          ref={iframeRef}
          title="CodeSpace Live Preview"
          srcDoc={previewDocument}
          onLoad={handleLoad}
          sandbox="allow-scripts"
          style={{
            width,
            maxWidth: "100%",
            minHeight: "450px"
          }}
          className="rounded-lg border border-slate-200 bg-white shadow-sm"
        />
      </div>
    </section>
  );
}
