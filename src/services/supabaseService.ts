import { supabase } from "@/lib/supabase";
import type { Alert, Complaint, HealthFacility, SubDistrict } from "@/types/health";

/* ------------------------------------------------------------------ */
/*  Mapper helpers: DB snake_case → App camelCase                      */
/* ------------------------------------------------------------------ */
const mapSubDistrict = (row: Record<string, unknown>): SubDistrict => ({
    id: row.id as string,
    name: row.name as string,
    population: row.population as number,
    riskLevel: row.risk_level as SubDistrict["riskLevel"],
    coordinates: row.coordinates as SubDistrict["coordinates"],
    healthMetrics: row.health_metrics as SubDistrict["healthMetrics"],
});

const mapFacility = (row: Record<string, unknown>): HealthFacility => ({
    id: row.id as string,
    name: row.name as string,
    type: row.type as HealthFacility["type"],
    subDistrictId: row.sub_district_id as string,
    subDistrictName: row.sub_district_name as string,
    coordinates: row.coordinates as HealthFacility["coordinates"],
    totalBeds: row.total_beds as number,
    occupiedBeds: row.occupied_beds as number,
    services: row.services as string[],
    performance: row.performance as HealthFacility["performance"],
    contact: row.contact as HealthFacility["contact"],
    medicineStock: row.medicine_stock as HealthFacility["medicineStock"],
});

const mapAlert = (row: Record<string, unknown>): Alert => ({
    id: row.id as string,
    subDistrictId: row.sub_district_id as string,
    subDistrictName: row.sub_district_name as string,
    facilityId: (row.facility_id as string) || undefined,
    facilityName: (row.facility_name as string) || undefined,
    type: row.type as Alert["type"],
    severity: row.severity as Alert["severity"],
    message: row.message as string,
    timestamp: row.created_at as string,
    disease: (row.disease as string) || undefined,
    isResolved: row.is_resolved as boolean,
});

const mapComplaint = (row: Record<string, unknown>): Complaint => ({
    id: row.id as string,
    citizenName: row.citizen_name as string,
    citizenEmail: (row.citizen_email as string) || undefined,
    citizenPhone: (row.citizen_phone as string) || undefined,
    subDistrictId: row.sub_district_id as string,
    facilityId: (row.facility_id as string) || undefined,
    category: row.category as string,
    description: row.description as string,
    status: row.status as Complaint["status"],
    priority: row.priority as Complaint["priority"],
    timestamp: row.created_at as string,
    resolvedAt: (row.resolved_at as string) || undefined,
    response: (row.response as string) || undefined,
});

/* ------------------------------------------------------------------ */
/*  Sub-Districts                                                      */
/* ------------------------------------------------------------------ */
export const getSubDistricts = async (): Promise<SubDistrict[]> => {
    const { data, error } = await supabase.from("sub_districts").select("*");
    if (error) throw error;
    return (data ?? []).map(mapSubDistrict);
};

export const getSubDistrictById = async (id: string): Promise<SubDistrict | null> => {
    const { data, error } = await supabase.from("sub_districts").select("*").eq("id", id).single();
    if (error) return null;
    return mapSubDistrict(data);
};

export const subscribeToSubDistricts = (callback: (data: SubDistrict[]) => void) => {
    // Initial fetch
    getSubDistricts().then(callback);
    // Real-time subscription
    const channel = supabase
        .channel("sub_districts_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "sub_districts" }, () => {
            getSubDistricts().then(callback);
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

/* ------------------------------------------------------------------ */
/*  Health Facilities                                                   */
/* ------------------------------------------------------------------ */
export const getFacilities = async (): Promise<HealthFacility[]> => {
    const { data, error } = await supabase.from("facilities").select("*");
    if (error) throw error;
    return (data ?? []).map(mapFacility);
};

export const getFacilitiesBySubDistrict = async (subDistrictId: string): Promise<HealthFacility[]> => {
    const { data, error } = await supabase.from("facilities").select("*").eq("sub_district_id", subDistrictId);
    if (error) throw error;
    return (data ?? []).map(mapFacility);
};

export const getFacilityById = async (id: string): Promise<HealthFacility | null> => {
    const { data, error } = await supabase.from("facilities").select("*").eq("id", id).single();
    if (error) return null;
    return mapFacility(data);
};

export const updateFacility = async (id: string, updates: Partial<HealthFacility>): Promise<void> => {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.totalBeds !== undefined) dbUpdates.total_beds = updates.totalBeds;
    if (updates.occupiedBeds !== undefined) dbUpdates.occupied_beds = updates.occupiedBeds;
    if (updates.services !== undefined) dbUpdates.services = updates.services;
    if (updates.performance !== undefined) dbUpdates.performance = updates.performance;
    if (updates.contact !== undefined) dbUpdates.contact = updates.contact;
    if (updates.medicineStock !== undefined) dbUpdates.medicine_stock = updates.medicineStock;
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.type !== undefined) dbUpdates.type = updates.type;

    const { error } = await supabase.from("facilities").update(dbUpdates).eq("id", id);
    if (error) throw error;
};

