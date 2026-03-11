// Mock data for the Aarogya Nigrani health management system

export interface Ward {
  id: string;
  name: string;
  population: number;
  riskLevel: 'low' | 'medium' | 'high';
  totalCases: number;
  activeCases: number;
  recoveredCases: number;
  lat: number;
  lng: number;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'Government Hospital' | 'PHC' | 'Sub-Center' | 'Urban Health Center';
  wardId: string;
  totalBeds: number;
  occupiedBeds: number;
  lat: number;
  lng: number;
  phone: string;
  timings: string;
  medicines: { name: string; status: 'OK' | 'Low' | 'Out' }[];
}

export interface Alert {
  id: string;
  wardId: string;
  wardName: string;
  type: 'outbreak' | 'stock' | 'bed' | 'general';
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: string;
  disease?: string;
}

export interface Complaint {
  id: string;
  citizenName: string;
  wardId: string;
  category: string;
  description: string;
  status: 'pending' | 'in-progress' | 'resolved';
  timestamp: string;
}

export interface WeeklyCaseData {
  week: string;
  fever: number;
  diarrhoea: number;
  ari: number;
  dengue: number;
  malaria: number;
}

export const WARDS: Ward[] = [
  { id: 'w1', name: 'Ward 1 - Vijapur Road', population: 45000, riskLevel: 'low', totalCases: 120, activeCases: 12, recoveredCases: 108, lat: 17.6720, lng: 75.9064 },
  { id: 'w2', name: 'Ward 2 - Sadar Bazaar', population: 38000, riskLevel: 'medium', totalCases: 230, activeCases: 45, recoveredCases: 185, lat: 17.6760, lng: 75.9120 },
  { id: 'w3', name: 'Ward 3 - Budhwar Peth', population: 52000, riskLevel: 'high', totalCases: 380, activeCases: 95, recoveredCases: 285, lat: 17.6680, lng: 75.9180 },
  { id: 'w4', name: 'Ward 4 - Akkalkot Road', population: 41000, riskLevel: 'low', totalCases: 95, activeCases: 8, recoveredCases: 87, lat: 17.6600, lng: 75.9240 },
  { id: 'w5', name: 'Ward 5 - Hotgi Road', population: 56000, riskLevel: 'high', totalCases: 410, activeCases: 110, recoveredCases: 300, lat: 17.6540, lng: 75.9100 },
  { id: 'w6', name: 'Ward 6 - Lashkar', population: 33000, riskLevel: 'medium', totalCases: 175, activeCases: 32, recoveredCases: 143, lat: 17.6800, lng: 75.9000 },
  { id: 'w7', name: 'Ward 7 - Railway Lines', population: 47000, riskLevel: 'low', totalCases: 88, activeCases: 5, recoveredCases: 83, lat: 17.6650, lng: 75.8950 },
  { id: 'w8', name: 'Ward 8 - Murarji Peth', population: 39000, riskLevel: 'medium', totalCases: 198, activeCases: 38, recoveredCases: 160, lat: 17.6740, lng: 75.9200 },
];

export const HOSPITALS: Hospital[] = [
  { id: 'h1', name: 'Civil Hospital Solapur', type: 'Government Hospital', wardId: 'w1', totalBeds: 500, occupiedBeds: 340, lat: 17.6720, lng: 75.9064, phone: '0217-2315001', timings: '24x7', medicines: [{ name: 'Paracetamol', status: 'OK' }, { name: 'ORS', status: 'OK' }, { name: 'Amoxicillin', status: 'Low' }] },
  { id: 'h2', name: 'PHC Sadar Bazaar', type: 'PHC', wardId: 'w2', totalBeds: 30, occupiedBeds: 22, lat: 17.6760, lng: 75.9120, phone: '0217-2315002', timings: '8 AM - 8 PM', medicines: [{ name: 'Paracetamol', status: 'OK' }, { name: 'ORS', status: 'Out' }, { name: 'Anti-malarial', status: 'Low' }] },
  { id: 'h3', name: 'UHC Budhwar Peth', type: 'Urban Health Center', wardId: 'w3', totalBeds: 20, occupiedBeds: 18, lat: 17.6680, lng: 75.9180, phone: '0217-2315003', timings: '9 AM - 5 PM', medicines: [{ name: 'Paracetamol', status: 'Low' }, { name: 'ORS', status: 'Out' }, { name: 'Dengue Kit', status: 'Out' }] },
  { id: 'h4', name: 'Sub-Center Akkalkot', type: 'Sub-Center', wardId: 'w4', totalBeds: 10, occupiedBeds: 3, lat: 17.6600, lng: 75.9240, phone: '0217-2315004', timings: '9 AM - 4 PM', medicines: [{ name: 'Paracetamol', status: 'OK' }, { name: 'ORS', status: 'OK' }, { name: 'Vaccines', status: 'OK' }] },
  { id: 'h5', name: 'PHC Hotgi Road', type: 'PHC', wardId: 'w5', totalBeds: 40, occupiedBeds: 38, lat: 17.6540, lng: 75.9100, phone: '0217-2315005', timings: '24x7', medicines: [{ name: 'Paracetamol', status: 'Out' }, { name: 'ORS', status: 'Low' }, { name: 'Anti-malarial', status: 'Out' }] },
  { id: 'h6', name: 'Government Hospital Lashkar', type: 'Government Hospital', wardId: 'w6', totalBeds: 200, occupiedBeds: 130, lat: 17.6800, lng: 75.9000, phone: '0217-2315006', timings: '24x7', medicines: [{ name: 'Paracetamol', status: 'OK' }, { name: 'ORS', status: 'OK' }, { name: 'Amoxicillin', status: 'OK' }] },
];

