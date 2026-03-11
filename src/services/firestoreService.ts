// This file previously contained Firestore CRUD operations.
// The project has been migrated to Supabase.
// All functions are re-exported from supabaseService.ts for backward compatibility.
export {
  createAlert, createComplaint, getActiveAlerts, getAlerts, getAlertsBySubDistrict, getComplaints,
  getComplaintsByStatus, getFacilities,
  getFacilitiesBySubDistrict,
  getFacilityById, getSubDistrictById, getSubDistricts, resolveAlert,
  subscribeToAlerts, subscribeToComplaints, subscribeToFacilities, subscribeToSubDistricts, updateComplaintStatus, updateFacility
} from "./supabaseService";

