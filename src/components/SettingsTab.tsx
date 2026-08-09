import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Clock, 
  VolumeX, 
  Trash2, 
  Download, 
  CheckCircle2, 
  Zap, 
  Terminal,
  Gamepad2,
  HardDrive,
  Loader2,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { SystemHealth } from '../types';

interface SettingsTabProps {
  health: SystemHealth;
  setHealth: React.Dispatch<React.SetStateAction<SystemHealth>>;
  onShowToast: (msg: string) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  health,
  setHealth,
  onShowToast,
}) => {
  const [cacheSizeMb, setCacheSizeMb] = useState<number>(1840); // 1.84 GB
  const [isCleaning, setIsCleaning] = useState<boolean>(false);
  const [cleanStep, setCleanStep] = useState<string | null>(null);
  const [lastCleanedAt, setLastCleanedAt] = useState<string | null>(null);

  const cacheBreakdown = [
    { name: 'Instaladores NVIDIA / AMD / Intel antigos (.exe / .msi)', size: '1.10 GB', count: 4 },
    { name: 'Arquivos .CAB temporários do Windows Driver Update', size: '480 MB', count: 12 },
    { name: 'Logs e relatórios de extração do kernel (%TEMP%)', size: '260 MB', count: 38 },
  ];

  const handleFrequencyChange = (freq: 'diario' | 'semanal' | 'mensal' | 'desativado') => {
    setHealth(prev => ({ ...prev, scheduleFrequency: freq }));
    onShowToast(`Frequência de varredura alterada para: ${freq.toUpperCase()}`);
  };

  const toggleWhql = () => {
    setHealth(prev => ({ ...prev, whqlStrictOnly: !prev.whqlStrictOnly }));
    onShowToast(`Filtro estrito WHQL ${!health.whqlStrictOnly ? 'ATIVADO' : 'DESATIVADO'}`);
  };

  const toggleQuiet = () => {
    setHealth(prev => ({ ...prev, quietMode: !prev.quietMode }));
    onShowToast(`Modo Jogador/Silencioso ${!health.quietMode ? 'ATIVADO' : 'DESATIVADO'}`);
  };

  const toggleGameBoost = () => {
    setHealth(prev => ({ ...prev, gameBoostEnabled: !prev.gameBoostEnabled }));
    onShowToast(`Modo Game Boost para drivers gráficos ${!health.gameBoostEnabled ? 'ATIVADO' : 'DESATIVADO'}`);
  };

  const handleClearCache = () => {
    if (cacheSizeMb === 0) {
      onShowToast("O cache de drivers já está totalmente limpo e otimizado.");
      return;
    }

    setIsCleaning(true);
    setCleanStep("Analisando arquivos de instalações anteriores...");

    setTimeout(() => {
      setCleanStep("Removendo pacotes .inf e .sys desatualizados do repositório...");
    }, 1000);

    setTimeout(() => {
      setCleanStep("Limpando cache %TEMP% e logs de instalação do barramento...");
    }, 2000);

    setTimeout(() => {
      const freedGb = (cacheSizeMb / 1024).toFixed(2);
      setCacheSizeMb(0);
      setIsCleaning(false);
      setCleanStep(null);
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastCleanedAt(`Hoje às ${nowStr}`);
      onShowToast(`Limpeza concluída! ${freedGb} GB de espaço em disco foram liberados com sucesso.`);
    }, 3000);
  };

  const handleRecalculateCache = () => {
    setIsCleaning(true);
    setCleanStep("Examinando repositório de drivers...");
    setTimeout(() => {
      setIsCleaning(false);
      setCleanStep(null);
      setCacheSizeMb(1840);
      onShowToast("Varredura de cache concluída! 1.84 GB de arquivos temporários encontrados.");
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-2">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
            <Settings className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Ajustes de Automação e Segurança
            </h2>
            <p className="text-xs text-slate-400">
              Configure as políticas de varredura em segundo plano, privilégios WHQL e modo silencioso.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Automation & Schedule */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-slate-200 font-bold text-sm">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>Frequência de Varredura Automática</span>
          </div>

          <div className="space-y-2">
            {[
              { id: 'diario', title: 'Diário (Recomendado)', desc: 'Verifica novas assinaturas WHQL a cada 24 horas.' },
              { id: 'semanal', title: 'Semanal', desc: 'Verifica atualizações no início de cada semana.' },
              { id: 'mensal', title: 'Mensal', desc: 'Verifica patches no primeiro dia de cada mês.' },
              { id: 'desativado', title: 'Desativado', desc: 'Apenas varredura manual disparada pelo usuário.' },
            ].map(opt => (
              <label
                key={opt.id}
                className={`flex items-start space-x-3 p-3.5 rounded-xl border cursor-pointer transition ${
                  health.scheduleFrequency === opt.id
                    ? 'bg-cyan-950/60 border-cyan-800 text-cyan-200'
                    : 'bg-slate-950 border-slate-800/80 hover:border-slate-700 text-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="scheduleFreq"
                  checked={health.scheduleFrequency === opt.id}
                  onChange={() => handleFrequencyChange(opt.id as any)}
                  className="mt-1 text-cyan-500 focus:ring-cyan-500 bg-slate-900 border-slate-700"
                />
                <div>
                  <strong className="text-xs sm:text-sm font-bold block">{opt.title}</strong>
                  <span className="text-[11px] text-slate-400">{opt.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Security & WHQL Policies */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-slate-200 font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Políticas de Segurança e WHQL</span>
          </div>

          <div className="space-y-3">
            
            {/* Game Boost Switch */}
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-cyan-800/60 shadow-md">
              <div className="space-y-0.5 pr-2">
                <div className="flex items-center gap-1.5">
                  <Gamepad2 className="w-4 h-4 text-cyan-400" />
                  <strong className="text-xs sm:text-sm font-bold text-slate-200 block">Game Boost (Instalação de GPU)</strong>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase">Pro</span>
                </div>
                <span className="text-[11px] text-slate-400 block leading-tight">
                  Desativa automaticamente serviços de fundo não essenciais (SysMain, Telemetria, Spooler, Indexador) antes da instalação de drivers gráficos.
                </span>
              </div>
              <button
                onClick={toggleGameBoost}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  health.gameBoostEnabled ? 'bg-cyan-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    health.gameBoostEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* WHQL Strict */}
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="space-y-0.5">
                <strong className="text-xs sm:text-sm font-bold text-slate-200 block">Exigir Assinatura WHQL Estrita</strong>
                <span className="text-[11px] text-slate-400 block">Ignora drivers beta sem certificação oficial da Microsoft.</span>
              </div>
              <button
                onClick={toggleWhql}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  health.whqlStrictOnly ? 'bg-cyan-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    health.whqlStrictOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Quiet Mode */}
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="space-y-0.5">
                <strong className="text-xs sm:text-sm font-bold text-slate-200 block">Modo Jogador / Silencioso</strong>
                <span className="text-[11px] text-slate-400 block">Suprime notificações durante jogos ou apps em tela cheia.</span>
              </div>
              <button
                onClick={toggleQuiet}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  health.quietMode ? 'bg-cyan-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-slate-950 shadow ring-0 transition duration-200 ease-in-out ${
                    health.quietMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Driver Cache Cleaner Card */}
            <div className="bg-slate-950 p-4 rounded-xl border border-rose-900/40 shadow-lg space-y-3">
              <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                <div className="flex items-center space-x-2">
                  <HardDrive className="w-4 h-4 text-rose-400" />
                  <strong className="text-xs sm:text-sm font-bold text-slate-200 block">Limpeza de Cache de Driver</strong>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    cacheSizeMb > 0 
                      ? 'bg-rose-950 text-rose-300 border border-rose-800' 
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}>
                    {cacheSizeMb > 0 ? `${(cacheSizeMb / 1024).toFixed(2)} GB Obsoleto` : 'Otimizado'}
                  </span>

                  {cacheSizeMb === 0 && (
                    <button
                      onClick={handleRecalculateCache}
                      disabled={isCleaning}
                      className="p-1 text-slate-400 hover:text-cyan-400 transition cursor-pointer"
                      title="Recalcular arquivos temporários"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-tight">
                Remove instaladores temporários (.exe, .msi, .cab), logs de extração do kernel e pacotes antigos baixados para liberar espaço em disco.
              </p>

              {/* Cache Items Breakdown */}
              {cacheSizeMb > 0 ? (
                <div className="space-y-1.5 pt-1">
                  {cacheBreakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[11px] bg-slate-900/80 px-2.5 py-1.5 rounded border border-slate-800/80">
                      <span className="text-slate-300 truncate max-w-[210px] sm:max-w-xs">{item.name}</span>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <span className="text-[10px] text-slate-500">({item.count} it)</span>
                        <strong className="text-rose-300 font-mono text-[11px]">{item.size}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center space-y-1">
                  <div className="flex items-center justify-center space-x-1.5 text-emerald-400 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Nenhum resíduo de instalação encontrado</span>
                  </div>
                  {lastCleanedAt && (
                    <span className="text-[10px] text-slate-500 block">
                      Última limpeza realizada com sucesso: {lastCleanedAt}
                    </span>
                  )}
                </div>
              )}

              {/* Cleaning Progress Bar */}
              {isCleaning && (
                <div className="space-y-1.5 pt-1 animate-fadeIn">
                  <div className="flex items-center justify-between text-[11px] text-cyan-300 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                      {cleanStep}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-cyan-500 animate-pulse w-full"></div>
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleClearCache}
                  disabled={isCleaning || cacheSizeMb === 0}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition shadow-md ${
                    isCleaning || cacheSizeMb === 0
                      ? 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                      : 'bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white border border-rose-500/50 cursor-pointer shadow-rose-950/50'
                  }`}
                >
                  {isCleaning ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Limpando Cache...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Limpar {cacheSizeMb > 0 ? `${(cacheSizeMb / 1024).toFixed(2)} GB` : 'Cache'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
