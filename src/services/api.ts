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
};
