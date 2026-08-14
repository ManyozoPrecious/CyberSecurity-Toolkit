import { useState } from "react";

// Each rule is a small pure function: password in, boolean out.
// Keeping them separate makes it trivial to add/remove a rule later.
const rules = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "At least 12 characters", test: (pw) => pw.length >= 12 },
  { label: "Contains an uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
  { label: "Contains a lowercase letter", test: (pw) => /[a-z]/.test(pw) },
  { label: "Contains a number", test: (pw) => /[0-9]/.test(pw) },
  { label: "Contains a symbol", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const levels = [
  { label: "Very Weak", color: "bg-red-500", text: "text-red-400" },
  { label: "Weak", color: "bg-orange-500", text: "text-orange-400" },
  { label: "Fair", color: "bg-yellow-500", text: "text-yellow-400" },
  { label: "Good", color: "bg-lime-500", text: "text-lime-400" },
  { label: "Strong", color: "bg-green-500", text: "text-green-400" },
  { label: "Very Strong", color: "bg-cyan-400", text: "text-cyan-300" },
];

function PasswordStrength({ onBack }) {
  // `password` is React state: whenever it changes, this component re-renders.
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const passed = rules.filter((rule) => rule.test(password));
  const score = password.length === 0 ? 0 : passed.length;
  const level = levels[Math.min(score, levels.length - 1)];
  const percent = password.length === 0 ? 0 : (score / rules.length) * 100;

  return (
    <main className="min-h-[calc(100vh-73px)] bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
        >
          ← Back to toolkit
        </button>

        <p className="mb-2 font-mono text-sm text-cyan-400">
          PASSWORD_STRENGTH
        </p>
        <h1 className="mb-8 text-3xl font-bold md:text-4xl">
          Password Strength Checker
        </h1>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
          {/* Input */}
          <label className="mb-2 block text-sm text-gray-400">
            Enter a password to analyze
          </label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type here..."
              className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 pr-16 font-mono text-white outline-none transition focus:border-cyan-400/50"
              autoComplete="off"
              spellCheck="false"
            />
            <button
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-cyan-400"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>

          {/* Strength meter */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-400">Strength</span>
              <span className={`font-semibold ${level.text}`}>
                {password.length === 0 ? "—" : level.label}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-300 ${level.color}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Rules checklist */}
          <ul className="mt-6 space-y-2">
            {rules.map((rule) => {
              const ok = rule.test(password);
              return (
                <li
                  key={rule.label}
                  className={`flex items-center gap-2 text-sm transition ${
                    ok ? "text-green-400" : "text-gray-500"
                  }`}
                >
                  <span className="w-4">{ok ? "✓" : "○"}</span>
                  {rule.label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </main>
  );
}

export default PasswordStrength;
