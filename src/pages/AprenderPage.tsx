import { Link } from "react-router-dom";
import { Play, Music2 } from "lucide-react";

const learningModules = [
  {
    id: "cores",
    title: "Aprenda as Cores com o Pititico",
    emoji: "🎨",
    color: "from-pink-400 to-rose-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-800",
    description:
      "Vermelho, azul, amarelo! Aprenda as cores cantando e brincando.",
    relatedSong: {
      title: "O Jacaré foi Passear lá na Lagoa",
      id: "jacare",
      emoji: "🐊",
    },
    steps: [
      {
        icon: "🎵",
        label: "Ouça a música",
        desc: "Coloque a música e dance com seu filho",
      },
      {
        icon: "▶",
        label: "Assista o vídeo",
        desc: "Veja o vídeo com o personagem",
      },
      {
        icon: "🎮",
        label: "Brincadeira",
        desc: "Separe objetos coloridos e nomeie as cores",
      },
      {
        icon: "🧠",
        label: "Aprendizado",
        desc: "A criança começa a associar cores a palavras",
      },
    ],
    parentTip:
      "Enquanto faz tarefas de casa, chame a atenção do seu filho para as cores dos objetos ao redor.",
    teacherTip:
      "Use blocos coloridos e peça às crianças que agrupem por cor enquanto a música toca.",
    age: "1–4 anos",
    skillsWorked: [
      "Vocabulário de cores",
      "Atenção visual",
      "Desenvolvimento da fala",
    ],
  },
  {
    id: "animais",
    title: "Sons dos Animais com o Pititico",
    emoji: "🐮",
    color: "from-green-400 to-emerald-600",
    bgColor: "bg-green-50",
    textColor: "text-green-800",
    description: "Que som faz a vaquinha? E o gatinho? Aprenda imitando!",
    relatedSong: {
      title: "O Pititico tem um Sítio IA-IA-O",
      id: "sitio",
      emoji: "🐮",
    },
    steps: [
      {
        icon: "🎵",
        label: "Ouça a música",
        desc: "A música do sítio com todos os animais",
      },
      {
        icon: "▶",
        label: "Assista o vídeo",
        desc: "Veja os animais no vídeo do YouTube",
      },
      {
        icon: "🎮",
        label: "Brincadeira",
        desc: "Imite o som de cada animal junto com seu filho",
      },
      {
        icon: "🧠",
        label: "Aprendizado",
        desc: "Associação de animais, sons e palavras",
      },
    ],
    parentTip:
      "Pergunte: 'O que faz a vaquinha?' e espere a criança responder. A repetição é a chave.",
    teacherTip:
      "Crie um painel de animais e use a música para identificar cada um. Ótimo para alfabetização.",
    age: "1–5 anos",
    skillsWorked: [
      "Vocabulário de animais",
      "Imitação sonora",
      "Memória e repetição",
    ],
  },
  {
    id: "emocoes",
    title: "Emoções com o Pititico",
    emoji: "😊",
    color: "from-yellow-400 to-orange-500",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-800",
    description:
      "Feliz, triste, animado! Aprenda a reconhecer e nomear sentimentos.",
    relatedSong: {
      title: "Se Você Está Contente",
      id: "contente",
      emoji: "😊",
    },
    steps: [
      {
        icon: "🎵",
        label: "Ouça a música",
        desc: "Cante junto com a Tia Bella",
      },
      {
        icon: "▶",
        label: "Assista o vídeo",
        desc: "Observe as expressões faciais no vídeo",
      },
      {
        icon: "🎮",
        label: "Brincadeira",
        desc: "Faça as expressões faciais na frente do espelho",
      },
      {
        icon: "🧠",
        label: "Aprendizado",
        desc: "Inteligência emocional e vocabulário de emoções",
      },
    ],
    parentTip:
      "No dia a dia, pergunte: 'Como você está se sentindo agora?' e mostre as expressões.",
    teacherTip:
      "Use a música para criar um 'termômetro das emoções' na sala de aula.",
    age: "2–6 anos",
    skillsWorked: [
      "Inteligência emocional",
      "Expressão facial",
      "Vocabulário afetivo",
    ],
  },
  {
    id: "libras",
    title: "Libras com o Pititico",
    emoji: "🤟",
    color: "from-violet-400 to-purple-600",
    bgColor: "bg-violet-50",
    textColor: "text-violet-800",
    description:
      "Aprenda os primeiros sinais em Língua Brasileira de Sinais de um jeito divertido.",
    relatedSong: { title: "Sinais para Bebês", id: "sitio", emoji: "🤟" },
    steps: [
      {
        icon: "🎵",
        label: "Veja o vídeo de sinais",
        desc: "O Pititico ensina os primeiros sinais",
      },
      {
        icon: "🤟",
        label: "Pratique os sinais",
        desc: "Repita os sinais mostrados no vídeo",
      },
      {
        icon: "🎮",
        label: "Brincadeira",
        desc: "Comunique-se com sinais antes de falar",
      },
      {
        icon: "🧠",
        label: "Aprendizado",
        desc: "Comunicação, inclusão e desenvolvimento cognitivo",
      },
    ],
    parentTip:
      "Libras para bebês é excelente para comunicação antes mesmo de falar. Comece com 'mais', 'acabou', 'come'.",
    teacherTip:
      "Inclua sinais básicos na rotina da sala. Cria um ambiente mais inclusivo para todos.",
    age: "0–3 anos",
    skillsWorked: [
      "Comunicação pré-verbal",
      "Inclusão",
      "Coordenação motora fina",
    ],
  },
];

