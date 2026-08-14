import { useState } from "react";
import ToolLayout from "../Components/ToolLayout";

// btoa/atob only handle Latin1, so text is routed through encodeURIComponent
// first -- this is the standard trick for making them Unicode-safe.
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
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
        <div className="mb-4 flex gap-2">
          {["encode", "decode"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full border px-4 py-1.5 text-xs font-mono capitalize transition ${
                mode === m
                  ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <label className="mb-2 block text-sm text-gray-400">
          {mode === "encode" ? "Plain text" : "Base64 string"}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          placeholder={
            mode === "encode" ? "Type text to encode..." : "Paste Base64 to decode..."
          }
          className="w-full resize-none rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-400/50"
        />

        <label className="mb-2 mt-6 block text-sm text-gray-400">Result</label>
        <p
          className={`break-all rounded-lg border px-4 py-3 font-mono text-sm ${
            isError
              ? "border-red-500/30 bg-red-500/5 text-red-400"
              : "border-white/10 bg-black/40 text-green-400"
          }`}
        >
          {isError ? "Invalid Base64 input" : output || "—"}
        </p>
      </div>
    </ToolLayout>
  );
}

export default Base64Tool;
