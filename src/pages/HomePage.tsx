import { Link } from "react-router-dom";
import { Play, Music2, ExternalLink } from "lucide-react";
import { songs, features, brandInfo } from "../data/brand";

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-violet-600 via-blue-600 to-indigo-700">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-yellow-300/20 blur-3xl floating" />
        <div
          className="absolute top-1/4 -right-20 w-60 h-60 rounded-full bg-pink-300/20 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-20 left-1/3 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl floating"
          style={{ animationDelay: "2s" }}
        />
        {/* Floating emojis */}
        <div
          className="absolute top-24 left-16 text-4xl opacity-60 floating"
          style={{ animationDelay: "0.5s" }}
        >
          🎵
        </div>
        <div
          className="absolute top-32 right-20 text-3xl opacity-60 floating"
          style={{ animationDelay: "1.5s" }}
        >
          ⭐
        </div>
        <div
          className="absolute bottom-32 left-20 text-4xl opacity-60 floating"
          style={{ animationDelay: "1s" }}
        >
          🎨
        </div>
        <div
          className="absolute bottom-40 right-16 text-3xl opacity-60 floating"
          style={{ animationDelay: "2s" }}
        >
          🎶
        </div>
        <div
          className="absolute top-1/2 left-8 text-2xl opacity-40 floating"
          style={{ animationDelay: "0.8s" }}
        >
          ✨
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white pt-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold mb-6">
          <span>🎵</span>
          <span>Canal oficial · YouTube · TikTok · Spotify</span>
        </div>

        {/* Main title */}
        <h1 className="font-black text-5xl md:text-7xl mb-4 leading-none tracking-tight drop-shadow-lg">
          Clube do
          <span className="block text-yellow-300">Pititico</span>
        </h1>
        <p className="text-xl md:text-2xl font-semibold mb-3 text-blue-100">
          com a Tia Bella 💜
        </p>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Ajudando Pititicos no desenvolvimento da fala com atividades e músicas
          interativas
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://youtube.com/@clubedopititico"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-black px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-2xl"
          >
            <Play className="w-5 h-5 fill-white" /> Assistir no YouTube
          </a>
          <Link
            to="/aprender"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/50 text-white font-black px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
          >
            <span>🎮</span> Aprender Brincando
          </Link>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap justify-center gap-6 text-center">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-6 py-3">
            <div className="font-black text-2xl">41,2K</div>
            <div className="text-sm text-blue-200">Seguidores TikTok</div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-6 py-3">
            <div className="font-black text-2xl">1,9M+</div>
            <div className="text-sm text-blue-200">Views no TikTok</div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-6 py-3">
            <div className="font-black text-2xl">5+</div>
            <div className="text-sm text-blue-200">
              Plataformas de streaming
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-6 py-3">
            <div className="font-black text-2xl">0–5</div>
            <div className="text-sm text-blue-200">Anos de idade</div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,64L60,58.7C120,53,240,43,360,42.7C480,43,600,53,720,58.7C840,64,960,64,1080,58.7C1200,53,1320,43,1380,37.3L1440,32L1440,80L0,80Z"
            fill="#FAFBFF"
          />
        </svg>
      </div>
    </section>
  );
}

function SongsSection() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-block bg-blue-100 text-blue-700 font-bold px-4 py-1 rounded-full text-sm mb-3">
          🎵 Músicas Reais · Verificadas nas Plataformas Oficiais
        </div>
        <h2 className="section-title">Músicas em Destaque</h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Cada música foi criada para estimular o desenvolvimento da fala e o
          aprendizado de forma divertida
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {songs.map((song) => (
          <div
            key={song.id}
            className={`card-hover rounded-3xl overflow-hidden shadow-md border border-gray-100 ${song.bgColor}`}
          >
            {/* Card header */}
            <div className={`bg-gradient-to-r ${song.color} p-6 text-white`}>
              <div className="text-5xl mb-3">{song.emoji}</div>
              <h3 className="font-black text-lg leading-tight">{song.title}</h3>
              <div className="mt-2 flex items-center gap-2">
                <span className="bg-white/25 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  📱 {song.tiktokViews} views
                </span>
              </div>
            </div>

            {/* Card body */}
            <div className="p-5">
              <div
                className={`text-xs font-bold uppercase tracking-wider mb-2 ${song.textColor}`}
              >
                {song.theme}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {song.description}
              </p>

              <div className="flex gap-2 flex-wrap">
                <a
                  href={song.youtubeSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-500 transition-colors"
                >
                  <Play className="w-3 h-3 fill-white" /> YouTube
                </a>
                <a
                  href={song.spotifySearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-green-500 transition-colors"
                >
                  <Music2 className="w-3 h-3" /> Spotify
                </a>
                <Link
                  to={`/musica/${song.id}`}
                  className="flex items-center gap-1 bg-violet-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-violet-500 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" /> Ver mais
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-violet-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-violet-100 text-violet-700 font-bold px-4 py-1 rounded-full text-sm mb-3">
            🌟 O universo do Pititico
          </div>
          <h2 className="section-title">Conheça o Universo do Pititico</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Um projeto pensado do começo ao fim para o desenvolvimento infantil
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-violet-100"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-black text-lg text-violet-900 mb-2">
                {f.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformsSection() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="section-title">O Clube está em todo lugar</h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Encontre o Pititico nas suas plataformas favoritas
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            name: "YouTube",
            color: "bg-red-600 hover:bg-red-500",
            emoji: "▶",
            url: "https://youtube.com/@clubedopititico",
            note: "Canal principal",
          },
          {
            name: "TikTok",
            color: "bg-black hover:bg-gray-800",
            emoji: "♪",
            url: "https://www.tiktok.com/@clubedopititico",
            note: "41,2K seguidores",
          },
          {
            name: "Instagram",
            color:
              "bg-gradient-to-br from-pink-500 to-violet-600 hover:from-pink-400 hover:to-violet-500",
            emoji: "📷",
            url: "https://www.instagram.com/clubedopititico/",
            note: "Bastidores e novidades",
          },
          {
            name: "Spotify",
            color: "bg-green-600 hover:bg-green-500",
            emoji: "🎵",
            url: "https://open.spotify.com/search/Clube%20do%20Pititico",
            note: "Músicas para ouvir",
          },
        ].map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`card-hover ${platform.color} text-white rounded-3xl p-6 text-center transition-colors`}
          >
            <div className="text-4xl mb-3">{platform.emoji}</div>
            <div className="font-black text-xl">{platform.name}</div>
            <div className="text-sm opacity-80 mt-1">{platform.note}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ParentsPreviewSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-violet-700 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-5xl mb-6">👨‍👩‍👧</div>
        <h2 className="font-black text-3xl md:text-4xl mb-4">
          Para quem acompanha o Pititico
        </h2>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
          O Clube do Pititico não é só para as crianças. É para os pais que
          querem colocar conteúdo de qualidade no dia a dia dos filhos, e para
          os professores que buscam ferramentas educativas com música.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/para-pais"
            className="btn-secondary bg-white text-violet-700 border-white"
          >
            💙 Área dos Pais
          </Link>
          <Link
            to="/para-professores"
            className="btn-secondary bg-white text-violet-700 border-white"
          >
            📚 Para Professores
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
      <SongsSection />
      <FeaturesSection />
      <PlatformsSection />
      <ParentsPreviewSection />
    </div>
  );
}
