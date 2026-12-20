
import JSZip from "jszip";

export async function downloadProject(files, projectName = "codespace-project") {
  const zip = new JSZip();

  Object.entries(files).forEach(([name, content]) => {
    zip.file(name.replace(/^\/+/, ""), content);
  });

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${projectName}.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}