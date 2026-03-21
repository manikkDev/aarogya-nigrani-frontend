const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with ${response.status}`);
  }
  return response.json() as Promise<T>;
};

export const api = {
  login: (email: string, password: string, options?: RequestInit) =>
    request<{ token: string; user: import("@/types/health").User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      ...(options || {}),
    }),
  register: (email: string, password: string, role: import("@/types/health").User["role"], options?: RequestInit) =>
    request<{ token: string; user: import("@/types/health").User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
      ...(options || {}),
    }),
  dashboard: (options?: RequestInit) =>
    request<{
      stats: import("@/types/health").DashboardStats;
      subDistricts: import("@/types/health").SubDistrict[];
      facilities: import("@/types/health").HealthFacility[];
      alerts: import("@/types/health").Alert[];
      weeklyTrends: { week: string; vectorBorne: number; waterBorne: number }[];
      indicators: import("@/types/health").HMISIndicator[];
      performance: import("@/types/health").FacilityPerformance[];
    }>("/dashboard", options),
  subDistricts: (options?: RequestInit) => request<import("@/types/health").SubDistrict[]>("/sub-districts", options),
  subDistrict: (id: string, options?: RequestInit) =>
    request<import("@/types/health").SubDistrict>(`/sub-districts/${id}`, options),
  facilities: (options?: RequestInit) => request<import("@/types/health").HealthFacility[]>("/facilities", options),
  facility: (id: string, options?: RequestInit) =>
    request<import("@/types/health").HealthFacility>(`/facilities/${id}`, options),
  alerts: (options?: RequestInit) => request<import("@/types/health").Alert[]>("/alerts", options),
  activeAlerts: (options?: RequestInit) => request<import("@/types/health").Alert[]>("/alerts/active", options),
  weeklyTrends: (options?: RequestInit) =>
    request<{ week: string; vectorBorne: number; waterBorne: number }[]>("/weekly-trends", options),
  indicators: (options?: RequestInit) => request<import("@/types/health").HMISIndicator[]>("/indicators", options),
  performance: (options?: RequestInit) =>
    request<import("@/types/health").FacilityPerformance[]>("/facility-performance", options),
  complaints: (token: string, options?: RequestInit) =>
    request<import("@/types/health").Complaint[]>("/complaints", {
      headers: { Authorization: `Bearer ${token}` },
      ...(options || {}),
    }),
  createComplaint: (
    payload: Omit<import("@/types/health").Complaint, "id" | "status" | "timestamp">,
    options?: RequestInit,
  ) =>
    request<import("@/types/health").Complaint>("/complaints", {
      method: "POST",
      body: JSON.stringify(payload),
      ...(options || {}),
    }),
  updateComplaintStatus: (id: string, status: string, token: string, response?: string, options?: RequestInit) =>
    request(`/complaints/${id}/status`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status, response }),
      ...(options || {}),
    }),
  updateFacility: (id: string, payload: Partial<import("@/types/health").HealthFacility>, token: string, options?: RequestInit) =>
    request<import("@/types/health").HealthFacility>(`/facilities/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
      ...(options || {}),
    }),
  createAppointment: (payload: {
    citizenName: string;
    citizenPhone?: string;
    subDistrictId: string;
    facilityId?: string;
    preferredDate: string;
    reason: string;
  }, options?: RequestInit) =>
    request("/appointments", {
      method: "POST",
      body: JSON.stringify(payload),
      ...(options || {}),
    }),

  // ── AI/ML Data Tables ──
  diseaseCases: (params?: { sub_district?: string; disease_name?: string; limit?: number }, options?: RequestInit) => {
    const qs = new URLSearchParams();
    if (params?.sub_district) qs.set("sub_district", params.sub_district);
    if (params?.disease_name) qs.set("disease_name", params.disease_name);
    if (params?.limit) qs.set("limit", String(params.limit));
    const q = qs.toString();
    return request<Record<string, unknown>[]>(`/disease-cases${q ? `?${q}` : ""}`, options);
  },
  weatherData: (params?: { limit?: number }, options?: RequestInit) => {
    const q = params?.limit ? `?limit=${params.limit}` : "";
    return request<Record<string, unknown>[]>(`/weather-data${q}`, options);
  },
  maternalHealth: (params?: { sub_district?: string; limit?: number }, options?: RequestInit) => {
    const qs = new URLSearchParams();
    if (params?.sub_district) qs.set("sub_district", params.sub_district);
    if (params?.limit) qs.set("limit", String(params.limit));
    const q = qs.toString();
    return request<Record<string, unknown>[]>(`/maternal-health${q ? `?${q}` : ""}`, options);
  },
  immunizationRecords: (params?: { sub_district?: string; limit?: number }, options?: RequestInit) => {
    const qs = new URLSearchParams();
    if (params?.sub_district) qs.set("sub_district", params.sub_district);
    if (params?.limit) qs.set("limit", String(params.limit));
    const q = qs.toString();
    return request<Record<string, unknown>[]>(`/immunization-records${q ? `?${q}` : ""}`, options);
  },
  nutritionData: (params?: { sub_district?: string }, options?: RequestInit) => {
    const q = params?.sub_district ? `?sub_district=${params.sub_district}` : "";
    return request<Record<string, unknown>[]>(`/nutrition-data${q}`, options);
  },
  wardDemographics: (options?: RequestInit) =>
    request<Record<string, unknown>[]>("/ward-demographics", options),
  hmisIndicators: (params?: { sub_district?: string; limit?: number }, options?: RequestInit) => {
    const qs = new URLSearchParams();
    if (params?.sub_district) qs.set("sub_district", params.sub_district);
    if (params?.limit) qs.set("limit", String(params.limit));
    const q = qs.toString();
    return request<Record<string, unknown>[]>(`/hmis-indicators${q ? `?${q}` : ""}`, options);
  },

  // ── ML Prediction Endpoints ──
  mlOutbreaks: (options?: RequestInit) => request<Record<string, unknown>>("/ml/predict/outbreaks", options),
  mlRiskScores: (options?: RequestInit) => request<Record<string, unknown>>("/ml/risk/scores", options),
  mlBeneficiaries: (options?: RequestInit) => request<Record<string, unknown>>("/ml/beneficiaries/identify", options),
  mlResources: (options?: RequestInit) => request<Record<string, unknown>>("/ml/resources/optimize", options),
  mlSchemes: (options?: RequestInit) => request<Record<string, unknown>>("/ml/schemes/monitor", options),
  mlAnomalies: (options?: RequestInit) => request<Record<string, unknown>>("/ml/anomalies/detect", options),
  mlMalnutrition: (options?: RequestInit) => request<Record<string, unknown>>("/ml/predict/malnutrition", options),
  mlSchemeMonitoring: (options?: RequestInit) => request<Record<string, unknown>>("/ml/schemes/monitor", options),
  mlResourceOptimization: (options?: RequestInit) => request<Record<string, unknown>>("/ml/resources/optimize", options),
  mlAiQuery: (query: string, context?: string, options?: RequestInit) =>
    request<Record<string, unknown>>("/ml/ai/query", {
      method: "POST",
      body: JSON.stringify({ query, context }),
      ...(options || {}),
    }),
};
