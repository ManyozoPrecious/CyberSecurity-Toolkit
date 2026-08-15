import { useState } from "react";
import ToolLayout from "../components/ToolLayout";

function JsonFormatter() {
  const [input, setInput] = useState("");

  let formatted = "";
  let error = "";
  if (input.trim().length > 0) {
    try {
      formatted = JSON.stringify(JSON.parse(input), null, 2);
    } catch (e) {
      error = e.message;
    }
  }

  const copy = () => {
    if (formatted) navigator.clipboard.writeText(formatted);
  };

  return (
    <ToolLayout
      tag="JSON_FORMATTER"
      title="JSON Formatter"
      description="Paste raw JSON to validate and pretty-print it."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <label className="mb-2 block text-sm text-slate-500 dark:text-gray-400">Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            placeholder='{"key": "value"}'
            className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-900 outline-none transition focus:border-cyan-500/50 dark:border-white/10 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400/50"
          />
          {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-gray-400">Formatted</span>
            {formatted && (
              <button
                onClick={copy}
                className="text-xs text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
              >
                Copy
              </button>
            )}
          </div>
          <pre className="h-[19.5rem] overflow-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-green-600 dark:border-white/10 dark:bg-black/40 dark:text-green-400">
            {formatted || "—"}
          </pre>
        </div>
      </div>
    </ToolLayout>
  );
}

export default JsonFormatter;
