import { Link } from "react-router-dom";
import { Play, Music2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  MODULE_EMOJI,
  STEP_ICONS as STEP_ICONS_EMOJI,
  DECORATIVE,
} from "../constants/emojis";

const MODULE_IDS = ["cores", "animais", "emocoes", "libras"] as const;
const MODULE_COLORS: Record<
  string,
  { gradient: string; bg: string; text: string }
> = {
  cores: {
    gradient: "from-pink-400 to-rose-500",
    bg: "bg-pink-50",
    text: "text-pink-800",
  },
  animais: {
    gradient: "from-green-400 to-emerald-600",
    bg: "bg-green-50",
    text: "text-green-800",
  },
  emocoes: {
    gradient: "from-yellow-400 to-orange-500",
    bg: "bg-yellow-50",
    text: "text-yellow-800",
  },
  libras: {
    gradient: "from-violet-400 to-purple-600",
    bg: "bg-violet-50",
    text: "text-violet-800",
  },
};
const STEP_ICONS = STEP_ICONS_EMOJI;

const SPOTIFY_URL = "https://open.spotify.com/search/Clube%20do%20Pititico";
const YOUTUBE_URL = "https://youtube.com/@clubedopititico";

function StepFlow({ steps }: { steps: { label: string; desc: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 my-4">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-violet-100 flex items-center justify-center text-xl mb-1">
              {STEP_ICONS[i] ?? DECORATIVE.sparkles}
            </div>
            <div className="text-xs font-bold text-gray-700 max-w-16 text-center">
              {step.label}
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className="text-gray-300 font-bold text-lg">
              {DECORATIVE.arrow}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AprenderPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 text-4xl opacity-50 floating">
            {DECORATIVE.palette}
          </div>
          <div
            className="absolute top-16 right-12 text-3xl opacity-50 floating"
            style={{ animationDelay: "1s" }}
          >
            {DECORATIVE.book}
          </div>
          <div
            className="absolute bottom-10 left-1/4 text-4xl opacity-50 floating"
            style={{ animationDelay: "0.5s" }}
          >
            {DECORATIVE.game}
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-3xl opacity-50 floating"
            style={{ animationDelay: "1.5s" }}
          >
            {DECORATIVE.star}
          </div>
        </div>
        <div className="relative z-10">
          <div className="text-6xl mb-4">{DECORATIVE.game}</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4 drop-shadow">
            {t("learn.heroTitle")}
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-4">
            {t("learn.heroSubtitle")}
          </p>
          <p className="text-white/80 max-w-xl mx-auto text-sm">
            {t("learn.heroDescription")}
          </p>
          <div className="mt-4">
            <span className="tag tag-concept bg-white/20 text-white border-white/30">
              {t("learn.badge")}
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
        <div className="space-y-10">
          {MODULE_IDS.map((moduleId) => {
            const c = MODULE_COLORS[moduleId];
            const steps = t(`learn.modules.${moduleId}.steps`, {
              returnObjects: true,
            }) as { label: string; desc: string }[];
            const skills = t(`learn.modules.${moduleId}.skillsWorked`, {
              returnObjects: true,
            }) as string[];
            return (
              <div
                key={moduleId}
                className="rounded-3xl overflow-hidden shadow-md border border-gray-100"
              >
                <div
                  className={`bg-gradient-to-r ${c.gradient} p-6 text-white`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{MODULE_EMOJI[moduleId]}</div>
                    <div>
                      <div className="text-white/80 text-sm font-semibold mb-1">
                        {DECORATIVE.baby} {t(`learn.modules.${moduleId}.age`)}
                      </div>
                      <h2 className="font-black text-2xl md:text-3xl">
                        {t(`learn.modules.${moduleId}.title`)}
                      </h2>
                      <p className="text-white/90 mt-1">
                        {t(`learn.modules.${moduleId}.description`)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`p-6 ${c.bg}`}>
                  <div className="mb-6">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${c.text} mb-2`}
                    >
                      {t("learn.relatedSong")}
                    </div>
                    <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {MODULE_EMOJI[moduleId]}
                        </span>
                        <span className="font-bold text-gray-800">
                          {t(`learn.modules.${moduleId}.relatedSong`)}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={YOUTUBE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-200 transition-colors"
                        >
                          <Play className="w-3 h-3" /> {t("common.youtube")}
                        </a>
                        <a
                          href={SPOTIFY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-green-200 transition-colors"
                        >
                          <Music2 className="w-3 h-3" /> {t("common.spotify")}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${c.text} mb-3`}
                    >
                      {t("learn.learningJourney")}
                    </div>
                    <StepFlow steps={steps} />
                  </div>

                  <div className="mb-6">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${c.text} mb-2`}
                    >
                      {t("learn.skillsWorked")}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-white text-gray-700 text-sm font-semibold px-3 py-1 rounded-full border border-gray-200"
                        >
                          ? {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-2xl p-4 border border-blue-100">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{DECORATIVE.note}</span>
                      </div>
                      <p className="text-blue-700 text-sm leading-relaxed">
                        {t(`learn.modules.${moduleId}.parentTip`)}
                      </p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-green-100">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{DECORATIVE.book}</span>
                      </div>
                      <p className="text-green-700 text-sm leading-relaxed">
                        {t(`learn.modules.${moduleId}.teacherTip`)}
                      </p>
                      <div className="mt-2">
                        <span className="tag tag-concept">
                          {t("learn.futureConcept")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4">{DECORATIVE.rocket}</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4">
            {t("learn.ctaTitle")}
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-6">
            {t("learn.ctaDescription")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-white text-violet-700 border-white"
            >
              {t("learn.ctaYoutube")}
            </a>
            <Link
              to="/para-professores"
              className="btn-secondary bg-white/10 text-white border-white/50"
            >
              {t("learn.ctaTeachers")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
