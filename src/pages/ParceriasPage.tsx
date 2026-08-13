import { Mail } from "lucide-react";

const partnershipFormats = [
  {
    icon: "🎪",
    title: "Eventos e Shows",
    description:
      "Apresentações ao vivo com a Tia Bella e o personagem Pititico. Ideal para festas infantis, eventos culturais, shoppings e parques.",
    tags: ["Apresentações ao vivo", "Personagem", "Música interativa"],
    color: "bg-yellow-50 border-yellow-200",
    textColor: "text-yellow-800",
  },
  {
    icon: "🏫",
    title: "Escolas e Creches",
    description:
      "Programas educativos, visitas, materiais pedagógicos e licenciamento de conteúdo para uso em salas de aula.",
    tags: ["Educação Infantil", "Materiais pedagógicos", "Licenciamento"],
    color: "bg-green-50 border-green-200",
    textColor: "text-green-800",
  },
  {
    icon: "🏷️",
    title: "Marcas e Produtos",
    description:
      "Co-branding, produtos licenciados, ativações de marca e integração de conteúdo com marcas de produtos infantis.",
    tags: ["Co-branding", "Licenciamento", "Produtos"],
    color: "bg-blue-50 border-blue-200",
    textColor: "text-blue-800",
  },
  {
    icon: "📱",
    title: "Mídia e Conteúdo",
    description:
      "Menção em conteúdo digital, integração em plataformas, publicidade nos canais e participações especiais.",
    tags: ["Publicidade digital", "Conteúdo patrocinado", "Plataformas"],
    color: "bg-violet-50 border-violet-200",
    textColor: "text-violet-800",
  },
  {
    icon: "📺",
    title: "TV e Streaming",
    description:
      "Desenvolvimento de formatos audiovisuais para plataformas de streaming infantil, TV paga e serviços educativos.",
    tags: ["Streaming", "Produção audiovisual", "Licenciamento"],
    color: "bg-pink-50 border-pink-200",
    textColor: "text-pink-800",
  },
  {
    icon: "📚",
    title: "Livros e Editorial",
    description:
      "Desenvolvimento de livros infantis baseados nos personagens e músicas, álbuns ilustrados e materiais impressos.",
    tags: ["Livros infantis", "Editorial", "Personagens"],
    color: "bg-orange-50 border-orange-200",
    textColor: "text-orange-800",
  },
];

const brandMetrics = [
  { label: "TikTok", value: "41,2K", subLabel: "seguidores", icon: "♪" },
  { label: "TikTok Views", value: "98K+", subLabel: "curtidas", icon: "❤️" },
  { label: "Viral", value: "1,9M", subLabel: "views em um vídeo", icon: "🚀" },
  { label: "Plataformas", value: "5+", subLabel: "de streaming", icon: "🎵" },
];

export default function ParceriasPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            🤝
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            💼
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            ⭐
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-40 floating"
            style={{ animationDelay: "1.5s" }}
          >
            🎯
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">🤝</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">Parcerias</h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-2">
            Uma audiência real, um conteúdo de valor e uma marca que cresce
          </p>
          <p className="text-white/70 max-w-lg mx-auto">
            O Clube do Pititico atinge bebês, crianças e — mais importante — os
            pais e responsáveis que tomam as decisões de compra da família.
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
        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {brandMetrics.map((m) => (
            <div
              key={m.label}
              className="card-hover bg-white rounded-3xl p-5 text-center shadow-sm border border-gray-100"
            >
              <div className="text-3xl mb-2">{m.icon}</div>
              <div className="font-black text-2xl text-violet-800">
                {m.value}
              </div>
              <div className="font-bold text-gray-600 text-xs">{m.label}</div>
              <div className="text-gray-400 text-xs">{m.subLabel}</div>
            </div>
          ))}
        </div>

        {/* Brand pitch */}
        <div className="bg-gradient-to-r from-violet-50 to-blue-50 rounded-3xl p-8 border border-violet-200 mb-16">
          <div className="max-w-3xl">
            <h2 className="font-black text-2xl text-violet-900 mb-4">
              Por que o Clube do Pititico?
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong className="text-violet-800">
                  Uma marca de confiança.
                </strong>{" "}
                O Clube do Pititico existe para ajudar pais a estimular o
                desenvolvimento dos filhos. Isso cria uma relação de alto valor
                afetivo com a audiência.
              </p>
              <p>
                <strong className="text-violet-800">
                  Audiência qualificada.
                </strong>{" "}
                Pais de bebês e crianças pequenas são consumidores ativos,
                sempre buscando produtos e serviços para seus filhos.
              </p>
              <p>
                <strong className="text-violet-800">
                  Conteúdo original e verificado.
                </strong>{" "}
                Músicas originais, conteúdo em Libras, base educativa — um
                diferencial que posiciona a marca além do entretenimento.
              </p>
              <p>
                <strong className="text-violet-800">
                  Presença multiplataforma.
                </strong>{" "}
                YouTube, TikTok, Instagram, Spotify, Deezer, Apple Music e
                Amazon Music — a marca já está onde o público está.
              </p>
            </div>
          </div>
        </div>

        {/* Partnership formats */}
        <div className="mb-16">
          <h2 className="section-title mb-3">Formatos de parceria</h2>
          <p className="text-gray-500 mb-8">
            Encontre o formato ideal para o seu projeto ou marca
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {partnershipFormats.map((format) => (
              <div
                key={format.title}
                className={`card-hover rounded-3xl p-6 border ${format.color}`}
              >
                <div className="text-4xl mb-3">{format.icon}</div>
                <h3 className={`font-black text-lg mb-2 ${format.textColor}`}>
                  {format.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {format.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {format.tags.map((tag) => (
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

        {/* Media kit teaser */}
        <div className="bg-gray-900 rounded-3xl p-8 mb-16 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-5xl">📊</div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-black text-xl">Mídia Kit</h3>
                <span className="tag tag-concept">💡 Proposta futura</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Um mídia kit completo do Clube do Pititico incluiria: métricas
                de audiência em todas as plataformas, perfil demográfico,
                formatos de publicidade disponíveis, cases de parcerias
                anteriores e condições comerciais.
              </p>
            </div>
            <div className="flex-shrink-0">
              <button className="flex items-center gap-2 bg-white text-gray-900 font-black px-5 py-2.5 rounded-full text-sm cursor-not-allowed opacity-70">
                📥 Solicitar Mídia Kit
              </button>
              <p className="text-gray-500 text-xs text-center mt-1">Em breve</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-violet-600 to-pink-600 rounded-3xl p-10 text-white text-center">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="font-black text-3xl mb-4">
            Fale com o Clube do Pititico
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-8 text-lg">
            Tem uma ideia de parceria? Quer levar o Pititico para o seu evento,
            escola ou marca?
          </p>

          <div className="bg-white/15 rounded-2xl p-6 max-w-md mx-auto mb-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-left">
              <Mail className="w-5 h-5 text-yellow-300 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm mb-0.5">
                  Contato comercial
                </div>
                <div className="text-white/70 text-sm italic">
                  [Email oficial — consulte os perfis oficiais nas redes
                  sociais]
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
            Nota: este é um website conceitual (POC). Para contato real, acesse
            os perfis oficiais do Clube do Pititico nas redes sociais.
          </p>
        </div>
      </div>
    </div>
  );
}
