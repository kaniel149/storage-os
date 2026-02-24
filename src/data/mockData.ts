export type BatteryStatus = 'charging' | 'discharging' | 'idle' | 'offline';
export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertType = 'offline' | 'soc_low' | 'soh_degradation' | 'temperature' | 'comm_loss';

export interface Site {
  id: string;
  name: string;
  nameHe: string;
  address: string;
  lat: number;
  lng: number;
}

export interface BatterySystem {
  id: string;
  siteId: string;
  siteName: string;
  siteNameHe: string;
  vendor: string;
  model: string;
  capacityKwh: number;
  maxPowerKw: number;
  soc: number;
  soh: number;
  powerKw: number;
  temperatureC: number;
  status: BatteryStatus;
  lastUpdate: string;
  cycleCount: number;
  commissionedAt: string;
  warrantyExpires: string;
  dailyCycles: { hour: number; chargeKw: number; dischargeKw: number }[];
  revenue: { today: number; week: number; month: number };
}

export interface Alert {
  id: string;
  batterySystemId: string;
  siteName: string;
  systemInfo: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  triggeredAt: string;
  acknowledgedAt: string | null;
  resolvedAt: string | null;
}

export interface SLAData {
  id: string;
  siteId: string;
  siteName: string;
  contractorName: string;
  responseTimeHours: number;
  uptimeGuarantee: number;
  actualUptime: number;
  avgResponseHours: number;
  breaches: number;
  compliance: number;
  contractEnd: string;
}

function generateDailyCycles(): BatterySystem['dailyCycles'] {
  return Array.from({ length: 24 }, (_, h) => {
    const isPeak = h >= 17 && h <= 21;
    const isOffPeak = h >= 1 && h <= 6;
    return {
      hour: h,
      chargeKw: isOffPeak ? Math.round(50 + Math.random() * 100) : Math.round(Math.random() * 20),
      dischargeKw: isPeak ? Math.round(60 + Math.random() * 120) : Math.round(Math.random() * 15),
    };
  });
}

export const sites: Site[] = [
  { id: 's1', name: 'Gan Shmuel Factory', nameHe: 'מפעל גן שמואל', address: 'Industrial Zone, Gan Shmuel', lat: 32.44, lng: 34.95 },
  { id: 's2', name: 'Haifa Port Logistics', nameHe: 'לוגיסטיקה נמל חיפה', address: 'Haifa Bay', lat: 32.79, lng: 35.04 },
  { id: 's3', name: 'Alon Tavor Mall', nameHe: 'קניון אלון תבור', address: 'Afula', lat: 32.61, lng: 35.29 },
  { id: 's4', name: 'Negev Data Center', nameHe: 'מרכז נתונים נגב', address: 'Beer Sheva', lat: 31.25, lng: 34.79 },
  { id: 's5', name: 'Ashdod Industrial', nameHe: 'תעשייה אשדוד', address: 'Industrial Zone, Ashdod', lat: 31.8, lng: 34.65 },
  { id: 's6', name: 'Yokneam Tech Park', nameHe: 'פארק טכנולוגי יקנעם', address: 'Yokneam Illit', lat: 32.66, lng: 35.1 },
  { id: 's7', name: 'Kiryat Gat Solar Hub', nameHe: 'מתחם סולארי קרית גת', address: 'Kiryat Gat', lat: 31.61, lng: 34.76 },
  { id: 's8', name: 'Caesarea Campus', nameHe: 'קמפוס קיסריה', address: 'Caesarea Industrial Park', lat: 32.5, lng: 34.89 },
];

