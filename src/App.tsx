import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SystemOverview } from './components/SystemOverview';
import { DriverScanner } from './components/DriverScanner';
import { InstallModal } from './components/InstallModal';
import { AIDriverAdvisorModal } from './components/AIDriverAdvisorModal';
import { TroubleshooterTab } from './components/TroubleshooterTab';
import { RestoreVaultTab } from './components/RestoreVaultTab';
import { SettingsTab } from './components/SettingsTab';
import { ExeInstallerModal } from './components/ExeInstallerModal';
import { SnowEffect } from './components/SnowEffect';
import { ChristmasSantaWidget } from './components/ChristmasSantaWidget';
import { 
  INITIAL_DRIVERS, 
  INITIAL_RESTORE_POINTS, 
  INITIAL_HEALTH 
} from './data/mockDrivers';
import { DriverComponent, SystemRestorePoint, SystemHealth } from './types';
import { detectLocalHardware, DetectedSystemInfo } from './utils/hardwareDetector';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function App() {
  const [drivers, setDrivers] = useState<DriverComponent[]>(INITIAL_DRIVERS);
  const [restorePoints, setRestorePoints] = useState<SystemRestorePoint[]>(INITIAL_RESTORE_POINTS);
  const [health, setHealth] = useState<SystemHealth>(INITIAL_HEALTH);
  
  const [activeTab, setActiveTab] = useState<'overview' | 'drivers' | 'ai_troubleshoot' | 'restore_vault' | 'settings'>('overview');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  
  const [isChristmasTheme, setIsChristmasTheme] = useState<boolean>(true);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [installModalOpen, setInstallModalOpen] = useState<boolean>(false);
  const [exeModalOpen, setExeModalOpen] = useState<boolean>(false);
  const [selectedForInstall, setSelectedForInstall] = useState<DriverComponent[]>([]);
  
  const [advisorModalOpen, setAdvisorModalOpen] = useState<boolean>(false);
  const [advisorDriver, setAdvisorDriver] = useState<DriverComponent | null>(null);
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [systemInfo, setSystemInfo] = useState<DetectedSystemInfo>({
    osName: 'Windows 11 Pro 64-bit',
    cpuCores: 8,
    memoryGb: 16,
    gpuRenderer: 'NVIDIA GeForce RTX 4080 Super',
    gpuVendor: 'NVIDIA Corporation',
    browserAgent: '',
    isWebGPUAvailable: true,
    screenResolution: '1920x1080',
    language: 'pt-BR',
    onlineStatus: true
  });

  useEffect(() => {
    const info = detectLocalHardware();
    setSystemInfo(info);
  }, []);

  // Helper to show notification toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Recalculate health score whenever drivers change
  useEffect(() => {
    const outdated = drivers.filter(d => (d.status === 'outdated' || d.status === 'security_patch'));
    const total = drivers.length;
    const score = Math.max(20, Math.round(((total - outdated.length) / total) * 100));

    setHealth(prev => ({
      ...prev,
      score,
      totalComponents: total,
      outdatedCount: outdated.length,
      securityPatchesCount: drivers.filter(d => d.status === 'security_patch').length,
    }));
  }, [drivers]);

  // Start Hardware Bus Scanning simulation
  const handleStartScan = () => {
    setIsScanning(true);
    showToast("Iniciando varredura profunda de barramento PCI/USB e verificação WHQL...");

    setTimeout(() => {
      setIsScanning(false);
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setHealth(prev => ({
        ...prev,
        lastScanDate: `Hoje, às ${nowTime}`
      }));
      showToast("Varredura concluída! Dispositivos e assinaturas de segurança atualizados.");
    }, 2500);
  };

  // Open batch install modal
  const handleUpdateAll = () => {
    const outdated = drivers.filter(d => d.status === 'outdated' || d.status === 'security_patch');
    if (outdated.length === 0) {
      showToast("Todos os componentes já estão na versão WHQL mais recente.");
      return;
    }
    setSelectedForInstall(outdated);
    setInstallModalOpen(true);
  };

  // Open single driver install modal
  const handleUpdateDriver = (driver: DriverComponent) => {
    setSelectedForInstall([driver]);
    setInstallModalOpen(true);
  };

  // AI Diagnosis modal opener
  const handleDiagnoseWithAi = (driver: DriverComponent) => {
    setAdvisorDriver(driver);
    setAdvisorModalOpen(true);
  };

  // Toggle ignore driver
  const handleToggleIgnore = (driverId: string) => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driverId) {
        const nextStatus = d.status === 'ignored' ? 'outdated' : 'ignored';
        return { ...d, status: nextStatus };
      }
      return d;
    }));
    showToast("Status de atualização do driver alterado com sucesso.");
  };

  // Rollback single driver
  const handleRollbackDriver = (driver: DriverComponent) => {
    setDrivers(prev => prev.map(d => {
      if (d.id === driver.id) {
        return {
          ...d,
          status: 'up_to_date',
          currentVersion: d.backedUpVersion || d.currentVersion,
          installedAt: new Date().toLocaleDateString('pt-BR')
        };
      }
      return d;
    }));
    showToast(`Driver [${driver.name}] revertido para a versão anterior com sucesso!`);
  };

  // Create Restore Point
  const handleCreateRestorePoint = (title: string, driverNames: string[]) => {
    const newPoint: SystemRestorePoint = {
      id: `rp-${Date.now()}`,
      title,
      createdAt: `${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      driversAffected: driverNames,
      size: `${Math.floor(Math.random() * 300 + 400)} MB`,
      status: 'valido'
    };
    setRestorePoints(prev => [newPoint, ...prev]);
  };

  // Trigger restore point rollback
  const handleRestorePointTrigger = (point: SystemRestorePoint) => {
    setDrivers(INITIAL_DRIVERS);
    showToast(`Sistema restaurado para o ponto "${point.title}". Todos os drivers foram sincronizados.`);
  };

  // Complete install handler
  const handleCompleteInstall = (installedIds: string[]) => {
    setDrivers(prev => prev.map(d => {
      if (installedIds.includes(d.id)) {
        return {
          ...d,
          status: 'up_to_date',
          backedUpVersion: d.currentVersion,
          currentVersion: d.latestVersion,
          currentReleaseDate: d.latestReleaseDate,
          backupAvailable: true,
          installedAt: new Date().toLocaleDateString('pt-BR')
        };
      }
      return d;
    }));
    showToast(`${installedIds.length} driver(s) foram atualizados e ativados no kernel.`);
  };

  const outdatedCount = drivers.filter(d => d.status === 'outdated' || d.status === 'security_patch').length;

  return (
    <div className={`min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 transition-colors duration-500 ${
      isChristmasTheme ? 'bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900' : 'bg-slate-950'
    }`}>
      
      {/* Christmas Snowfall Effect */}
      {isChristmasTheme && <SnowEffect />}

      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 max-w-md bg-slate-900 border border-cyan-500/80 rounded-xl p-4 shadow-2xl flex items-center justify-between space-x-3 text-xs sm:text-sm text-slate-200 animate-slideIn">
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Christmas Festive Top Ribbon */}
      {isChristmasTheme && (
        <div className="bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 py-1 text-center text-[11px] font-bold text-white tracking-wider uppercase flex items-center justify-center gap-2 shadow-md z-30">
          <span>🎄</span>
          <span>Edição Especial de Natal DriverPulse Auto PRO • Boas Festas!</span>
          <span>🎁</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        health={health}
        isScanning={isScanning}
        onStartScan={handleStartScan}
        outdatedCount={outdatedCount}
        isChristmasTheme={isChristmasTheme}
        onToggleChristmasTheme={() => {
          const next = !isChristmasTheme;
          setIsChristmasTheme(next);
          showToast(`Tema de Natal ${next ? 'ATIVADO 🎅' : 'DESATIVADO'}`);
        }}
        onOpenExeModal={() => setExeModalOpen(true)}
      />

      {/* Page Body View Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'overview' && (
          <SystemOverview
            health={health}
            drivers={drivers}
            systemInfo={systemInfo}
            onUpdateAll={handleUpdateAll}
            onOpenDriverTab={(catKey) => {
              if (catKey) setCategoryFilter(catKey);
              setActiveTab('drivers');
            }}
            onOpenAiTroubleshoot={() => setActiveTab('ai_troubleshoot')}
            onOpenExeModal={() => setExeModalOpen(true)}
            isScanning={isScanning}
            onStartScan={handleStartScan}
          />
        )}

        {activeTab === 'drivers' && (
          <DriverScanner
            drivers={drivers}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            onUpdateDriver={handleUpdateDriver}
            onRollbackDriver={handleRollbackDriver}
            onDiagnoseWithAi={handleDiagnoseWithAi}
            onToggleIgnore={handleToggleIgnore}
            isScanning={isScanning}
          />
        )}

        {activeTab === 'ai_troubleshoot' && (
          <TroubleshooterTab
            drivers={drivers}
            onOpenDriverTab={(catKey) => {
              if (catKey) setCategoryFilter(catKey);
              setActiveTab('drivers');
            }}
            onRollbackDriver={handleRollbackDriver}
          />
        )}

        {activeTab === 'restore_vault' && (
          <RestoreVaultTab
            restorePoints={restorePoints}
            drivers={drivers}
            onCreateRestorePoint={handleCreateRestorePoint}
            onRollbackDriver={handleRollbackDriver}
            onRestorePointTrigger={handleRestorePointTrigger}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            health={health}
            setHealth={setHealth}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Interactive Modals */}
      <InstallModal
        isOpen={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        selectedDrivers={selectedForInstall}
        gameBoostEnabled={health.gameBoostEnabled}
        onCompleteInstall={handleCompleteInstall}
        onCreateRestorePoint={handleCreateRestorePoint}
      />

      <AIDriverAdvisorModal
        isOpen={advisorModalOpen}
        onClose={() => setAdvisorModalOpen(false)}
        driver={advisorDriver}
        onInstallDriver={(d) => {
          setAdvisorModalOpen(false);
          handleUpdateDriver(d);
        }}
      />

      <ExeInstallerModal
        isOpen={exeModalOpen}
        onClose={() => setExeModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Interactive Christmas Miniature Santa Widget */}
      {isChristmasTheme && (
        <ChristmasSantaWidget
          outdatedCount={outdatedCount}
          healthScore={health.score}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-400">DriverPulse Auto PRO</span>
            <span>•</span>
            <span>Certificado WHQL Windows 11 / 10 (64-bit)</span>
          </div>
          <div>
            <span>Sistema PnP Kernel Agent &copy; {new Date().getFullYear()} DriverPulse Security.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
