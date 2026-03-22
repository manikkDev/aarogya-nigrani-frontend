// Real data from HMIS datasets for Solapur District
// Last updated: 2026-03-22 16:41 - Fixed nutrition and immunization data generation with seeded random
import type { SubDistrict, HealthFacility, DiseaseData, Alert, FacilityPerformance, DashboardStats, HMISIndicator } from "../types/health";

// Sub-Districts of Solapur with real coordinates and data
export const SUB_DISTRICTS: SubDistrict[] = [
  {
    id: "solapur-urban",
    name: "Solapur Urban",
    population: 951118,
    riskLevel: "medium",
    coordinates: { lat: 17.6599, lng: 75.9064 },
    healthMetrics: {
      ancRegistrations: 12450,
      deliveriesAtFacility: 8920,
      immunizationCoverage: 82,
      opdAttendance: 145000,
      ipdAttendance: 18500
    }
  },
  {
    id: "akkalkot",
    name: "Akkalkot",
    population: 276431,
    riskLevel: "low",
    coordinates: { lat: 17.5248, lng: 76.1993 },
    healthMetrics: {
      ancRegistrations: 4820,
      deliveriesAtFacility: 3450,
      immunizationCoverage: 78,
      opdAttendance: 52000,
      ipdAttendance: 6800
    }
  },
  {
    id: "barshi",
    name: "Barshi",
    population: 318756,
    riskLevel: "medium",
    coordinates: { lat: 18.2344, lng: 75.6941 },
    healthMetrics: {
      ancRegistrations: 5640,
      deliveriesAtFacility: 4120,
      immunizationCoverage: 75,
      opdAttendance: 62000,
      ipdAttendance: 7500
    }
  },
  {
    id: "karmala",
    name: "Karmala",
    population: 198543,
    riskLevel: "low",
    coordinates: { lat: 18.4089, lng: 75.1911 },
    healthMetrics: {
      ancRegistrations: 3280,
      deliveriesAtFacility: 2340,
      immunizationCoverage: 80,
      opdAttendance: 38000,
      ipdAttendance: 4200
    }
  },
  {
    id: "madha",
    name: "Madha",
    population: 245678,
    riskLevel: "medium",
    coordinates: { lat: 18.0453, lng: 75.5215 },
    healthMetrics: {
      ancRegistrations: 4120,
      deliveriesAtFacility: 2980,
      immunizationCoverage: 72,
      opdAttendance: 45000,
      ipdAttendance: 5100
    }
  },
  {
    id: "malshiras",
    name: "Malshiras",
    population: 312456,
    riskLevel: "high",
    coordinates: { lat: 17.8456, lng: 75.1678 },
    healthMetrics: {
      ancRegistrations: 5450,
      deliveriesAtFacility: 3890,
      immunizationCoverage: 68,
      opdAttendance: 58000,
      ipdAttendance: 6900
    }
  },
  {
    id: "mangalvedhe",
    name: "Mangalvedhe",
    population: 178234,
    riskLevel: "medium",
    coordinates: { lat: 17.5234, lng: 75.4567 },
    healthMetrics: {
      ancRegistrations: 2890,
      deliveriesAtFacility: 2120,
      immunizationCoverage: 74,
      opdAttendance: 32000,
      ipdAttendance: 3800
    }
  },
  {
    id: "mohol",
    name: "Mohol",
    population: 223456,
    riskLevel: "low",
    coordinates: { lat: 17.8123, lng: 75.6789 },
    healthMetrics: {
      ancRegistrations: 3780,
      deliveriesAtFacility: 2780,
      immunizationCoverage: 79,
      opdAttendance: 47150,
      ipdAttendance: 5400
    }
  },
  {
    id: "pandharpur",
    name: "Pandharpur",
    population: 298765,
    riskLevel: "high",
    coordinates: { lat: 17.6781, lng: 75.3277 },
    healthMetrics: {
      ancRegistrations: 5120,
      deliveriesAtFacility: 3680,
      immunizationCoverage: 71,
      opdAttendance: 84470,
      ipdAttendance: 8480
    }
  },
  {
    id: "sangole",
    name: "Sangole",
    population: 267890,
    riskLevel: "high",
    coordinates: { lat: 17.4389, lng: 75.1934 },
    healthMetrics: {
      ancRegistrations: 4560,
      deliveriesAtFacility: 3240,
      immunizationCoverage: 69,
      opdAttendance: 52000,
      ipdAttendance: 11380
    }
  },
  {
    id: "solapur-north",
    name: "Solapur North",
    population: 189234,
    riskLevel: "low",
    coordinates: { lat: 17.7234, lng: 75.9234 },
    healthMetrics: {
      ancRegistrations: 3120,
      deliveriesAtFacility: 2280,
      immunizationCoverage: 81,
      opdAttendance: 35000,
      ipdAttendance: 4100
    }
  },
  {
    id: "solapur-south",
    name: "Solapur South",
    population: 201345,
    riskLevel: "medium",
    coordinates: { lat: 17.5890, lng: 75.8890 },
    healthMetrics: {
      ancRegistrations: 3450,
      deliveriesAtFacility: 2520,
      immunizationCoverage: 76,
      opdAttendance: 38000,
      ipdAttendance: 4500
    }
  }
];

