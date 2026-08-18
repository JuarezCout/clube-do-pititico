import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  SONGS_EMOJI,
  AREA_ICONS,
  MATERIALS_ICONS,
  DECORATIVE,
} from "../constants/emojis";

const SONG_IDS = [
  "jacare",
  "pintinho",
  "sitio",
  "onibus",
  "contente",
  "mamae-papai",
];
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
  onibus: {
    gradient: "from-orange-400 to-red-500",
    bg: "bg-orange-50",
    text: "text-orange-800",
  },
  contente: {
    gradient: "from-pink-400 to-rose-500",
    bg: "bg-pink-50",
    text: "text-pink-800",
  },
  "mamae-papai": {
    gradient: "from-violet-400 to-purple-600",
    bg: "bg-violet-50",
    text: "text-violet-800",
  },
};
const AREA_KEYS = [
  "language",
  "math",
  "art",
  "science",
  "emotions",
  "inclusion",
] as const;
const AREA_COLORS: Record<string, string> = {
  language: "bg-blue-50 border-blue-200 text-blue-800",
  math: "bg-green-50 border-green-200 text-green-800",
  art: "bg-pink-50 border-pink-200 text-pink-800",
  science: "bg-emerald-50 border-emerald-200 text-emerald-800",
  emotions: "bg-yellow-50 border-yellow-200 text-yellow-800",
  inclusion: "bg-violet-50 border-violet-200 text-violet-800",
};
const YOUTUBE_URL = "https://youtube.com/@clubedopititico";

export default function ProfessoresPage() {
  const { t } = useTranslation();

  const pillars = ["music", "libras", "base"] as const;
  const materials = t("teachers.materials", {
    returnObjects: true,
  }) as string[];

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            {DECORATIVE.book}
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            {DECORATIVE.pencil}
          </div>
          <div
            className="absolute bottom-10 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            {DECORATIVE.note}
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-40 floating"
            style={{ animationDelay: "1.5s" }}
          >
            {DECORATIVE.star}
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">{DECORATIVE.book}</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            {t("teachers.heroTitle")}
          </h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-3">
            {t("teachers.heroSubtitle")}
          </p>
          <p className="text-white/70 max-w-lg mx-auto text-sm">
            {t("teachers.heroDescription")}
          </p>
          <div className="mt-4">
            <span className="tag tag-concept bg-white/20 text-white border-white/30">
              {t("teachers.badge")}
            </span>
          </div>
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
          {pillars.map((key) => (
            <div
              key={key}
              className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="text-4xl mb-3">
                {" "}
                {key === "music"
                  ? DECORATIVE.note
                  : key === "libras"
                    ? "\uD83E\uDD1F"
                    : DECORATIVE.book}
              </div>
              <h3 className="font-black text-lg text-gray-900 mb-2">
                {t(`teachers.pillars.${key}.title`)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t(`teachers.pillars.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-3">{t("teachers.ideasTitle")}</h2>
          <p className="text-gray-500 mb-8 max-w-xl">
            {t("teachers.ideasSubtitle")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AREA_KEYS.map((key) => {
              const ideas = t(`teachers.areas.${key}.ideas`, {
                returnObjects: true,
              }) as string[];
              return (
                <div
                  key={key}
                  className={`rounded-3xl p-5 border ${AREA_COLORS[key]}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{AREA_ICONS[key]}</span>
                    <h3 className="font-black text-lg">
                      {t(`teachers.areas.${key}.subject`)}
                    </h3>
                  </div>
                  <ul className="space-y-1.5">
                    {ideas.map((idea) => (
                      <li
                        key={idea}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <span className="mt-0.5">→</span> {idea}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-6">{t("teachers.songsTitle")}</h2>
          <div className="space-y-4">
            {SONG_IDS.map((id) => {
              const c = SONG_COLORS[id];
              return (
                <div
                  key={id}
                  className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  <div className="flex items-stretch">
                    <div
                      className={`bg-gradient-to-r ${c.gradient} w-20 flex-shrink-0 flex items-center justify-center text-4xl`}
                    >
                      {SONG_EMOJIS[id]}
                    </div>
                    <div className="p-4 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div
                            className={`text-xs font-bold uppercase tracking-wider ${c.text} mb-1`}
                          >
                            {t(`data.songs.${id}.theme`)}
                          </div>
                          <h4 className="font-black text-gray-900 mb-1">
                            {t(`data.songs.${id}.title`)}
                          </h4>
                          <p className="text-gray-500 text-sm leading-relaxed">
                            {t(`data.songs.${id}.forTeachers`)}
                          </p>
                          <div className="mt-2">
                            <span className="tag tag-concept">
                              {t("common.futureConcept")}
                            </span>
                          </div>
                        </div>
                        <a
                          href={YOUTUBE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-500 transition-colors flex-shrink-0"
                        >
                          <Play className="w-3 h-3 fill-white" />{" "}
                          {t("common.youtube")}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-200">
          <div className="flex items-center gap-4 mb-5">
            <div className="text-4xl">📄</div>
            <div>
              <h3 className="font-black text-xl text-emerald-900">
                {t("teachers.materialsTitle")}
              </h3>
              <div className="mt-1">
                <span className="tag tag-concept">
                  {t("common.futureConcept")}
                </span>
              </div>
            </div>
          </div>
          <p className="text-emerald-700 mb-5">
            {t("teachers.materialsDescription")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {materials.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-emerald-100"
              >
                <span className="text-2xl">{MATERIALS_ICONS[i]}</span>
                <span className="text-sm font-semibold text-gray-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4">🤝</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4">
            {t("teachers.ctaTitle")}
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-6">
            {t("teachers.ctaDescription")}
          </p>
          <Link
            to="/parcerias"
            className="btn-secondary bg-white text-emerald-700 border-white"
          >
            {t("teachers.ctaLink")}
          </Link>
        </div>
      </div>
    </div>
  );
}
