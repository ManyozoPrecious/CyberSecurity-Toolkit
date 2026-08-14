function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 bg-black px-6 py-4 text-white">
      <div className="flex items-center gap-2 font-semibold tracking-wide">
        <span className="text-cyan-400">◈</span> CyberToolkit
      </div>
      <span className="text-gray-400">☾</span>
    </nav>
  );
}

export default Navbar;
