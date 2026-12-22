
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createDefaultFiles,
  buildHtmlDocument
} from "../utils/codeTemplates";

export default function useCodeEditor(framework = "css") {
  const [files, setFiles] = useState(() => createDefaultFiles(framework));
  const [activeFile, setActiveFile] = useState("index.html");
  const [device, setDevice] = useState("desktop");

  useEffect(() => {
    setFiles(createDefaultFiles(framework));
    setActiveFile("index.html");
  }, [framework]);

  const updateFile = useCallback((name, value) => {
    setFiles((current) => ({
      ...current,
      [name]: value
    }));
  }, []);

  const addFile = useCallback((name) => {
    const fileName = name?.trim();

    if (!fileName) return false;

    setFiles((current) => {
      if (Object.prototype.hasOwnProperty.call(current, fileName)) {
        return current;
      }

      return {
        ...current,
        [fileName]: ""
      };
    });

    setActiveFile(fileName);
    return true;
  }, []);

  const deleteFile = useCallback((name) => {
    setFiles((current) => {
      if (
        !Object.prototype.hasOwnProperty.call(current, name) ||
        Object.keys(current).length <= 1
      ) {
        return current;
      }

      const updated = { ...current };
      delete updated[name];

      setActiveFile((active) =>
        active === name ? Object.keys(updated)[0] : active
      );

      return updated;
    });
  }, []);

  const resetFiles = useCallback(() => {
    setFiles(createDefaultFiles(framework));
    setActiveFile("index.html");
  }, [framework]);

  const previewDocument = useMemo(
    () => buildHtmlDocument(files, framework),
    [files, framework]
  );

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
