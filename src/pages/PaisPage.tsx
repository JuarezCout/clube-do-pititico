import { Link } from "react-router-dom";
import { Play, Music2, Heart, Shield, Star } from "lucide-react";
import { songs } from "../data/brand";

const recommended = songs.slice(0, 3);

const ageGroups = [
  {
    range: "0 – 12 meses",
    icon: "👶",
    color: "bg-blue-50 border-blue-200",
    textColor: "text-blue-800",
    description:
      "Músicas suaves para estimular a audição e o vínculo afetivo. Conteúdo de Libras para comunicação pré-verbal.",
    songs: ["Sinais para Bebês", "Músicas de acalantar"],
  },
  {
    range: "1 – 3 anos",
    icon: "🧒",
    color: "bg-violet-50 border-violet-200",
    textColor: "text-violet-800",
    description:
      "Músicas interativas com gestos, sons de animais e primeiras palavras. Foco em estimular as primeiras falas.",
    songs: ["O Jacaré foi Passear", "Meu Pintinho Amarelinho", "Mamãe e Papai"],
  },
  {
    range: "3 – 5 anos",
    icon: "👦",
    color: "bg-green-50 border-green-200",
    textColor: "text-green-800",
    description:
      "Atividades mais complexas: cores, números, emoções, alfabeto. Músicas que incentivam a fala e a criatividade.",
    songs: [
      "Se Você Está Contente",
      "A Roda do Ônibus",
      "O Pititico tem um Sítio",
    ],
  },
];

export default function PaisPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            💙
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            ⭐
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            🌟
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">👨‍👩‍👧</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            Para quem acompanha o Pititico
          </h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-2">
            O Clube do Pititico é para as crianças — mas você é quem escolhe.
          </p>
          <p className="text-white/70 max-w-lg mx-auto">
            Aqui você encontra tudo que precisa saber para colocar conteúdo de
            qualidade no dia a dia do seu filho.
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
        {/* Trust pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: <Shield className="w-6 h-6 text-blue-600" />,
              title: "Conteúdo seguro",
              desc: "Músicas e atividades pensadas especialmente para bebês e crianças pequenas, sem conteúdo inadequado.",
            },
            {
              icon: <Heart className="w-6 h-6 text-pink-500" />,
              title: "Feito com carinho",
              desc: "A Tia Bella cria cada vídeo e música pensando no desenvolvimento real da criança, com afeto e cuidado.",
            },
            {
              icon: <Star className="w-6 h-6 text-yellow-500" />,
              title: "Base educativa",
              desc: "Todo conteúdo tem um objetivo: estimular a fala, o vocabulário, a cognição e o vínculo familiar.",
            },
          ].map((p) => (
            <div
              key={p.title}
              className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
                {p.icon}
              </div>
              <h3 className="font-black text-lg text-gray-900 mb-2">
                {p.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Recommended songs */}
        <div className="mb-16">
          <h2 className="section-title mb-6">Músicas recomendadas para hoje</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommended.map((song) => (
              <div
                key={song.id}
                className={`card-hover rounded-3xl overflow-hidden shadow-sm border border-gray-100 ${song.bgColor}`}
              >
                <div
                  className={`bg-gradient-to-r ${song.color} p-5 text-white`}
                >
                  <div className="text-4xl mb-2">{song.emoji}</div>
                  <h3 className="font-black text-base leading-tight">
                    {song.title}
                  </h3>
                </div>
                <div className="p-4">
                  <div
                    className={`text-xs font-bold uppercase ${song.textColor} mb-2`}
                  >
                    {song.theme}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {song.forParents}
                  </p>
                  <div className="flex gap-2">
                    <a
                      href={song.youtubeSearch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-500 transition-colors"
                    >
                      <Play className="w-3 h-3 fill-white" /> Ver
                    </a>
                    <a
                      href={song.spotifySearch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-green-500 transition-colors"
                    >
                      <Music2 className="w-3 h-3" /> Ouvir
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content by age */}
        <div className="mb-16">
          <h2 className="section-title mb-6">Conteúdo por faixa etária</h2>
          <div className="space-y-4">
            {ageGroups.map((group) => (
              <div
                key={group.range}
                className={`rounded-3xl p-6 border ${group.color}`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{group.icon}</div>
                  <div className="flex-1">
                    <div
                      className={`font-black text-lg ${group.textColor} mb-1`}
                    >
                      {group.range}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                      {group.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.songs.map((s) => (
                        <span
                          key={s}
                          className="bg-white/80 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full border border-gray-200"
                        >
                          🎵 {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda teaser */}
        <div className="mb-16 bg-gradient-to-r from-violet-100 to-blue-100 rounded-3xl p-8 border border-violet-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">📅</div>
            <h2 className="font-black text-xl text-violet-900">Agenda</h2>
          </div>
          <p className="text-violet-700 mb-4">
            Quer saber quando o Pititico vai se apresentar perto de você?
          </p>
          <div className="bg-white rounded-2xl p-4 border border-violet-200 text-center">
            <div className="text-3xl mb-2">🎪</div>
            <p className="font-bold text-violet-800 mb-1">
              Em breve: agenda de apresentações
            </p>
            <p className="text-violet-600 text-sm">
              Fique de olho nas redes sociais para os próximos eventos
            </p>
            <div className="mt-3">
              <span className="tag tag-concept">💡 Proposta futura</span>
            </div>
          </div>
        </div>

        {/* Follow CTAs */}
        <div className="text-center bg-gradient-to-br from-blue-600 to-violet-700 rounded-3xl p-10 text-white">
          <h3 className="font-black text-2xl mb-4">
            Siga o Pititico e não perca novidades!
          </h3>
          <p className="text-white/80 mb-6">
            Novas músicas, atividades e surpresas sempre chegando.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://youtube.com/@clubedopititico"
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
