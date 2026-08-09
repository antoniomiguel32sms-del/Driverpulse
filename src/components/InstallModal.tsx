import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Terminal, 
  Cpu, 
  RotateCcw, 
  Zap,
  Download,
  Gamepad2
} from 'lucide-react';
import { DriverComponent, UpdateProgress } from '../types';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDrivers: DriverComponent[];
  gameBoostEnabled?: boolean;
  onCompleteInstall: (installedIds: string[]) => void;
  onCreateRestorePoint: (title: string, driverNames: string[]) => void;
}

export const InstallModal: React.FC<InstallModalProps> = ({
  isOpen,
  onClose,
  selectedDrivers,
  gameBoostEnabled = true,
  onCompleteInstall,
  onCreateRestorePoint,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentProgress, setCurrentProgress] = useState<UpdateProgress | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [autoReboot, setAutoReboot] = useState(false);

  useEffect(() => {
    if (!isOpen || selectedDrivers.length === 0) {
      setCurrentIndex(0);
      setCompletedIds([]);
      setLogs([]);
      setIsFinished(false);
      return;
    }

    // Auto-installer state machine runner
    let isCancelled = false;
    
    const runInstallation = async () => {
      const restoreTitle = `DriverPulse_PreUpdate_${new Date().toISOString().slice(0, 10)}`;
      onCreateRestorePoint(restoreTitle, selectedDrivers.map(d => d.name));
      
      const hasGpuDriver = selectedDrivers.some(d => d.category === 'gpu');

      const initialLogs = [
        `[${new Date().toLocaleTimeString()}] INICIANDO SEQUÊNCIA DE ATUALIZAÇÃO SEGURA...`,
        `[${new Date().toLocaleTimeString()}] Ponto de Restauração "${restoreTitle}" criado com sucesso no VSS.`,
        `[${new Date().toLocaleTimeString()}] Validação de espaço em disco e privilégios de Administrador concluídos.`,
      ];

      if (gameBoostEnabled && hasGpuDriver) {
        initialLogs.push(
          `[${new Date().toLocaleTimeString()}] 🚀 [GAME BOOST] Ativado! Suspendendo 14 serviços de fundo do Windows (SysMain, Telemetria, Spooler, Indexador)...`,
          `[${new Date().toLocaleTimeString()}] ⚡ [GAME BOOST] Liberados +850 MB de VRAM/RAM para instalação limpa e ultraestável do driver gráfico.`
        );
      }

      setLogs(initialLogs);

      if (gameBoostEnabled && hasGpuDriver) {
        await new Promise(r => setTimeout(r, 900));
      }

      for (let i = 0; i < selectedDrivers.length; i++) {
        if (isCancelled) break;
        const driver = selectedDrivers[i];
        setCurrentIndex(i);

        // Stage 1: Backup
        setCurrentProgress({
          componentId: driver.id,
          componentName: driver.name,
          stage: 'backup',
          progress: 15,
          logMessage: `Efetuando backup dos arquivos .inf/.sys da versão v${driver.currentVersion}...`
        });
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [${driver.name}] Backup da versão v${driver.currentVersion} salvo no Cofre.`]);
        await new Promise(r => setTimeout(r, 600));

        // Stage 2: Downloading
        setCurrentProgress({
          componentId: driver.id,
          componentName: driver.name,
          stage: 'downloading',
          progress: 45,
          logMessage: `Baixando pacote verificado de ${driver.downloadSize} de servidores com CDN segura...`
        });
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [${driver.name}] Pacote v${driver.latestVersion} baixado (SHA256 OK).`]);
        await new Promise(r => setTimeout(r, 800));

        // Stage 3: Verifying WHQL
        setCurrentProgress({
          componentId: driver.id,
          componentName: driver.name,
          stage: 'verifying',
          progress: 70,
          logMessage: `Verificando assinatura digital WHQL (${driver.whqlHash.slice(0, 20)}...)...`
        });
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [${driver.name}] Assinatura digital do certificado WHQL confirmada.`]);
        await new Promise(r => setTimeout(r, 600));

        // Stage 4: Installing
        setCurrentProgress({
          componentId: driver.id,
          componentName: driver.name,
          stage: 'installing',
          progress: 90,
          logMessage: `Injetando drivers no repositório PnP e inicializando kernel...`
        });
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [${driver.name}] Instalação silenciosa e registro de hardware concluídos.`]);
        await new Promise(r => setTimeout(r, 900));

        // Stage 5: Complete
        setCurrentProgress({
          componentId: driver.id,
          componentName: driver.name,
          stage: 'completed',
          progress: 100,
          logMessage: `Componente v${driver.latestVersion} ativado e operacional.`
        });
        setCompletedIds(prev => [...prev, driver.id]);
        await new Promise(r => setTimeout(r, 300));
      }

      if (!isCancelled) {
        if (gameBoostEnabled && hasGpuDriver) {
          setLogs(prev => [
            ...prev,
            `[${new Date().toLocaleTimeString()}] 🎮 [GAME BOOST] Restaurando serviços de fundo do Windows para operação padrão...`
          ]);
        }
        setIsFinished(true);
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] >>> TODAS AS ATUALIZAÇÕES FORAM APLICADAS COM SUCESSO! <<<`,
          `[${new Date().toLocaleTimeString()}] Dispositivos de hardware operando com 100% de estabilidade.`
        ]);
        onCompleteInstall(selectedDrivers.map(d => d.id));
      }
    };

    runInstallation();

    return () => {
      isCancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const totalDrivers = selectedDrivers.length;
  const overallPercentage = Math.round(((completedIds.length) / (totalDrivers || 1)) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl space-y-0">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {isFinished ? 'Instalação de Drivers Concluída!' : 'Atualizador Automático em Execução'}
              </h3>
              <p className="text-xs text-slate-400">
                {isFinished
                  ? `${completedIds.length} componentes foram atualizados com segurança.`
                  : `Processando ${currentIndex + 1} de ${totalDrivers} componentes...`}
              </p>
            </div>
          </div>

          {isFinished && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Master Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Progresso Geral da Fila ({completedIds.length} / {totalDrivers})</span>
              <span className="text-cyan-400">{isFinished ? '100%' : `${overallPercentage}%`}</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${isFinished ? 100 : overallPercentage}%` }}
              />
            </div>
          </div>

          {/* Active Component Progress Card */}
          {!isFinished && currentProgress && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-cyan-300 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  {currentProgress.componentName}
                </span>
                <span className="text-emerald-400 font-semibold">{currentProgress.stage.toUpperCase()} ({currentProgress.progress}%)</span>
              </div>
              <p className="text-xs text-slate-400 italic">
                {currentProgress.logMessage}
              </p>
            </div>
          )}

          {/* Installation Terminal Logs */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                Logs da Instalação do Sistema
              </span>
              <span className="text-[10px] text-slate-500 font-mono">WHQL Kernel VSS Agent</span>
            </div>

            <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 h-40 overflow-y-auto font-mono text-[11px] text-emerald-400/90 space-y-1 leading-relaxed shadow-inner">
              {logs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-slate-600 font-bold">&gt;</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Completion Status & Reboot Prompt */}
          {isFinished && (
            <div className="bg-emerald-950/50 border border-emerald-800/80 rounded-xl p-4 text-emerald-200 text-xs space-y-3">
              <div className="flex items-center space-x-2 font-bold text-emerald-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Atualização do Sistema Finalizada com Sucesso!</span>
              </div>
              <p className="text-slate-300">
                Todos os drivers foram registrados no Windows PnP e verificados quanto a assinaturas de segurança. Seus backups foram guardados no Cofre de Restauração.
              </p>
              
              <div className="flex items-center space-x-2 pt-2 border-t border-emerald-900/60">
                <input
                  type="checkbox"
                  id="rebootCheck"
                  checked={autoReboot}
                  onChange={(e) => setAutoReboot(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500"
                />
                <label htmlFor="rebootCheck" className="text-slate-300 cursor-pointer">
                  Simular reinicialização rápida do serviço de drivers após fechar
                </label>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Ponto de restauração mantido por 30 dias.</span>
          </div>

          {isFinished ? (
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold text-xs sm:text-sm shadow-lg hover:from-emerald-400 hover:to-cyan-400 transition"
            >
              Concluir & Voltar ao Painel
            </button>
          ) : (
            <button
              disabled
              className="px-5 py-2 rounded-xl bg-slate-800 text-slate-500 font-semibold text-xs cursor-not-allowed"
            >
              Aguarde a Instalação...
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
