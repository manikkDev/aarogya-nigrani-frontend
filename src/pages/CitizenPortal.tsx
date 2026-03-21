import HealthMap from "@/components/maps/HealthMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { ALERTS, HEALTH_FACILITIES, SUB_DISTRICTS } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  Hospital,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Send,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SEVERITY_BADGE: Record<string, string> = {
  critical: "bg-red-500/15 text-red-400 border border-red-500/25",
  high: "bg-orange-500/15 text-orange-400 border border-orange-500/25",
  medium: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

const CitizenPortal = () => {
  const { user, profile } = useAuth();
  const [search, setSearch] = useState("");
  const [complaintCategory, setComplaintCategory] = useState("general");
  const [complaintDesc, setComplaintDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: facilityData } = useQuery({
    queryKey: ["citizen-facilities"],
    queryFn: api.facilities,
  });

  const { data: alertData } = useQuery({
    queryKey: ["citizen-alerts"],
    queryFn: api.activeAlerts,
  });

  const facilities = facilityData || HEALTH_FACILITIES;
  const alerts = alertData || ALERTS.filter((a) => !a.isResolved);
  const subDistricts = SUB_DISTRICTS;

  const filteredFacilities = search
    ? facilities.filter(
        (f) =>
          f.name.toLowerCase().includes(search.toLowerCase()) ||
          f.subDistrictName.toLowerCase().includes(search.toLowerCase()) ||
          f.services.some((s) => s.toLowerCase().includes(search.toLowerCase()))
      )
    : facilities;

  const handleComplaint = async () => {
    if (!complaintDesc.trim()) {
      toast.error("Please describe your concern.");
      return;
    }
    setSubmitting(true);
    try {
      await api.createComplaint({
        citizenName: profile?.displayName || profile?.email || "Anonymous",
        citizenEmail: profile?.email,
        subDistrictId: "solapur-urban",
        category: complaintCategory,
        description: complaintDesc,
        priority: "medium",
      });
      toast.success("Complaint submitted successfully!");
      setComplaintDesc("");
    } catch {
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="page-header"
      >
        <div className="page-header-icon">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">Citizen Portal</h1>
          <p className="text-muted-foreground text-sm">Find facilities, view health alerts, and share feedback</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search facilities, services, or locations…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-11 h-12 rounded-2xl text-sm glass-card border-border/30"
        />
      </motion.div>

      {/* Tabs */}
      <Tabs defaultValue="map" className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-11 rounded-xl bg-muted/60">
          <TabsTrigger value="map" className="rounded-lg text-xs sm:text-sm">Map</TabsTrigger>
          <TabsTrigger value="facilities" className="rounded-lg text-xs sm:text-sm">Facilities</TabsTrigger>
          <TabsTrigger value="alerts" className="rounded-lg text-xs sm:text-sm">Alerts</TabsTrigger>
          <TabsTrigger value="feedback" className="rounded-lg text-xs sm:text-sm">Feedback</TabsTrigger>
        </TabsList>

        {/* ── Map Tab ── */}
        <TabsContent value="map" className="mt-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-border/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h3 className="font-display font-semibold text-sm">Health Facilities Near You</h3>
                </div>
                <span className="text-xs text-muted-foreground">{facilities.length} facilities</span>
              </div>
            </div>
            <div className="h-[420px]">
              <HealthMap subDistricts={subDistricts} facilities={filteredFacilities} />
            </div>
          </motion.div>
        </TabsContent>

        {/* ── Facilities Tab ── */}
        <TabsContent value="facilities" className="mt-5">
          <div className="grid gap-3 md:grid-cols-2">
            {filteredFacilities.map((facility, i) => {
              const occ = facility.totalBeds > 0 ? Math.round((facility.occupiedBeds / facility.totalBeds) * 100) : 0;
              return (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-card rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Hospital className="w-4 h-4 text-primary" />
                        <h3 className="font-display font-semibold text-sm">{facility.name}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {facility.subDistrictName}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{facility.type}</span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-muted-foreground">Bed occupancy</span>
                      <span className={`font-semibold ${occ > 80 ? 'text-destructive' : occ > 60 ? 'text-warning' : 'text-success'}`}>{occ}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${occ > 80 ? 'bg-destructive' : occ > 60 ? 'bg-warning' : 'bg-success'}`}
                        style={{ width: `${occ}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {facility.occupiedBeds}/{facility.totalBeds} beds
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {facility.services.slice(0, 4).map((s) => (
                      <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground">{s}</span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone className="w-3 h-3" />
                      {facility.contact.phone}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {facility.contact.timings}
                    </div>
                  </div>

                  {/* Medicine stock */}
                  <div className="mt-3 flex items-center gap-2">
                    {facility.medicineStock.map((med) => (
                      <div
                        key={med.name}
                        className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full ${
                          med.status === "OK" ? "bg-success/10 text-success" :
                          med.status === "Low" ? "bg-warning/10 text-warning" :
                          "bg-destructive/10 text-destructive"
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          med.status === "OK" ? "bg-success" :
                          med.status === "Low" ? "bg-warning" :
                          "bg-destructive"
                        }`} />
                        {med.name}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* ── Alerts Tab ── */}
        <TabsContent value="alerts" className="mt-5">
          <div className="space-y-3">
            {alerts.filter(a => !a.isResolved).map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    alert.severity === 'critical' ? 'bg-destructive/10' :
                    alert.severity === 'high' ? 'bg-warning/10' :
                    'bg-amber-500/10'
                  }`}>
                    <AlertTriangle className={`w-5 h-5 ${
                      alert.severity === 'critical' ? 'text-destructive' :
                      alert.severity === 'high' ? 'text-warning' :
                      'text-amber-500'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-2">
                      <MapPin className="w-3 h-3" /> {alert.subDistrictName}
                      {alert.facilityName && <><ChevronRight className="w-3 h-3" /> {alert.facilityName}</>}
                      <span>•</span>
                      <Calendar className="w-3 h-3" /> {new Date(alert.timestamp).toLocaleDateString()}
                    </p>
                    {alert.disease && (
                      <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20">
                        {alert.disease}
                      </span>
                    )}
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide font-semibold shrink-0 ${SEVERITY_BADGE[alert.severity] || SEVERITY_BADGE.low}`}>
                    {alert.severity}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* ── Feedback Tab ── */}
        <TabsContent value="feedback" className="mt-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold">Submit a Complaint</h3>
                <p className="text-xs text-muted-foreground">Your feedback helps us improve services</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Category</label>
                <select
                  value={complaintCategory}
                  onChange={(e) => setComplaintCategory(e.target.value)}
                  className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="general">General</option>
                  <option value="facility">Facility Issue</option>
                  <option value="medicine">Medicine Shortage</option>
                  <option value="staff">Staff Behaviour</option>
                  <option value="sanitation">Sanitation</option>
                  <option value="disease">Disease Report</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <textarea
                  value={complaintDesc}
                  onChange={(e) => setComplaintDesc(e.target.value)}
                  placeholder="Describe your concern in detail…"
                  className="w-full min-h-[120px] rounded-xl border border-border bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <Button
                onClick={handleComplaint}
                disabled={submitting || !complaintDesc.trim()}
                className="w-full h-11 rounded-xl gradient-primary text-white shadow-glow hover:shadow-glow-primary transition-shadow"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Complaint
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CitizenPortal;
