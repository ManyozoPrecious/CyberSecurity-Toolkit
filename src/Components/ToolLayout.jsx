 
function ToolLayout({ tag, title, description, children }) {
  return (
    <main className="min-h-[calc(100vh-73px)] flex-1 bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <p className="mb-2 font-mono text-sm text-cyan-400">{tag}</p>
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">{title}</h1>
        {description && (
          <p className="mb-8 max-w-xl text-gray-400">{description}</p>
        )}
        {children}
      </div>
    </main>
  );
}

export default ToolLayout;
