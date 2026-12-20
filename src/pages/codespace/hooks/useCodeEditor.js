
import { useMemo, useState } from "react";
import { defaultFiles, getFrameworkResource } from "../utils/codeTemplates";

export default function useCodeEditor() {
  const [files, setFiles] = useState(defaultFiles);
  const [activeFile, setActiveFile] = useState("index.html");
  const [framework, setFramework] = useState("css");
  const [device, setDevice] = useState("desktop");

  const updateFile = (name, value) => {
    setFiles((current) => ({
      ...current,
      [name]: value
    }));
  };

  const addFile = (name) => {
    if (!name || files[name]) return false;

    setFiles((current) => ({
      ...current,
      [name]: ""
    }));

    setActiveFile(name);
    return true;
  };

  const deleteFile = (name) => {
    if (Object.keys(files).length <= 1) return;

    setFiles((current) => {
      const updated = { ...current };
      delete updated[name];
      return updated;
    });

    if (activeFile === name) {
      setActiveFile(Object.keys(files).find((file) => file !== name));
    }
  };

  const resetFiles = () => {
    setFiles(defaultFiles);
    setActiveFile("index.html");
  };

  const previewDocument = useMemo(() => {
    const html = files["index.html"] || "";
    const css = files["style.css"] || "";
    const js = files["script.js"] || "";
    const resource = getFrameworkResource(framework);

    const cssLink = resource.css
      ? `<link rel="stylesheet" href="${resource.css}">`
      : "";

    const tailwindScript = resource.script
      ? `<script src="${resource.script}"></script>`
      : "";

    const styleTag = `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`;

    const scriptTag = `<script>${js.replace(/<\/script/gi, "<\\/script")}</script>`;

    let document = html;

    if (document.includes("</head>")) {
      document = document.replace(
        "</head>",
        `${cssLink}${styleTag}${tailwindScript}</head>`
      );
    } else {
      document = `${cssLink}${styleTag}${tailwindScript}${document}`;
    }

    if (document.includes("</body>")) {
      document = document.replace("</body>", `${scriptTag}</body>`);
    } else {
      document += scriptTag;
    }

    return document;
  }, [files, framework]);

  return {
    files,
    activeFile,
    setActiveFile,
    framework,
    setFramework,
    device,
    setDevice,
    updateFile,
    addFile,
    deleteFile,
    resetFiles,
    previewDocument
  };
}