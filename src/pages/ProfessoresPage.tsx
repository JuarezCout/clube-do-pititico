import { Link } from "react-router-dom";
import { Play, Download, BookOpen, School } from "lucide-react";
import { songs } from "../data/brand";

const teachingIdeas = [
  {
    subject: "Linguagem e Comunicação",
    icon: "💬",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    accent: "text-blue-600",
    ideas: [
      "Use músicas para expandir o vocabulário de forma natural",
      "Repita palavras novas durante e depois da música",
      "Estimule a criança a completar trechos da música",
      "Trabalhe rimas e aliterações com as músicas do Pititico",
    ],
  },
  {
    subject: "Matemática Inicial",
    icon: "🔢",
    color: "bg-green-50 border-green-200 text-green-800",
    accent: "text-green-600",
    ideas: [
      "Conte os animais que aparecem nas músicas",
      "Organize sequências usando personagens das histórias",
      "Use os ritmos para aprender noção de tempo e sequência",
    ],
  },
  {
    subject: "Arte e Expressão",
    icon: "🎨",
    color: "bg-pink-50 border-pink-200 text-pink-800",
    accent: "text-pink-600",
    ideas: [
      "Desenhe os personagens das músicas após ouvi-las",
      "Use a música para trabalhar expressão corporal e dança",
      "Crie fantoches dos personagens para encenar as músicas",
    ],
  },
  {
    subject: "Ciências e Natureza",
    icon: "🌱",
    color: "bg-emerald-50 border-emerald-200 text-emerald-800",
    accent: "text-emerald-600",
    ideas: [
      "Explore os habitats dos animais das músicas",
      "Converse sobre a vida na fazenda com 'O Pititico tem um Sítio'",
      "Pesquise junto com as crianças sobre os animais cantados",
    ],
  },
  {
    subject: "Emoções e Convivência",
    icon: "💛",
    color: "bg-yellow-50 border-yellow-200 text-yellow-800",
    accent: "text-yellow-600",
    ideas: [
      "Use 'Se Você Está Contente' para iniciar conversas sobre emoções",
      "Crie um termômetro das emoções baseado na música",
      "Role-play de situações usando as músicas como contexto",
    ],
  },
  {
    subject: "Inclusão e Libras",
    icon: "🤟",
    color: "bg-violet-50 border-violet-200 text-violet-800",
    accent: "text-violet-600",
    ideas: [
      "Apresente os sinais de Libras dos vídeos do Pititico",
      "Crie um quadro de sinais básicos para a sala de aula",
      "Incentive toda a turma a aprender sinais — não apenas alunos surdos",
    ],
  },
];

const suggestedSongs = songs.map((s) => ({
  ...s,
  teacherHighlight: s.forTeachers,
}));

