import { DriverComponent, SystemRestorePoint, SystemHealth } from '../types';

export const INITIAL_DRIVERS: DriverComponent[] = [
  {
    id: 'gpu-nvidia-01',
    name: 'NVIDIA GeForce RTX 4080 Super (Game Ready)',
    category: 'gpu',
    vendor: 'NVIDIA Corporation',
    currentVersion: '551.23',
    currentReleaseDate: '2024-01-24',
    latestVersion: '560.81',
    latestReleaseDate: '2026-07-28',
    status: 'outdated',
    downloadSize: '685 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: 8f92a3c71109be4d19318a09bcde32f9104059a91204',
    urgency: 'critical',
    releaseNotes: 'Adiciona suporte ao DLSS 3.7 Ray Reconstruction em jogos recentes. Corrige vazamento de VRAM no Direct3D 12 e melhora estabilidade em renderizadores 3D.',
    improvements: [
      '+18% em eficiência Ray Tracing no Cyberpunk 2077 & Unreal Engine 5.4',
      'Correção do erro TDR (Timeout Detection and Recovery) em monitores 240Hz G-Sync',
      'Patch de segurança de driver de kernel (CVE-2026-1934)'
    ],
    compatibilityScore: 98,
    cveAlerts: ['CVE-2026-1934 - Execução remota de código via buffer no display driver'],
    hardwareId: 'PCI\\VEN_10DE&DEV_2704&SUBSYS_37041462',
    backupAvailable: true,
    backedUpVersion: '551.23'
  },
  {
    id: 'cpu-intel-01',
    name: 'Intel Core i9-14900K Chipset & Serial IO Driver',
    category: 'cpu_chipset',
    vendor: 'Intel Corporation',
    currentVersion: '10.1.19222.8341',
    currentReleaseDate: '2023-11-10',
    latestVersion: '10.1.19910.8402',
    latestReleaseDate: '2026-06-12',
    status: 'security_patch',
    downloadSize: '42 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: 4b18c0291dfa304859a11032bc910a3901192',
    urgency: 'critical',
    releaseNotes: 'Atualização crítica de microcódigo e gerenciamento térmico/energia Intel Thread Director para otimização de estabilidade dos P-cores e E-cores.',
    improvements: [
      'Estabilização de tensão em carga de pico e mitigação de picos elétricos',
      'Aumento na velocidade de troca de contexto PCIe Gen 5 x16',
      'Melhoria na calibração de latência da memória DDR5 XMP'
    ],
    compatibilityScore: 100,
    cveAlerts: ['CVE-2026-0041 - Elevação de privilégios de sistema no Intel Management Engine'],
    hardwareId: 'PCI\\VEN_8086&DEV_A780&SUBSYS_7D251458',
    backupAvailable: true,
    backedUpVersion: '10.1.19222.8341'
  },
  {
    id: 'audio-realtek-01',
    name: 'Realtek High Definition Audio Driver (ALC1220 Codec)',
    category: 'audio',
    vendor: 'Realtek Semiconductor Corp.',
    currentVersion: '6.0.9239.1',
    currentReleaseDate: '2022-09-15',
    latestVersion: '6.0.9650.1',
    latestReleaseDate: '2026-05-20',
    status: 'outdated',
    downloadSize: '184 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: c300a891f28091129bc781033bc420198762',
    urgency: 'medium',
    releaseNotes: 'Otimização para áudio espacial 7.1 Surround, ASIO 2.3 de baixa latência e redução de chiados em saídas ópticas S/PDIF.',
    improvements: [
      'Redução de ruído de fundo no microfone via DSP de isolamento de voz',
      'Suporte nativo a taxas de amostragem de 32-bit / 192kHz',
      'Resolvido o problema de atraso no canal estéreo via conexão jack 3.5mm'
    ],
    compatibilityScore: 95,
    hardwareId: 'HDAUDIO\\FUNC_01&VEN_10EC&DEV_0B00&SUBSYS_10438760',
    backupAvailable: false
  },
  {
    id: 'net-intel-01',
    name: 'Intel Wi-Fi 6E AX211 160MHz Wireless Adapter',
    category: 'network',
    vendor: 'Intel Corporation',
    currentVersion: '22.190.0.4',
    currentReleaseDate: '2023-08-01',
    latestVersion: '23.40.0.2',
    latestReleaseDate: '2026-07-02',
    status: 'outdated',
    downloadSize: '38 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: e821094ba1922c0182937e0129bc110291a',
    urgency: 'high',
    releaseNotes: 'Atualização do protocolo Wi-Fi 6GHz para suporte ao WPA3-Enterprise e roaming ultrarrápido 802.11k/v/r em redes de alto tráfego.',
    improvements: [
      'Diminuição do ping em até 35% em conexões de banda de 6GHz',
      'Melhoria na reconexão automática após suspensão do sistema',
      'Correção de desconexões esporádicas ao transmitir vídeos em 4K HDR'
    ],
    compatibilityScore: 99,
    hardwareId: 'PCI\\VEN_8086&DEV_7AF0&SUBSYS_00748086',
    backupAvailable: true,
    backedUpVersion: '22.190.0.4'
  },
  {
    id: 'storage-samsung-01',
    name: 'Samsung NVMe Controller (990 PRO 2TB SSD)',
    category: 'storage',
    vendor: 'Samsung Electronics Co., Ltd.',
    currentVersion: '3.3.0.2003',
    currentReleaseDate: '2023-02-14',
    latestVersion: '3.4.1.2405',
    latestReleaseDate: '2026-04-18',
    status: 'outdated',
    downloadSize: '15 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: 7d101293c12a819b120c1928bc71629d',
    urgency: 'high',
    releaseNotes: 'Melhorias de firmware no algoritmo DirectStorage do Windows 11 para taxas de leitura sequencial atingindo até 7450 MB/s sem gargalo no cache SLC.',
    improvements: [
      'Aumento no IOPS aleatório em leituras de arquivos pequenos (4K QD32)',
      'Prevenção de desgaste excessivo de células de memória V-NAND',
      'Relatórios S.M.A.R.T. aprimorados e leituras de temperatura precisas'
    ],
    compatibilityScore: 100,
    hardwareId: 'PCI\\VEN_144D&DEV_A80A&SUBSYS_A801144D',
    backupAvailable: true,
    backedUpVersion: '3.3.0.2003'
  },
  {
    id: 'bt-intel-01',
    name: 'Intel Wireless Bluetooth 5.3 Adapter',
    category: 'bluetooth',
    vendor: 'Intel Corporation',
    currentVersion: '23.20.0.1',
    currentReleaseDate: '2024-02-01',
    latestVersion: '23.20.0.1',
    latestReleaseDate: '2024-02-01',
    status: 'up_to_date',
    downloadSize: '24 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: 12903ab9102c91823bc01928371c102',
    urgency: 'none',
    releaseNotes: 'Driver atualizado com suporte completo a LE Audio e emparelhamento rápido Swift Pair no Windows 11.',
    improvements: [
      'Conexão estável com até 4 dispositivos simultâneos',
      'Desempenho LE Audio de baixíssima latência com fones de ouvido compatíveis'
    ],
    compatibilityScore: 100,
    hardwareId: 'USB\\VID_8087&PID_0033&REV_0002',
    backupAvailable: true,
    backedUpVersion: '23.20.0.1',
    installedAt: '2026-03-01'
  },
  {
    id: 'firmware-asus-01',
    name: 'ASUS ROG STRIX Z790-E GAMING System BIOS / UEFI',
    category: 'firmware',
    vendor: 'ASUSTeK COMPUTER INC.',
    currentVersion: '1801',
    currentReleaseDate: '2023-12-05',
    latestVersion: '2202',
    latestReleaseDate: '2026-07-01',
    status: 'outdated',
    downloadSize: '16 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: e01923bc781923180231920839120893012',
    urgency: 'critical',
    releaseNotes: 'Atualização de BIOS com novo perfil ASUS Performance Enhancement 3.0, suporte a memórias DDR5 de até 8000MHz e proteção de voltagem de CPU.',
    improvements: [
      'Correção do limite de energia da CPU de 14ª geração em overclock automático',
      'Melhoria no tempo de postagem/boot em até 4 segundos',
      'Atualização de código AGESA/ME-Update'
    ],
    compatibilityScore: 97,
    hardwareId: 'BIOS\\ASUS_ROG_Z790E_2202',
    backupAvailable: true,
    backedUpVersion: '1801'
  },
  {
    id: 'periph-corsair-01',
    name: 'Corsair K100 RGB Mechanical Gaming Keyboard HID',
    category: 'peripherals',
    vendor: 'Corsair Memory Inc.',
    currentVersion: '1.2.14',
    currentReleaseDate: '2023-05-12',
    latestVersion: '1.2.14',
    latestReleaseDate: '2023-05-12',
    status: 'up_to_date',
    downloadSize: '12 MB',
    whqlCertified: true,
    whqlHash: 'SHA256: a09123bc890123bc12301982',
    urgency: 'none',
    releaseNotes: 'Drivers de dispositivo de interface humana (HID) com amostragem AXON de 8000Hz.',
    improvements: [
      'Polled input de 0.125ms sem overhead de processador'
    ],
    compatibilityScore: 100,
    hardwareId: 'USB\\VID_1B1C&PID_1B88&REV_0100',
    backupAvailable: true,
    backedUpVersion: '1.2.14',
    installedAt: '2026-01-10'
  }
];

export const INITIAL_RESTORE_POINTS: SystemRestorePoint[] = [
  {
    id: 'rp-20260801-01',
    title: 'DriverPulse_AutoBackup_PreUpdate_2026-08-01',
    createdAt: '2026-08-01 14:32:10',
    driversAffected: ['NVIDIA GeForce RTX 4080 Super', 'Intel Core i9-14900K Chipset'],
    size: '728 MB',
    status: 'valido'
  },
  {
    id: 'rp-20260715-02',
    title: 'Ponto_Restauracao_Windows_System_Update',
    createdAt: '2026-07-15 09:15:00',
    driversAffected: ['Realtek High Definition Audio Driver', 'Intel Wi-Fi 6E AX211'],
    size: '410 MB',
    status: 'valido'
  }
];

export const INITIAL_HEALTH: SystemHealth = {
  score: 72,
  totalComponents: 8,
  outdatedCount: 5,
  securityPatchesCount: 2,
  lastScanDate: 'Hoje, às 11:00',
  autoUpdateEnabled: true,
  restorePointsCount: 2,
  whqlStrictOnly: true,
  quietMode: false,
  gameBoostEnabled: true,
  scheduleFrequency: 'semanal'
};
