import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Gamepad2, 
  Cpu, 
  Zap, 
  Download,
  Loader2
} from 'lucide-react';
import { DriverComponent, AIAssistanceResponse } from '../types';

interface AIDriverAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  driver: DriverComponent | null;
  onInstallDriver: (driver: DriverComponent) => void;
}

export const AIDriverAdvisorModal: React.FC<AIDriverAdvisorModalProps> = ({
  isOpen,
  onClose,
  driver,
  onInstallDriver,
}) => {
  const [targetApp, setTargetApp] = useState('Uso Geral & Jogos Recentes');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIAssistanceResponse | null>(null);

  const fetchAiDiagnosis = async (appTarget: string) => {
    if (!driver) return;
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/diagnose-driver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          componentName: driver.name,
          vendor: driver.vendor,
          category: driver.category,
          currentVersion: driver.currentVersion,
          latestVersion: driver.latestVersion,
          releaseNotes: driver.releaseNotes,
          gameOrAppTarget: appTarget,
        }),
      });

      const data = await response.json();
      setAiResult(data);
    } catch (error) {
      console.error('Erro ao consultar IA:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && driver) {
      fetchAiDiagnosis(targetApp);
    } else {
      setAiResult(null);
    }
  }, [isOpen, driver]);

  if (!isOpen || !driver) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl space-y-0">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-950 to-cyan-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Diagnóstico Preditivo por IA
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Análise do componente: <strong className="text-slate-200">{driver.name}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          
          {/* Target Workload / Game selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5 text-cyan-400" />
              Selecione o Foco do Sistema para Avaliação de Desempenho:
            </label>
            <select
              value={targetApp}
              onChange={(e) => {
                setTargetApp(e.target.value);
                fetchAiDiagnosis(e.target.value);
              }}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none transition cursor-pointer"
            >
              <option value="Uso Geral & Jogos Recentes">Uso Geral & Jogos Recentes (AAA / Esports)</option>
              <option value="Cyberpunk 2077 & Unreal Engine 5">Cyberpunk 2077 / Ray Tracing / UE5</option>
              <option value="Edição de Vídeo (Premiere / DaVinci Resolve)">Edição de Vídeo (Premiere Pro / DaVinci Resolve)</option>
              <option value="Modelagem 3D & Renderização (Blender / Maya)">Modelagem 3D & Render (Blender / Maya / CAD)</option>
              <option value="Programação & Máquinas Virtuais">Programação, Docker & Máquinas Virtuais</option>
            </select>
          </div>

          {/* Loading state */}
          {isLoading ? (
            <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-8 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-300 font-semibold">
                Analisando código de driver, CVEs e matriz de compatibilidade...
              </p>
            </div>
          ) : aiResult ? (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Summary Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Avaliação Inteligente
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    aiResult.riskLevel === 'baixa'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : aiResult.riskLevel === 'média'
                      ? 'bg-amber-950 text-amber-300 border border-amber-800'
                      : 'bg-rose-950 text-rose-300 border border-rose-800'
                  }`}>
                    Risco de Instabilidade: {aiResult.riskLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {aiResult.summary}
                </p>
              </div>

              {/* Performance Boost & Action */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-cyan-950/40 border border-cyan-800/60 p-3 rounded-xl">
                  <span className="text-slate-400 block text-[11px]">Estimativa de Ganho</span>
                  <strong className="text-cyan-300 text-sm font-bold block mt-0.5">
                    {aiResult.performanceBoostEstimate}
                  </strong>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <span className="text-slate-400 block text-[11px]">Ação Recomendada</span>
                  <strong className="text-emerald-400 text-sm font-bold block mt-0.5">
                    {aiResult.suggestedAction}
                  </strong>
                </div>
              </div>

              {/* Recommendations list */}
              <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Recomendações Práticas da IA
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {aiResult.recommendations?.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : null}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Validação de assinatura WHQL garantida.</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onInstallDriver(driver);
            }}
            className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg transition"
          >
            <Download className="w-4 h-4" />
            <span>Instalar v{driver.latestVersion}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
