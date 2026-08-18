import { Link } from "react-router-dom";
import { Play, Music2, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SONGS_EMOJI, FEATURE_ICONS, DECORATIVE } from "../constants/emojis";

const SONG_IDS = [
  "jacare",
  "pintinho",
  "sitio",
  "onibus",
  "contente",
  "mamae-papai",
];
const SONG_EMOJIS = SONGS_EMOJI;
const SONG_COLORS: Record<string, { gradient: string; accent: string }> = {
  jacare: {
    gradient: "from-emerald-400 to-green-500",
    accent: "bg-emerald-50 border-emerald-200",
  },
  pintinho: {
    gradient: "from-yellow-300 to-amber-400",
    accent: "bg-yellow-50 border-yellow-200",
  },
  sitio: {
    gradient: "from-sky-400 to-blue-500",
    accent: "bg-sky-50 border-sky-200",
  },
  onibus: {
    gradient: "from-orange-400 to-amber-500",
    accent: "bg-orange-50 border-orange-200",
  },
  contente: {
    gradient: "from-pink-400 to-rose-500",
    accent: "bg-pink-50 border-pink-200",
  },
  "mamae-papai": {
    gradient: "from-violet-400 to-purple-500",
    accent: "bg-violet-50 border-violet-200",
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
const SKILLS = [
  {
    icon: "\uD83D\uDDE3\uFE0F",
    color: "bg-blue-100 text-blue-700",
    labelKey: "Linguagem e Fala",
  },
  {
    icon: "\uD83C\uDFA8",
    color: "bg-pink-100 text-pink-700",
    labelKey: "Arte e Express\u00e3o",
  },
  {
    icon: "\uD83E\uDDE0",
    color: "bg-violet-100 text-violet-700",
    labelKey: "Cogni\u00e7\u00e3o",
  },
  {
    icon: "\uD83E\uDD1F",
    color: "bg-emerald-100 text-emerald-700",
    labelKey: "Inclus\u00e3o e Libras",
  },
  {
    icon: "\uD83C\uDFB5",
    color: "bg-amber-100 text-amber-700",
    labelKey: "M\u00fasica e Ritmo",
  },
  {
    icon: "\u2764\uFE0F",
    color: "bg-rose-100 text-rose-700",
    labelKey: "V\u00ednculo Afetivo",
  },
];
const TESTIMONIALS = [
  {
    text: "As m\u00fasicas do Pititico ajudaram meu filho a falar as primeiras palavras. A Tia Bella \u00e9 incr\u00edvel!",
    author: "Camila R., m\u00e3e de 2 anos",
  },
  {
    text: "Usamos no m\u00e1ximo todo dia. As letras s\u00e3o educativas e minha filha adora cantar junto!",
    author: "Pedro M., pai de 3 anos",
  },
  {
    text: "Minha turma ama a m\u00fasica do Jacar\u00e9. Us\u00e9i na roda de conversa e foi um sucesso.",
    author: "Professora Ana, Ed. Infantil",
  },
];
const AGES = [
  {
    label: "0\u201312 meses",
    icon: "\uD83D\uDC76",
    color: "bg-blue-400",
    songs: ["Sinais para Beb\u00eas", "Libras para beb\u00eas"],
  },
  {
    label: "1\u20133 anos",
    icon: "\uD83E\uDDD2",
    color: "bg-violet-400",
    songs: [
      "O Jacar\u00e9 foi Passear",
      "Meu Pintinho Amarelinho",
      "Mam\u00e3e e Papai",
    ],
  },
  {
    label: "3\u20135 anos",
    icon: "\uD83D\uDC66",
    color: "bg-amber-400",
    songs: [
      "Se Voc\u00ea Est\u00e1 Contente",
      "A Roda do \u00d4nibus",
      "O Pititico tem um S\u00edtio",
    ],
  },
];
const SPOTIFY_URL = "https://open.spotify.com/search/Clube%20do%20Pititico";
const YOUTUBE_URL = "https://youtube.com/@clubedopititico";

/* ───────────────────────────────────────────── Hero */
function RainbowTitle() {
  const letters = "PITITICO".split("");
  const colors = [
    "#E8344A",
    "#F5812A",
    "#F5C428",
    "#6BC940",
    "#3BBFDC",
    "#6B35C0",
    "#F76C9E",
    "#E8344A",
  ];
  return (
    <span
      className="font-fredoka font-bold"
      style={{ fontSize: "clamp(2.8rem,9vw,5.5rem)", lineHeight: 1 }}
    >
      {"CLUBE DO ".split("").map((ch, i) => (
        <span key={i} style={{ color: "#6B35C0" }}>
          {ch}
        </span>
      ))}
      {letters.map((ch, i) => (
        <span key={i} style={{ color: colors[i % colors.length] }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function CloudShape({ className }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 200 100"
        className="w-full h-full"
        fill="white"
        opacity="0.9"
      >
        <ellipse cx="100" cy="70" rx="90" ry="35" />
        <ellipse cx="70" cy="50" rx="50" ry="40" />
        <ellipse cx="130" cy="55" rx="45" ry="38" />
        <ellipse cx="100" cy="45" rx="35" ry="32" />
      </svg>
    </div>
  );
}

function HeroSection() {
  const { t } = useTranslation();
  return (
    <section
      className="relative overflow-hidden pt-20 pb-0"
      style={{
        background:
          "linear-gradient(180deg, #B8DEF5 0%, #C8E8F8 60%, #D8F0FF 100%)",
      }}
    >
      {/* clouds */}
      <CloudShape className="w-48 h-24 top-12 left-2 opacity-90" />
      <CloudShape className="w-36 h-20 top-16 right-8 opacity-80" />
      <CloudShape className="w-28 h-16 top-8 left-1/3 opacity-70" />
      <CloudShape className="w-32 h-18 top-24 right-1/4 opacity-60" />

      {/* rainbow arc */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl pointer-events-none"
        style={{ height: 220 }}
      >
        <svg
          viewBox="0 0 800 220"
          className="w-full h-full"
          preserveAspectRatio="xMidYMax meet"
        >
          {[
            { color: "#E8344A", r: 380 },
            { color: "#F5812A", r: 355 },
            { color: "#F5C428", r: 330 },
            { color: "#6BC940", r: 305 },
            { color: "#3BBFDC", r: 280 },
            { color: "#4090E8", r: 255 },
            { color: "#6B35C0", r: 230 },
          ].map((band) => (
            <path
              key={band.color}
              d={`M ${400 - band.r},220 A ${band.r},${band.r} 0 0 1 ${400 + band.r},220`}
              fill="none"
              stroke={band.color}
              strokeWidth="22"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center pb-48">
        {/* badge */}
        <div
          className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-5 py-2 font-fredoka font-semibold text-base mb-6 shadow-sm"
          style={{ color: "#6B35C0" }}
        >
          {DECORATIVE.note} {t("home.channelBadge")}
        </div>

        {/* rainbow title */}
        <div className="mb-4 leading-none">
          <RainbowTitle />
        </div>

        <p
          className="text-lg md:text-xl font-semibold max-w-lg mx-auto mb-8 leading-snug"
          style={{ color: "#4A1D96" }}
        >
          {t("home.heroDescription")}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-violet"
          >
            <Play className="w-5 h-5 fill-white" /> {t("home.watchYoutube")}
          </a>
          <Link to="/aprender" className="btn-sun">
            {DECORATIVE.game} {t("home.learnPlaying")}
          </Link>
        </div>

        {/* stats */}
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { v: "41,2K", l: t("home.statTiktokFollowers") },
            { v: "1,9M+", l: t("home.statTiktokViews") },
            { v: "5+", l: t("home.statPlatforms") },
            { v: "0\u20135 anos", l: t("home.statAge") },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-white/80 backdrop-blur-sm rounded-2xl px-5 py-2.5 shadow-sm"
            >
              <div
                className="font-fredoka font-bold text-2xl"
                style={{ color: "#6B35C0" }}
              >
                {s.v}
              </div>
              <div
                className="text-xs font-semibold"
                style={{ color: "#7B5EA7" }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* sky-to-white wave */}
      <div className="relative" style={{ height: 60 }}>
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          fill="#F5F9FF"
        >
          <path d="M0,30 C480,70 960,-10 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────── Age tabs */
function AgeSection() {
  return (
    <section className="py-16 px-4" style={{ background: "#F5F9FF" }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="section-title mb-2">Conteúdo por faixa etária</h2>
        <p className="text-slate-500 mb-10">
          Encontre as músicas certas para o momento do seu filho
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {AGES.map((age) => (
            <Link
              key={age.label}
              to="/para-pais"
              className="card-lift p-6 bg-white border-2 border-slate-100 text-center hover:border-amber-200"
            >
              <div
                className={`w-16 h-16 ${age.color} rounded-full flex items-center justify-center text-3xl mx-auto mb-3 shadow-md`}
              >
                {age.icon}
              </div>
              <div className="font-fredoka font-semibold text-xl text-violet-800 mb-3">
                {age.label}
              </div>
              <div className="space-y-1">
                {age.songs.map((s) => (
                  <div
                    key={s}
                    className="text-sm text-slate-500 bg-slate-50 rounded-full px-3 py-1"
                  >
                    {DECORATIVE.note} {s}
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── Featured songs */
function SongsSection() {
  const { t } = useTranslation();
  return (
    <section className="py-20 px-4" style={{ background: "#EEF5FF" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-100 text-amber-700 font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            {DECORATIVE.note} Músicas reais · plataformas verificadas
          </span>
          <h2 className="section-title">{t("home.songsTitle")}</h2>
          <p className="text-slate-500 mt-2 max-w-lg mx-auto">
            {t("home.songsSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SONG_IDS.map((id) => {
            const c = SONG_COLORS[id];
            return (
              <div
                key={id}
                className={`card-lift bg-white border ${c.accent} overflow-hidden`}
              >
                <div
                  className={`bg-gradient-to-r ${c.gradient} p-6 text-white relative`}
                >
                  <div className="text-5xl mb-2 float">{SONG_EMOJIS[id]}</div>
                  <h3 className="font-fredoka font-semibold text-lg leading-tight">
                    {t(`data.songs.${id}.title`)}
                  </h3>
                  <span className="absolute top-4 right-4 bg-white/25 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {SONG_TIKTOK[id]} views
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {t(`data.songs.${id}.description`)}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <Play className="w-3 h-3 fill-white" /> YouTube
                    </a>
                    <a
                      href={SPOTIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-emerald-600 transition-colors"
                    >
                      <Music2 className="w-3 h-3" /> Spotify
                    </a>
                    <Link
                      to={`/musica/${id}`}
                      className="flex items-center gap-1 bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-violet-200 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />{" "}
                      {t("common.learnMore")}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── Skills / Building */
function SkillsSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Desenvolvendo habilidades pelo brincar
          </h2>
          <p className="text-slate-500 mt-2 max-w-lg mx-auto">
            Cada música e atividade do Pititico foi criada para estimular um
            aspecto do desenvolvimento infantil
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {SKILLS.map((s) => (
            <div key={s.labelKey} className="skill-pill">
              <div
                className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center text-2xl flex-shrink-0`}
              >
                {s.icon}
              </div>
              <span className="font-fredoka font-semibold text-slate-700 text-sm leading-tight">
                {s.labelKey}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────── Testimonials */
function TestimonialsSection() {
  return (
    <section className="py-20 px-4" style={{ background: "#EDE9FE" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Amado por famílias como a sua</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((tm) => (
            <div key={tm.author} className="testimonial">
              <div className="flex gap-1 mb-3">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-amber-400 text-lg">
                    {s}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed text-sm mb-4 italic">
                "{tm.text}"
              </p>
              <div className="font-fredoka font-semibold text-violet-700 text-sm">
                {tm.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────── Platforms */
function PlatformsSection() {
  const { t } = useTranslation();
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="section-title mb-2">{t("home.platformsTitle")}</h2>
        <p className="text-slate-500 mb-10">{t("home.platformsSubtitle")}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              name: "YouTube",
              bg: "bg-red-500 hover:bg-red-600",
              icon: "▶",
              url: YOUTUBE_URL,
              note: t("home.platformYoutubeNote"),
            },
            {
              name: "TikTok",
              bg: "bg-slate-900 hover:bg-black",
              icon: "♪",
              url: "https://www.tiktok.com/@clubedopititico",
              note: t("home.platformTiktokNote"),
            },
            {
              name: "Instagram",
              bg: "bg-gradient-to-br from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600",
              icon: "\uD83D\uDCF7",
              url: "https://www.instagram.com/clubedopititico/",
              note: t("home.platformInstagramNote"),
            },
            {
              name: "Spotify",
              bg: "bg-emerald-500 hover:bg-emerald-600",
              icon: DECORATIVE.note,
              url: SPOTIFY_URL,
              note: t("home.platformSpotifyNote"),
            },
          ].map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`card-lift ${p.bg} text-white rounded-3xl p-6 text-center transition-colors`}
            >
              <div className="text-3xl mb-2">{p.icon}</div>
              <div className="font-fredoka font-semibold text-lg">{p.name}</div>
              <div className="text-xs opacity-80 mt-1">{p.note}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Parents / Teachers CTA */
function ForFamiliesSection() {
  const { t } = useTranslation();
  return (
    <section
      className="py-20 px-4 text-white relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #6B35C0 0%, #4A1D96 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-violet-400/30 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-pink-400/20 blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="text-5xl mb-4">{DECORATIVE.family}</div>
        <h2 className="font-fredoka font-bold text-3xl md:text-4xl mb-4">
          {t("home.parentsTitle")}
        </h2>
        <p className="text-violet-200 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          {t("home.parentsDescription")}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/para-pais" className="btn-sun">
            {t("home.parentsArea")}
          </Link>
          <Link to="/para-professores" className="btn-white">
            {t("home.teachersArea")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <AgeSection />
      <SongsSection />
      <SkillsSection />
      <TestimonialsSection />
      <PlatformsSection />
      <ForFamiliesSection />
    </div>
  );
}
