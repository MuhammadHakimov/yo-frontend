
export const defaultFiles = {
  "index.html": `<main class="demo">
  <h1>Салом, CodeSpace!</h1>
  <p>Ин аввалин лоиҳаи шумост.</p>
  <button id="demoButton">Пахш кунед</button>
  <p id="result"></p>
</main>`,
  "style.css": `body {
  margin: 0;
  padding: 30px;
  font-family: Arial, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}

.demo {
  max-width: 600px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
}

button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}`,
  "script.js": `const button = document.querySelector("#demoButton");

button?.addEventListener("click", () => {
  document.querySelector("#result").textContent = "JavaScript кор мекунад!";
  console.log("Тугма пахш шуд!");
});`
};

export const tailwindFiles = {
  "index.html": `<main class="mx-auto mt-12 max-w-xl rounded-2xl bg-white p-8 text-center shadow-xl">
  <h1 class="mb-3 text-3xl font-bold text-indigo-600">Салом, Tailwind!</h1>
  <p class="mb-5 text-slate-600">Бо Tailwind CSS лоиҳаи худро созед.</p>
  <button id="demoButton" class="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">
    Пахш кунед
  </button>
  <p id="result" class="mt-4 text-emerald-600"></p>
</main>`,
  "script.js": `const button = document.querySelector("#demoButton");

button?.addEventListener("click", () => {
  document.querySelector("#result").textContent = "Tailwind ва JavaScript кор мекунанд!";
  console.log("Tailwind preview фаъол аст!");
});`
};

export const starterTemplates = {
  css: defaultFiles,
  tailwind: tailwindFiles
};

export const reactFiles = {
  "App.jsx": `export default function App() {
  return (
    <main>
      <h1>Салом, React!</h1>
      <button onClick={() => console.log("React кор мекунад!")}>
        Пахш кунед
      </button>
    </main>
  );
}`,
  "main.jsx": `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
  "styles.css": `body {
  margin: 0;
  padding: 30px;
  font-family: Arial, sans-serif;
}`
};

export const createDefaultFiles = (framework = "css") => {
  return framework === "tailwind"
    ? { ...tailwindFiles }
    : { ...defaultFiles };
};

const escapeScript = (code = "") => {
  return String(code).replace(/<\/script/gi, "<\\/script");
};

const getBodyContent = (html = "") => {
  const source = String(html);
  const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

  if (bodyMatch) return bodyMatch[1];

  return source
    .replace(/<!doctype[^>]*>/gi, "")
    .replace(/<html[^>]*>/gi, "")
    .replace(/<\/html>/gi, "")
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, "")
    .replace(/<body[^>]*>/gi, "")
    .replace(/<\/body>/gi, "");
};

const previewBridge = `
(function () {
  const send = (type, args) => {
    try {
      parent.postMessage({
        source: "codespace-preview",
        type,
        args: Array.from(args || []).map((value) => {
          if (value instanceof Error) {
            return value.stack || value.message;
          }

          if (typeof value === "object" && value !== null) {
            try {
              return JSON.stringify(value, null, 2);
            } catch {
              return String(value);
            }
          }

          return String(value);
        })
      }, "*");
    } catch {}
  };

  ["log", "info", "warn", "error", "debug"].forEach((type) => {
    const original = console[type].bind(console);

    console[type] = (...args) => {
      original(...args);
      send(type, args);
    };
  });

  window.addEventListener("error", (event) => {
    send("error", [
      event.message + " (" + event.filename + ":" + event.lineno + ")"
    ]);
  });

  window.addEventListener("unhandledrejection", (event) => {
    send("error", ["Unhandled Promise Rejection:", event.reason]);
  });

  window.alert = (message) => {
    send("info", ["Alert:", message]);
  };

  window.addEventListener("message", (event) => {
    if (event.data?.source !== "codespace-update") return;

    const parser = new DOMParser();
    const nextDocument = parser.parseFromString(
      event.data.document,
      "text/html"
    );

    document.title = nextDocument.title || "CodeSpace Preview";

    const nextStyle = nextDocument.querySelector(
      "[data-codespace-user-style]"
    );

    let currentStyle = document.querySelector(
      "[data-codespace-user-style]"
    );

    if (!currentStyle) {
      currentStyle = document.createElement("style");
      currentStyle.setAttribute("data-codespace-user-style", "");
      document.head.appendChild(currentStyle);
    }

    currentStyle.textContent = nextStyle?.textContent || "";

    document.body.innerHTML = nextDocument.body.innerHTML;

    const nextScript = nextDocument.querySelector(
      "[data-codespace-user-script]"
    );

    if (nextScript?.textContent) {
      const script = document.createElement("script");

      script.setAttribute("data-codespace-user-script", "");

      script.textContent = \`
        (function () {
          \${nextScript.textContent}
        }).call(window);
      \`;

      document.body.appendChild(script);
    }
  });
})();
`;

export const buildHtmlDocument = (files = {}, framework = "css") => {
  const html = getBodyContent(files["index.html"] || "");
  const css = files["style.css"] || "";
  const js = files["script.js"] || "";

  const frameworkResource =
    framework === "tailwind"
      ? '<script src="https://cdn.tailwindcss.com"></script>'
      : "";

  return `<!DOCTYPE html>
<html lang="tj">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeSpace Preview</title>

  ${frameworkResource}

  <style data-codespace-user-style>${css}</style>

  <script>
    ${escapeScript(previewBridge)}
  </script>
</head>
<body>
  ${html}

  <script data-codespace-user-script>
    (function () {
      ${escapeScript(js)}
    }).call(window);
  </script>
</body>
</html>`;
};
