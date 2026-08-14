import { useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import Sidebar from "./Components/Sidebar.jsx";
import ToolCard from "./Components/ToolCard.jsx";
import { tools } from "./Data/tools";

import PasswordChecker from "./Tools/PasswordChecker.jsx";
import HashGenerator from "./Tools/HashGenerator.jsx";
import Base64Tool from "./Tools/Base64Tool.jsx";
import JWTDecoder from "./Tools/JWTDecoder.jsx";
import JsonFormatter from "./Tools/JsonFormatter.jsx";
import SubnetCalculator from "./Tools/SubnetCalculator.jsx";

// Maps a tool's id (from data/tools.js) to the component that renders it.
// Adding tool #7 means: one entry in data/tools.js, one file in /tools,
// one line here.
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
    <main className="min-h-[calc(100vh-73px)] flex-1 bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 font-mono text-sm text-cyan-400">SECURITY_TOOLKIT</p>
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">
          Security & Developer Tools
        </h1>
        <p className="mb-10 max-w-2xl text-gray-400">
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
  const ActiveComponent = activeTool ? toolComponents[activeTool] : null;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div className="flex">
        <Sidebar tools={tools} activeTool={activeTool} onSelectTool={setActiveTool} />
        {ActiveComponent ? <ActiveComponent /> : <Home onSelectTool={setActiveTool} />}
      </div>
    </div>
  );
}

export default App;
