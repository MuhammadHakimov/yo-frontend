
export const createDefaultFiles = (framework = "css") => {
  const script = `document.getElementById("myButton").addEventListener("click", () => {
  alert("Салом аз CodeSpace!");
});`;

  if (framework === "tailwind") {
    return {
      "index.html": `<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tailwind CSS Project</title>
</head>
<body class="min-h-screen bg-slate-100 flex items-center justify-center">
  <main class="max-w-xl w-full mx-auto p-8 bg-white rounded-2xl shadow-xl text-center">
    <h1 class="text-3xl font-bold text-blue-600 mb-4">
      Салом, Tailwind CSS!
    </h1>
    <p class="text-slate-600 mb-6">
      Аввалин лоиҳаи ман бо Tailwind CSS.
    </p>
    <button id="myButton" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
      Пахш кун
    </button>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
      "script.js": script
    };
  }

  return {
    "index.html": `<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CSS Project</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="container">
    <h1>Салом, CSS!</h1>
    <p>Аввалин лоиҳаи ман бо HTML, CSS ва JavaScript.</p>
    <button id="myButton">Пахш кун</button>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
    "style.css": `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
  background: #f1f5f9;
  color: #0f172a;
}

.container {
  width: min(90%, 700px);
  padding: 32px;
  text-align: center;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px #00000010;
}

button {
  padding: 12px 24px;
  border: 0;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}`,
    "script.js": script
  };
};

export const defaultFiles = createDefaultFiles("css");
export const tailwindFiles = createDefaultFiles("tailwind");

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