function LearningStepFlow({
  steps,
}: {
  steps: { icon: string; label: string; desc: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 my-4">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-violet-100 flex items-center justify-center text-xl mb-1">
              {step.icon}
            </div>
            <div className="text-xs font-bold text-gray-700 max-w-16 text-center">
              {step.label}
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className="text-gray-300 font-bold text-lg">→</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AprenderPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 py-20 px-4 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 text-4xl opacity-50 floating">
            🎨
          </div>
          <div
            className="absolute top-16 right-12 text-3xl opacity-50 floating"
            style={{ animationDelay: "1s" }}
          >
            📚
          </div>
          <div
            className="absolute bottom-10 left-1/4 text-4xl opacity-50 floating"
            style={{ animationDelay: "0.5s" }}
          >
            🎮
          </div>
          <div
            className="absolute bottom-8 right-1/4 text-3xl opacity-50 floating"
            style={{ animationDelay: "1.5s" }}
          >
            ⭐
          </div>
        </div>
        <div className="relative z-10">
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="font-black text-4xl md:text-5xl mb-4 drop-shadow">
            Aprender Brincando
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-4">
            Música → Vídeo → Atividade → Aprendizado
          </p>
          <p className="text-white/80 max-w-xl mx-auto text-sm">
            Esta área demonstra como as músicas do Pititico podem se transformar
            em experiências educativas completas.
          </p>
          <div className="mt-4">
            <span className="tag tag-concept bg-white/20 text-white border-white/30">
              💡 Conceito demonstrativo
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

      {/* Modules */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-10">
          {learningModules.map((module) => (
            <div
              key={module.id}
              className={`rounded-3xl overflow-hidden shadow-md border border-gray-100`}
            >
              {/* Module header */}
              <div
                className={`bg-gradient-to-r ${module.color} p-6 text-white`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{module.emoji}</div>
                  <div>
                    <div className="text-white/80 text-sm font-semibold mb-1">
                      👶 {module.age}
                    </div>
                    <h2 className="font-black text-2xl md:text-3xl">
                      {module.title}
                    </h2>
                    <p className="text-white/90 mt-1">{module.description}</p>
                  </div>
                </div>
              </div>

              {/* Module body */}
              <div className={`p-6 ${module.bgColor}`}>
                {/* Related song */}
                <div className="mb-6">
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${module.textColor} mb-2`}
                  >
                    🎵 Música relacionada
                  </div>
                  <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {module.relatedSong.emoji}
                      </span>
                      <span className="font-bold text-gray-800">
                        {module.relatedSong.title}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href="https://youtube.com/@clubedopititico"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-red-200 transition-colors"
                      >
                        <Play className="w-3 h-3" /> YouTube
                      </a>
                      <a
                        href="https://open.spotify.com/search/Clube%20do%20Pititico"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-green-200 transition-colors"
                      >
                        <Music2 className="w-3 h-3" /> Spotify
                      </a>
                    </div>
                  </div>
                </div>

                {/* Journey */}
                <div className="mb-6">
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${module.textColor} mb-3`}
                  >
                    🗺️ Jornada de aprendizado
                  </div>
                  <LearningStepFlow steps={module.steps} />
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${module.textColor} mb-2`}
                  >
                    🧠 Habilidades trabalhadas
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {module.skillsWorked.map((skill) => (
                      <span
                        key={skill}
                        className="bg-white text-gray-700 text-sm font-semibold px-3 py-1 rounded-full border border-gray-200"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tips grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-4 border border-blue-100">
                    <div className="flex items-center gap-2 mb-2">
                      <span>💙</span>
                      <span className="font-bold text-blue-800 text-sm">
                        Para os Pais
                      </span>
                    </div>
                    <p className="text-blue-700 text-sm leading-relaxed">
                      {module.parentTip}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-green-100">
                    <div className="flex items-center gap-2 mb-2">
                      <span>📚</span>
                      <span className="font-bold text-green-800 text-sm">
                        Para os Professores
                      </span>
                    </div>
                    <p className="text-green-700 text-sm leading-relaxed">
                      {module.teacherTip}
                    </p>
                    <div className="mt-2">
                      <span className="tag tag-concept">
                        💡 Proposta futura
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-10 text-white">
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="font-black text-2xl md:text-3xl mb-4">
            Quer mais atividades como essas?
          </h3>
          <p className="text-white/80 max-w-lg mx-auto mb-6">
            Esta é uma demonstração conceitual do potencial educativo do Clube
            do Pititico. Um site completo poderia ter dezenas de atividades,
            organizadas por idade e tema.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://youtube.com/@clubedopititico"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-white text-violet-700 border-white"
            >
              ▶ Canal no YouTube
            </a>
            <Link
              to="/para-professores"
              className="btn-secondary bg-white/10 text-white border-white/50"
            >
              📚 Para Professores
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