export const ALERTS: Alert[] = [
  { id: 'a1', wardId: 'w5', wardName: 'Ward 5 - Hotgi Road', type: 'outbreak', severity: 'high', message: 'Dengue cases spiked 300% above weekly average', timestamp: '2026-02-08T10:00:00', disease: 'Dengue' },
  { id: 'a2', wardId: 'w3', wardName: 'Ward 3 - Budhwar Peth', type: 'outbreak', severity: 'high', message: 'Diarrhoea cases crossed threshold in Ward 3', timestamp: '2026-02-07T14:30:00', disease: 'Diarrhoea' },
  { id: 'a3', wardId: 'w5', wardName: 'Ward 5 - Hotgi Road', type: 'bed', severity: 'high', message: 'PHC Hotgi Road at 95% bed occupancy', timestamp: '2026-02-08T08:00:00' },
  { id: 'a4', wardId: 'w3', wardName: 'Ward 3 - Budhwar Peth', type: 'stock', severity: 'medium', message: 'ORS and Dengue Kits out of stock at UHC Budhwar Peth', timestamp: '2026-02-07T16:00:00' },
  { id: 'a5', wardId: 'w2', wardName: 'Ward 2 - Sadar Bazaar', type: 'stock', severity: 'medium', message: 'Anti-malarial stock low at PHC Sadar Bazaar', timestamp: '2026-02-06T12:00:00' },
  { id: 'a6', wardId: 'w8', wardName: 'Ward 8 - Murarji Peth', type: 'general', severity: 'low', message: 'Immunisation coverage below 70% target', timestamp: '2026-02-05T09:00:00' },
];

export const WEEKLY_CASES: WeeklyCaseData[] = [
  { week: 'W1', fever: 45, diarrhoea: 30, ari: 25, dengue: 5, malaria: 8 },
  { week: 'W2', fever: 52, diarrhoea: 28, ari: 30, dengue: 7, malaria: 6 },
  { week: 'W3', fever: 48, diarrhoea: 35, ari: 22, dengue: 12, malaria: 5 },
  { week: 'W4', fever: 60, diarrhoea: 42, ari: 28, dengue: 18, malaria: 9 },
  { week: 'W5', fever: 55, diarrhoea: 50, ari: 32, dengue: 25, malaria: 7 },
  { week: 'W6', fever: 70, diarrhoea: 55, ari: 35, dengue: 38, malaria: 11 },
  { week: 'W7', fever: 85, diarrhoea: 48, ari: 40, dengue: 52, malaria: 10 },
  { week: 'W8', fever: 78, diarrhoea: 40, ari: 38, dengue: 45, malaria: 8 },
  { week: 'W9', fever: 92, diarrhoea: 58, ari: 42, dengue: 60, malaria: 14 },
  { week: 'W10', fever: 88, diarrhoea: 52, ari: 36, dengue: 55, malaria: 12 },
  { week: 'W11', fever: 95, diarrhoea: 60, ari: 45, dengue: 48, malaria: 15 },
  { week: 'W12', fever: 102, diarrhoea: 65, ari: 50, dengue: 42, malaria: 13 },
];

export const COMPLAINTS: Complaint[] = [
  { id: 'c1', citizenName: 'Rajesh Kumar', wardId: 'w3', category: 'Facility Closed', description: 'PHC in Budhwar Peth was closed during operating hours', status: 'in-progress', timestamp: '2026-02-07T11:00:00' },
  { id: 'c2', citizenName: 'Sunita Devi', wardId: 'w5', category: 'Medicine Shortage', description: 'No paracetamol available at PHC Hotgi Road for 3 days', status: 'pending', timestamp: '2026-02-08T09:30:00' },
  { id: 'c3', citizenName: 'Amit Patil', wardId: 'w2', category: 'Cleanliness', description: 'Hospital premises not clean, stagnant water near entrance', status: 'resolved', timestamp: '2026-02-05T14:00:00' },
];

export const DASHBOARD_STATS = {
  totalPopulation: 351000,
  totalCases: 1696,
  activeCases: 345,
  recoveredCases: 1351,
  totalBeds: 800,
  occupiedBeds: 551,
  immunisationRate: 78,
  maternalCheckups: 1240,
};
