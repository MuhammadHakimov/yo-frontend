
export const defaultFiles = {
  "index.html": `<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Лоиҳаи ман</title>
</head>
<body>
  <div class="container">
    <h1>Салом, CodeSpace!</h1>
    <p>Ин аввалин лоиҳаи ман аст.</p>
    <button id="myButton">Пахш кун</button>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
  "style.css": `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f1f5f9;
  color: #0f172a;
}

.container {
  max-width: 700px;
  margin: 60px auto;
  padding: 32px;
  background: white;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 10px 30px #00000010;
}

button {
  padding: 12px 24px;
  border: 0;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}`
  ,
  "script.js": `document.getElementById("myButton").addEventListener("click", () => {
  alert("Салом аз CodeSpace!");
});`
};

export const bootstrapFiles = {
  "index.html": `<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Лоиҳаи Bootstrap</title>
</head>
<body>
  <main class="container py-5">
    <div class="card shadow-sm mx-auto text-center" style="max-width: 600px;">
      <div class="card-body p-5">
        <h1 class="text-primary mb-3">Салом, Bootstrap!</h1>
        <p class="text-secondary">Ин аввалин лоиҳаи ман бо Bootstrap аст.</p>
        <button id="myButton" class="btn btn-primary">
          Пахш кун
        </button>
      </div>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>`,
  "script.js": `document.getElementById("myButton").addEventListener("click", () => {
  alert("Bootstrap кор мекунад!");
});`
};

export const tailwindFiles = {
  "index.html": `<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Лоиҳаи Tailwind</title>
</head>
<body class="min-h-screen bg-slate-100 flex items-center justify-center p-6">
  <main class="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-xl">
    <h1 class="mb-4 text-3xl font-bold text-blue-600">
      Салом, Tailwind CSS!
    </h1>

    <p class="mb-6 text-slate-600">
      Ин аввалин лоиҳаи ман бо Tailwind CSS аст.
    </p>

    <button
      id="myButton"
      class="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
    >
      Пахш кун
    </button>
  </main>

  <script src="script.js"></script>
</body>
</html>`,
  "script.js": `document.getElementById("myButton").addEventListener("click", () => {
  alert("Tailwind CSS кор мекунад!");
});`
};

export const reactFiles = {
  "/App.jsx": `import React from "react";

export default function App() {
  return (
    <main className="app">
      <h1>Салом, React!</h1>
      <p>Хуш омадед ба CodeSpace.</p>
      <button onClick={() => alert("React кор мекунад!")}>
        Пахш кун
      </button>
    </main>
  );
}`,
  "/main.jsx": `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
  "/styles.css": `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f1f5f9;
}

.app {
  max-width: 700px;
  margin: 60px auto;
  padding: 32px;
  text-align: center;
  background: white;
  border-radius: 16px;
}

button {
  padding: 12px 24px;
  border: 0;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}`
};

export const frameworkOptions = [
  { id: "css", name: "CSS одӣ" },
  { id: "bootstrap", name: "Bootstrap" },
  { id: "tailwind", name: "Tailwind CSS" }
];

export const frameworkTemplates = {
  css: defaultFiles,
  bootstrap: bootstrapFiles,
  tailwind: tailwindFiles
};

export const getFrameworkFiles = (framework) => {
  return frameworkTemplates[framework] || defaultFiles;
};

export const getFrameworkResource = (framework) => {
  if (framework === "bootstrap") {
    return {
      css: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
      script: ""
    };
  }

  if (framework === "tailwind") {
    return {
      css: "",
      script: "https://cdn.tailwindcss.com"
    };
  }

  return { css: "", script: "" };
};
