
import JSZip from "jszip";
import { buildHtmlDocument } from "./codeTemplates";

export async function downloadProject(
  files,
  projectName = "codespace-project",
  framework = "css"
) {
  const zip = new JSZip();

  Object.entries(files).forEach(([name, content]) => {
    if (name === "index.html") {
      zip.file(
        "index.html",
        buildHtmlDocument(files, framework)
      );
    } else {
      zip.file(name.replace(/^\/+/, ""), content);
    }
  });

  if (!files["index.html"]) {
    zip.file(
      "index.html",
      buildHtmlDocument(files, framework)
    );
  }

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${projectName || "codespace-project"}.zip`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