export const batterySystems: BatterySystem[] = [
  {
    id: 'b1', siteId: 's1', siteName: 'Gan Shmuel Factory', siteNameHe: 'מפעל גן שמואל',
    vendor: 'BYD', model: 'BatteryBox Premium HVS', capacityKwh: 500, maxPowerKw: 250,
    soc: 87, soh: 97, powerKw: -120, temperatureC: 28, status: 'charging',
    lastUpdate: '2026-02-24T17:12:00Z', cycleCount: 342, commissionedAt: '2024-06-15', warrantyExpires: '2034-06-15',
    dailyCycles: generateDailyCycles(), revenue: { today: 1250, week: 7800, month: 34200 },
  },
  {
    id: 'b2', siteId: 's2', siteName: 'Haifa Port Logistics', siteNameHe: 'לוגיסטיקה נמל חיפה',
    vendor: 'CATL', model: 'EnerOne', capacityKwh: 1000, maxPowerKw: 500,
    soc: 42, soh: 94, powerKw: 380, temperatureC: 33, status: 'discharging',
    lastUpdate: '2026-02-24T17:14:00Z', cycleCount: 520, commissionedAt: '2024-03-20', warrantyExpires: '2034-03-20',
    dailyCycles: generateDailyCycles(), revenue: { today: 2100, week: 14500, month: 58300 },
  },
  {
    id: 'b3', siteId: 's3', siteName: 'Alon Tavor Mall', siteNameHe: 'קניון אלון תבור',
    vendor: 'Samsung SDI', model: 'ESS All-in-One', capacityKwh: 300, maxPowerKw: 150,
    soc: 95, soh: 99, powerKw: 0, temperatureC: 24, status: 'idle',
    lastUpdate: '2026-02-24T17:10:00Z', cycleCount: 180, commissionedAt: '2025-01-10', warrantyExpires: '2035-01-10',
    dailyCycles: generateDailyCycles(), revenue: { today: 680, week: 4200, month: 18900 },
  },
  {
    id: 'b4', siteId: 's4', siteName: 'Negev Data Center', siteNameHe: 'מרכז נתונים נגב',
    vendor: 'Tesla', model: 'Powerpack 2', capacityKwh: 800, maxPowerKw: 400,
    soc: 15, soh: 88, powerKw: 350, temperatureC: 36, status: 'discharging',
    lastUpdate: '2026-02-24T17:13:00Z', cycleCount: 780, commissionedAt: '2023-08-05', warrantyExpires: '2033-08-05',
    dailyCycles: generateDailyCycles(), revenue: { today: 1800, week: 11200, month: 47500 },
  },
  {
    id: 'b5', siteId: 's5', siteName: 'Ashdod Industrial', siteNameHe: 'תעשייה אשדוד',
    vendor: 'BYD', model: 'BatteryBox Premium HVM', capacityKwh: 600, maxPowerKw: 300,
    soc: 72, soh: 96, powerKw: -200, temperatureC: 29, status: 'charging',
    lastUpdate: '2026-02-24T17:11:00Z', cycleCount: 410, commissionedAt: '2024-04-12', warrantyExpires: '2034-04-12',
    dailyCycles: generateDailyCycles(), revenue: { today: 1450, week: 9100, month: 39800 },
  },
  {
    id: 'b6', siteId: 's6', siteName: 'Yokneam Tech Park', siteNameHe: 'פארק טכנולוגי יקנעם',
    vendor: 'CATL', model: 'EnerC', capacityKwh: 1200, maxPowerKw: 600,
    soc: 63, soh: 92, powerKw: 450, temperatureC: 31, status: 'discharging',
    lastUpdate: '2026-02-24T17:14:00Z', cycleCount: 650, commissionedAt: '2023-11-01', warrantyExpires: '2033-11-01',
    dailyCycles: generateDailyCycles(), revenue: { today: 2800, week: 18500, month: 72100 },
  },
  {
    id: 'b7', siteId: 's7', siteName: 'Kiryat Gat Solar Hub', siteNameHe: 'מתחם סולארי קרית גת',
    vendor: 'Samsung SDI', model: 'ESS All-in-One', capacityKwh: 400, maxPowerKw: 200,
    soc: 0, soh: 85, powerKw: 0, temperatureC: 22, status: 'offline',
    lastUpdate: '2026-02-24T14:30:00Z', cycleCount: 890, commissionedAt: '2023-02-15', warrantyExpires: '2033-02-15',
    dailyCycles: generateDailyCycles(), revenue: { today: 0, week: 3200, month: 22400 },
  },
  {
    id: 'b8', siteId: 's8', siteName: 'Caesarea Campus', siteNameHe: 'קמפוס קיסריה',
    vendor: 'Tesla', model: 'Megapack', capacityKwh: 2000, maxPowerKw: 1000,
    soc: 91, soh: 98, powerKw: -500, temperatureC: 27, status: 'charging',
    lastUpdate: '2026-02-24T17:15:00Z', cycleCount: 290, commissionedAt: '2024-09-01', warrantyExpires: '2034-09-01',
    dailyCycles: generateDailyCycles(), revenue: { today: 3500, week: 22000, month: 95200 },
  },
];

