import { useState } from "react";
import ToolLayout from "../components/ToolLayout";

const rules = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "At least 12 characters", test: (pw) => pw.length >= 12 },
  { label: "Contains an uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
  { label: "Contains a lowercase letter", test: (pw) => /[a-z]/.test(pw) },
  { label: "Contains a number", test: (pw) => /[0-9]/.test(pw) },
  { label: "Contains a symbol", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const levels = [
  { label: "Very Weak", color: "bg-red-500", text: "text-red-600 dark:text-red-400" },
  { label: "Weak", color: "bg-orange-500", text: "text-orange-600 dark:text-orange-400" },
  { label: "Fair", color: "bg-yellow-500", text: "text-yellow-600 dark:text-yellow-400" },
  { label: "Good", color: "bg-lime-500", text: "text-lime-600 dark:text-lime-400" },
  { label: "Strong", color: "bg-green-500", text: "text-green-600 dark:text-green-400" },
  { label: "Very Strong", color: "bg-cyan-400", text: "text-cyan-600 dark:text-cyan-300" },
];

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const passed = rules.filter((rule) => rule.test(password));
  const score = password.length === 0 ? 0 : passed.length;
  const level = levels[Math.min(score, levels.length - 1)];
  const percent = password.length === 0 ? 0 : (score / rules.length) * 100;

  return (
    <ToolLayout
      tag="PASSWORD_STRENGTH"
      title="Password Strength Checker"
      description="Everything runs locally in your browser — nothing you type here is sent anywhere."
    >
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <label className="mb-2 block text-sm text-slate-500 dark:text-gray-400">
          Enter a password to analyze
        </label>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type here..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 pr-16 font-mono text-slate-900 outline-none transition focus:border-cyan-500/50 dark:border-white/10 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400/50"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-cyan-600 dark:text-gray-500 dark:hover:text-cyan-400"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-500 dark:text-gray-400">Strength</span>
            <span className={`font-semibold ${level.text}`}>
              {password.length === 0 ? "—" : level.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div
              className={`h-full rounded-full transition-all duration-300 ${level.color}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <ul className="mt-6 space-y-2">
          {rules.map((rule) => {
            const ok = rule.test(password);
            return (
              <li
                key={rule.label}
                className={`flex items-center gap-2 text-sm transition ${
                  ok ? "text-green-600 dark:text-green-400" : "text-slate-400 dark:text-gray-500"
                }`}
              >
                <span className="w-4">{ok ? "✓" : "○"}</span>
                {rule.label}
              </li>
            );
          })}
        </ul>
      </div>
    </ToolLayout>
  );
}

export default PasswordChecker;
