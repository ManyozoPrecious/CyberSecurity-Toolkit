import ToolCard from "./ToolCard";

const tools = [
  {
    id: "password",
    name: "Password Strength",
    description: "Analyze password strength and security requirements.",
    icon: "🔐",
    available: true,
  },
  {
    id: "hash",
    name: "Hash Generator",
    description: "Generate cryptographic hashes from text.",
    icon: "#️⃣",
    available: false,
  },
  {
    id: "base64",
    name: "Base64",
    description: "Encode and decode Base64 strings.",
    icon: "🔤",
    available: false,
  },
  {
    id: "jwt",
    name: "JWT Decoder",
    description: "Decode and inspect JWT headers and payloads.",
    icon: "🧩",
    available: false,
  },
  {
    id: "json",
    name: "JSON Formatter",
    description: "Format and validate JSON data.",
    icon: "{}",
    available: false,
  },
  {
    id: "network",
    name: "IP / Subnet",
    description: "Calculate network and subnet information.",
    icon: "🌐",
    available: false,
  },
];

// onSelectTool is called with a tool's id when its card is clicked.
// Dashboard doesn't know or care what happens next -- that's App's job.
function Dashboard({ onSelectTool }) {
  return (
    <main className="min-h-[calc(100vh-73px)] bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10">
          <p className="mb-2 font-mono text-sm text-cyan-400">
            SECURITY_TOOLKIT
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Security & Developer Tools
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            A collection of lightweight tools for security analysis,
            encoding, networking, and development.
          </p>
        </div>

        {/* Tools */}
        <section
          id="tools"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tools.map((tool) => (
            <div key={tool.id} className="relative">
              <ToolCard
                name={tool.name}
                description={tool.description}
                icon={tool.icon}
                onClick={() => tool.available && onSelectTool(tool.id)}
              />
              {!tool.available && (
                <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/10 bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-wide text-gray-500">
                  Soon
                </span>
              )}
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