export const alerts: Alert[] = [
  {
    id: 'a1', batterySystemId: 'b7', siteName: 'Kiryat Gat Solar Hub', systemInfo: 'Samsung SDI ESS All-in-One',
    type: 'offline', severity: 'critical',
    message: 'System offline for 2h 45m — no communication since 14:30',
    triggeredAt: '2026-02-24T14:30:00Z', acknowledgedAt: null, resolvedAt: null,
  },
  {
    id: 'a2', batterySystemId: 'b4', siteName: 'Negev Data Center', systemInfo: 'Tesla Powerpack 2',
    type: 'soc_low', severity: 'critical',
    message: 'SoC at 15% — below critical threshold (20%)',
    triggeredAt: '2026-02-24T16:45:00Z', acknowledgedAt: '2026-02-24T16:50:00Z', resolvedAt: null,
  },
  {
    id: 'a3', batterySystemId: 'b4', siteName: 'Negev Data Center', systemInfo: 'Tesla Powerpack 2',
    type: 'soh_degradation', severity: 'warning',
    message: 'SoH dropped to 88% — below warning threshold (90%)',
    triggeredAt: '2026-02-24T10:00:00Z', acknowledgedAt: '2026-02-24T10:15:00Z', resolvedAt: null,
  },
  {
    id: 'a4', batterySystemId: 'b2', siteName: 'Haifa Port Logistics', systemInfo: 'CATL EnerOne',
    type: 'temperature', severity: 'warning',
    message: 'Temperature at 33°C — approaching warning threshold (35°C)',
    triggeredAt: '2026-02-24T15:20:00Z', acknowledgedAt: null, resolvedAt: null,
  },
  {
    id: 'a5', batterySystemId: 'b6', siteName: 'Yokneam Tech Park', systemInfo: 'CATL EnerC',
    type: 'soh_degradation', severity: 'info',
    message: 'SoH at 92% — scheduled maintenance recommended',
    triggeredAt: '2026-02-24T08:00:00Z', acknowledgedAt: '2026-02-24T09:00:00Z', resolvedAt: null,
  },
  {
    id: 'a6', batterySystemId: 'b7', siteName: 'Kiryat Gat Solar Hub', systemInfo: 'Samsung SDI ESS All-in-One',
    type: 'comm_loss', severity: 'critical',
    message: 'Communication lost — last heartbeat 2h 45m ago',
    triggeredAt: '2026-02-24T14:35:00Z', acknowledgedAt: null, resolvedAt: null,
  },
  {
    id: 'a7', batterySystemId: 'b4', siteName: 'Negev Data Center', systemInfo: 'Tesla Powerpack 2',
    type: 'temperature', severity: 'warning',
    message: 'Temperature at 36°C — above warning threshold (35°C)',
    triggeredAt: '2026-02-24T16:00:00Z', acknowledgedAt: '2026-02-24T16:05:00Z', resolvedAt: null,
  },
];

export const slaData: SLAData[] = [
  { id: 'sla1', siteId: 's1', siteName: 'Gan Shmuel Factory', contractorName: 'BL Energy', responseTimeHours: 48, uptimeGuarantee: 99.5, actualUptime: 99.7, avgResponseHours: 12, breaches: 0, compliance: 100, contractEnd: '2027-06-15' },
  { id: 'sla2', siteId: 's2', siteName: 'Haifa Port Logistics', contractorName: 'TripleS', responseTimeHours: 72, uptimeGuarantee: 99.0, actualUptime: 98.2, avgResponseHours: 36, breaches: 2, compliance: 91, contractEnd: '2027-03-20' },
  { id: 'sla3', siteId: 's3', siteName: 'Alon Tavor Mall', contractorName: 'BL Energy', responseTimeHours: 48, uptimeGuarantee: 99.5, actualUptime: 99.9, avgResponseHours: 8, breaches: 0, compliance: 100, contractEnd: '2028-01-10' },
  { id: 'sla4', siteId: 's4', siteName: 'Negev Data Center', contractorName: 'Ageera', responseTimeHours: 24, uptimeGuarantee: 99.5, actualUptime: 96.8, avgResponseHours: 28, breaches: 5, compliance: 78, contractEnd: '2026-08-05' },
  { id: 'sla5', siteId: 's5', siteName: 'Ashdod Industrial', contractorName: 'TripleS', responseTimeHours: 48, uptimeGuarantee: 99.0, actualUptime: 99.3, avgResponseHours: 18, breaches: 1, compliance: 96, contractEnd: '2027-04-12' },
  { id: 'sla6', siteId: 's6', siteName: 'Yokneam Tech Park', contractorName: 'BL Energy', responseTimeHours: 24, uptimeGuarantee: 99.5, actualUptime: 99.1, avgResponseHours: 14, breaches: 1, compliance: 95, contractEnd: '2026-11-01' },
  { id: 'sla7', siteId: 's7', siteName: 'Kiryat Gat Solar Hub', contractorName: 'Ageera', responseTimeHours: 72, uptimeGuarantee: 98.0, actualUptime: 94.5, avgResponseHours: 52, breaches: 4, compliance: 82, contractEnd: '2026-02-15' },
  { id: 'sla8', siteId: 's8', siteName: 'Caesarea Campus', contractorName: 'TripleS', responseTimeHours: 24, uptimeGuarantee: 99.5, actualUptime: 99.8, avgResponseHours: 6, breaches: 0, compliance: 100, contractEnd: '2027-09-01' },
];

export const performanceData = {
  monthly: [
    { month: 'Sep', expected: 4200, actual: 4050, savings: 28500 },
    { month: 'Oct', expected: 4500, actual: 4380, savings: 31200 },
    { month: 'Nov', expected: 4100, actual: 3900, savings: 26800 },
    { month: 'Dec', expected: 3800, actual: 3650, savings: 24100 },
    { month: 'Jan', expected: 3600, actual: 3520, savings: 22900 },
    { month: 'Feb', expected: 4000, actual: 3870, savings: 27400 },
  ],
  siteComparison: batterySystems.map(b => ({
    name: b.siteName,
    capacity: b.capacityKwh,
    utilization: Math.round(60 + Math.random() * 35),
    savings: b.revenue.month,
  })),
};
