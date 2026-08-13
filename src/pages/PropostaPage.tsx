import { Link } from "react-router-dom";
import { whyWebsite } from "../data/brand";

const digitalPresence = [
  {
    platform: "YouTube",
    icon: "▶",
    color: "bg-red-600",
    handle: "@clubedopititico",
    url: "https://youtube.com/@clubedopititico",
    type: "Canal de vídeos",
    content:
      "Músicas interativas, vídeos educativos, conteúdo de Libras para bebês",
    audience: "Canal ativo · presença confirmada",
    highlight: "Canal principal com vídeos completos",
  },
  {
    platform: "TikTok",
    icon: "♪",
    color: "bg-black",
    handle: "@clubedopititico",
    url: "https://www.tiktok.com/@clubedopititico",
    type: "Short-form video",
    content: "Clipes curtos de músicas, trechos de vídeos, conteúdo viral",
    audience: "41,2K seguidores · 98K curtidas",
    highlight: "Vídeo com 1,9 milhão de visualizações",
  },
  {
    platform: "Instagram",
    icon: "📷",
    color: "bg-gradient-to-br from-pink-500 to-violet-600",
    handle: "@clubedopititico",
    url: "https://www.instagram.com/clubedopititico/",
    type: "Fotos e Reels",
    content: "Bastidores, lançamentos, interação com pais",
    audience: "Perfil ativo · dados não identificados publicamente",
    highlight: "Ponto de contato direto com a comunidade",
  },
  {
    platform: "Spotify",
    icon: "🎵",
    color: "bg-green-600",
    handle: "Clube do Pititico",
    url: "https://open.spotify.com/search/Clube%20do%20Pititico",
    type: "Streaming de música",
    content: "Músicas educativas disponíveis para ouvir sem vídeo",
    audience:
      "Presente no Spotify, Deezer, Apple Music, Amazon Music, YouTube Music",
    highlight: "Presença em 5+ plataformas de streaming",
  },
];

const opportunityMap = [
  {
    category: "Hoje (Redes Sociais)",
    items: ["YouTube", "TikTok", "Instagram", "Spotify"],
    color: "bg-gray-100 border-gray-300 text-gray-700",
    icon: "📱",
  },
  {
    category: "Com o Site Próprio",
    items: [
      "Músicas organizadas por tema e idade",
      "Atividades interativas",
      "Área para pais",
      "Plataforma para professores",
      "Agenda de eventos",
      "Área de parcerias",
      "SEO e descoberta orgânica",
      "Comunidade própria",
    ],
    color: "bg-violet-100 border-violet-300 text-violet-800",
    icon: "🏠",
  },
];