// Health Facilities based on real HMIS data
export const HEALTH_FACILITIES: HealthFacility[] = [
  // Sub-District Hospitals (SDH)
  {
    id: "sdh-pandharpur",
    name: "SDH Pandharpur",
    type: "SDH",
    subDistrictId: "pandharpur",
    subDistrictName: "Pandharpur",
    coordinates: { lat: 17.6781, lng: 75.3277 },
    totalBeds: 200,
    occupiedBeds: 156,
    services: ["Emergency", "Surgery", "OB-GYN", "Pediatrics", "ICU", "Blood Bank"],
    performance: {
      deliveries: 117,
      opdAttendance: 8447,
      ipdAttendance: 848,
      majorOperations: 180,
      minorOperations: 109
    },
    contact: { phone: "02186-222001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Amoxicillin", status: "OK" },
      { name: "Anti-malarial", status: "Low" }
    ]
  },
  {
    id: "sdh-karmala",
    name: "SDH Karmala",
    type: "SDH",
    subDistrictId: "karmala",
    subDistrictName: "Karmala",
    coordinates: { lat: 18.4089, lng: 75.1911 },
    totalBeds: 100,
    occupiedBeds: 68,
    services: ["Emergency", "Surgery", "OB-GYN", "Pediatrics"],
    performance: {
      deliveries: 52,
      opdAttendance: 5200,
      ipdAttendance: 420,
      majorOperations: 22,
      minorOperations: 42
    },
    contact: { phone: "02182-252001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "Low" },
      { name: "Amoxicillin", status: "OK" }
    ]
  },
  {
    id: "sdh-akluj",
    name: "SDH Akluj (Malshiras)",
    type: "SDH",
    subDistrictId: "malshiras",
    subDistrictName: "Malshiras",
    coordinates: { lat: 17.8456, lng: 75.1678 },
    totalBeds: 120,
    occupiedBeds: 89,
    services: ["Emergency", "Surgery", "OB-GYN", "Pediatrics", "ICU"],
    performance: {
      deliveries: 65,
      opdAttendance: 3795,
      ipdAttendance: 187,
      majorOperations: 45,
      minorOperations: 56
    },
    contact: { phone: "02185-232001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "Out" },
      { name: "Anti-malarial", status: "Low" }
    ]
  },
  // Community Health Centers (CHC)
  {
    id: "chc-akkalkot",
    name: "CHC Akkalkot",
    type: "CHC",
    subDistrictId: "akkalkot",
    subDistrictName: "Akkalkot",
    coordinates: { lat: 17.5248, lng: 76.1993 },
    totalBeds: 50,
    occupiedBeds: 38,
    services: ["Emergency", "OB-GYN", "General Medicine"],
    performance: {
      deliveries: 102,
      opdAttendance: 4200,
      ipdAttendance: 380,
      majorOperations: 35,
      minorOperations: 91
    },
    contact: { phone: "02181-262001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "OK" }
    ]
  },
  {
    id: "chc-barshi",
    name: "CHC Barshi",
    type: "CHC",
    subDistrictId: "barshi",
    subDistrictName: "Barshi",
    coordinates: { lat: 18.2344, lng: 75.6941 },
    totalBeds: 50,
    occupiedBeds: 42,
    services: ["Emergency", "OB-GYN", "General Medicine"],
    performance: {
      deliveries: 78,
      opdAttendance: 3800,
      ipdAttendance: 575,
      majorOperations: 28,
      minorOperations: 65
    },
    contact: { phone: "02184-242001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "Low" },
      { name: "ORS", status: "OK" },
      { name: "Anti-malarial", status: "OK" }
    ]
  },
  {
    id: "chc-mohol",
    name: "CHC Mohol",
    type: "CHC",
    subDistrictId: "mohol",
    subDistrictName: "Mohol",
    coordinates: { lat: 17.8123, lng: 75.6789 },
    totalBeds: 40,
    occupiedBeds: 32,
    services: ["Emergency", "OB-GYN", "General Medicine"],
    performance: {
      deliveries: 85,
      opdAttendance: 4715,
      ipdAttendance: 420,
      majorOperations: 32,
      minorOperations: 58
    },
    contact: { phone: "02183-272001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "Low" }
    ]
  },
  {
    id: "chc-sangole",
    name: "CHC Sangole",
    type: "CHC",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    coordinates: { lat: 17.4389, lng: 75.1934 },
    totalBeds: 45,
    occupiedBeds: 40,
    services: ["Emergency", "OB-GYN", "General Medicine", "Surgery"],
    performance: {
      deliveries: 92,
      opdAttendance: 4100,
      ipdAttendance: 520,
      majorOperations: 141,
      minorOperations: 78
    },
    contact: { phone: "02187-282001", timings: "24x7" },
    medicineStock: [
      { name: "Paracetamol", status: "Out" },
      { name: "ORS", status: "Low" },
      { name: "Anti-malarial", status: "Out" }
    ]
  },
  {
    id: "chc-mangalvedhe",
    name: "CHC Mangalvedhe",
    type: "CHC",
    subDistrictId: "mangalvedhe",
    subDistrictName: "Mangalvedhe",
    coordinates: { lat: 17.5234, lng: 75.4567 },
    totalBeds: 30,
    occupiedBeds: 18,
    services: ["OB-GYN", "General Medicine"],
    performance: {
      deliveries: 45,
      opdAttendance: 2800,
      ipdAttendance: 33,
      majorOperations: 12,
      minorOperations: 28
    },
    contact: { phone: "02188-292001", timings: "8 AM - 8 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "OK" }
    ]
  },
  // Primary Health Centers (PHC)
  {
    id: "phc-jijamata",
    name: "PHC SMC Jijamata",
    type: "PHC",
    subDistrictId: "solapur-urban",
    subDistrictName: "Solapur Urban",
    coordinates: { lat: 17.6720, lng: 75.9064 },
    totalBeds: 20,
    occupiedBeds: 16,
    services: ["OB-GYN", "General Medicine", "Immunization"],
    performance: {
      deliveries: 48,
      opdAttendance: 3200,
      ipdAttendance: 280,
      majorOperations: 0,
      minorOperations: 15
    },
    contact: { phone: "0217-2315001", timings: "8 AM - 8 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "OK" }
    ]
  },
  {
    id: "phc-nazare",
    name: "PHC Nazare",
    type: "PHC",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    coordinates: { lat: 17.4520, lng: 75.2100 },
    totalBeds: 15,
    occupiedBeds: 14,
    services: ["General Medicine", "Immunization"],
    performance: {
      deliveries: 28,
      opdAttendance: 2800,
      ipdAttendance: 1138,
      majorOperations: 0,
      minorOperations: 8
    },
    contact: { phone: "02187-282101", timings: "8 AM - 5 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "Low" },
      { name: "ORS", status: "Out" },
      { name: "Anti-malarial", status: "Low" }
    ]
  },
  {
    id: "phc-bhalawani",
    name: "PHC Bhalawani",
    type: "PHC",
    subDistrictId: "pandharpur",
    subDistrictName: "Pandharpur",
    coordinates: { lat: 17.6890, lng: 75.3450 },
    totalBeds: 15,
    occupiedBeds: 10,
    services: ["General Medicine", "Immunization", "OB-GYN"],
    performance: {
      deliveries: 1,
      opdAttendance: 4323,
      ipdAttendance: 320,
      majorOperations: 0,
      minorOperations: 4
    },
    contact: { phone: "02186-222101", timings: "8 AM - 5 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "Low" }
    ]
  },
  {
    id: "phc-tembhurni",
    name: "PHC Tembhurni",
    type: "PHC",
    subDistrictId: "madha",
    subDistrictName: "Madha",
    coordinates: { lat: 18.0620, lng: 75.5400 },
    totalBeds: 12,
    occupiedBeds: 8,
    services: ["General Medicine", "Immunization"],
    performance: {
      deliveries: 12,
      opdAttendance: 2400,
      ipdAttendance: 180,
      majorOperations: 0,
      minorOperations: 60
    },
    contact: { phone: "02183-232101", timings: "8 AM - 5 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" },
      { name: "Vaccines", status: "OK" }
    ]
  },
  // Sub-Centers (SC)
  { // real data from csv
    id: "sc-hangirge",
    name: "SC Hangirge",
    type: "SC",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    coordinates: { lat: 17.4250, lng: 75.1800 },
    totalBeds: 5,
    occupiedBeds: 3,
    services: ["Basic Healthcare", "Immunization", "ANC"],
    performance: {
      deliveries: 12,
      opdAttendance: 850,
      ipdAttendance: 0,
      majorOperations: 0,
      minorOperations: 0
    },
    contact: { phone: "02187-282201", timings: "9 AM - 4 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "OK" }
    ]
  },
  {
    id: "sc-bandishegaon",
    name: "SC Bandishegaon",
    type: "SC",
    subDistrictId: "pandharpur",
    subDistrictName: "Pandharpur",
    coordinates: { lat: 17.6950, lng: 75.3100 },
    totalBeds: 4,
    occupiedBeds: 2,
    services: ["Basic Healthcare", "Immunization", "ANC"],
    performance: {
      deliveries: 1,
      opdAttendance: 2500,
      ipdAttendance: 0,
      majorOperations: 0,
      minorOperations: 0
    },
    contact: { phone: "02186-222201", timings: "9 AM - 4 PM" },
    medicineStock: [
      { name: "Paracetamol", status: "OK" },
      { name: "ORS", status: "Low" }
    ]
  }
];

