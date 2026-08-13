import { Music2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-violet-900 to-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Music2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-black text-xl">Clube do Pititico</div>
                <div className="text-violet-300 text-sm">com a Tia Bella</div>
              </div>
            </div>
            <p className="text-violet-200 text-sm leading-relaxed max-w-sm">
              Ajudando Pititicos no desenvolvimento da fala com atividades e
              músicas interativas. Conteúdo para crianças de 0 a 5 anos, feito
              com muito carinho para toda a família.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://youtube.com/@clubedopititico"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                ▶
              </a>
              <a
                href="https://www.tiktok.com/@clubedopititico"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-black hover:bg-gray-800 flex items-center justify-center transition-colors font-bold text-xs"
                aria-label="TikTok"
              >
                TK
              </a>
              <a
                href="https://www.instagram.com/clubedopititico/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 hover:from-pink-400 hover:to-violet-500 flex items-center justify-center transition-colors font-bold text-xs"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://open.spotify.com/search/Clube%20do%20Pititico"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-green-600 hover:bg-green-500 flex items-center justify-center transition-colors font-bold text-xs"
                aria-label="Spotify"
              >
                SP
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-violet-200 uppercase text-xs tracking-wider mb-4">
              Explorar
            </h4>
            <ul className="space-y-2 text-sm text-violet-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/aprender"
                  className="hover:text-white transition-colors"
                >
                  Aprender Brincando
                </Link>
              </li>
              <li>
                <Link
                  to="/para-pais"
                  className="hover:text-white transition-colors"
                >
                  Para Pais
                </Link>
              </li>
              <li>
                <Link
                  to="/para-professores"
                  className="hover:text-white transition-colors"
                >
                  Para Professores
                </Link>
              </li>
              <li>
                <Link
                  to="/parcerias"
                  className="hover:text-white transition-colors"
                >
                  Parcerias
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-violet-200 uppercase text-xs tracking-wider mb-4">
              Contato
            </h4>
            <ul className="space-y-3 text-sm text-violet-300">
              <li>
                <span className="block text-violet-400 text-xs">
                  Email comercial
                </span>
                <span className="italic text-violet-400">
                  [contato oficial — consultar perfis]
                </span>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/clubedopititico/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @clubedopititico
                </a>
              </li>
              <li>
                <Link
                  to="/parcerias"
                  className="text-yellow-300 hover:text-yellow-200 transition-colors font-semibold"
                >
                  → Proposta de parceria
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-violet-800/50 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-violet-400 text-sm">
            © 2025 Clube do Pititico · com a Tia Bella
          </p>
          <p className="text-violet-500 text-xs text-center">
            Este website é uma{" "}
            <span className="bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full font-bold">
              POC — Proposta Conceitual
            </span>{" "}
            criada para demonstrar o potencial digital da marca.
          </p>
        </div>
      </div>
    </footer>
  );
}
