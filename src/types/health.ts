// Types for the SAMVED Health Management System

export interface SubDistrict {
  id: string;
  name: string;
  population: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  coordinates: {
    lat: number;
    lng: number;
  };
  healthMetrics: {
    ancRegistrations: number;
    deliveriesAtFacility: number;
    immunizationCoverage: number;
    opdAttendance: number;
    ipdAttendance: number;
  };
}

export interface HealthFacility {
  id: string;
  name: string;
  type: 'SDH' | 'CHC' | 'PHC' | 'SC' | 'UHC';
  subDistrictId: string;
  subDistrictName: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  totalBeds: number;
  occupiedBeds: number;
  services: string[];
  performance: {
    deliveries: number;
    opdAttendance: number;
    ipdAttendance: number;
    majorOperations: number;
    minorOperations: number;
  };
  contact: {
    phone: string;
    timings: string;
  };
  medicineStock: MedicineStock[];
}

export interface MedicineStock {
  name: string;
  status: 'OK' | 'Low' | 'Out';
  quantity?: number;
}

export interface DiseaseData {
  year: string;
  vectorBorneCases: number;
  waterBorneCases: number;
  totalCases: number;
}

export interface Alert {
  id: string;
  subDistrictId: string;
  subDistrictName: string;
  facilityId?: string;
  facilityName?: string;
  type: 'outbreak' | 'stock' | 'bed' | 'performance' | 'general';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  disease?: string;
  isResolved: boolean;
}

export interface Complaint {
  id: string;
  citizenName: string;
  citizenEmail?: string;
  citizenPhone?: string;
  subDistrictId: string;
  facilityId?: string;
  category: string;
  description: string;
  status: 'pending' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  timestamp: string;
  resolvedAt?: string;
  response?: string;
}

export interface HMISIndicator {
  indicator: string;
  currentYear: number;
  previousYear: number;
  percentageChange: number;
  trend: 'up' | 'down' | 'stable';
}

export interface FacilityPerformance {
  indicator: string;
  facilityType: string;
  totalFacilities: number;
  nilPerformingFacilities: number;
  maxPerformance: {
    value: number;
    subDistrict: string;
    facility: string;
  };
  minPerformance: {
    value: number;
    subDistrict: string;
    facility: string;
  };
}

export interface DashboardStats {
  totalPopulation: number;
  totalFacilities: number;
  activeCases: {
    vectorBorne: number;
    waterBorne: number;
  };
  bedOccupancy: {
    total: number;
    occupied: number;
    percentage: number;
  };
  immunizationRate: number;
  ancRegistrations: number;
  deliveriesAtFacility: number;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role: 'citizen' | 'staff' | 'admin';
  subDistrictId?: string;
}
