
import { useState } from "react";
import { RefreshCw, ExternalLink } from "lucide-react";

export default function LivePreview({ document, device }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const width = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px"
  }[device] || "100%";

  return (
    <section className="cs-preview-panel">
      <div className="cs-panel-heading">
        <span>Пешнамоиш</span>

        <div className="cs-preview-actions">
          <button
            onClick={() => setRefreshKey((key) => key + 1)}
            title="Навсозӣ"
          >
            <RefreshCw size={15} />
          </button>

          <button
            onClick={() => {
              const blob = new Blob([document], {
                type: "text/html"
              });

              const url = URL.createObjectURL(blob);
              window.open(url, "_blank", "noopener,noreferrer");

              setTimeout(() => URL.revokeObjectURL(url), 60000);
            }}
            title="Кушодан дар равзанаи нав"
          >
            <ExternalLink size={15} />
          </button>
        </div>
      </div>

      <div className="cs-preview-canvas">
        <iframe
          key={refreshKey}
          title="CodeSpace Live Preview"
          srcDoc={document}
          sandbox="allow-scripts"
          style={{
            width,
            maxWidth: "100%"
          }}
        />
      </div>
    </section>
  );
}