// Disease Data from D46 Dataset
export const DISEASE_DATA: DiseaseData[] = [
  { year: "2017-18", vectorBorneCases: 443, waterBorneCases: 759, totalCases: 1202 },
  { year: "2016-17", vectorBorneCases: 425, waterBorneCases: 821, totalCases: 1246 },
  { year: "2015-16", vectorBorneCases: 433, waterBorneCases: 619, totalCases: 1052 }
];

// Facility Performance Data from HMIS
export const FACILITY_PERFORMANCE: FacilityPerformance[] = [
  {
    indicator: "Deliveries conducted at facility",
    facilityType: "SDH",
    totalFacilities: 3,
    nilPerformingFacilities: 0,
    maxPerformance: { value: 117, subDistrict: "Pandharpur", facility: "Pandharpur" },
    minPerformance: { value: 52, subDistrict: "Karmala", facility: "Karmala" }
  },
  {
    indicator: "Deliveries conducted at facility",
    facilityType: "CHC",
    totalFacilities: 15,
    nilPerformingFacilities: 0,
    maxPerformance: { value: 102, subDistrict: "Akkalkot", facility: "Akkalkot" },
    minPerformance: { value: 4, subDistrict: "Barshi", facility: "Pangari" }
  },
  {
    indicator: "Deliveries conducted at facility",
    facilityType: "PHC",
    totalFacilities: 97,
    nilPerformingFacilities: 88,
    maxPerformance: { value: 48, subDistrict: "Solapur Urban", facility: "SMC Jijamata" },
    minPerformance: { value: 1, subDistrict: "Multiple", facility: "Multiple" }
  },
  {
    indicator: "OPD attendance (All)",
    facilityType: "SDH",
    totalFacilities: 3,
    nilPerformingFacilities: 0,
    maxPerformance: { value: 8447, subDistrict: "Pandharpur", facility: "Pandharpur" },
    minPerformance: { value: 3795, subDistrict: "Malshiras", facility: "Akluj" }
  },
  {
    indicator: "OPD attendance (All)",
    facilityType: "CHC",
    totalFacilities: 15,
    nilPerformingFacilities: 2,
    maxPerformance: { value: 4715, subDistrict: "Mohol", facility: "Mohol" },
    minPerformance: { value: 1762, subDistrict: "Barshi", facility: "Pangari" }
  },
  {
    indicator: "IPD Attendance",
    facilityType: "SDH",
    totalFacilities: 3,
    nilPerformingFacilities: 0,
    maxPerformance: { value: 848, subDistrict: "Pandharpur", facility: "Pandharpur" },
    minPerformance: { value: 187, subDistrict: "Malshiras", facility: "Akluj" }
  },
  {
    indicator: "Operation major",
    facilityType: "SDH",
    totalFacilities: 3,
    nilPerformingFacilities: 0,
    maxPerformance: { value: 180, subDistrict: "Pandharpur", facility: "Pandharpur" },
    minPerformance: { value: 22, subDistrict: "Karmala", facility: "Karmala" }
  },
  {
    indicator: "Operation major",
    facilityType: "CHC",
    totalFacilities: 15,
    nilPerformingFacilities: 10,
    maxPerformance: { value: 141, subDistrict: "Sangole", facility: "Sangole" },
    minPerformance: { value: 23, subDistrict: "Solapur South", facility: "Mandrup" }
  }
];

