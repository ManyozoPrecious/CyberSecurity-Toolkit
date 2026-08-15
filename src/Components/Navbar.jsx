// Small inline icon components -- no icon library needed for three icons.
function ShieldIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M12 2 20 5 20 11c0 5-3.5 9-8 11-4.5-2-8-6-8-11L4 5 12 2Z" fill="currentColor" />
      <rect x="9" y="11" width="6" height="5" rx="1" className="fill-white dark:fill-black" />
      <path
        d="M10 11V9.5a2 2 0 0 1 4 0V11"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
        className="text-white dark:text-black"
      />
    </svg>
  );
}

function SunIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path
        strokeLinecap="round"
        d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
      />
    </svg>
  );
}

function MoonIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

// theme and onToggleTheme are passed down from App, which owns the state.
// Navbar itself never decides what the theme should be -- it just displays
// the current one and reports clicks, same pattern as ToolCard's onClick.
function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-black/80">
      <div className="flex items-center gap-2 font-mono font-semibold tracking-wide text-slate-900 dark:text-white">
        <ShieldIcon className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
        CyberToolkit
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden items-center gap-1.5 font-mono text-xs text-slate-400 dark:text-gray-500 sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
          SECURE
        </span>

        <button
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:text-gray-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
        >
          {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
