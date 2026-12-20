
import { useMemo, useState } from "react";
import { createDefaultFiles } from "../utils/codeTemplates";

export default function useCodeEditor(framework = "css") {
  const [files, setFiles] = useState(() => createDefaultFiles(framework));
  const [activeFile, setActiveFile] = useState("index.html");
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
    if (!files[name] || Object.keys(files).length <= 1) return;

    const names = Object.keys(files);
    const nextActive = names.find((file) => file !== name);

    setFiles((current) => {
      const updated = { ...current };
      delete updated[name];
      return updated;
    });

    if (activeFile === name) {
      setActiveFile(nextActive);
    }
  };

  const resetFiles = () => {
    setFiles(createDefaultFiles(framework));
    setActiveFile("index.html");
  };

  const previewDocument = useMemo(() => {
    let html = files["index.html"] || "";
    const css = files["style.css"] || "";
    const js = files["script.js"] || "";

    const cssTag = framework === "css"
      ? ""
      : '<script src="https://cdn.tailwindcss.com"></script>';

    const styleTag = css
      ? `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>`
      : "";

    const scriptTag = js
      ? `<script>${js.replace(/<\/script/gi, "<\\/script")}</script>`
      : "";

    if (html.includes("</head>")) {
      html = html.replace("</head>", `${cssTag}${styleTag}</head>`);
    } else {
      html = `${cssTag}${styleTag}${html}`;
    }

    if (html.includes("</body>")) {
      html = html.replace("</body>", `${scriptTag}</body>`);
    } else {
      html += scriptTag;
    }

    return html;
  }, [files, framework]);

  return {
    files,
    activeFile,
    setActiveFile,
    device,
    setDevice,
    updateFile,
    addFile,
    deleteFile,
    resetFiles,
    previewDocument
  };
}