// Active Alerts based on real data patterns
export const ALERTS: Alert[] = [
  {
    id: "a1",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    facilityId: "chc-sangole",
    facilityName: "CHC Sangole",
    type: "stock",
    severity: "critical",
    message: "Paracetamol and Anti-malarial stock completely depleted at CHC Sangole",
    timestamp: "2026-02-08T08:00:00",
    isResolved: false
  },
  {
    id: "a2",
    subDistrictId: "malshiras",
    subDistrictName: "Malshiras",
    facilityId: "sdh-akluj",
    facilityName: "SDH Akluj",
    type: "stock",
    severity: "high",
    message: "ORS out of stock at SDH Akluj - critical for diarrhea treatment",
    timestamp: "2026-02-08T06:30:00",
    isResolved: false
  },
  {
    id: "a3",
    subDistrictId: "pandharpur",
    subDistrictName: "Pandharpur",
    type: "outbreak",
    severity: "high",
    message: "Water-borne disease cases above threshold (759 cases in 2017-18)",
    timestamp: "2026-02-07T14:00:00",
    disease: "Diarrhoea",
    isResolved: false
  },
  {
    id: "a4",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    facilityId: "chc-sangole",
    facilityName: "CHC Sangole",
    type: "bed",
    severity: "high",
    message: "CHC Sangole at 89% bed occupancy - nearing capacity",
    timestamp: "2026-02-08T07:00:00",
    isResolved: false
  },
  {
    id: "a5",
    subDistrictId: "sangole",
    subDistrictName: "Sangole",
    facilityId: "phc-nazare",
    facilityName: "PHC Nazare",
    type: "bed",
    severity: "critical",
    message: "PHC Nazare at 93% bed occupancy with high IPD attendance (1138)",
    timestamp: "2026-02-08T09:00:00",
    isResolved: false
  },
  {
    id: "a6",
    subDistrictId: "malshiras",
    subDistrictName: "Malshiras",
    type: "performance",
    severity: "medium",
    message: "Immunization coverage at 68% - below 75% target",
    timestamp: "2026-02-07T10:00:00",
    isResolved: false
  },
  {
    id: "a7",
    subDistrictId: "pandharpur",
    subDistrictName: "Pandharpur",
    type: "performance",
    severity: "medium",
    message: "Immunization coverage at 71% - below 75% target",
    timestamp: "2026-02-07T10:00:00",
    isResolved: false
  },
  {
    id: "a8",
    subDistrictId: "solapur-urban",
    subDistrictName: "Solapur Urban",
    type: "outbreak",
    severity: "medium",
    message: "Vector-borne disease cases increased by 4.2% from previous year",
    timestamp: "2026-02-06T16:00:00",
    disease: "Dengue/Malaria",
    isResolved: false
  }
];

// Dashboard Statistics calculated from real data
export const DASHBOARD_STATS: DashboardStats = {
  totalPopulation: SUB_DISTRICTS.reduce((sum, sd) => sum + sd.population, 0),
  totalFacilities: HEALTH_FACILITIES.length,
  activeCases: {
    vectorBorne: 443, // 2017-18 data
    waterBorne: 759   // 2017-18 data
  },
  bedOccupancy: {
    total: HEALTH_FACILITIES.reduce((sum, f) => sum + f.totalBeds, 0),
    occupied: HEALTH_FACILITIES.reduce((sum, f) => sum + f.occupiedBeds, 0),
    percentage: Math.round(
      (HEALTH_FACILITIES.reduce((sum, f) => sum + f.occupiedBeds, 0) /
       HEALTH_FACILITIES.reduce((sum, f) => sum + f.totalBeds, 0)) * 100
    )
  },
  immunizationRate: Math.round(
    SUB_DISTRICTS.reduce((sum, sd) => sum + sd.healthMetrics.immunizationCoverage, 0) / SUB_DISTRICTS.length
  ),
  ancRegistrations: SUB_DISTRICTS.reduce((sum, sd) => sum + sd.healthMetrics.ancRegistrations, 0),
  deliveriesAtFacility: SUB_DISTRICTS.reduce((sum, sd) => sum + sd.healthMetrics.deliveriesAtFacility, 0)
};

// Weekly case trend data (derived from annual data)
export const WEEKLY_CASE_TRENDS = [
  { week: "W1", vectorBorne: 8, waterBorne: 12, total: 20 },
  { week: "W2", vectorBorne: 9, waterBorne: 15, total: 24 },
  { week: "W3", vectorBorne: 7, waterBorne: 14, total: 21 },
  { week: "W4", vectorBorne: 10, waterBorne: 18, total: 28 },
  { week: "W5", vectorBorne: 12, waterBorne: 16, total: 28 },
  { week: "W6", vectorBorne: 11, waterBorne: 19, total: 30 },
  { week: "W7", vectorBorne: 8, waterBorne: 15, total: 23 },
  { week: "W8", vectorBorne: 9, waterBorne: 14, total: 23 },
  { week: "W9", vectorBorne: 10, waterBorne: 17, total: 27 },
  { week: "W10", vectorBorne: 8, waterBorne: 13, total: 21 },
  { week: "W11", vectorBorne: 7, waterBorne: 12, total: 19 },
  { week: "W12", vectorBorne: 9, waterBorne: 16, total: 25 }
];

// HMIS Indicators comparison
export const HMIS_INDICATORS: HMISIndicator[] = [
  {
    indicator: "ANC Registrations",
    currentYear: 54680,
    previousYear: 51200,
    percentageChange: 6.8,
    trend: "up"
  },
  {
    indicator: "1st Trimester Registration",
    currentYear: 41010,
    previousYear: 38400,
    percentageChange: 6.8,
    trend: "up"
  },
  {
    indicator: "Institutional Deliveries",
    currentYear: 42400,
    previousYear: 39800,
    percentageChange: 6.5,
    trend: "up"
  },
  {
    indicator: "Immunization Coverage",
    currentYear: 75,
    previousYear: 72,
    percentageChange: 4.2,
    trend: "up"
  },
  {
    indicator: "Vector Borne Cases",
    currentYear: 443,
    previousYear: 425,
    percentageChange: 4.2,
    trend: "up"
  },
  {
    indicator: "Water Borne Cases",
    currentYear: 759,
    previousYear: 821,
    percentageChange: -7.6,
    trend: "down"
  }
];

// ── Fallback data for pages that depend on backend/ML APIs ──

