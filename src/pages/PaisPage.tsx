import { Link } from "react-router-dom";
import { Play, Music2, Heart, Shield, Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SONGS_EMOJI, AGE_ICONS, DECORATIVE } from "../constants/emojis";

const SONG_IDS_REC = ["jacare", "pintinho", "sitio"];
const SONG_EMOJIS = SONGS_EMOJI;
const SONG_COLORS: Record<
  string,
  { gradient: string; bg: string; text: string }
> = {
  jacare: {
    gradient: "from-green-400 to-emerald-600",
    bg: "bg-green-50",
    text: "text-green-800",
  },
  pintinho: {
    gradient: "from-yellow-300 to-amber-500",
    bg: "bg-yellow-50",
    text: "text-yellow-800",
  },
  sitio: {
    gradient: "from-blue-400 to-indigo-600",
    bg: "bg-blue-50",
    text: "text-blue-800",
  },
};
const AGE_COLORS = [
  "bg-blue-50 border-blue-200 text-blue-800",
  "bg-violet-50 border-violet-200 text-violet-800",
  "bg-green-50 border-green-200 text-green-800",
];

const SPOTIFY_URL = "https://open.spotify.com/search/Clube%20do%20Pititico";
const YOUTUBE_URL = "https://youtube.com/@clubedopititico";

export default function PaisPage() {
  const { t } = useTranslation();

  const pillars = [
    { icon: <Shield className="w-6 h-6 text-blue-600" />, key: "safe" },
    { icon: <Heart className="w-6 h-6 text-pink-500" />, key: "caring" },
    { icon: <Star className="w-6 h-6 text-yellow-500" />, key: "educational" },
  ];
  const ageKeys = ["babies", "toddlers", "preschool"] as const;

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            {DECORATIVE.note}
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            {DECORATIVE.star}
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            {DECORATIVE.sparkles}
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">{DECORATIVE.family}</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            {t("parents.heroTitle")}
          </h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-2">
            {t("parents.heroSubtitle")}
          </p>
          <p className="text-white/70 max-w-lg mx-auto">
            {t("parents.heroDescription")}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,32L60,29.3C120,27,240,21,360,21.3C480,21,600,27,720,29.3C840,32,960,32,1080,29.3C1200,27,1320,21,1380,18.7L1440,16L1440,60L0,60Z"
              fill="#FAFBFF"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((p) => (
            <div
              key={p.key}
              className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
                {p.icon}
              </div>
              <h3 className="font-black text-lg text-gray-900 mb-2">
                {t(`parents.pillars.${p.key}.title`)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t(`parents.pillars.${p.key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-6">{t("parents.recommended")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SONG_IDS_REC.map((id) => {
              const c = SONG_COLORS[id];
              return (
                <div
                  key={id}
                  className={`card-hover rounded-3xl overflow-hidden shadow-sm border border-gray-100 ${c.bg}`}
                >
                  <div
                    className={`bg-gradient-to-r ${c.gradient} p-5 text-white`}
                  >
                    <div className="text-4xl mb-2">{SONG_EMOJIS[id]}</div>
                    <h3 className="font-black text-base leading-tight">
                      {t(`data.songs.${id}.title`)}
                    </h3>
                  </div>
                  <div className="p-4">
                    <div
                      className={`text-xs font-bold uppercase ${c.text} mb-2`}
                    >
                      {t(`data.songs.${id}.theme`)}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                      {t(`data.songs.${id}.forParents`)}
                    </p>
                    <div className="flex gap-2">
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-500 transition-colors"
                      >
                        <Play className="w-3 h-3 fill-white" />{" "}
                        {t("common.youtube")}
                      </a>
                      <a
                        href={SPOTIFY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-green-500 transition-colors"
                      >
                        <Music2 className="w-3 h-3" /> {t("common.spotify")}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-6">{t("parents.ageTitle")}</h2>
          <div className="space-y-4">
            {ageKeys.map((key, i) => {
              const songs = t(`parents.ageGroups.${key}.songs`, {
                returnObjects: true,
              }) as string[];
              return (
                <div
                  key={key}
                  className={`rounded-3xl p-6 border ${AGE_COLORS[i]}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{AGE_ICONS[i]}</div>
                    <div className="flex-1">
                      <div className="font-black text-lg mb-1">
                        {t(`parents.ageGroups.${key}.range`)}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {t(`parents.ageGroups.${key}.description`)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {songs.map((s) => (
                          <span
                            key={s}
                            className="bg-white/80 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full border border-gray-200"
                          >
                            ?? {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16 bg-gradient-to-r from-violet-100 to-blue-100 rounded-3xl p-8 border border-violet-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">📅</div>
            <h2 className="font-black text-xl text-violet-900">
              {t("parents.agendaTitle")}
            </h2>
          </div>
          <p className="text-violet-700 mb-4">
            {t("parents.agendaDescription")}
          </p>
          <div className="bg-white rounded-2xl p-4 border border-violet-200 text-center">
            <div className="text-3xl mb-2">🎤</div>
            <p className="font-bold text-violet-800 mb-1">
              {t("parents.agendaSoon")}
            </p>
            <p className="text-violet-600 text-sm">{t("parents.agendaNote")}</p>
            <div className="mt-3">
              <span className="tag tag-concept">
                {t("common.futureConcept")}
              </span>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-br from-blue-600 to-violet-700 rounded-3xl p-10 text-white">
          <h3 className="font-black text-2xl mb-4">
            {t("parents.agencyTitle")}
          </h3>
          <p className="text-white/80 mb-6">{t("parents.agencyDescription")}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-500 text-white font-black px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105"
            >
              ▶ YouTube
            </a>
            <a
              href="https://www.tiktok.com/@clubedopititico"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-gray-800 text-white font-black px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105"
            >
              ♪ TikTok
            </a>
            <a
              href="https://www.instagram.com/clubedopititico/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-400 hover:to-violet-500 text-white font-black px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105"
            >
              📷 Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
