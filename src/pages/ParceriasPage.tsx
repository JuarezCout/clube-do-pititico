import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FORMAT_ICONS, METRICS_ICONS, DECORATIVE } from "../constants/emojis";

const FORMAT_COLORS = [
  "bg-yellow-50 border-yellow-200 text-yellow-800",
  "bg-green-50 border-green-200 text-green-800",
  "bg-blue-50 border-blue-200 text-blue-800",
  "bg-violet-50 border-violet-200 text-violet-800",
  "bg-pink-50 border-pink-200 text-pink-800",
  "bg-orange-50 border-orange-200 text-orange-800",
];

const METRICS = [
  {
    label: "TikTok",
    value: "41,2K",
    metricKey: "tiktokFollowers",
    icon: METRICS_ICONS[0],
  },
  {
    label: "TikTok",
    value: "98K+",
    metricKey: "tiktokLikes",
    icon: METRICS_ICONS[1],
  },
  { label: "Viral", value: "1,9M", metricKey: "viral", icon: METRICS_ICONS[2] },
  {
    label: "Streaming",
    value: "5+",
    metricKey: "platforms",
    icon: METRICS_ICONS[3],
  },
];

export default function ParceriasPage() {
  const { t } = useTranslation();
  const formats = t("partnerships.formats", { returnObjects: true }) as {
    title: string;
    description: string;
    tags: string[];
  }[];
  const pitchPoints = t("partnerships.pitchPoints", {
    returnObjects: true,
  }) as {
    title: string;
    body: string;
  }[];

  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            {DECORATIVE.handshake}
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            {DECORATIVE.briefcase}
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            {DECORATIVE.star}
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-40 floating"
            style={{ animationDelay: "1.5s" }}
          >
            {DECORATIVE.target}
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">{DECORATIVE.handshake}</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            {t("partnerships.heroTitle")}
          </h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-2">
            {t("partnerships.heroSubtitle")}
          </p>
          <p className="text-white/70 max-w-lg mx-auto">
            {t("partnerships.heroDescription")}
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {METRICS.map((m) => (
            <div
              key={m.metricKey}
              className="card-hover bg-white rounded-3xl p-5 text-center shadow-sm border border-gray-100"
            >
              <div className="text-3xl mb-2">{m.icon}</div>
              <div className="font-black text-2xl text-violet-800">
                {m.value}
              </div>
              <div className="font-bold text-gray-600 text-xs">{m.label}</div>
              <div className="text-gray-400 text-xs">
                {t(`partnerships.metricsLabel.${m.metricKey}`)}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-violet-50 to-blue-50 rounded-3xl p-8 border border-violet-200 mb-16">
          <h2 className="font-black text-2xl text-violet-900 mb-4">
            {t("partnerships.pitchTitle")}
          </h2>
          <div className="space-y-3 text-gray-700">
            {pitchPoints.map((pt) => (
              <p key={pt.title}>
                <strong className="text-violet-800">{pt.title}</strong>{" "}
                {pt.body}
              </p>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="section-title mb-3">
            {t("partnerships.formatsTitle")}
          </h2>
          <p className="text-gray-500 mb-8">
            {t("partnerships.formatsSubtitle")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {formats.map((fmt, i) => (
              <div
                key={fmt.title}
                className={`card-hover rounded-3xl p-6 border ${FORMAT_COLORS[i]}`}
              >
                <div className="text-4xl mb-3">{FORMAT_ICONS[i]}</div>
                <h3 className="font-black text-lg mb-2">{fmt.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {fmt.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {fmt.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/80 text-gray-600 text-xs font-semibold px-2 py-1 rounded-full border border-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-3xl p-8 mb-16 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-5xl">📊</div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-black text-xl">
                  {t("partnerships.mediaKitTitle")}
                </h3>
                <span className="tag tag-concept">
                  {t("common.futureConcept")}
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {t("partnerships.mediaKitDescription")}
              </p>
            </div>
            <div className="flex-shrink-0">
              <button className="flex items-center gap-2 bg-white text-gray-900 font-black px-5 py-2.5 rounded-full text-sm cursor-not-allowed opacity-70">
                {t("partnerships.mediaKitButton")}
              </button>
              <p className="text-gray-500 text-xs text-center mt-1">
                {t("partnerships.mediaKitSoon")}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-600 to-pink-600 rounded-3xl p-10 text-white text-center">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="font-black text-3xl mb-4">
            {t("partnerships.ctaTitle")}
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-8 text-lg">
            {t("partnerships.ctaDescription")}
          </p>
          <div className="bg-white/15 rounded-2xl p-6 max-w-md mx-auto mb-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-left">
              <Mail className="w-5 h-5 text-yellow-300 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm mb-0.5">
                  {t("partnerships.emailLabel")}
                </div>
                <div className="text-white/70 text-sm italic">
                  {t("partnerships.emailPlaceholder")}
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://www.instagram.com/clubedopititico/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-white/10 text-white border-white/50"
            >
              📷 Instagram
            </a>
            <a
              href="https://www.tiktok.com/@clubedopititico"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-white/10 text-white border-white/50"
            >
              ♪ TikTok
            </a>
          </div>
          <p className="mt-6 text-white/50 text-xs">
            {t("partnerships.pocDisclaimer")}
          </p>
        </div>
      </div>
    </div>
  );
}