export default function PropostaPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-700 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-30 floating">
            💡
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-30 floating"
            style={{ animationDelay: "1s" }}
          >
            🚀
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-30 floating"
            style={{ animationDelay: "0.8s" }}
          >
            💎
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-30 floating"
            style={{ animationDelay: "1.5s" }}
          >
            🏠
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-block bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm font-bold px-4 py-1 rounded-full mb-6">
            💡 Argumento comercial desta POC
          </div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            Por que ter uma casa própria?
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Vocês já construíram a audiência. Agora podem construir a casa
            oficial dessa audiência.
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
        {/* Digital presence map */}
        <div className="mb-16">
          <h2 className="section-title mb-3">Presença digital atual</h2>
          <p className="text-gray-500 mb-8 max-w-xl">
            O Clube do Pititico está em múltiplas plataformas — todas
            controladas por terceiros.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {digitalPresence.map((p) => (
              <a
                key={p.platform}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group"
              >
                <div
                  className={`${p.color} p-4 flex items-center gap-3 text-white`}
                >
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                    {p.icon}
                  </div>
                  <div>
                    <div className="font-black text-lg">{p.platform}</div>
                    <div className="text-white/70 text-sm">{p.handle}</div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    {p.type}
                  </div>
                  <div className="text-sm text-gray-700 mb-2">{p.content}</div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>👥</span> {p.audience}
                  </div>
                  <div className="mt-2 text-xs text-violet-600 font-semibold">
                    ⭐ {p.highlight}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Today vs With a site */}
        <div className="mb-16">
          <h2 className="section-title mb-8 text-center">
            O ecossistema que poderia existir
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {opportunityMap.map((col) => (
              <div
                key={col.category}
                className={`rounded-3xl p-6 border-2 ${col.color}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{col.icon}</span>
                  <h3 className="font-black text-xl">{col.category}</h3>
                </div>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-semibold text-sm"
                    >
                      <span>→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 5 reasons */}
        <div className="mb-16">
          <h2 className="section-title mb-3">
            5 razões para ter um site próprio
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl">
            Não é sobre ter mais um lugar na internet. É sobre ter um espaço que
            pertence ao Clube do Pititico.
          </p>
          <div className="space-y-6">
            {whyWebsite.map((reason, i) => (
              <div
                key={reason.number}
                className="flex gap-5 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 card-hover"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-black text-xl">
                      {reason.number}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{reason.icon}</span>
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

        {/* What this POC demonstrates */}
        <div className="mb-16 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-3xl p-8 border border-yellow-200">
          <div className="flex items-start gap-4 mb-5">
            <span className="text-4xl">🔎</span>
            <div>
              <h3 className="font-black text-xl text-amber-900 mb-1">
                O que esta POC demonstra
              </h3>
              <div className="tag tag-concept">💡 Proof of Concept</div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            {[
              "Pesquisa e análise da presença digital atual do Clube do Pititico",
              "Estrutura de site que organiza músicas, atividades e plataformas em um só lugar",
              "Área educativa com jornada música → atividade → aprendizado",
              "Seção para pais, com recomendações por faixa etária",
              "Área para professores com sugestões pedagógicas",
              "Página de parcerias com proposta de valor comercial",
              "Design visual baseado na identidade real da marca",
              "Totalmente responsivo e navegável",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="text-green-500 font-bold mt-0.5">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Research summary */}
        <div className="mb-16 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <h3 className="font-black text-xl text-gray-900 mb-5">
            Resumo da pesquisa
          </h3>
          <div className="space-y-4 text-sm text-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <div>
                <strong className="text-gray-800">Nome da marca:</strong> Clube
                do Pititico
              </div>
              <div>
                <strong className="text-gray-800">Apresentadora:</strong> Tia
                Bella
              </div>
              <div>
                <strong className="text-gray-800">Foco:</strong> Desenvolvimento
                da fala em bebês e crianças
              </div>
              <div>
                <strong className="text-gray-800">Faixa etária:</strong> 0 a 5
                anos
              </div>
              <div>
                <strong className="text-gray-800">Diferencial:</strong> Libras
                para bebês + músicas originais
              </div>
              <div>
                <strong className="text-gray-800">Cores identificadas:</strong>{" "}
                Azul e Roxo/Violeta
              </div>
              <div>
                <strong className="text-gray-800">TikTok:</strong>{" "}
                @clubedopititico · 41,2K seguidores
              </div>
              <div>
                <strong className="text-gray-800">YouTube:</strong>{" "}
                @clubedopititico · canal ativo
              </div>
              <div>
                <strong className="text-gray-800">Instagram:</strong>{" "}
                @clubedopititico · ativo
              </div>
              <div>
                <strong className="text-gray-800">Streaming:</strong> Spotify,
                Deezer, Apple Music, Amazon Music, YouTube Music
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <strong className="text-gray-800">
                Músicas identificadas publicamente:
              </strong>
              <div className="flex flex-wrap gap-2 mt-2">
                {[
                  "O Jacaré foi Passear lá na Lagoa",
                  "Meu Pintinho Amarelinho",
                  "O Pititico tem um Sítio IA-IA-O",
                  "A Roda do Ônibus Roda Roda",
                  "Se Você Está Contente",
                  "Mamãe e Papai",
                  "Sinais para Bebês (Libras)",
                  "Alfabeto",
                ].map((s) => (
                  <span
                    key={s}
                    className="bg-violet-100 text-violet-800 text-xs font-semibold px-2 py-1 rounded-full"
                  >
                    🎵 {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-gradient-to-br from-violet-700 to-blue-700 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4 text-center">🚀</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4 text-center">
            Próximos passos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              {
                phase: "Fase 1",
                title: "Validação do conceito",
                desc: "Apresentação desta POC, coleta de feedback e alinhamento da visão estratégica.",
              },
              {
                phase: "Fase 2",
                title: "Design e identidade",
                desc: "Desenvolvimento da identidade visual completa para o site, com todos os personagens e elementos.",
              },
              {
                phase: "Fase 3",
                title: "Desenvolvimento",
                desc: "Construção do site real com CMS, integração com YouTube/Spotify API, área educativa.",
              },
              {
                phase: "Fase 4",
                title: "Lançamento e crescimento",
                desc: "SEO, campanha de lançamento, material de imprensa e estratégia de crescimento.",
              },
            ].map((step) => (
              <div
                key={step.phase}
                className="bg-white/15 rounded-2xl p-4 backdrop-blur-sm"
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
              💬 Vamos conversar?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