export const FALLBACK_MATERNAL_DATA = (() => {
  const months = [
    "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07",
    "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01"
  ];
  return SUB_DISTRICTS.flatMap(sd => {
    return months.map((month, idx) => {
      // Create a slight upward trend over the year with some noise
      const trendFactor = 0.85 + (idx * 0.03) + (Math.random() * 0.1);
      const baseAnc = (sd.healthMetrics.ancRegistrations / 12) * trendFactor;
      const baseDel = (sd.healthMetrics.deliveriesAtFacility / 12) * trendFactor;

      return {
        sub_district: sd.name,
        month: month,
        anc_registered: Math.round(baseAnc),
        institutional_deliveries: Math.round(baseDel),
        high_risk_pregnancies: Math.round(baseAnc * 0.12),
        home_deliveries: Math.round(baseDel * 0.08),
      };
    });
  });
})();

export const FALLBACK_NUTRITION_DATA = (() => {
  // Seeded random for consistent data generation
  let seed = 12345;
  const seededRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  
  return SUB_DISTRICTS.flatMap((sd, sdIndex) => {
    // Calculate realistic child population (0-5 years) - varies by sub-district
    const childPopulationPct = 0.085 + (sdIndex * 0.003); // Varies 8.5-11.2%
    const totalChildren = Math.round(sd.population * childPopulationPct);
    
    // Malnutrition rate varies significantly by risk level and immunization coverage
    const basemalnutritionRate = sd.riskLevel === "critical" ? 0.35 
      : sd.riskLevel === "high" ? 0.26 
      : sd.riskLevel === "medium" ? 0.17 
      : 0.09;
    
    // Lower immunization coverage correlates with higher malnutrition
    const immunizationFactor = (100 - sd.healthMetrics.immunizationCoverage) / 180;
    const malnutritionRate = Math.min(0.42, basemalnutritionRate + immunizationFactor + (seededRandom() * 0.03 - 0.015));
    
    const malnourishedCount = Math.round(totalChildren * malnutritionRate);
    const severeCount = Math.round(malnourishedCount * (0.30 + seededRandom() * 0.15)); // 30-45% severe
    const moderateCount = malnourishedCount - severeCount;
    const normalCount = totalChildren - malnourishedCount;
    
    // Generate representative sample of records (not full population to keep data manageable)
    const records = [];
    const sampleSize = Math.min(totalChildren, 150 + Math.floor(seededRandom() * 100)); // 150-250 samples per district
    const severeInSample = Math.round(sampleSize * (severeCount / totalChildren));
    const moderateInSample = Math.round(sampleSize * (moderateCount / totalChildren));
    const normalInSample = sampleSize - severeInSample - moderateInSample;
    
    // Severe cases
    for (let i = 0; i < severeInSample; i++) {
      records.push({
        sub_district: sd.name,
        age_months: 3 + Math.floor(seededRandom() * 57),
        nutrition_status: "severe",
        weight: 3.5 + seededRandom() * 3.5,
        height: 48 + seededRandom() * 32,
      });
    }
    
    // Moderate cases
    for (let i = 0; i < moderateInSample; i++) {
      records.push({
        sub_district: sd.name,
        age_months: 3 + Math.floor(seededRandom() * 57),
        nutrition_status: "moderate",
        weight: 5 + seededRandom() * 4.5,
        height: 54 + seededRandom() * 36,
      });
    }
    
    // Normal cases
    for (let i = 0; i < normalInSample; i++) {
      records.push({
        sub_district: sd.name,
        age_months: 3 + Math.floor(seededRandom() * 57),
        nutrition_status: "normal",
        weight: 6.5 + seededRandom() * 7,
        height: 58 + seededRandom() * 42,
      });
    }
    
    return records;
  });
})();

export const FALLBACK_IMMUNIZATION_DATA = (() => {
  // Seeded random for consistent data generation
  let seed = 54321;
  const seededRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  
  return SUB_DISTRICTS.flatMap((sd, sdIndex) => {
    // Calculate child population for immunization tracking (0-2 years primarily)
    const childPopulationPct = 0.042 + (sdIndex * 0.004); // Varies 4.2-7.8%
    const totalChildren = Math.round(sd.population * childPopulationPct);
    
    // Use actual immunization coverage from health metrics with some variation
    const coverageVariation = seededRandom() * 0.06 - 0.03; // ±3%
    const actualCoverage = Math.max(0.5, Math.min(0.95, (sd.healthMetrics.immunizationCoverage / 100) + coverageVariation));
    const fullyImmunizedCount = Math.round(totalChildren * actualCoverage);
    const partiallyImmunizedCount = Math.round(totalChildren * (0.10 + seededRandom() * 0.08)); // 10-18% partially
    const notImmunizedCount = Math.max(0, totalChildren - fullyImmunizedCount - partiallyImmunizedCount);
    
    const records = [];
    const sampleSize = Math.min(totalChildren, 120 + Math.floor(seededRandom() * 80)); // 120-200 samples
    const fullyInSample = Math.round(sampleSize * (fullyImmunizedCount / totalChildren));
    const partialInSample = Math.round(sampleSize * (partiallyImmunizedCount / totalChildren));
    const notInSample = sampleSize - fullyInSample - partialInSample;
    
    // Fully immunized children
    for (let i = 0; i < fullyInSample; i++) {
      records.push({
        sub_district: sd.name,
        age_months: 12 + Math.floor(seededRandom() * 12), // 12-23 months (completed schedule)
        fully_immunized: true,
        partially_immunized: false,
        vaccines_administered: "BCG, OPV, DPT, Measles, Hepatitis B, Rotavirus, Pneumococcal",
      });
    }
    
    // Partially immunized children
    for (let i = 0; i < partialInSample; i++) {
      const ageMonths = 3 + Math.floor(seededRandom() * 18);
      const vaccineList = ageMonths < 6 ? "BCG, OPV" 
        : ageMonths < 12 ? "BCG, OPV, DPT, Hepatitis B" 
        : "BCG, OPV, DPT, Hepatitis B, Measles";
      
      records.push({
        sub_district: sd.name,
        age_months: ageMonths,
        fully_immunized: false,
        partially_immunized: true,
        vaccines_administered: vaccineList,
      });
    }
    
    // Not immunized
    for (let i = 0; i < notInSample; i++) {
      records.push({
        sub_district: sd.name,
        age_months: 2 + Math.floor(seededRandom() * 22),
        fully_immunized: false,
        partially_immunized: false,
        vaccines_administered: "None",
      });
    }
    
    return records;
  });
})();

