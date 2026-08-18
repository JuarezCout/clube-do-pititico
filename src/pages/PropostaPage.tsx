import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { REASON_ICONS, DECORATIVE } from "../constants/emojis";

const PLATFORM_KEYS = ["youtube", "tiktok", "instagram", "spotify"] as const;
const PLATFORM_META = {
  youtube: {
    icon: "\u25b6",
    color: "bg-red-600",
    handle: "@clubedopititico",
    url: "https://youtube.com/@clubedopititico",
  },
  tiktok: {
    icon: "\u266a",
    color: "bg-black",
    handle: "@clubedopititico",
    url: "https://www.tiktok.com/@clubedopititico",
  },
  instagram: {
    icon: "\uD83D\uDCF7",
    color: "bg-gradient-to-br from-pink-500 to-violet-600",
    handle: "@clubedopititico",
    url: "https://www.instagram.com/clubedopititico/",
  },
  spotify: {
    icon: DECORATIVE.note,
    color: "bg-green-600",
    handle: "Clube do Pititico",
    url: "https://open.spotify.com/search/Clube%20do%20Pititico",
  },
};
const STEP_COLORS = [
  "bg-white/15",
  "bg-white/15",
  "bg-white/15",
  "bg-white/15",
];

export default function PropostaPage() {
  const { t } = useTranslation();

  const whyWebsite = t("data.whyWebsite", { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const pocItems = t("proposal.pocItems", { returnObjects: true }) as string[];
  const nextSteps = t("proposal.nextSteps", { returnObjects: true }) as {
    phase: string;
    title: string;
    desc: string;
  }[];
  const songs = t("proposal.songs", { returnObjects: true }) as string[];
  const todayItems = t("proposal.todayItems", {
    returnObjects: true,
  }) as string[];
  const withSiteItems = t("proposal.withSiteItems", {
    returnObjects: true,
  }) as string[];

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-700 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-30 floating">
            {DECORATIVE.light}
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-30 floating"
            style={{ animationDelay: "1s" }}
          >
            {DECORATIVE.rocket}
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-30 floating"
            style={{ animationDelay: "0.8s" }}
          >
            {DECORATIVE.gem}
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-30 floating"
            style={{ animationDelay: "1.5s" }}
          >
            {DECORATIVE.house}
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-block bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm font-bold px-4 py-1 rounded-full mb-6">
            {t("proposal.badge")}
          </div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            {t("proposal.heroTitle")}
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            {t("proposal.heroSubtitle")}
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
        <div className="mb-16">
          <h2 className="section-title mb-3">{t("proposal.presenceTitle")}</h2>
          <p className="text-gray-500 mb-8 max-w-xl">
            {t("proposal.presenceSubtitle")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLATFORM_KEYS.map((key) => {
              const meta = PLATFORM_META[key];
              const info = t(`proposal.platformTypes.${key}`, {
                returnObjects: true,
              }) as {
                type: string;
                content: string;
                audience: string;
                highlight: string;
              };
              return (
                <a
                  key={key}
                  href={meta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group"
                >
                  <div
                    className={`${meta.color} p-4 flex items-center gap-3 text-white`}
                  >
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                      {meta.icon}
                    </div>
                    <div>
                      <div className="font-black text-lg capitalize">
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </div>
                      <div className="text-white/70 text-sm">{meta.handle}</div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      {info.type}
                    </div>
                    <div className="text-sm text-gray-700 mb-2">
                      {info.content}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>👥</span> {info.audience}
                    </div>
                    <div className="mt-2 text-xs text-violet-600 font-semibold">
                      {DECORATIVE.star} {info.highlight}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-8 text-center">
            {t("proposal.ecosystemTitle")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl p-6 border-2 bg-gray-100 border-gray-300 text-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{DECORATIVE.note}</span>
                <h3 className="font-black text-xl">
                  {t("proposal.todayLabel")}
                </h3>
              </div>
              <ul className="space-y-2">
                {todayItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-semibold text-sm"
                  >
                    <span>{DECORATIVE.arrow}</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl p-6 border-2 bg-violet-100 border-violet-300 text-violet-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{DECORATIVE.house}</span>
                <h3 className="font-black text-xl">
                  {t("proposal.withSiteLabel")}
                </h3>
              </div>
              <ul className="space-y-2">
                {withSiteItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-semibold text-sm"
                  >
                    <span>{DECORATIVE.arrow}</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-3">{t("proposal.reasonsTitle")}</h2>
          <p className="text-gray-500 mb-10 max-w-xl">
            {t("proposal.reasonsSubtitle")}
          </p>
          <div className="space-y-6">
            {whyWebsite.map((reason, i) => (
              <div
                key={reason.title}
                className="flex gap-5 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 card-hover"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-black text-xl">
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{REASON_ICONS[i]}</span>
                    <h3 className="font-black text-lg text-gray-900">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-3xl p-8 border border-yellow-200">
          <div className="flex items-start gap-4 mb-5">
            <span className="text-4xl">{DECORATIVE.sparkles}</span>
            <div>
              <h3 className="font-black text-xl text-amber-900 mb-1">
                {t("proposal.pocTitle")}
              </h3>
              <div className="tag tag-concept">{t("common.pocBadge")}</div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            {pocItems.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="text-green-500 font-bold mt-0.5">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <h3 className="font-black text-xl text-gray-900 mb-5">
            {t("proposal.researchTitle")}
          </h3>
          <div className="space-y-4 text-sm text-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {(
                [
                  "brand",
                  "host",
                  "focus",
                  "age",
                  "differentiator",
                  "colors",
                  "tiktok",
                  "youtube",
                  "instagram",
                  "streaming",
                ] as const
              ).map((field) => (
                <div key={field}>
                  <strong className="text-gray-800">
                    {t(`proposal.researchFields.${field}`)}:
                  </strong>{" "}
                  {t(`proposal.researchFields.${field}Value`, {
                    defaultValue: "",
                  }) ||
                    (field === "tiktok"
                      ? t("proposal.researchFields.tiktokValue")
                      : field === "youtube"
                        ? t("proposal.researchFields.youtubeValue")
                        : field === "instagram"
                          ? t("proposal.researchFields.instagramValue")
                          : field === "streaming"
                            ? t("proposal.researchFields.streamingValue")
                            : field === "brand"
                              ? "Clube do Pititico"
                              : field === "host"
                                ? "Tia Bella"
                                : "")}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <strong className="text-gray-800">
                {t("proposal.researchFields.songsFound")}:
              </strong>
              <div className="flex flex-wrap gap-2 mt-2">
                {songs.map((s) => (
                  <span
                    key={s}
                    className="bg-violet-100 text-violet-800 text-xs font-semibold px-2 py-1 rounded-full"
                  >
                    {DECORATIVE.note} {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-700 to-blue-700 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4 text-center">{DECORATIVE.rocket}</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4 text-center">
            {t("proposal.nextStepsTitle")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {nextSteps.map((step, i) => (
              <div
                key={step.phase}
                className={`${STEP_COLORS[i]} rounded-2xl p-4 backdrop-blur-sm bg-white/15`}
              >
                <div className="text-yellow-300 font-black text-sm mb-1">
                  {step.phase}
                </div>
                <div className="font-black text-lg mb-1">{step.title}</div>
                <p className="text-white/70 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/parcerias"
              className="btn-secondary bg-white text-violet-700 border-white inline-flex"
            >
              {t("proposal.ctaLink")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
