import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Download, 
  Cpu, 
  CheckCircle2, 
  Monitor, 
  Zap, 
  HardDrive, 
  Wifi, 
  Volume2, 
  Bluetooth, 
  Sparkles,
  Bot
} from 'lucide-react';
import { DriverComponent, SystemHealth } from '../types';
import { DetectedSystemInfo } from '../utils/hardwareDetector';

interface SystemOverviewProps {
  health: SystemHealth;
  drivers: DriverComponent[];
  systemInfo: DetectedSystemInfo;
  onUpdateAll: () => void;
  onOpenDriverTab: (categoryFilter?: string) => void;
  onOpenAiTroubleshoot: () => void;
  onOpenExeModal?: () => void;
  isScanning: boolean;
  onStartScan: () => void;
}

export const SystemOverview: React.FC<SystemOverviewProps> = ({
  health,
  drivers,
  systemInfo,
  onUpdateAll,
  onOpenDriverTab,
  onOpenAiTroubleshoot,
  onOpenExeModal,
  isScanning,
  onStartScan,
}) => {
  const outdatedDrivers = drivers.filter(d => d.status === 'outdated' || d.status === 'security_patch');
  const criticalCount = drivers.filter(d => d.urgency === 'critical' && (d.status === 'outdated' || d.status === 'security_patch')).length;
  const securityPatchCount = drivers.filter(d => d.status === 'security_patch').length;

  const totalDownloadMb = outdatedDrivers.reduce((acc, d) => {
    const num = parseFloat(d.downloadSize.replace(/[^0-9.]/g, '')) || 0;
    return acc + num;
  }, 0);

  // Group by category
  const categoriesMap: Record<string, { label: string; icon: React.ReactNode; outdated: number; total: number }> = {
    gpu: { label: 'Placa de Vídeo', icon: <Monitor className="w-5 h-5 text-cyan-400" />, outdated: 0, total: 0 },
    cpu_chipset: { label: 'Processador & Chipset', icon: <Cpu className="w-5 h-5 text-indigo-400" />, outdated: 0, total: 0 },
    audio: { label: 'Áudio & Som', icon: <Volume2 className="w-5 h-5 text-emerald-400" />, outdated: 0, total: 0 },
    network: { label: 'Rede & Wi-Fi', icon: <Wifi className="w-5 h-5 text-blue-400" />, outdated: 0, total: 0 },
    storage: { label: 'Armazenamento NVMe', icon: <HardDrive className="w-5 h-5 text-amber-400" />, outdated: 0, total: 0 },
    bluetooth: { label: 'Bluetooth & USB', icon: <Bluetooth className="w-5 h-5 text-purple-400" />, outdated: 0, total: 0 },
    firmware: { label: 'BIOS & Firmware', icon: <Zap className="w-5 h-5 text-rose-400" />, outdated: 0, total: 0 },
  };

  drivers.forEach(d => {
    if (categoriesMap[d.category]) {
      categoriesMap[d.category].total += 1;
      if (d.status === 'outdated' || d.status === 'security_patch') {
        categoriesMap[d.category].outdated += 1;
      }
    }
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner - Hero Scanner & Master Update CTA */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 border border-slate-800/80 p-6 sm:p-8 shadow-2xl">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Health Gauge & Score */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800/60">
              <Zap className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
              <span>Verificação Automática de Segurança WHQL</span>
            </div>

            <div className="flex items-center space-x-6">
              {/* Circular Gauge */}
              <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-800"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    className={
                      health.score >= 80
                        ? 'text-emerald-400'
                        : health.score >= 60
                        ? 'text-amber-400'
                        : 'text-rose-500'
                    }
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * health.score) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                    style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {health.score}%
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Saúde
                  </span>
                </div>
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {outdatedDrivers.length === 0 ? (
                    <span className="text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 inline" />
                      Drivers Totalmente Atualizados!
                    </span>
                  ) : (
                    <span>
                      {outdatedDrivers.length} Componente{outdatedDrivers.length > 1 ? 's' : ''} Desatualizado{outdatedDrivers.length > 1 ? 's' : ''}
                    </span>
                  )}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {outdatedDrivers.length > 0
                    ? `${criticalCount} atualização(ões) de prioridade crítica com patches de vulnerabilidade.`
                    : 'Todos os dispositivos de hardware estão operando na versão WHQL mais estável.'}
                </p>
                <div className="text-xs text-slate-400 mt-2 flex items-center gap-3">
                  <span>Última varredura: <strong className="text-slate-200">{health.lastScanDate}</strong></span>
                  <span>•</span>
                  <span>Pontos de Restauração: <strong className="text-slate-200">{health.restorePointsCount}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Master CTA & Safety Badges */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Atualização Automática em Lote
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tamanho total do download: <span className="font-semibold text-cyan-300">{totalDownloadMb.toFixed(0)} MB</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                {outdatedDrivers.length > 0 ? (
                  <button
                    onClick={onUpdateAll}
                    disabled={isScanning}
                    className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition-all duration-300 transform active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>Atualizar {outdatedDrivers.length} Drivers com Segurança</span>
                  </button>
                ) : (
                  <button
                    onClick={onStartScan}
                    disabled={isScanning}
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition"
                  >
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span>Nova Varredura</span>
                  </button>
                )}
              </div>
            </div>

            {/* Safety Guarantees Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300">
              <div className="flex items-center space-x-1.5 bg-slate-950/50 p-2 rounded-lg border border-slate-800/60">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Ponto de Restauração Criado Antes da Instalação</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-slate-950/50 p-2 rounded-lg border border-slate-800/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Checksum SHA-256 e Assinatura WHQL Certificada</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-slate-950/50 p-2 rounded-lg border border-slate-800/60">
                <Sparkles className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Rollback / Reversão Imediata em 1 Clique</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Hardware Environment Specs Detected */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Monitor className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-slate-200 text-sm">Hardware & Sistema Operacional Detectado</h3>
          </div>
          <button
            onClick={onOpenAiTroubleshoot}
            className="flex items-center space-x-1 text-xs text-cyan-400 hover:text-cyan-300 font-medium bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/60 transition"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Consultar IA sobre Hardware</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block mb-0.5">Sistema Operacional</span>
            <strong className="text-slate-200 text-sm truncate block">{systemInfo.osName}</strong>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block mb-0.5">Processador & Núcleos</span>
            <strong className="text-slate-200 text-sm truncate block">{systemInfo.cpuCores} Núcleos Lógicos</strong>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block mb-0.5">Memória RAM</span>
            <strong className="text-slate-200 text-sm truncate block">~{systemInfo.memoryGb} GB Disponíveis</strong>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
            <span className="text-slate-400 block mb-0.5">Acelerador Gráfico / GPU</span>
            <strong className="text-cyan-300 text-sm truncate block" title={systemInfo.gpuRenderer}>
              {systemInfo.gpuRenderer}
            </strong>
          </div>
        </div>
      </div>

      {/* Desktop EXE Installer Banner */}
      {onOpenExeModal && (
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-cyan-800/60 rounded-xl p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 flex-shrink-0">
              <Download className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white text-sm sm:text-base">
                  Instalar DriverPulse PRO Nativamente no seu PC Windows
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase">
                  .EXE / x64
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Baixe o executável para monitoramento contínuo de drivers, atualizações silenciosas e Game Boost em tempo real.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenExeModal}
            className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Baixar Instalador .EXE</span>
          </button>
        </div>
      )}

      {/* Categories Breakdown Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Categorias de Dispositivos e Status
          </h3>
          <button
            onClick={() => onOpenDriverTab()}
            className="text-xs text-cyan-400 hover:underline font-medium"
          >
            Ver Lista Completa ({drivers.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(categoriesMap).map(([catKey, catData]) => (
            <div
              key={catKey}
              onClick={() => onOpenDriverTab(catKey)}
              className="bg-slate-900/90 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 p-4 rounded-xl cursor-pointer transition-all duration-200 group shadow-md"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 transition">
                  {catData.icon}
                </div>
                {catData.outdated > 0 ? (
                  <span className="px-2 py-0.5 text-xs font-bold bg-amber-950 text-amber-400 border border-amber-800/80 rounded-full flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {catData.outdated} pendente{catData.outdated > 1 ? 's' : ''}
                  </span>
                ) : (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800/80 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    100% OK
                  </span>
                )}
              </div>

              <h4 className="font-bold text-slate-200 text-sm group-hover:text-cyan-300 transition">
                {catData.label}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {catData.total} dispositivo{catData.total > 1 ? 's' : ''} monitorado{catData.total > 1 ? 's' : ''}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
