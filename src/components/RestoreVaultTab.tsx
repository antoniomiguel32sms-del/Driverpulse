import React, { useState } from 'react';
import { 
  RotateCcw, 
  ShieldCheck, 
  Plus, 
  HardDrive, 
  CheckCircle2, 
  Download, 
  Clock, 
  Layers, 
  Trash2,
  FileText
} from 'lucide-react';
import { SystemRestorePoint, DriverComponent } from '../types';

interface RestoreVaultTabProps {
  restorePoints: SystemRestorePoint[];
  drivers: DriverComponent[];
  onCreateRestorePoint: (title: string, driverNames: string[]) => void;
  onRollbackDriver: (driver: DriverComponent) => void;
  onRestorePointTrigger: (point: SystemRestorePoint) => void;
}

export const RestoreVaultTab: React.FC<RestoreVaultTabProps> = ({
  restorePoints,
  drivers,
  onCreateRestorePoint,
  onRollbackDriver,
  onRestorePointTrigger,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const backedUpDrivers = drivers.filter(d => d.backupAvailable);

  const handleCreateManualPoint = () => {
    const title = newTitle.trim() || `Ponto_Manual_${new Date().toISOString().slice(0, 10)}`;
    onCreateRestorePoint(title, drivers.map(d => d.name));
    setNewTitle('');
    setShowCreateModal(false);
  };

  const handleExportManifest = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      restorePoints,
      backedUpDrivers,
      exportDate: new Date().toISOString()
    }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `DriverPulse_Backup_Manifest_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-indigo-950 border border-indigo-800 text-indigo-400">
              <RotateCcw className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Cofre de Restauração & Backups de Kernel
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Garantia de segurança operacional com reversão instantânea de drivers e pontos do VSS do Windows.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Criar Ponto de Restauração</span>
            </button>

            <button
              onClick={handleExportManifest}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition"
              title="Exportar manifesto de backups em JSON"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Exportar JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: System Restore Points vs Drivers Backups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* System Restore Points */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Pontos de Restauração do Sistema ({restorePoints.length})</span>
            </div>
            <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              VSS Ativo
            </span>
          </div>

          <div className="space-y-3">
            {restorePoints.map(rp => (
              <div
                key={rp.id}
                className="bg-slate-950/80 border border-slate-800 hover:border-slate-700 p-4 rounded-xl space-y-3 transition shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-200 text-xs sm:text-sm truncate">
                    {rp.title}
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
                    Válido ({rp.size})
                  </span>
                </div>

                <div className="text-xs text-slate-400 space-y-1">
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Criado em: <strong className="text-slate-300">{rp.createdAt}</strong></span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-400 mt-0.5" />
                    <span>Afeta: {rp.driversAffected.slice(0, 2).join(', ')}{rp.driversAffected.length > 2 ? '...' : ''}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-900 flex justify-end">
                  <button
                    onClick={() => onRestorePointTrigger(rp)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-950 hover:bg-indigo-900 text-indigo-300 border border-indigo-800 text-xs font-semibold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restaurar Este Ponto</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backed Up Individual Drivers */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-slate-200 font-bold text-sm">
              <HardDrive className="w-4 h-4 text-cyan-400" />
              <span>Backups Individuais de Kernel ({backedUpDrivers.length})</span>
            </div>
            <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              Assinaturas WHQL
            </span>
          </div>

          <div className="space-y-3">
            {backedUpDrivers.map(driver => (
              <div
                key={driver.id}
                className="bg-slate-950/80 border border-slate-800 hover:border-slate-700 p-4 rounded-xl space-y-3 transition shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-200 text-xs sm:text-sm truncate">
                    {driver.name}
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    Backup v{driver.backedUpVersion || driver.currentVersion}
                  </span>
                </div>

                <div className="text-xs text-slate-400 space-y-1">
                  <p>Fabricante: <strong className="text-slate-300">{driver.vendor}</strong></p>
                  <p className="font-mono text-[11px] text-slate-500">ID: {driver.hardwareId}</p>
                </div>

                <div className="pt-2 border-t border-slate-900 flex justify-end">
                  <button
                    onClick={() => onRollbackDriver(driver)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-950 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reverter para v{driver.backedUpVersion || driver.currentVersion}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Manual Restore Point Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              Criar Novo Ponto de Restauração
            </h3>
            <p className="text-xs text-slate-400">
              Digite um nome identificador para salvar a imagem dos drivers atuais no repositório do Windows.
            </p>

            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Ex: Ponto_Manual_Antes_De_Jogar"
              className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-200 focus:outline-none transition"
            />

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateManualPoint}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-bold shadow-md hover:from-cyan-400 hover:to-indigo-500 transition"
              >
                Salvar Ponto
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
