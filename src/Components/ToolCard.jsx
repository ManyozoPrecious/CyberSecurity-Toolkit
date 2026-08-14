function ToolCard({ name, description, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.06]"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="text-2xl">{icon}</span>

        <span className="text-gray-600 transition group-hover:text-cyan-400">
          →
        </span>
      </div>

      <h2 className="text-lg font-semibold text-white">{name}</h2>

      <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>
    </button>
  );
}

export default ToolCard;