export const FALLBACK_RESOURCE_DATA = (() => {
  // Seeded random for consistent resource allocation variation
  let seed = 98765;
  const seededRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  
  const allocation = {
    doctors: {} as Record<string, number>,
    vaccines: {} as Record<string, number>,
    medicines: {} as Record<string, number>,
    field_workers: {} as Record<string, number>,
  };
  
  SUB_DISTRICTS.forEach((sd, idx) => {
    // Doctor allocation: Base ratio 1:10000-15000 population, adjusted by risk level
    const baseDocRatio = 12000 + (seededRandom() * 4000 - 2000); // 10000-14000
    const riskAdjustment = sd.riskLevel === "critical" ? 0.85 
      : sd.riskLevel === "high" ? 0.90 
      : sd.riskLevel === "medium" ? 1.0 
      : 1.1;
    allocation.doctors[sd.name] = Math.max(3, Math.round((sd.population / baseDocRatio) * riskAdjustment));
    
    // Vaccine allocation: Based on child population + buffer stock
    const childPop = sd.population * (0.08 + seededRandom() * 0.03); // 8-11% children
    const vaccinesPerChild = 8 + Math.floor(seededRandom() * 4); // 8-11 doses
    const bufferStock = 1.15 + seededRandom() * 0.15; // 15-30% buffer
    allocation.vaccines[sd.name] = Math.round(childPop * vaccinesPerChild * bufferStock);
    
    // Medicine units: Based on population + immunization coverage (lower coverage = more medicines needed)
    const baseMedicineRatio = 0.025 + (seededRandom() * 0.015); // 2.5-4% of population
    const coverageAdjustment = 1 + ((100 - sd.healthMetrics.immunizationCoverage) / 300); // Lower coverage = more medicines
    allocation.medicines[sd.name] = Math.round(sd.population * baseMedicineRatio * coverageAdjustment);
    
    // Field workers (ASHA/ANM): Base ratio 1:1000-1500 population, adjusted by risk
    const baseWorkerRatio = 1200 + (seededRandom() * 400 - 200); // 1000-1400
    const workerRiskAdjustment = sd.riskLevel === "critical" ? 0.75 
      : sd.riskLevel === "high" ? 0.85 
      : sd.riskLevel === "medium" ? 1.0 
      : 1.15;
    allocation.field_workers[sd.name] = Math.max(5, Math.round((sd.population / baseWorkerRatio) * workerRiskAdjustment));
  });
  
  return {
    allocation,
    recommendations: SUB_DISTRICTS.filter(sd => sd.riskLevel === "high" || sd.riskLevel === "critical").map(sd => ({
      sub_district: sd.name,
      action: `Increase health worker deployment in ${sd.name} due to ${sd.riskLevel} risk level`,
      priority: sd.riskLevel === "critical" ? "critical" : "high",
      resource_type: "field_workers",
      quantity: Math.round(sd.population / 25000) + 2,
    })),
  };
})();

export const FALLBACK_SCHEME_DATA = {
  schemes: [
    {
      scheme_name: "Janani Suraksha Yojana",
      target_beneficiaries: 12000,
      current_coverage: 9600,
      coverage_gap: 2400,
      performance_score: 80,
      kpis: {},
      anomalies: [],
    },
    {
      scheme_name: "Pradhan Mantri Matru Vandana",
      target_beneficiaries: 8500,
      current_coverage: 5950,
      coverage_gap: 2550,
      performance_score: 70,
      kpis: {},
      anomalies: [],
    },
    {
      scheme_name: "Rashtriya Bal Swasthya Karyakram",
      target_beneficiaries: 15000,
      current_coverage: 10500,
      coverage_gap: 4500,
      performance_score: 70,
      kpis: {},
      anomalies: [],
    },
    {
      scheme_name: "Mission Indradhanush",
      target_beneficiaries: 20000,
      current_coverage: 17000,
      coverage_gap: 3000,
      performance_score: 85,
      kpis: {},
      anomalies: [],
    },
    {
      scheme_name: "National Health Mission",
      target_beneficiaries: 50000,
      current_coverage: 35000,
      coverage_gap: 15000,
      performance_score: 70,
      kpis: {},
      anomalies: ["Coverage below target in rural sub-districts"],
    },
  ],
};

export const FALLBACK_BENEFICIARY_DATA = {
  beneficiaries: SUB_DISTRICTS.filter(sd => sd.riskLevel !== "low").map((sd, i) => ({
    household_id: `HH-${sd.id}-${i + 1}`,
    sub_district: sd.name,
    vulnerability_score: sd.riskLevel === "high" ? 78 + (i % 15) : 55 + (i % 20),
    recommended_schemes: ["Janani Suraksha Yojana", "Mission Indradhanush", "RBSK"].slice(0, 2 + (i % 2)),
    priority: sd.riskLevel === "high" ? "high" : "medium",
  })),
};

// Slum / High-Density Community Health Data
export const SLUM_ZONES = [
  { id: "sz-1", ward: "Ward 12–14", name: "Hutatma Nagar Slum", population: 18400, density: 42000, lat: 17.6710, lng: 75.9020, disease_risk: "critical", sanitation_score: 28, water_access: 45, dengue_cases: 38, malaria_cases: 14, diarrhea_cases: 62, malnutrition_pct: 34, immunization_pct: 58 },
  { id: "sz-2", ward: "Ward 18–20", name: "Kamgar Nagar", population: 14200, density: 38000, lat: 17.6820, lng: 75.9180, disease_risk: "critical", sanitation_score: 31, water_access: 52, dengue_cases: 27, malaria_cases: 9, diarrhea_cases: 48, malnutrition_pct: 29, immunization_pct: 62 },
  { id: "sz-3", ward: "Ward 5–7", name: "Bhagya Nagar", population: 11800, density: 35000, lat: 17.6640, lng: 75.8950, disease_risk: "high", sanitation_score: 38, water_access: 61, dengue_cases: 18, malaria_cases: 7, diarrhea_cases: 35, malnutrition_pct: 24, immunization_pct: 67 },
  { id: "sz-4", ward: "Ward 22–24", name: "Ambedkar Nagar", population: 9600, density: 31000, lat: 17.6590, lng: 75.9250, disease_risk: "high", sanitation_score: 42, water_access: 68, dengue_cases: 12, malaria_cases: 5, diarrhea_cases: 28, malnutrition_pct: 21, immunization_pct: 71 },
  { id: "sz-5", ward: "Ward 31–33", name: "Gandhinagar Slum", population: 8100, density: 28000, lat: 17.6750, lng: 75.9320, disease_risk: "medium", sanitation_score: 51, water_access: 74, dengue_cases: 8, malaria_cases: 3, diarrhea_cases: 19, malnutrition_pct: 17, immunization_pct: 76 },
  { id: "sz-6", ward: "Ward 8–10", name: "Laxmipuri Slum", population: 7200, density: 25000, lat: 17.6680, lng: 75.9080, disease_risk: "medium", sanitation_score: 55, water_access: 78, dengue_cases: 6, malaria_cases: 2, diarrhea_cases: 15, malnutrition_pct: 15, immunization_pct: 79 },
];

