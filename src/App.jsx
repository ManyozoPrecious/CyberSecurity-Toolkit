import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ToolCard from "./components/ToolCard";
import { tools } from "./data/tools";

import PasswordChecker from "./tools/PasswordChecker";
import HashGenerator from "./tools/HashGenerator";
import Base64Tool from "./tools/Base64Tool";
import JWTDecoder from "./tools/JWTDecoder";
import JsonFormatter from "./tools/JsonFormatter";
import SubnetCalculator from "./tools/SubnetCalculator";

// Maps a tool's id (from data/tools.js) to the component that renders it.
const toolComponents = {
  password: PasswordChecker,
  hash: HashGenerator,
  base64: Base64Tool,
  jwt: JWTDecoder,
  json: JsonFormatter,
  subnet: SubnetCalculator,
};

function Home({ onSelectTool }) {
  return (
    <main className="security-grid min-h-[calc(100vh-73px)] flex-1 bg-white px-6 py-10 text-slate-900 transition-colors dark:bg-black dark:text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-sm text-cyan-600 dark:text-cyan-400">SECURITY_TOOLKIT</p>
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">
          Security & Developer Tools
        </h1>
        <p className="mb-10 max-w-2xl text-slate-500 dark:text-gray-400">
          A collection of lightweight tools for security analysis, encoding,
          networking, and development.
        </p>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              name={tool.name}
              description={tool.description}
              icon={tool.icon}
              onClick={() => onSelectTool(tool.id)}
            />
          ))}
        </section>
      </div>
    </main>
  );
}

function App() {
  // null = dashboard, otherwise a tool id like "password" or "hash".
  const [activeTool, setActiveTool] = useState(null);

  // Theme lives here, the closest common parent of Navbar (which toggles
  // it) and every page (which needs to render in the right colors via
  // Tailwind's `dark:` variant). It's read from localStorage on first
  // load so the choice survives a refresh, and written back on change.
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    // Tailwind's class-based dark mode looks for a `dark` class on <html>.
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const ActiveComponent = activeTool ? toolComponents[activeTool] : null;

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-black dark:text-white">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <div className="flex">
        <Sidebar tools={tools} activeTool={activeTool} onSelectTool={setActiveTool} />
        {ActiveComponent ? <ActiveComponent /> : <Home onSelectTool={setActiveTool} />}
      </div>
    </div>
  );
}

export default App;