export const subscribeToFacilities = (callback: (data: HealthFacility[]) => void) => {
    getFacilities().then(callback);
    const channel = supabase
        .channel("facilities_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "facilities" }, () => {
            getFacilities().then(callback);
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

/* ------------------------------------------------------------------ */
/*  Alerts                                                              */
/* ------------------------------------------------------------------ */
export const getAlerts = async (): Promise<Alert[]> => {
    const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapAlert);
};

export const getActiveAlerts = async (): Promise<Alert[]> => {
    const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .eq("is_resolved", false)
        .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapAlert);
};

export const getAlertsBySubDistrict = async (subDistrictId: string): Promise<Alert[]> => {
    const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .eq("sub_district_id", subDistrictId)
        .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapAlert);
};

export const createAlert = async (alert: Omit<Alert, "id">): Promise<string> => {
    const { data, error } = await supabase
        .from("alerts")
        .insert({
            sub_district_id: alert.subDistrictId,
            sub_district_name: alert.subDistrictName,
            facility_id: alert.facilityId || null,
            facility_name: alert.facilityName || null,
            type: alert.type,
            severity: alert.severity,
            message: alert.message,
            disease: alert.disease || null,
            is_resolved: alert.isResolved,
            created_at: alert.timestamp || new Date().toISOString(),
        })
        .select("id")
        .single();
    if (error) throw error;
    return data.id;
};

export const resolveAlert = async (id: string): Promise<void> => {
    const { error } = await supabase.from("alerts").update({ is_resolved: true }).eq("id", id);
    if (error) throw error;
};

export const subscribeToAlerts = (callback: (data: Alert[]) => void) => {
    getAlerts().then(callback);
    const channel = supabase
        .channel("alerts_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "alerts" }, () => {
            getAlerts().then(callback);
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};

/* ------------------------------------------------------------------ */
/*  Complaints                                                          */
/* ------------------------------------------------------------------ */
export const getComplaints = async (): Promise<Complaint[]> => {
    const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapComplaint);
};

export const getComplaintsByStatus = async (status: Complaint["status"]): Promise<Complaint[]> => {
    const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .eq("status", status)
        .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(mapComplaint);
};

export const createComplaint = async (
    complaint: Omit<Complaint, "id" | "timestamp" | "status">
): Promise<string> => {
    const { data, error } = await supabase
        .from("complaints")
        .insert({
            citizen_name: complaint.citizenName,
            citizen_email: complaint.citizenEmail || null,
            citizen_phone: complaint.citizenPhone || null,
            sub_district_id: complaint.subDistrictId,
            facility_id: complaint.facilityId || null,
            category: complaint.category,
            description: complaint.description,
            priority: complaint.priority,
        })
        .select("id")
        .single();
    if (error) throw error;
    return data.id;
};

export const updateComplaintStatus = async (
    id: string,
    status: Complaint["status"],
    response?: string
): Promise<void> => {
    const updates: Record<string, unknown> = { status };
    if (response) updates.response = response;
    if (status === "resolved") updates.resolved_at = new Date().toISOString();

    const { error } = await supabase.from("complaints").update(updates).eq("id", id);
    if (error) throw error;
};

export const subscribeToComplaints = (callback: (data: Complaint[]) => void) => {
    getComplaints().then(callback);
    const channel = supabase
        .channel("complaints_changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "complaints" }, () => {
            getComplaints().then(callback);
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
};
