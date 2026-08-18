import { useParams, Link } from "react-router-dom";
import { Play, Music2, ArrowLeft, BookOpen, Heart, School } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SONGS_EMOJI, DECORATIVE } from "../constants/emojis";

const SONG_IDS = [
  "jacare",
  "pintinho",
  "sitio",
  "onibus",
  "contente",
  "mamae-papai",
];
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
const SONG_TIKTOK: Record<string, string> = {
  jacare: "421,9K",
  pintinho: "144,7K",
  sitio: "274,4K",
  onibus: "425K",
  contente: "261,8K",
  "mamae-papai": "1,9M",
};

const SPOTIFY_URL = "https://open.spotify.com/search/Clube%20do%20Pititico";
const YOUTUBE_URL = "https://www.youtube.com/@clubedopititico";

export default function SongPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const SONG_EMOJIS = SONGS_EMOJI;

  if (!id || !SONG_IDS.includes(id)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">{DECORATIVE.note}</div>
          <h2 className="section-title mb-4">{t("song.notFound")}</h2>
          <Link to="/" className="btn-primary">
            {t("song.backHome")}
          </Link>
        </div>
      </div>
    );
  }

  const c = SONG_COLORS[id];

  return (
    <div className="min-h-screen pt-16">
      <div className={`bg-gradient-to-r ${c.gradient} py-20 px-4 text-white`}>
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t("common.back")}
          </Link>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-32 h-32 rounded-3xl bg-white/20 flex items-center justify-center text-7xl shadow-2xl floating">
              {SONG_EMOJIS[id]}
            </div>
            <div>
              <div className="bg-white/25 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                {t(`data.songs.${id}.theme`)}
              </div>
              <h1 className="font-black text-3xl md:text-4xl leading-tight mb-3">
                {t(`data.songs.${id}.title`)}
              </h1>
              <p className="text-white/90 text-lg max-w-xl">
                {t(`data.songs.${id}.description`)}
              </p>
              <div className="flex items-center gap-2 mt-4 text-white/80 text-sm">
                <span>
                  {DECORATIVE.note} {SONG_TIKTOK[id]} {t("song.tiktokViews")}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-black px-6 py-3 rounded-full transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" /> {t("common.watchYoutube")}
            </a>
            <a
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-black px-6 py-3 rounded-full transition-all hover:scale-105"
            >
              <Music2 className="w-4 h-4" /> {t("common.listenSpotify")}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-violet-50 rounded-3xl p-6 border border-violet-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-violet-200 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-violet-700" />
              </div>
              <h3 className="font-black text-violet-900">
                {t("song.educationalGoal")}
              </h3>
            </div>
            <p className="text-violet-700 leading-relaxed">
              {t(`data.songs.${id}.educationalGoal`)}
            </p>
            <div className="mt-3">
              <span className="tag tag-real">{t("common.verified")}</span>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-3xl p-6 border border-yellow-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center">
                <span className="text-xl">{DECORATIVE.game}</span>
              </div>
              <h3 className="font-black text-yellow-900">
                {t("song.activitySuggested")}
              </h3>
            </div>
            <p className="text-yellow-800 leading-relaxed">
              {t(`data.songs.${id}.activity`)}
            </p>
            <div className="mt-3">
              <span className="tag tag-concept">{t("common.concept")}</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-700" />
              </div>
              <h3 className="font-black text-blue-900">
                {t("song.forParents")}
              </h3>
            </div>
            <p className="text-blue-700 leading-relaxed">
              {t(`data.songs.${id}.forParents`)}
            </p>
          </div>

          <div className="bg-green-50 rounded-3xl p-6 border border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center">
                <School className="w-5 h-5 text-green-700" />
              </div>
              <h3 className="font-black text-green-900">
                {t("song.forTeachers")}
              </h3>
            </div>
            <p className="text-green-700 leading-relaxed">
              {t(`data.songs.${id}.forTeachers`)}
            </p>
            <div className="mt-3">
              <span className="tag tag-concept">
                {t("common.futureConcept")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center">
          <p className="text-amber-800 text-sm">{t("song.copyrightNote")}</p>
        </div>

        <div className="mt-16">
          <h3 className="section-title mb-6">{t("song.otherSongs")}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {SONG_IDS.filter((s) => s !== id)
              .slice(0, 3)
              .map((s) => {
                const sc = SONG_COLORS[s];
                return (
                  <Link
                    key={s}
                    to={`/musica/${s}`}
                    className={`card-hover bg-gradient-to-r ${sc.gradient} rounded-2xl p-4 text-white`}
                  >
                    <div className="text-3xl mb-2">{SONG_EMOJIS[s]}</div>
                    <div className="font-bold text-sm leading-tight">
                      {t(`data.songs.${s}.title`)}
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
