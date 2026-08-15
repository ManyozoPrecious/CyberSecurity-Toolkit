import { useState } from "react";
import ToolLayout from "../components/ToolLayout";

function base64UrlDecode(segment) {
  const padded = segment
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(segment.length + ((4 - (segment.length % 4)) % 4), "=");
  try {
    return decodeURIComponent(escape(atob(padded)));
  } catch {
    return null;
  }
}

function prettify(jsonString) {
  try {
    return JSON.stringify(JSON.parse(jsonString), null, 2);
  } catch {
    return null;
  }
}

function JWTDecoder() {
  const [token, setToken] = useState("");

  const parts = token.trim().split(".");
  const hasThreeParts = parts.length === 3 && parts.every(Boolean);

  const headerRaw = hasThreeParts ? base64UrlDecode(parts[0]) : null;
  const payloadRaw = hasThreeParts ? base64UrlDecode(parts[1]) : null;
  const header = headerRaw ? prettify(headerRaw) : null;
  const payload = payloadRaw ? prettify(payloadRaw) : null;
  const isValid = hasThreeParts && header && payload;

  return (
    <ToolLayout
      tag="JWT_DECODER"
      title="JWT Decoder"
      description="Decodes a token's header and payload. This does not verify the signature."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <label className="mb-2 block text-sm text-slate-500 dark:text-gray-400">JWT</label>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          rows={3}
          placeholder="Paste a JWT (header.payload.signature)..."
          className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-900 outline-none transition focus:border-cyan-500/50 dark:border-white/10 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400/50"
        />

        {token.length > 0 && !isValid && (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">Not a valid JWT.</p>
        )}

        {isValid && (
          <div className="mt-6 space-y-6">
            <div>
              <p className="mb-2 text-sm text-slate-500 dark:text-gray-400">Header</p>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-cyan-700 dark:border-white/10 dark:bg-black/40 dark:text-cyan-300">
                {header}
              </pre>
            </div>
            <div>
              <p className="mb-2 text-sm text-slate-500 dark:text-gray-400">Payload</p>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-green-600 dark:border-white/10 dark:bg-black/40 dark:text-green-400">
                {payload}
              </pre>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

export default JWTDecoder;