export default function ProfessoresPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-16 text-4xl opacity-40 floating">
            📚
          </div>
          <div
            className="absolute top-20 right-20 text-3xl opacity-40 floating"
            style={{ animationDelay: "1s" }}
          >
            ✏️
          </div>
          <div
            className="absolute bottom-12 left-1/4 text-3xl opacity-40 floating"
            style={{ animationDelay: "0.8s" }}
          >
            🎵
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-4xl opacity-40 floating"
            style={{ animationDelay: "1.5s" }}
          >
            ⭐
          </div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-6xl mb-4">🏫</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4">
            Leve o Pititico para a sala de aula
          </h1>
          <p className="text-white/90 text-xl max-w-xl mx-auto mb-3">
            Músicas interativas como ferramenta de apoio educativo
          </p>
          <p className="text-white/70 max-w-lg mx-auto text-sm">
            Esta é uma proposta demonstrativa de como o Clube do Pititico
            poderia evoluir para uma ferramenta pedagógica completa.
          </p>
          <div className="mt-4">
            <span className="tag tag-concept bg-white/20 text-white border-white/30">
              💡 Proposta futura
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
        {/* Value proposition */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: "🎵",
              title: "Músicas com propósito",
              desc: "Cada música foi pensada para trabalhar uma habilidade específica — da fala às emoções.",
            },
            {
              icon: "🤟",
              title: "Inclusão com Libras",
              desc: "O Pititico traz Língua de Sinais de forma natural, incluindo todas as crianças.",
            },
            {
              icon: "👶",
              title: "Base na Educação Infantil",
              desc: "Conteúdo alinhado com o desenvolvimento de crianças de 0 a 5 anos, BNCC inclusa.",
            },
          ].map((p) => (
            <div
              key={p.title}
              className="card-hover bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="text-4xl mb-3">{p.icon}</div>
              <h3 className="font-black text-lg text-gray-900 mb-2">
                {p.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Teaching ideas by subject */}
        <div className="mb-16">
          <h2 className="section-title mb-3">
            Sugestões por área do conhecimento
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl">
            Como usar as músicas do Pititico em diferentes momentos da sua aula
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {teachingIdeas.map((area) => (
              <div
                key={area.subject}
                className={`rounded-3xl p-5 border ${area.color}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{area.icon}</span>
                  <h3 className={`font-black text-lg ${area.accent}`}>
                    {area.subject}
                  </h3>
                </div>
                <ul className="space-y-1.5">
                  {area.ideas.map((idea) => (
                    <li
                      key={idea}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <span className="mt-0.5">→</span> {idea}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Songs for classroom */}
        <div className="mb-16">
          <h2 className="section-title mb-6">Músicas para a sala de aula</h2>
          <div className="space-y-4">
            {suggestedSongs.map((song) => (
              <div
                key={song.id}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="flex items-stretch">
                  <div
                    className={`bg-gradient-to-r ${song.color} w-20 flex-shrink-0 flex items-center justify-center text-4xl`}
                  >
                    {song.emoji}
                  </div>
                  <div className="p-4 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div
                          className={`text-xs font-bold uppercase tracking-wider ${song.textColor} mb-1`}
                        >
                          {song.theme}
                        </div>
                        <h4 className="font-black text-gray-900 mb-1">
                          {song.title}
                        </h4>
                        <p className="text-gray-500 text-sm leading-relaxed">
                          {song.teacherHighlight}
                        </p>
                        <div className="mt-2">
                          <span className="tag tag-concept">
                            💡 Proposta futura
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <a
                          href={song.youtubeSearch}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-500 transition-colors"
                        >
                          <Play className="w-3 h-3 fill-white" /> YouTube
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Materials teaser */}
        <div className="mb-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 border border-emerald-200">
          <div className="flex items-center gap-4 mb-5">
            <div className="text-4xl">📄</div>
            <div>
              <h3 className="font-black text-xl text-emerald-900">
                Materiais Educativos
              </h3>
              <div className="mt-1">
                <span className="tag tag-concept">💡 Proposta futura</span>
              </div>
            </div>
          </div>
          <p className="text-emerald-700 mb-5">
            Imagine ter acesso a materiais prontos para usar em sala: planos de
            aula, fichas de atividade, cartões de vocabulário — tudo baseado nas
            músicas do Pititico.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: "📋", text: "Planos de aula com base nas músicas" },
              { icon: "🖨️", text: "Fichas de atividades para imprimir" },
              { icon: "🃏", text: "Cartões de vocabulário e imagens" },
              { icon: "📊", text: "Guia de uso por faixa etária" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-emerald-100"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-sm font-semibold text-gray-700">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4">🤝</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4">
            Sua escola quer usar o Pititico?
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-6">
            Entre em contato para conversar sobre parcerias com escolas, creches
            e projetos educativos.
          </p>
          <Link
            to="/parcerias"
            className="btn-secondary bg-white text-emerald-700 border-white"
          >
            → Fale com o Clube do Pititico
          </Link>
        </div>
      </div>
    </div>
  );
}
