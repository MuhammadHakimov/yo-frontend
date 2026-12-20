
import { useState, useMemo } from "react";
import { RefreshCw, ExternalLink } from "lucide-react";
import { getFrameworkResource } from "../utils/codeTemplates";

export default function LivePreview({
  document,
  device,
  framework = "css"
}) {
  const [refreshKey, setRefreshKey] = useState(0);

  const width = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px"
  }[device] || "100%";

  const previewDocument = useMemo(() => {
    const resource = getFrameworkResource(framework);

    let html = document || "";

    const frameworkResources = `
      ${resource.css ? `<link rel="stylesheet" href="${resource.css}">` : ""}
      ${resource.script ? `<script src="${resource.script}"></script>` : ""}
    `;

    if (/<head[^>]*>/i.test(html)) {
      html = html.replace(
        /<head([^>]*)>/i,
        `<head$1>${frameworkResources}`
      );
    } else {
      html = `
        <!DOCTYPE html>
        <html lang="tg">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            ${frameworkResources}
          </head>
          <body>
            ${html}
          </body>
        </html>
      `;
    }

    return html;
  }, [document, framework]);

  const openPreview = () => {
    const blob = new Blob(
      [previewDocument],
      { type: "text/html" }
    );

    const url = URL.createObjectURL(blob);

    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  return (
    <section className="cs-preview-panel">
      <div className="cs-panel-heading">
        <span>Пешнамоиш</span>

        <div className="cs-preview-actions">
          <button
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            title="Навсозӣ"
          >
            <RefreshCw size={15} />
          </button>

          <button
            type="button"
            onClick={openPreview}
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
          srcDoc={previewDocument}
          sandbox="allow-scripts"
          style={{
            width,
            maxWidth: "100%",
            border: 0
          }}
        />
      </div>
    </section>
  );
}
