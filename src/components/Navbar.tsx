import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Music2 } from "lucide-react";

const navLinks = [
  { to: "/", label: "Início" },
  { to: "/aprender", label: "Aprender Brincando" },
  { to: "/para-pais", label: "Para Pais" },
  { to: "/para-professores", label: "Para Professores" },
  { to: "/parcerias", label: "Parcerias" },
  { to: "/proposta", label: "Por que um site?" },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-violet-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => setOpen(false)}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Music2 className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="font-black text-violet-800 text-sm leading-none">
              Clube do
            </div>
            <div className="font-black text-blue-600 text-lg leading-none">
              Pititico
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded-full text-sm font-700 transition-all ${
                location.pathname === link.to
                  ? "bg-violet-100 text-violet-700 font-800"
                  : "text-gray-600 hover:text-violet-700 hover:bg-violet-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://youtube.com/@clubedopititico"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 btn-primary text-sm py-2 px-4"
          >
            ▶ YouTube
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-violet-700 hover:bg-violet-50"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-violet-100 px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-xl font-700 transition-all ${
                location.pathname === link.to
                  ? "bg-violet-100 text-violet-700"
                  : "text-gray-700 hover:bg-violet-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://youtube.com/@clubedopititico"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center mt-2"
          >
            ▶ Assistir no YouTube
          </a>
        </div>
      )}
    </header>
  );
}
