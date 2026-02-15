import { Link } from "react-router-dom"

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#020617]/60 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white">
          Luis<span className="text-cyan-400">Dev</span>
        </Link>

        {/* Links */}
        <nav className="flex gap-6 text-slate-300">
          <Link to="/projects" className="hover:text-white transition">
            Projetos
          </Link>
          <Link to="/ethical-hacker" className="hover:text-white transition">
            Ethical Hacker
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Contato
          </Link>
        </nav>

      </div>
    </header>
  )
}