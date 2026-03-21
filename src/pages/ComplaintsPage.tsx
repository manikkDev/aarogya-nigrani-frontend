import { COMPLAINTS, WARDS } from "@/data/mockData";
import { SUB_DISTRICTS } from "@/data/realData";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import type { Complaint as HealthComplaint } from "@/types/health";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

const statusClasses = {
  pending: "bg-warning/10 text-warning",
  "in-progress": "bg-info/10 text-info",
  resolved: "bg-success/10 text-success",
  closed: "bg-muted text-muted-foreground",
};

const ComplaintsPage = () => {
  const { token } = useAuth();
  const fallbackComplaints: HealthComplaint[] = COMPLAINTS.map((complaint) => ({
    id: complaint.id,
    citizenName: complaint.citizenName,
    subDistrictId: complaint.wardId,
    category: complaint.category,
    description: complaint.description,
    status: complaint.status,
    priority: "medium",
    timestamp: complaint.timestamp,
  }));
  const { data: subDistrictsData } = useQuery({
    queryKey: ["subDistricts"],
    queryFn: api.subDistricts,
  });
  const { data } = useQuery<HealthComplaint[]>({
    queryKey: ["complaints"],
    queryFn: () => (token ? api.complaints(token) : Promise.resolve(fallbackComplaints)),
    initialData: fallbackComplaints,
  });
  const complaints = data ?? fallbackComplaints;
  const subDistricts = subDistrictsData ?? SUB_DISTRICTS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-cyan-500 to-teal-600">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Complaints & Feedback</h1>
          <p className="text-muted-foreground text-sm">Citizen-submitted health infrastructure complaints</p>
        </div>
      </motion.div>

      <div className="space-y-4">
        {complaints.map((c, i) => {
          const complaintLocationId = (c as { subDistrictId?: string; wardId?: string }).subDistrictId ?? (c as { wardId?: string }).wardId;
          const subDistrict = subDistricts.find(sd => sd.id === complaintLocationId);
          const ward = WARDS.find(w => w.id === complaintLocationId);
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="stat-card"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-display font-semibold text-sm text-foreground">{c.category}</h3>
                  <p className="text-xs text-muted-foreground">{c.citizenName} · {subDistrict?.name ?? ward?.name ?? "Unknown Area"}</p>
                </div>
                <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${statusClasses[c.status]}`}>
                  {c.status}
                </span>
              </div>
              <p className="text-sm text-foreground">{c.description}</p>
              <p className="text-xs text-muted-foreground mt-2">{new Date(c.timestamp).toLocaleString()}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ComplaintsPage;
