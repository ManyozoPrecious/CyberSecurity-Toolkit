import { useState, useEffect } from "react";
import ToolLayout from "../components/ToolLayout";

const algorithms = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function HashGenerator() {
  const [text, setText] = useState("");
  const [algorithm, setAlgorithm] = useState("SHA-256");
  const [hash, setHash] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function computeHash() {
      if (!text) {
        setHash("");
        return;
      }
      const data = new TextEncoder().encode(text);
      const digestBuffer = await crypto.subtle.digest(algorithm, data);
      if (!cancelled) setHash(toHex(digestBuffer));
    }

    computeHash();
    return () => {
      cancelled = true;
    };
  }, [text, algorithm]);

  const copy = () => {
    if (hash) navigator.clipboard.writeText(hash);
  };

  return (
    <ToolLayout
      tag="HASH_GENERATOR"
      title="Hash Generator"
      description="Generate cryptographic hashes from text, computed locally via the Web Crypto API."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <label className="mb-2 block text-sm text-slate-500 dark:text-gray-400">Text to hash</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          placeholder="Type or paste text..."
          className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-900 outline-none transition focus:border-cyan-500/50 dark:border-white/10 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400/50"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {algorithms.map((algo) => (
            <button
              key={algo}
              onClick={() => setAlgorithm(algo)}
              className={`rounded-full border px-3 py-1 text-xs font-mono transition ${
                algorithm === algo
                  ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/50 dark:bg-cyan-400/10 dark:text-cyan-300"
                  : "border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-white"
              }`}
            >
              {algo}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-gray-400">{algorithm} digest</span>
            {hash && (
              <button
                onClick={copy}
                className="text-xs text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
              >
                Copy
              </button>
            )}
          </div>
          <p className="break-all rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-green-600 dark:border-white/10 dark:bg-black/40 dark:text-green-400">
            {hash || "—"}
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}

export default HashGenerator;