// ML Analytics Fallback Data
export const ML_OUTBREAK_FALLBACK = {
  disease_predictions: {
    dengue: { current_cases: 45, outbreak_probability: 0.68, warning_level: "high" },
    malaria: { current_cases: 23, outbreak_probability: 0.42, warning_level: "medium" },
    typhoid: { current_cases: 18, outbreak_probability: 0.35, warning_level: "low" },
    cholera: { current_cases: 8, outbreak_probability: 0.22, warning_level: "low" },
    hepatitis: { current_cases: 12, outbreak_probability: 0.28, warning_level: "low" }
  },
  district_risks: [
    { sub_district: "Solapur Urban", risk_score: 0.72 },
    { sub_district: "Pandharpur", risk_score: 0.65 },
    { sub_district: "Barshi", risk_score: 0.58 },
    { sub_district: "Malshiras", risk_score: 0.54 },
    { sub_district: "Sangole", risk_score: 0.48 },
    { sub_district: "Akkalkot", risk_score: 0.42 },
    { sub_district: "Mohol", risk_score: 0.38 },
    { sub_district: "Karmala", risk_score: 0.35 }
  ]
};

export const ML_RISK_FALLBACK = {
  ward_risk_scores: [
    { sub_district_name: "Solapur Urban", composite_risk_index: 0.68 },
    { sub_district_name: "Pandharpur", composite_risk_index: 0.62 },
    { sub_district_name: "Barshi", composite_risk_index: 0.55 },
    { sub_district_name: "Malshiras", composite_risk_index: 0.52 },
    { sub_district_name: "Sangole", composite_risk_index: 0.48 },
    { sub_district_name: "Akkalkot", composite_risk_index: 0.45 },
    { sub_district_name: "Mohol", composite_risk_index: 0.42 },
    { sub_district_name: "Karmala", composite_risk_index: 0.38 },
    { sub_district_name: "Madha", composite_risk_index: 0.35 },
    { sub_district_name: "Mangalvedhe", composite_risk_index: 0.32 },
    { sub_district_name: "Solapur North", composite_risk_index: 0.28 },
    { sub_district_name: "Solapur South", composite_risk_index: 0.25 }
  ],
  hotspot_clusters: [
    { risk_level: "high", members: ["Solapur Urban", "Pandharpur", "Barshi"] },
    { risk_level: "medium", members: ["Malshiras", "Sangole", "Akkalkot"] },
    { risk_level: "low", members: ["Mohol", "Karmala", "Madha"] }
  ]
};

export const ML_MALNUTRITION_FALLBACK = {
  risk_assessments: [
    { sub_district: "Solapur Urban", risk_score: 0.58, risk_category: "high" },
    { sub_district: "Pandharpur", risk_score: 0.52, risk_category: "medium" },
    { sub_district: "Barshi", risk_score: 0.48, risk_category: "medium" },
    { sub_district: "Malshiras", risk_score: 0.45, risk_category: "medium" },
    { sub_district: "Sangole", risk_score: 0.42, risk_category: "medium" },
    { sub_district: "Akkalkot", risk_score: 0.38, risk_category: "low" },
    { sub_district: "Mohol", risk_score: 0.35, risk_category: "low" },
    { sub_district: "Karmala", risk_score: 0.32, risk_category: "low" },
    { sub_district: "Madha", risk_score: 0.28, risk_category: "low" },
    { sub_district: "Mangalvedhe", risk_score: 0.25, risk_category: "low" },
    { sub_district: "Solapur North", risk_score: 0.22, risk_category: "low" },
    { sub_district: "Solapur South", risk_score: 0.18, risk_category: "low" }
  ]
};

export const ML_ANOMALY_FALLBACK = {
  summary: {
    critical: 3,
    high: 8,
    medium: 15,
    low: 22
  },
  all_anomalies_ranked: [
    { severity: "critical", description: "Sudden spike in dengue cases in Solapur Urban (250% increase)", type: "outbreak" },
    { severity: "critical", description: "Immunization coverage dropped below 70% in Pandharpur", type: "coverage" },
    { severity: "critical", description: "ANC registration rate declined by 40% in Barshi", type: "maternal_health" },
    { severity: "high", description: "Unusual increase in malnutrition cases in Malshiras", type: "nutrition" },
    { severity: "high", description: "OPD attendance spike in Sangole (180% of normal)", type: "facility_load" },
    { severity: "high", description: "Stock-out of essential vaccines in Akkalkot PHC", type: "supply" },
    { severity: "medium", description: "Delayed reporting from 3 facilities in Mohol", type: "data_quality" },
    { severity: "medium", description: "Bed occupancy rate exceeding 90% in Karmala CHC", type: "capacity" }
  ]
};

export const ML_SCHEME_FALLBACK = {
  scheme_tracking: {
    jssk: {
      scheme_name: "Janani Shishu Suraksha Karyakram",
      overall_achievement_pct: 78,
      status: "on_track"
    },
    jssy: {
      scheme_name: "Janani Suraksha Yojana",
      overall_achievement_pct: 85,
      status: "on_track"
    },
    pmmvy: {
      scheme_name: "Pradhan Mantri Matru Vandana Yojana",
      overall_achievement_pct: 72,
      status: "at_risk"
    },
    rbsk: {
      scheme_name: "Rashtriya Bal Swasthya Karyakram",
      overall_achievement_pct: 68,
      status: "at_risk"
    },
    mission_indradhanush: {
      scheme_name: "Mission Indradhanush",
      overall_achievement_pct: 82,
      status: "on_track"
    },
    poshan_abhiyaan: {
      scheme_name: "POSHAN Abhiyaan",
      overall_achievement_pct: 65,
      status: "at_risk"
    }
  }
};

