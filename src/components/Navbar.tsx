import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DECORATIVE } from "../constants/emojis";

const LANGS = [
  { code: "pt-BR", label: "PT" },
  { code: "en-US", label: "EN" },
];

function LangSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.language;
  return (
    <div className="flex items-center gap-0.5 bg-amber-50 rounded-full p-0.5 border border-amber-200">
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
            current === lang.code
              ? "bg-violet-600 text-white shadow-sm"
              : "text-amber-700 hover:text-violet-700"
          }`}
          aria-label={`Switch to ${lang.label}`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/aprender", label: t("nav.learn") },
    { to: "/para-pais", label: t("nav.parents") },
    { to: "/para-professores", label: t("nav.teachers") },
    { to: "/parcerias", label: t("nav.partnerships") },
    { to: "/proposta", label: t("nav.proposal") },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform text-xl"
            style={{ background: "linear-gradient(135deg, #B8DEF5, #6B35C0)" }}
          >
            {DECORATIVE.note}
          </div>
          <div className="leading-tight font-fredoka">
            <div className="text-xs font-semibold" style={{ color: "#6B35C0" }}>
              Clube do
            </div>
            <div className="font-bold text-lg leading-none">
              {["P", "I", "T", "I", "T", "I", "C", "O"].map((ch, i) => (
                <span
                  key={i}
                  style={{
                    color: [
                      "#E8344A",
                      "#F5812A",
                      "#F5C428",
                      "#6BC940",
                      "#3BBFDC",
                      "#6B35C0",
                      "#F76C9E",
                      "#E8344A",
                    ][i],
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all font-fredoka ${
                location.pathname === link.to
                  ? "bg-amber-100 text-amber-800"
                  : "text-slate-600 hover:text-violet-700 hover:bg-violet-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <LangSwitcher />
          <a
            href="https://youtube.com/@clubedopititico"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 bg-red-500 hover:bg-red-600 text-white font-fredoka font-semibold text-sm px-4 py-1.5 rounded-full transition-colors"
          >
            &#9654; YouTube
          </a>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <LangSwitcher />
          <button
            className="p-2 rounded-xl text-violet-700 hover:bg-violet-50"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-amber-100 px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-2xl font-semibold font-fredoka transition-all ${
                location.pathname === link.to
                  ? "bg-amber-100 text-amber-800"
                  : "text-slate-700 hover:bg-violet-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://youtube.com/@clubedopititico"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-red-500 text-white font-fredoka font-semibold py-3 rounded-2xl text-center"
          >
            &#9654; {t("nav.watchYoutubeFull")}
          </a>
        </div>
      )}
    </header>
  );
}
