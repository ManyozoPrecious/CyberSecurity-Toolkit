function ToolCard({ name, description, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.06]"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <span className="text-slate-300 transition group-hover:text-cyan-600 dark:text-gray-600 dark:group-hover:text-cyan-400">
          →
        </span>
      </div>

      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{name}</h2>

      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-gray-400">{description}</p>
    </button>
  );
}

export default ToolCard;
