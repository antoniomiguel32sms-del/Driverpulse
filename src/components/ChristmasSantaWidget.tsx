import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, MessageSquare, X, Gift, Heart, Zap } from 'lucide-react';

interface ChristmasSantaWidgetProps {
  outdatedCount: number;
  healthScore: number;
}

export const ChristmasSantaWidget: React.FC<ChristmasSantaWidgetProps> = ({
  outdatedCount,
  healthScore,
}) => {
  const [speechText, setSpeechText] = useState<string>(
    "Ho Ho Ho! Feliz Natal! Eu sou o Pequeno Papai Noel dos Drivers!"
  );
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [animationState, setAnimationState] = useState<'idle' | 'happy' | 'wave'>('idle');

  const santaPhrases = [
    "Ho Ho Ho! Verifiquei minha lista de drivers duas vezes: zero telas azuis este ano!",
    `Ho Ho Ho! A saúde do seu PC está em ${healthScore}%. Que presente de Natal fabuloso!`,
    outdatedCount > 0
      ? `Atenção! Temos ${outdatedCount} driver(s) desatualizado(s) na fábrica de brinquedos. Vamos atualizar!`
      : "Incrível! Todos os seus drivers e placas de vídeo estão 100% atualizados para as festas!",
    "Ho Ho Ho! Que a sua taxa de quadros (FPS) seja alta e suas temperaturas baixas neste Natal!",
    "Game Boost ativado com poeira mágica das renas! Bom desempenho nos jogos de Natal!"
  ];

  const speakMessage = (text: string) => {
    setSpeechText(text);
    setAnimationState('wave');
    setTimeout(() => setAnimationState('idle'), 3000);

    if (isMuted) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any previous speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.pitch = 0.8; // Lower pitch for deep Santa voice
      utterance.rate = 0.95;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNextPhrase = () => {
    const randomIndex = Math.floor(Math.random() * santaPhrases.length);
    speakMessage(santaPhrases[randomIndex]);
  };

  // Initial greeting
  useEffect(() => {
    const timer = setTimeout(() => {
      speakMessage("Ho Ho Ho! Feliz Natal! Que a paz e os drivers atualizados estejam com você!");
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          handleNextPhrase();
        }}
        className="fixed bottom-5 right-5 z-40 bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white p-3 rounded-full shadow-2xl border-2 border-amber-300 animate-bounce flex items-center space-x-2 cursor-pointer"
        title="Abrir Pequeno Papai Noel"
      >
        <span className="text-xl">🎅</span>
        <span className="text-xs font-bold tracking-wide pr-1">Papai Noel</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end space-y-2 animate-fadeIn max-w-xs sm:max-w-sm">
      
      {/* Speech Bubble */}
      <div className="bg-slate-900/95 border-2 border-red-500/80 rounded-2xl p-4 shadow-2xl relative text-slate-100 space-y-2 backdrop-blur-md transition-all">
        {/* Tail pointing down right */}
        <div className="absolute -bottom-2 right-12 w-4 h-4 bg-slate-900 border-r-2 border-b-2 border-red-500/80 rotate-45"></div>

        <div className="flex items-center justify-between pb-1 border-b border-slate-800">
          <div className="flex items-center space-x-1.5 text-red-400 font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            <span>Papai Noel dos Drivers</span>
            {isSpeaking && (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1 rounded text-slate-400 hover:text-amber-300 transition"
              title={isMuted ? "Ativar Voz" : "Silenciar Voz"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded text-slate-400 hover:text-white transition"
              title="Minimizar Papai Noel"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
          "{speechText}"
        </p>

        <div className="pt-1 flex items-center justify-between">
          <button
            onClick={handleNextPhrase}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-bold text-[11px] shadow transition cursor-pointer"
          >
            <MessageSquare className="w-3 h-3" />
            <span>Falar com o Papai Noel</span>
          </button>

          <span className="text-[10px] text-amber-300 font-semibold flex items-center gap-1">
            <Gift className="w-3 h-3 text-red-400" />
            Festas 2026
          </span>
        </div>
      </div>

      {/* Miniature Animated Santa Character SVG */}
      <div 
        onClick={handleNextPhrase}
        className="cursor-pointer group relative transition-transform hover:scale-105 active:scale-95"
      >
        <div className="w-24 h-24 relative flex items-center justify-center">
          
          {/* Animated Glow Aura */}
          <div className="absolute inset-0 bg-gradient-to-tr from-red-600/30 via-emerald-600/20 to-amber-400/30 rounded-full blur-xl animate-pulse"></div>

          {/* SVG Santa Avatar */}
          <svg
            viewBox="0 0 120 120"
            className={`w-20 h-20 drop-shadow-2xl transition-transform duration-300 ${
              animationState === 'wave' ? 'animate-bounce' : 'animate-pulse'
            }`}
          >
            {/* Santa Body / Red Coat */}
            <circle cx="60" cy="80" r="32" fill="#dc2626" />
            
            {/* White Coat Trim & Buttons */}
            <rect x="56" y="52" width="8" height="52" fill="#f8fafc" rx="4" />
            <circle cx="60" cy="65" r="2.5" fill="#0f172a" />
            <circle cx="60" cy="78" r="2.5" fill="#0f172a" />

            {/* Black Belt & Gold Buckle */}
            <rect x="30" y="76" width="60" height="8" fill="#1e293b" />
            <rect x="54" y="74" width="12" height="12" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" rx="2" />

            {/* Santa Head / Face */}
            <circle cx="60" cy="42" r="18" fill="#fde047" opacity="0.3" />
            <circle cx="60" cy="42" r="16" fill="#fed7aa" />

            {/* Cheeks */}
            <circle cx="50" cy="44" r="3" fill="#f87171" opacity="0.6" />
            <circle cx="70" cy="44" r="3" fill="#f87171" opacity="0.6" />

            {/* Eyes */}
            <circle cx="53" cy="40" r="2" fill="#0f172a" />
            <circle cx="67" cy="40" r="2" fill="#0f172a" />

            {/* Cute Nose */}
            <circle cx="60" cy="43" r="2.5" fill="#f87171" />

            {/* Fluffy White Beard */}
            <path
              d="M 44 46 Q 60 70 76 46 Q 80 58 60 66 Q 40 58 44 46 Z"
              fill="#f8fafc"
            />

            {/* Mustache */}
            <path
              d="M 60 46 C 52 42 46 48 52 50 C 58 52 60 48 60 46 Z"
              fill="#f1f5f9"
            />
            <path
              d="M 60 46 C 68 42 74 48 68 50 C 62 52 60 48 60 46 Z"
              fill="#f1f5f9"
            />

            {/* Santa Red Hat */}
            <path
              d="M 40 34 Q 60 10 80 34 Z"
              fill="#dc2626"
            />

            {/* Hat Fluffy Trim */}
            <rect x="38" y="32" width="44" height="6" fill="#f8fafc" rx="3" />

            {/* Hat Pom-Pom */}
            <circle cx="78" cy="18" r="5" fill="#f8fafc" />

            {/* Waving Mitten / Hand */}
            <circle
              cx={animationState === 'wave' ? '86' : '82'}
              cy={animationState === 'wave' ? '56' : '68'}
              r="6"
              fill="#dc2626"
              className="transition-all duration-300"
            />
            <circle
              cx="38"
              cy="68"
              r="6"
              fill="#dc2626"
            />
          </svg>
        </div>
      </div>

    </div>
  );
};
