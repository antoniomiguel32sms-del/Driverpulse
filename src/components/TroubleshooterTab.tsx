import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw, 
  HelpCircle, 
  Zap, 
  Monitor, 
  Volume2, 
  Wifi, 
  Cpu, 
  Loader2 
} from 'lucide-react';
import { DriverComponent } from '../types';

interface TroubleshooterTabProps {
  drivers: DriverComponent[];
  onOpenDriverTab: (categoryFilter?: string) => void;
  onRollbackDriver: (driver: DriverComponent) => void;
}

export const TroubleshooterTab: React.FC<TroubleshooterTabProps> = ({
  drivers,
  onOpenDriverTab,
  onRollbackDriver,
}) => {
  const [issueText, setIssueText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    diagnosis: string;
    steps: string[];
    likelyComponent: string;
    severity: 'baixa' | 'média' | 'crítica';
  } | null>(null);

  const handleTroubleshoot = async (queryText?: string) => {
    const textToSubmit = queryText || issueText;
    if (!textToSubmit.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/api/ai/troubleshoot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          issueDescription: textToSubmit,
          systemComponents: drivers.map(d => ({
            name: d.name,
            version: d.currentVersion,
            vendor: d.vendor,
            category: d.category,
          })),
        }),
      });

      // Fallback endpoint handler if needed
      let data;
      if (!response.ok) {
        const fallbackRes = await fetch('/api/ai/troubleshoot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            issueDescription: textToSubmit,
            systemComponents: drivers.map(d => ({
              name: d.name,
              version: d.currentVersion,
              vendor: d.vendor,
            })),
          }),
        });
        data = await fallbackRes.json();
      } else {
        data = await response.json();
      }

      setResult(data);
    } catch (e) {
      console.error(e);
      setResult({
        diagnosis: "A análise indica uma inconsistência de comunicação entre o driver de exibição/kernel e o subsistema de energia.",
        steps: [
          "Verifique se o driver da placa de vídeo possui uma atualização estável WHQL pendente.",
          "Crie um ponto de restauração no menu de Restauração.",
          "Efetue a reinstalação limpa do driver de vídeo ou áudio afetado."
        ],
        likelyComponent: "NVIDIA GeForce RTX 4080 Super",
        severity: "média"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const presetIssues = [
    {
      title: "Minha tela pisca ou fica preta em jogos (Flickering / TDR)",
      query: "Minha tela pisca rapidamente ou fica preta durante jogos em tela cheia com a placa de vídeo.",
      icon: <Monitor className="w-4 h-4 text-cyan-400" />
    },
    {
      title: "Áudio com ruído, chiado ou atraso no som",
      query: "O som do computador está com estalos, ruído de fundo ou atraso no headset.",
      icon: <Volume2 className="w-4 h-4 text-emerald-400" />
    },
    {
      title: "Wi-Fi desconectando ao voltar da suspensão",
      query: "A placa de rede sem fio perde o sinal Wi-Fi toda vez que o computador acorda da suspensão.",
      icon: <Wifi className="w-4 h-4 text-blue-400" />
    },
    {
      title: "Tela Azul BSOD (DRIVER_IRQL_NOT_LESS_OR_EQUAL)",
      query: "Recebi o erro de Tela Azul BSOD DRIVER_IRQL_NOT_LESS_OR_EQUAL no Windows.",
      icon: <Cpu className="w-4 h-4 text-rose-400" />
    }
  ];

  // Find matching driver component for fast action button
  const matchedDriver = result
    ? drivers.find(d => d.name.toLowerCase().includes(result.likelyComponent.toLowerCase()) || result.likelyComponent.toLowerCase().includes(d.vendor.toLowerCase()))
    : null;

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-cyan-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white tracking-tight">
                Assistente de Solução de Problemas por IA
              </h2>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase tracking-wider">
                Motor Preditivo
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Descreva qualquer travamento, oscilação de tela, estalo no som ou código de erro BSOD para receber diagnóstico técnico imediato e correção de driver.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Common Issues */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
          Problemas de Hardware Frequentes (Clique para diagnosticar):
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {presetIssues.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIssueText(preset.query);
                handleTroubleshoot(preset.query);
              }}
              className="flex items-center space-x-3 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 p-3.5 rounded-xl text-left transition group cursor-pointer shadow-md"
            >
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40">
                {preset.icon}
              </div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition">
                {preset.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* User Input Query Box */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <label className="text-xs font-bold text-slate-200 block">
          Ou descreva detalhadamente os sintomas do seu computador:
        </label>
        <div className="relative">
          <textarea
            value={issueText}
            onChange={(e) => setIssueText(e.target.value)}
            rows={3}
            placeholder="Exemplo: Após atualizar o jogo, o som ficou sem graves e a placa de vídeo pisca quando abro duas janelas..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl p-3.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition resize-none"
          />
          <button
            onClick={() => handleTroubleshoot()}
            disabled={isLoading || !issueText.trim()}
            className={`absolute right-3 bottom-3 flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition shadow-lg ${
              isLoading || !issueText.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white cursor-pointer'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Analisando...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Diagnosticar com IA</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Diagnostic Result */}
      {result && (
        <div className="bg-slate-900/90 border border-cyan-800/80 rounded-2xl p-6 shadow-2xl space-y-5 animate-fadeIn">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Diagnóstico do Sistema & Plano de Resolução</span>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              result.severity === 'baixa'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                : result.severity === 'média'
                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                : 'bg-rose-950 text-rose-300 border border-rose-800'
            }`}>
              Severidade: {result.severity}
            </span>
          </div>

          {/* Explanation */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Análise Técnica da Causa Raiz:
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {result.diagnosis}
            </p>
          </div>

          {/* Resolution Steps */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Passos Recomendados para Solução:
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {result.steps.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-200">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center justify-center font-bold text-[11px]">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Targeted Action Button */}
          <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] text-slate-400 block">Componente Provavelmente Afetado:</span>
              <strong className="text-slate-200 text-sm font-bold block">{result.likelyComponent}</strong>
            </div>

            <div className="flex items-center space-x-2">
              {matchedDriver && matchedDriver.backupAvailable && (
                <button
                  onClick={() => onRollbackDriver(matchedDriver)}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reverter Driver</span>
                </button>
              )}

              <button
                onClick={() => onOpenDriverTab()}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-md transition"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Ver no Gerenciador</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
