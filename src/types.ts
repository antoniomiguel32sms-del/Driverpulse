export type DriverCategory = 
  | 'gpu' 
  | 'cpu_chipset' 
  | 'audio' 
  | 'network' 
  | 'storage' 
  | 'bluetooth' 
  | 'peripherals' 
  | 'firmware';

export type DriverStatus = 
  | 'outdated' 
  | 'up_to_date' 
  | 'security_patch' 
  | 'ignored' 
  | 'updating';

export type UpdateUrgency = 'critical' | 'high' | 'medium' | 'low' | 'none';

export interface DriverComponent {
  id: string;
  name: string;
  category: DriverCategory;
  vendor: string;
  currentVersion: string;
  currentReleaseDate: string;
  latestVersion: string;
  latestReleaseDate: string;
  status: DriverStatus;
  downloadSize: string;
  whqlCertified: boolean;
  whqlHash: string;
  urgency: UpdateUrgency;
  releaseNotes: string;
  improvements: string[];
  compatibilityScore: number;
  cveAlerts?: string[];
  hardwareId: string;
  backupAvailable: boolean;
  backedUpVersion?: string;
  installedAt?: string;
}

export interface SystemRestorePoint {
  id: string;
  title: string;
  createdAt: string;
  driversAffected: string[];
  size: string;
  status: 'valido' | 'corrompido' | 'restaurando';
}

export interface SystemHealth {
  score: number;
  totalComponents: number;
  outdatedCount: number;
  securityPatchesCount: number;
  lastScanDate: string;
  autoUpdateEnabled: boolean;
  restorePointsCount: number;
  whqlStrictOnly: boolean;
  quietMode: boolean;
  gameBoostEnabled: boolean;
  scheduleFrequency: 'diario' | 'semanal' | 'mensal' | 'desativado';
}

export type InstallStage = 'queued' | 'backup' | 'downloading' | 'verifying' | 'installing' | 'completed' | 'failed';

export interface UpdateProgress {
  componentId: string;
  componentName: string;
  stage: InstallStage;
  progress: number;
  logMessage: string;
}

export interface AIAssistanceRequest {
  componentName?: string;
  category?: string;
  currentVersion?: string;
  targetVersion?: string;
  userQuery?: string;
  gameOrAppTarget?: string;
}

export interface AIAssistanceResponse {
  summary: string;
  recommendations: string[];
  riskLevel: 'baixa' | 'média' | 'alta';
  compatibilityNotes: string;
  performanceBoostEstimate: string;
  suggestedAction: string;
}

export interface DriverLogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  componentName: string;
  message: string;
}
