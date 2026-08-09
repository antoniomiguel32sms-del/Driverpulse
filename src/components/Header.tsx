import React from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  RotateCcw, 
  Wrench, 
  Settings, 
  Zap, 
  Activity,
  Bot,
  Download
} from 'lucide-react';
import { SystemHealth } from '../types';

interface HeaderProps {
  activeTab: 'overview' | 'drivers' | 'ai_troubleshoot' | 'restore_vault' | 'settings';
  setActiveTab: (tab: 'overview' | 'drivers' | 'ai_troubleshoot' | 'restore_vault' | 'settings') => void;
  health: SystemHealth;
  isScanning: boolean;
  onStartScan: () => void;
  outdatedCount: number;
  isChristmasTheme: boolean;
  onToggleChristmasTheme: () => void;
  onOpenExeModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  health,
  isScanning,
  onStartScan,
  outdatedCount,
  isChristmasTheme,
  onToggleChristmasTheme,
  onOpenExeModal,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-emerald-500 shadow-lg shadow-cyan-500/20">
              <Zap className="w-5 h-5 text-white animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
                  DriverPulse
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 uppercase tracking-wider">
                  PRO AUTO
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400 inline" />
                Segurança WHQL Verificada
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800/80">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Painel</span>
            </button>

            <button
              onClick={() => setActiveTab('drivers')}
              className={`relative flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'drivers'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Drivers</span>
              {outdatedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-xs font-bold bg-amber-500 text-slate-950 rounded-full animate-pulse">
                  {outdatedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('ai_troubleshoot')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'ai_troubleshoot'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>Diagnóstico IA</span>
            </button>

            <button
              onClick={() => setActiveTab('restore_vault')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'restore_vault'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restauração</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'settings'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Ajustes</span>
            </button>
          </nav>

          {/* Quick Actions & Status */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Download EXE Installer for PC */}
            <button
              onClick={onOpenExeModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-md transition border border-cyan-400/40 cursor-pointer"
              title="Baixar Instalador Executável .EXE para PC"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Baixar .EXE</span>
            </button>

            {/* Christmas Theme Toggle */}
            <button
              onClick={onToggleChristmasTheme}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border shadow-md cursor-pointer ${
                isChristmasTheme
                  ? 'bg-gradient-to-r from-red-600 via-emerald-600 to-amber-500 text-white border-amber-300 shadow-red-500/30 animate-pulse'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-red-500/50'
              }`}
              title="Ativar/Desativar Tema Especial de Natal"
            >
              <span className="text-base">🎅</span>
              <span className="hidden sm:inline">
                {isChristmasTheme ? 'Natal Ativado' : 'Tema de Natal'}
              </span>
            </button>

            {/* Health Meter pill */}
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-slate-400">Saúde do Sistema:</span>
              <span
                className={`font-bold px-2 py-0.5 rounded ${
                  health.score >= 80
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/80'
                    : health.score >= 60
                    ? 'bg-amber-950 text-amber-400 border border-amber-800/80'
                    : 'bg-rose-950 text-rose-400 border border-rose-800/80'
                }`}
              >
                {health.score}%
              </span>
            </div>

            {/* Scan Button */}
            <button
              onClick={onStartScan}
              disabled={isScanning}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 shadow-lg ${
                isScanning
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-emerald-500/20 active:scale-95'
              }`}
            >
              <Zap className={`w-4 h-4 ${isScanning ? 'animate-spin text-cyan-400' : 'text-slate-950'}`} />
              <span>{isScanning ? 'Escaneando Barramento...' : 'Escanear Agora'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-800/80 text-xs font-medium text-slate-400">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'overview' ? 'text-cyan-400 font-bold' : ''}`}
          >
            <Activity className="w-4 h-4" />
            <span>Painel</span>
          </button>
          <button
            onClick={() => setActiveTab('drivers')}
            className={`flex flex-col items-center gap-1 relative ${activeTab === 'drivers' ? 'text-cyan-400 font-bold' : ''}`}
          >
            <Cpu className="w-4 h-4" />
            <span>Drivers ({outdatedCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('ai_troubleshoot')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'ai_troubleshoot' ? 'text-cyan-400 font-bold' : ''}`}
          >
            <Bot className="w-4 h-4" />
            <span>Diagnóstico</span>
          </button>
          <button
            onClick={() => setActiveTab('restore_vault')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'restore_vault' ? 'text-cyan-400 font-bold' : ''}`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restauração</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-cyan-400 font-bold' : ''}`}
          >
            <Settings className="w-4 h-4" />
            <span>Ajustes</span>
          </button>
        </div>

      </div>
    </header>
  );
};
