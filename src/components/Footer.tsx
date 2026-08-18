import { Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-br from-violet-900 to-blue-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Music2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-black text-xl">Clube do Pititico</div>
                <div className="text-violet-300 text-sm">
                  {t("common.tagline")}
                </div>
              </div>
            </div>
            <p className="text-violet-200 text-sm leading-relaxed max-w-sm">
              {t("footer.description")}
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://youtube.com/@clubedopititico"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center transition-colors font-bold text-xs"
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

          <div>
            <h4 className="font-bold text-violet-200 uppercase text-xs tracking-wider mb-4">
              {t("footer.explore")}
            </h4>
            <ul className="space-y-2 text-sm text-violet-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  to="/aprender"
                  className="hover:text-white transition-colors"
                >
                  {t("nav.learn")}
                </Link>
              </li>
              <li>
                <Link
                  to="/para-pais"
                  className="hover:text-white transition-colors"
                >
                  {t("nav.parents")}
                </Link>
              </li>
              <li>
                <Link
                  to="/para-professores"
                  className="hover:text-white transition-colors"
                >
                  {t("nav.teachers")}
                </Link>
              </li>
              <li>
                <Link
                  to="/parcerias"
                  className="hover:text-white transition-colors"
                >
                  {t("nav.partnerships")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-violet-200 uppercase text-xs tracking-wider mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 text-sm text-violet-300">
              <li>
                <span className="block text-violet-400 text-xs">
                  {t("footer.commercialEmail")}
                </span>
                <span className="italic text-violet-400">
                  {t("footer.commercialEmailPlaceholder")}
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
                  {t("footer.partnershipProposal")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-violet-800/50 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-violet-400 text-sm">{t("footer.copyright")}</p>
          <p className="text-violet-500 text-xs text-center">
            {t("footer.pocDisclaimer")
              .split("POC")
              .map((part, i) =>
                i === 0 ? (
                  part
                ) : (
                  <span key={i}>
                    <span className="bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full font-bold">
                      {t("common.pocBadge")}
                    </span>
                    {part}
                  </span>
                ),
              )}
          </p>
        </div>
      </div>
    </footer>
  );
}
