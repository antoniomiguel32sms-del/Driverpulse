import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertTriangle, 
  Download, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Bot, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Clock, 
  Tag, 
  Layers,
  Zap,
  Info
} from 'lucide-react';
import { DriverComponent, DriverCategory, DriverStatus } from '../types';

interface DriverScannerProps {
  drivers: DriverComponent[];
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  onUpdateDriver: (driver: DriverComponent) => void;
  onRollbackDriver: (driver: DriverComponent) => void;
  onDiagnoseWithAi: (driver: DriverComponent) => void;
  onToggleIgnore: (driverId: string) => void;
  isScanning: boolean;
}

export const DriverScanner: React.FC<DriverScannerProps> = ({
  drivers,
  categoryFilter,
  setCategoryFilter,
  onUpdateDriver,
  onRollbackDriver,
  onDiagnoseWithAi,
  onToggleIgnore,
  isScanning,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'outdated' | 'up_to_date' | 'security'>('all');
  const [expandedDriverId, setExpandedDriverId] = useState<string | null>('gpu-nvidia-01');

  // Filtered drivers list
  const filteredDrivers = drivers.filter(d => {
    const matchesCategory = categoryFilter === 'all' || d.category === categoryFilter;
    const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          d.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          d.hardwareId.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesStatus = true;
    if (statusFilter === 'outdated') {
      matchesStatus = d.status === 'outdated' || d.status === 'security_patch';
    } else if (statusFilter === 'up_to_date') {
      matchesStatus = d.status === 'up_to_date';
    } else if (statusFilter === 'security') {
      matchesStatus = d.status === 'security_patch' || Boolean(d.cveAlerts && d.cveAlerts.length > 0);
    }

    return matchesCategory && matchesSearch && matchesStatus;
  });

  const outdatedCount = drivers.filter(d => d.status === 'outdated' || d.status === 'security_patch').length;

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Search Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              Gerenciador de Componentes & Drivers
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Verificação de assinaturas WHQL, patches de segurança CVE e atualizações seguras de kernel.
            </p>
          </div>

          {/* Quick Counter */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="px-3 py-1.5 rounded-lg bg-amber-950/80 text-amber-300 border border-amber-800/80 font-bold">
              {outdatedCount} Pendentes
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 font-bold">
              {drivers.length - outdatedCount} Atualizados
            </span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-800">
          
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar por nome, fabricante (NVIDIA, Realtek) ou ID PCI..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition"
            />
          </div>

          {/* Category Selector */}
          <div className="md:col-span-4 relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-200 appearance-none focus:outline-none transition cursor-pointer"
            >
              <option value="all">Todas as Categorias ({drivers.length})</option>
              <option value="gpu">Placa de Vídeo (GPU)</option>
              <option value="cpu_chipset">Processador & Chipset</option>
              <option value="audio">Áudio & Som</option>
              <option value="network">Rede & Wi-Fi</option>
              <option value="storage">Armazenamento NVMe/SSD</option>
              <option value="bluetooth">Bluetooth & USB</option>
              <option value="firmware">BIOS & Firmware</option>
              <option value="peripherals">Periféricos & HID</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Status Filter Tabs */}
          <div className="md:col-span-3 flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
            <button
              onClick={() => setStatusFilter('all')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                statusFilter === 'all' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tudo
            </button>
            <button
              onClick={() => setStatusFilter('outdated')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                statusFilter === 'outdated' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Pendent.
            </button>
            <button
              onClick={() => setStatusFilter('security')}
              className={`flex-1 py-1.5 rounded-lg transition ${
                statusFilter === 'security' ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              CVE/Patches
            </button>
          </div>

        </div>

      </div>

      {/* Scanning Indicator Bar */}
      {isScanning && (
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 border border-cyan-800/80 rounded-xl p-4 flex items-center space-x-3 text-cyan-300 animate-pulse">
          <Zap className="w-5 h-5 text-cyan-400 animate-spin" />
          <div className="text-xs sm:text-sm">
            <strong className="font-bold block">Varredura de Barramento Hardware em Execução...</strong>
            <span>Verificando hashes SHA256 do registro do Windows e assinaturas WHQL no catálogo global.</span>
          </div>
        </div>
      )}

      {/* Drivers List */}
      <div className="space-y-4">
        {filteredDrivers.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
            <Info className="w-8 h-8 text-slate-500 mx-auto" />
            <h3 className="font-bold text-slate-300 text-base">Nenhum driver encontrado</h3>
            <p className="text-xs">Tente alterar os filtros de categoria ou o termo de pesquisa.</p>
          </div>
        ) : (
          filteredDrivers.map(driver => {
            const isExpanded = expandedDriverId === driver.id;
            const isOutdated = driver.status === 'outdated' || driver.status === 'security_patch';

            return (
              <div
                key={driver.id}
                className={`bg-slate-900/90 border rounded-2xl transition-all duration-300 overflow-hidden shadow-lg ${
                  driver.status === 'security_patch'
                    ? 'border-rose-800/80 hover:border-rose-600/80 shadow-rose-950/20'
                    : isOutdated
                    ? 'border-amber-800/80 hover:border-amber-600/80 shadow-amber-950/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Main Card Header Row */}
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Left: Info */}
                  <div className="flex items-start space-x-3">
                    <div className={`p-3 rounded-xl border flex-shrink-0 mt-0.5 ${
                      driver.status === 'security_patch'
                        ? 'bg-rose-950 text-rose-400 border-rose-800'
                        : isOutdated
                        ? 'bg-amber-950 text-amber-400 border-amber-800'
                        : 'bg-slate-950 text-emerald-400 border-slate-800'
                    }`}>
                      {isOutdated ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-white text-base tracking-tight">
                          {driver.name}
                        </h3>

                        {/* Status Badges */}
                        {driver.status === 'security_patch' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-950 text-rose-300 border border-rose-800 uppercase tracking-wider flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-rose-400 inline" />
                            Patch Crítico CVE
                          </span>
                        )}

                        {driver.status === 'outdated' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800 uppercase tracking-wider">
                            Desatualizado
                          </span>
                        )}

                        {driver.status === 'up_to_date' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase tracking-wider">
                            WHQL Atualizado
                          </span>
                        )}

                        {driver.status === 'ignored' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700 uppercase tracking-wider">
                            Ignorado
                          </span>
                        )}

                        {driver.whqlCertified && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800/80" title="Windows Hardware Quality Labs Certified">
                            WHQL 100%
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1.5">
                        <span className="text-slate-300 font-medium">{driver.vendor}</span>
                        <span>•</span>
                        <span>
                          Versão Atual: <strong className="text-slate-200">{driver.currentVersion}</strong> ({driver.currentReleaseDate})
                        </span>
                        {isOutdated && (
                          <>
                            <span>→</span>
                            <span className="text-cyan-300 font-bold">
                              Nova Versão: v{driver.latestVersion} ({driver.latestReleaseDate})
                            </span>
                          </>
                        )}
                        <span>•</span>
                        <span>Tamanho: {driver.downloadSize}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center space-x-2 self-end md:self-center">
                    
                    {/* AI Diagnosis CTA */}
                    <button
                      onClick={() => onDiagnoseWithAi(driver)}
                      className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800/80 text-xs font-semibold transition"
                      title="Análise preditiva por IA Gemini"
                    >
                      <Bot className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="hidden sm:inline">Análise IA</span>
                    </button>

                    {/* Rollback Button if backup exists */}
                    {driver.backupAvailable && driver.status === 'up_to_date' && (
                      <button
                        onClick={() => onRollbackDriver(driver)}
                        className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition"
                        title="Reverter para versão anterior salva"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                        <span>Reverter</span>
                      </button>
                    )}

                    {/* Single Update Button */}
                    {isOutdated ? (
                      <button
                        onClick={() => onUpdateDriver(driver)}
                        className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition transform active:scale-95 cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-slate-950" />
                        <span>Instalar Agora</span>
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 rounded-xl bg-slate-950 text-slate-400 border border-slate-800 text-xs font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Sem Pendências
                      </span>
                    )}

                    {/* Expand Toggle */}
                    <button
                      onClick={() => setExpandedDriverId(isExpanded ? null : driver.id)}
                      className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition"
                      title="Ver detalhes de lançamento"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                  </div>

                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className="bg-slate-950/80 border-t border-slate-800/80 p-5 space-y-4 animate-fadeIn">
                    
                    {/* CVE Warnings if any */}
                    {driver.cveAlerts && driver.cveAlerts.length > 0 && (
                      <div className="bg-rose-950/60 border border-rose-800/80 rounded-xl p-3 text-rose-200 text-xs space-y-1">
                        <div className="flex items-center space-x-2 font-bold text-rose-400">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Alerta de Vulnerabilidade Crítica Identificada:</span>
                        </div>
                        {driver.cveAlerts.map((cve, idx) => (
                          <p key={idx} className="pl-6 font-mono text-[11px]">{cve}</p>
                        ))}
                      </div>
                    )}

                    {/* Release Notes & Technical Improvements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 space-y-2">
                        <h4 className="font-bold text-slate-200 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <FileText className="w-3.5 h-3.5 text-cyan-400" />
                          Notas de Lançamento da Versão v{driver.latestVersion}
                        </h4>
                        <p className="text-slate-300 leading-relaxed">
                          {driver.releaseNotes}
                        </p>
                      </div>

                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 space-y-2">
                        <h4 className="font-bold text-slate-200 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                          Melhorias de Desempenho & Estabilidade
                        </h4>
                        <ul className="space-y-1 text-slate-300">
                          {driver.improvements.map((imp, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-emerald-400 font-bold">•</span>
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Technical Hardware ID & Hash Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-900 text-[11px] text-slate-400 font-mono">
                      <div>
                        <span>Hardware ID: </span>
                        <strong className="text-slate-300">{driver.hardwareId}</strong>
                      </div>
                      <div>
                        <span>Hash Certificado WHQL: </span>
                        <strong className="text-slate-300">{driver.whqlHash}</strong>
                      </div>
                      <div className="flex items-center gap-2 font-sans">
                        <button
                          onClick={() => onToggleIgnore(driver.id)}
                          className="text-slate-400 hover:text-amber-400 underline"
                        >
                          {driver.status === 'ignored' ? 'Incluir nas atualizações' : 'Ignorar esta versão'}
                        </button>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
