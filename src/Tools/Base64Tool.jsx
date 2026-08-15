import { useState } from "react";
import ToolLayout from "../Components/ToolLayout";

function encode(str) {
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch {
    return "";
  }
}

function decode(str) {
  try {
    return decodeURIComponent(escape(atob(str)));
  } catch {
    return null;
  }
}

function Base64Tool() {
  const [mode, setMode] = useState("encode");
  const [input, setInput] = useState("");

  const output = mode === "encode" ? encode(input) : decode(input);
  const isError = mode === "decode" && input.length > 0 && output === null;

  return (
    <ToolLayout
      tag="BASE64"
      title="Base64 Encoder / Decoder"
      description="Convert text to and from Base64, entirely in your browser."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <div className="mb-4 flex gap-2">
          {["encode", "decode"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full border px-4 py-1.5 text-xs font-mono capitalize transition ${
                mode === m
                  ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/50 dark:bg-cyan-400/10 dark:text-cyan-300"
                  : "border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <label className="mb-2 block text-sm text-slate-500 dark:text-gray-400">
          {mode === "encode" ? "Plain text" : "Base64 string"}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          placeholder={
            mode === "encode" ? "Type text to encode..." : "Paste Base64 to decode..."
          }
          className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-900 outline-none transition focus:border-cyan-500/50 dark:border-white/10 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400/50"
        />

        <label className="mb-2 mt-6 block text-sm text-slate-500 dark:text-gray-400">Result</label>
        <p
          className={`break-all rounded-lg border px-4 py-3 font-mono text-sm ${
            isError
              ? "border-red-300 bg-red-50 text-red-600 dark:border-red-500/30 dark:bg-red-500/5 dark:text-red-400"
              : "border-slate-200 bg-slate-50 text-green-600 dark:border-white/10 dark:bg-black/40 dark:text-green-400"
          }`}
        >
          {isError ? "Invalid Base64 input" : output || "—"}
        </p>
      </div>
    </ToolLayout>
  );
}

export default Base64Tool;