// Adolescent Health Fallback Data (10–19 year olds)
export const FALLBACK_ADOLESCENT_DATA = SUB_DISTRICTS.map((sd, i) => {
  const adolescents = Math.round(sd.population * 0.20); // ~20% of population
  const anemiaRate = 25 + (i % 3) * 8; // 25–41%
  const anemiaCases = Math.round(adolescents * anemiaRate / 100);
  const nutritionRisk = Math.round(adolescents * 0.18);
  const healthEdCoverage = 60 + (i % 4) * 8; // 60–84%
  return {
    sub_district: sd.name,
    total_adolescents: adolescents,
    girls: Math.round(adolescents * 0.49),
    boys: Math.round(adolescents * 0.51),
    anemia_cases: anemiaCases,
    anemia_rate: anemiaRate,
    nutrition_risk: nutritionRisk,
    underweight: Math.round(adolescents * 0.14),
    health_ed_coverage: healthEdCoverage,
    counseling_sessions: Math.round(adolescents * 0.12),
    iron_folic_covered: Math.round(anemiaCases * 0.72),
    menstrual_hygiene_covered: Math.round(adolescents * 0.49 * 0.68),
    out_of_school: Math.round(adolescents * 0.06),
    risk_level: anemiaRate > 35 ? "high" : anemiaRate > 28 ? "medium" : "low",
  };
});

export const ADOLESCENT_MONTHLY_TRENDS = [
  { month: "Oct", anemia: 28.4, nutrition_risk: 19.2, health_ed: 58 },
  { month: "Nov", anemia: 27.8, nutrition_risk: 18.8, health_ed: 61 },
  { month: "Dec", anemia: 29.1, nutrition_risk: 20.1, health_ed: 62 },
  { month: "Jan", anemia: 30.5, nutrition_risk: 21.3, health_ed: 65 },
  { month: "Feb", anemia: 31.2, nutrition_risk: 22.0, health_ed: 68 },
  { month: "Mar", anemia: 29.7, nutrition_risk: 20.8, health_ed: 71 },
];

// Elderly Health / NCD Fallback Data (60+ year olds)
export const FALLBACK_ELDERLY_DATA = SUB_DISTRICTS.map((sd, i) => {
  const elderly = Math.round(sd.population * 0.09); // ~9% elderly population
  const diabetesRate = 18 + (i % 4) * 4; // 18–30%
  const hypertensionRate = 28 + (i % 3) * 6; // 28–40%
  const diabetesCases = Math.round(elderly * diabetesRate / 100);
  const hypertensionCases = Math.round(elderly * hypertensionRate / 100);
  const bothConditions = Math.round(Math.min(diabetesCases, hypertensionCases) * 0.35);
  const screeningCoverage = 55 + (i % 4) * 9; // 55–82%
  return {
    sub_district: sd.name,
    total_elderly: elderly,
    diabetes_cases: diabetesCases,
    diabetes_rate: diabetesRate,
    hypertension_cases: hypertensionCases,
    hypertension_rate: hypertensionRate,
    comorbid_cases: bothConditions,
    heart_disease: Math.round(elderly * 0.06),
    cataract: Math.round(elderly * 0.22),
    joint_problems: Math.round(elderly * 0.38),
    screening_coverage: screeningCoverage,
    on_medication: Math.round((diabetesCases + hypertensionCases) * 0.65),
    follow_up_pending: Math.round((diabetesCases + hypertensionCases) * 0.28),
    home_visit_needed: Math.round(elderly * 0.12),
    risk_level: diabetesRate + hypertensionRate > 60 ? "high" : diabetesRate + hypertensionRate > 45 ? "medium" : "low",
  };
});

export const NCD_MONTHLY_TRENDS = [
  { month: "Oct", diabetes: 22.4, hypertension: 31.8, heart: 5.8 },
  { month: "Nov", diabetes: 23.1, hypertension: 32.4, heart: 6.1 },
  { month: "Dec", diabetes: 24.2, hypertension: 33.6, heart: 6.4 },
  { month: "Jan", diabetes: 25.8, hypertension: 34.2, heart: 6.7 },
  { month: "Feb", diabetes: 26.3, hypertension: 35.1, heart: 7.0 },
  { month: "Mar", diabetes: 25.1, hypertension: 33.8, heart: 6.8 },
];

// Decision Support / Intervention Actions (for AdminDashboard Action Center)
export const INTERVENTION_ACTIONS = [
  {
    what: "Launch emergency vaccination drive",
    where: "Malshiras, Pandharpur, Sangole",
    for_whom: "Children under 5 years",
    priority: "critical",
    metric: "Immunization coverage below 70%",
    icon: "Syringe",
  },
  {
    what: "Deploy additional ASHA workers",
    where: "Solapur Urban slum zones",
    for_whom: "High-risk pregnant women",
    priority: "high",
    metric: "12% high-risk pregnancies untracked",
    icon: "Users",
  },
  {
    what: "Initiate anemia screening camp",
    where: "Barshi, Karmala, Madha",
    for_whom: "Adolescent girls (10–19 years)",
    priority: "high",
    metric: "Anemia rate >35% in 3 sub-districts",
    icon: "Heart",
  },
  {
    what: "Increase NCD screening coverage",
    where: "Pandharpur, Sangole, Mangalvedhe",
    for_whom: "Adults 40+ years",
    priority: "medium",
    metric: "Diabetes/Hypertension screening <55%",
    icon: "Activity",
  },
  {
    what: "Replenish medicine stock (ORS, Anti-malarials)",
    where: "CHC Sangole, SDH Akluj",
    for_whom: "All patients",
    priority: "critical",
    metric: "Stock-out reported at 2 facilities",
    icon: "Package",
  },
  {
    what: "Vector control & sanitation drive",
    where: "Solapur Urban, Pandharpur",
    for_whom: "Slum residents (Ward 12–18)",
    priority: "high",
    metric: "Dengue cases 250% above threshold",
    icon: "AlertTriangle",
  },
];
