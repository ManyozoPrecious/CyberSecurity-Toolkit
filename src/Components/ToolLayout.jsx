// Every tool page needs the same shell: a mono "tag" label, a title,
// an optional description, and a content area -- plus the security-grid
// background and light/dark colors. Rather than repeat that in six
// files, each tool renders <ToolLayout> and drops its own card in as
// children.
function ToolLayout({ tag, title, description, children }) {
  return (
    <main className="security-grid min-h-[calc(100vh-73px)] flex-1 bg-white px-6 py-10 text-slate-900 transition-colors dark:bg-black dark:text-white">
      <div className="mx-auto max-w-2xl">
        <p className="mb-2 font-mono text-sm text-cyan-600 dark:text-cyan-400">{tag}</p>
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">{title}</h1>
        {description && (
          <p className="mb-8 max-w-xl text-slate-500 dark:text-gray-400">{description}</p>
        )}
        {children}
      </div>
    </main>
  );
}

export default ToolLayout;
