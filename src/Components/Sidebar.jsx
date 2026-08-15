function SidebarLink({ label, icon, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
        active
          ? "bg-cyan-500/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300"
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
      }`}
    >
      <span className="w-5 text-center text-base">{icon}</span>
      {label}
    </button>
  );
}

// activeTool === null means "on the dashboard". Passing null back via
// onSelectTool is how a tool page gets you back home again.
function Sidebar({ tools, activeTool, onSelectTool }) {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white px-3 py-6 transition-colors dark:border-white/10 dark:bg-black sm:block">
      <p className="mb-3 px-3 font-mono text-xs uppercase tracking-widest text-slate-400 dark:text-gray-500">
        Tools
      </p>

      <nav className="space-y-1">
        <SidebarLink
          label="Dashboard"
          icon="◈"
          active={activeTool === null}
          onClick={() => onSelectTool(null)}
        />

        <div className="my-2 border-t border-slate-200 dark:border-white/10" />

        {tools.map((tool) => (
          <SidebarLink
            key={tool.id}
            label={tool.name}
            icon={tool.icon}
            active={activeTool === tool.id}
            onClick={() => onSelectTool(tool.id)}
          />
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
