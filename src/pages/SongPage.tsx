import { useParams, Link } from "react-router-dom";
import { Play, Music2, ArrowLeft, BookOpen, Heart, School } from "lucide-react";
import { songs } from "../data/brand";

export default function SongPage() {
  const { id } = useParams<{ id: string }>();
  const song = songs.find((s) => s.id === id);

  if (!song) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎵</div>
          <h2 className="section-title mb-4">Música não encontrada</h2>
          <Link to="/" className="btn-primary">
            ← Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className={`bg-gradient-to-r ${song.color} py-20 px-4 text-white`}>
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-32 h-32 rounded-3xl bg-white/20 flex items-center justify-center text-7xl shadow-2xl floating">
              {song.emoji}
            </div>
            <div>
              <div className="bg-white/25 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                {song.theme}
              </div>
              <h1 className="font-black text-3xl md:text-4xl leading-tight mb-3">
                {song.title}
              </h1>
              <p className="text-white/90 text-lg max-w-xl">
                {song.description}
              </p>
              <div className="flex items-center gap-2 mt-4 text-white/80 text-sm">
                <span>📱 {song.tiktokViews} visualizações no TikTok</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={song.youtubeSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-black px-6 py-3 rounded-full transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" /> Assistir no YouTube
            </a>
            <a
              href={song.spotifySearch}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-black px-6 py-3 rounded-full transition-all hover:scale-105"
            >
              <Music2 className="w-4 h-4" /> Ouvir no Spotify
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Educational objective */}
          <div className="bg-violet-50 rounded-3xl p-6 border border-violet-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-violet-200 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-violet-700" />
              </div>
              <h3 className="font-black text-violet-900">Objetivo Educativo</h3>
            </div>
            <p className="text-violet-700 leading-relaxed">
              {song.educationalGoal}
            </p>
            <div className="mt-3">
              <span className="tag tag-real">✓ Conteúdo verificado</span>
            </div>
          </div>

          {/* Activity suggestion */}
          <div className="bg-yellow-50 rounded-3xl p-6 border border-yellow-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center">
                <span className="text-xl">🎮</span>
              </div>
              <h3 className="font-black text-yellow-900">Atividade Sugerida</h3>
            </div>
            <p className="text-yellow-800 leading-relaxed">{song.activity}</p>
            <div className="mt-3">
              <span className="tag tag-concept">💡 Conceito</span>
            </div>
          </div>

          {/* For parents */}
          <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-700" />
              </div>
              <h3 className="font-black text-blue-900">Para os Pais</h3>
            </div>
            <p className="text-blue-700 leading-relaxed">{song.forParents}</p>
          </div>

          {/* For teachers */}
          <div className="bg-green-50 rounded-3xl p-6 border border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center">
                <School className="w-5 h-5 text-green-700" />
              </div>
              <h3 className="font-black text-green-900">Para os Professores</h3>
            </div>
            <p className="text-green-700 leading-relaxed">{song.forTeachers}</p>
            <div className="mt-3">
              <span className="tag tag-concept">💡 Proposta futura</span>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center">
          <p className="text-amber-800 text-sm">
            <strong>ℹ️ Nota:</strong> As letras completas das músicas não são
            reproduzidas neste site por respeito aos direitos autorais. Acesse o
            YouTube ou Spotify para ouvi-las na íntegra.
          </p>
        </div>

        {/* Other songs */}
        <div className="mt-16">
          <h3 className="section-title mb-6">Outras músicas</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {songs
              .filter((s) => s.id !== song.id)
              .slice(0, 3)
              .map((s) => (
                <Link
                  key={s.id}
                  to={`/musica/${s.id}`}
                  className={`card-hover bg-gradient-to-r ${s.color} rounded-2xl p-4 text-white`}
                >
                  <div className="text-3xl mb-2">{s.emoji}</div>
                  <div className="font-bold text-sm leading-tight">
                    {s.title}
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
