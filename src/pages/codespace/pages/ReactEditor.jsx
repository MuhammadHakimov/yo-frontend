
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackConsole
} from "@codesandbox/sandpack-react";
import { reactFiles } from "../utils/codeTemplates";
import { downloadProject } from "../utils/downloadProject";

export default function ReactEditor() {
  const [files, setFiles] = useState(reactFiles);

  return (
    <main className="cs-page">
      <Link to="/codespace" className="cs-back-link">
        <ArrowLeft size={16} /> CodeSpace
      </Link>

      <div className="cs-page-title">
        <div>
          <h1>React Editor</h1>
          <p>Муҳити React бо файлҳои алоҳида ва пешнамоиши зинда.</p>
        </div>

        <button
          className="cs-secondary-button"
          onClick={() => downloadProject(files, "react-project")}
        >
          <Download size={16} /> Зеркашии лоиҳа
        </button>
      </div>

      <SandpackProvider
        template="react"
        files={files}
        theme="light"
        options={{
          externalResources: [],
          recompileMode: "delayed",
          recompileDelay: 500
        }}
      >
        <SandpackLayout className="cs-sandpack-layout">
          <SandpackCodeEditor
            showTabs
            showLineNumbers
            showInlineErrors
            wrapContent
            closableTabs
            style={{ minHeight: 560 }}
          />
          <SandpackPreview
            showOpenInCodeSandbox={false}
            showRefreshButton
            style={{ minHeight: 560 }}
          />
        </SandpackLayout>
        <SandpackConsole />
      </SandpackProvider>
    </main>
  );
}