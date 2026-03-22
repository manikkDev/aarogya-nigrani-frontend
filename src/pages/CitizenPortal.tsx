import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import VisualAlert from "@/components/shared/VisualAlert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { ALERTS, HEALTH_FACILITIES } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  Heart,
  Hospital,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Shield,
  Syringe,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const EMERGENCY_NUMBERS = [
  { number: "108", label: "emergency.ambulance", color: "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400", icon: "🚑" },
  { number: "1098", label: "emergency.child", color: "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400", icon: "👶" },
  { number: "181", label: "emergency.women", color: "bg-pink-500/10 border-pink-500/30 text-pink-600 dark:text-pink-400", icon: "👩" },
  { number: "100", label: "emergency.police", color: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400", icon: "🚔" },
];

const CitizenPortal = () => {
  const { t } = useLanguage();
  const { profile } = useAuth();
  const [selectedFacility, setSelectedFacility] = useState<any | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<any | null>(null);
  const [complaintCategory, setComplaintCategory] = useState("general");
  const [complaintDesc, setComplaintDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showComplaint, setShowComplaint] = useState(false);

  const { data: facilityData } = useQuery({ queryKey: ["citizen-facilities"], queryFn: api.facilities });
  const { data: alertData } = useQuery({ queryKey: ["citizen-alerts"], queryFn: api.activeAlerts });

  const facilities = facilityData || HEALTH_FACILITIES;
  const alerts = (alertData || ALERTS.filter((a) => !a.isResolved)).slice(0, 5);
  const topFacilities = facilities.slice(0, 4);
  const criticalAlerts = alerts.filter(a => a.severity === "critical" || a.severity === "high");

  const handleComplaint = async () => {
    if (!complaintDesc.trim()) { toast.error(t("complaint.empty")); return; }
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
      toast.success(t("complaint.success"));
      setComplaintDesc("");
      setShowComplaint(false);
    } catch {
      toast.error(t("complaint.error"));
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Quick Action Cards Config ── */
  const quickActions = [
    { key: "findHospital", icon: Hospital, color: "from-blue-500 to-cyan-500", bgLight: "bg-blue-50 dark:bg-blue-500/8", borderColor: "border-blue-200 dark:border-blue-500/25", link: "/facilities" },
    { key: "vaccination", icon: Syringe, color: "from-green-500 to-emerald-500", bgLight: "bg-green-50 dark:bg-green-500/8", borderColor: "border-green-200 dark:border-green-500/25", link: "/citizen/vaccination" },
    { key: "schemes", icon: FileText, color: "from-teal-500 to-cyan-600", bgLight: "bg-teal-50 dark:bg-teal-500/8", borderColor: "border-teal-200 dark:border-teal-500/25", link: "/citizen/schemes" },
    { key: "alerts", icon: Bell, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-500/8", borderColor: "border-amber-200 dark:border-amber-500/25", link: "/alerts" },
    { key: "diseaseInfo", icon: Shield, color: "from-purple-500 to-violet-500", bgLight: "bg-purple-50 dark:bg-purple-500/8", borderColor: "border-purple-200 dark:border-purple-500/25", link: "/citizen/health-info" },
    { key: "myHealth", icon: Users, color: "from-rose-500 to-pink-500", bgLight: "bg-rose-50 dark:bg-rose-500/8", borderColor: "border-rose-200 dark:border-rose-500/25", link: "/citizen/my-health" },
    { key: "complaint", icon: MessageSquare, color: "from-indigo-500 to-blue-600", bgLight: "bg-indigo-50 dark:bg-indigo-500/8", borderColor: "border-indigo-200 dark:border-indigo-500/25", onClick: () => setShowComplaint(true) },
    { key: "healthTips", icon: Heart, color: "from-emerald-500 to-green-600", bgLight: "bg-emerald-50 dark:bg-emerald-500/8", borderColor: "border-emerald-200 dark:border-emerald-500/25", link: "/citizen/health-info" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* ── Header with Language Dropdown ── */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
            <Heart className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("portal.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("portal.subtitle")}</p>
          </div>
        </div>
        <LanguageDropdown />
      </motion.div>

      {/* ── Emergency Numbers Banner ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="rounded-2xl p-5 border-2 border-red-300 dark:border-red-500/30 bg-red-50 dark:bg-red-500/5">
        <div className="flex items-center gap-2 mb-3">
          <Phone className="w-5 h-5 text-red-600 dark:text-red-400" />
          <h2 className="font-bold text-lg text-red-700 dark:text-red-400">{t("emergency.title")}</h2>
          <span className="text-xs text-red-500 dark:text-red-400/60 ml-auto">{t("emergency.subtitle")}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {EMERGENCY_NUMBERS.map((num) => (
            <a key={num.number} href={`tel:${num.number}`}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all hover:scale-[1.02] active:scale-95 touch-target ${num.color}`}>
              <span className="text-2xl">{num.icon}</span>
              <div>
                <p className="text-2xl font-black leading-none">{num.number}</p>
                <p className="text-xs font-semibold mt-0.5">{t(num.label)}</p>
              </div>
            </a>
          ))}
        </div>
      </motion.div>

      {/* ── Quick Action Cards Grid ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            const content = (
              <motion.div
                key={action.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.04 }}
                className={`${action.bgLight} border-2 ${action.borderColor} rounded-2xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group touch-target`}
                onClick={action.onClick}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-bold text-sm text-foreground leading-tight">{t(`action.${action.key}`)}</p>
                <p className="text-xs text-muted-foreground mt-1">{t(`action.${action.key}.desc`)}</p>
              </motion.div>
            );
            if (action.link) {
              return <Link key={action.key} to={action.link} className="no-underline">{content}</Link>;
            }
            return content;
          })}
        </div>
      </motion.div>

      {/* ── Active Alerts Section ── */}
      {criticalAlerts.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <h2 className="font-bold text-lg">{t("alert.title")}</h2>
              <span className="px-2 py-0.5 rounded-full bg-warning/15 text-warning text-xs font-bold border border-warning/25">
                {criticalAlerts.length}
              </span>
            </div>
            <Link to="/alerts" className="text-xs text-primary hover:underline flex items-center gap-1">
              {t("alert.viewAll")} <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {criticalAlerts.slice(0, 3).map((alert, i) => (
              <div key={alert.id} onClick={() => setSelectedAlert(alert)} className="cursor-pointer hover:-translate-y-0.5 transition-transform">
                <VisualAlert
                  level={alert.severity as "critical" | "high" | "medium" | "low"}
                  messageMr={alert.message}
                  messageEn={alert.message}
                  location={alert.subDistrictName + (alert.facilityName ? ` > ${alert.facilityName}` : "")}
                  tag={alert.disease || undefined}
                  date={new Date(alert.timestamp).toLocaleDateString()}
                  delay={i * 0.04}
                />
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Nearby Facilities Summary ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Hospital className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg">{t("facility.title")}</h2>
            <span className="px-2 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-bold border border-primary/25">
              {facilities.length}
            </span>
          </div>
          <Link to="/facilities" className="text-xs text-primary hover:underline flex items-center gap-1">
            {t("facility.viewAll")} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {topFacilities.map((facility, i) => {
            const occ = facility.totalBeds > 0 ? Math.round((facility.occupiedBeds / facility.totalBeds) * 100) : 0;
            return (
              <motion.div key={facility.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 + i * 0.04 }}
                className="rounded-xl border border-border/50 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer bg-background/50"
                onClick={() => setSelectedFacility(facility)}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Hospital className="w-4 h-4 text-primary shrink-0" />
                      <h3 className="font-semibold text-sm truncate">{facility.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {facility.subDistrictName}
                    </p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium shrink-0">{facility.type}</span>
                </div>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{t("facility.beds")}</span>
                    <span className={`font-semibold ${occ > 80 ? 'text-destructive' : occ > 60 ? 'text-warning' : 'text-success'}`}>
                      {facility.totalBeds - facility.occupiedBeds} / {facility.totalBeds}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${occ > 80 ? 'bg-destructive' : occ > 60 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${occ}%` }} />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><Phone className="w-3 h-3" />{facility.contact.phone}</div>
                  <div className="flex items-center gap-1"><Clock className="w-3 h-3" />{facility.contact.timings}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Important Health Reminders ── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-2xl p-5 bg-emerald-50 dark:bg-emerald-500/5 border-2 border-emerald-200 dark:border-emerald-500/25">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-sm text-emerald-700 dark:text-emerald-400">{t("vaccine.free")}</h3>
          </div>
          <ul className="space-y-1.5 text-xs text-emerald-700/80 dark:text-emerald-400/70">
            <li className="flex items-start gap-1.5"><span>•</span> {t("vaccine.tip1")}</li>
            <li className="flex items-start gap-1.5"><span>•</span> {t("vaccine.tip2")}</li>
            <li className="flex items-start gap-1.5"><span>•</span> {t("vaccine.contactAsha")}</li>
          </ul>
        </div>
        <div className="rounded-2xl p-5 bg-blue-50 dark:bg-blue-500/5 border-2 border-blue-200 dark:border-blue-500/25">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-sm text-blue-700 dark:text-blue-400">{t("action.schemes")}</h3>
          </div>
          <p className="text-xs text-blue-700/80 dark:text-blue-400/70 mb-2">{t("scheme.subtitle")}</p>
          <Link to="/citizen/schemes" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            {t("scheme.checkEligibility")} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="rounded-2xl p-5 bg-amber-50 dark:bg-amber-500/5 border-2 border-amber-200 dark:border-amber-500/25">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="font-bold text-sm text-amber-700 dark:text-amber-400">{t("disease.title")}</h3>
          </div>
          <p className="text-xs text-amber-700/80 dark:text-amber-400/70 mb-2">{t("disease.subtitle")}</p>
          <Link to="/citizen/health-info" className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline">
            {t("common.viewDetails")} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </motion.div>

      {/* ── Complaint Dialog ── */}
      <Dialog open={showComplaint} onOpenChange={setShowComplaint}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5" /> {t("complaint.title")}</DialogTitle>
            <DialogDescription>{t("complaint.subtitle")}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium mb-2 block">{t("complaint.category")}</label>
              <select value={complaintCategory} onChange={(e) => setComplaintCategory(e.target.value)}
                className="w-full h-12 rounded-xl border border-border bg-background px-3 text-sm">
                <option value="general">{t("complaint.general")}</option>
                <option value="facility">{t("complaint.facility")}</option>
                <option value="medicine">{t("complaint.medicine")}</option>
                <option value="staff">{t("complaint.staff")}</option>
                <option value="sanitation">{t("complaint.sanitation")}</option>
                <option value="disease">{t("complaint.diseaseReport")}</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">{t("complaint.description")}</label>
              <textarea value={complaintDesc} onChange={(e) => setComplaintDesc(e.target.value)}
                placeholder={t("complaint.placeholder")}
                className="w-full min-h-[120px] rounded-xl border border-border bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40" />
            </div>
            <Button onClick={handleComplaint} disabled={submitting || !complaintDesc.trim()}
              className="w-full h-12 rounded-xl gradient-primary text-white text-base font-semibold">
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send className="h-5 w-5 mr-2" /> {t("complaint.submit")}</>}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Facility Detail Dialog ── */}
      <Dialog open={selectedFacility !== null} onOpenChange={() => setSelectedFacility(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Hospital className="w-5 h-5" /> {selectedFacility?.name}</DialogTitle>
            <DialogDescription>{t("facility.title")}</DialogDescription>
          </DialogHeader>
          {selectedFacility && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">{t("facility.type")}</p>
                  <p className="text-2xl font-bold">{selectedFacility.type}</p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">{t("facility.location")}</p>
                  <p className="text-lg font-semibold">{selectedFacility.subDistrictName}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("facility.bedAvailability")}</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">{t("facility.total")}:</span><span className="font-semibold">{selectedFacility.totalBeds}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t("facility.occupied")}:</span><span className="font-semibold text-warning">{selectedFacility.occupiedBeds}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t("facility.available")}:</span><span className="font-semibold text-success">{selectedFacility.totalBeds - selectedFacility.occupiedBeds}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t("facility.occupancy")}:</span><span className="font-semibold">{selectedFacility.totalBeds > 0 ? Math.round((selectedFacility.occupiedBeds / selectedFacility.totalBeds) * 100) : 0}%</span></div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("facility.services")}</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedFacility.services.map((s: string) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("facility.medicine")}</h4>
                <div className="space-y-2">
                  {selectedFacility.medicineStock.map((med: any) => (
                    <div key={med.name} className="flex items-center justify-between">
                      <span className="text-sm">{med.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${med.status === 'OK' ? 'bg-success/15 text-success' : med.status === 'Low' ? 'bg-warning/15 text-warning' : 'bg-destructive/15 text-destructive'}`}>
                        {med.status === 'OK' ? t("facility.available") : med.status === 'Low' ? 'Low Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <h4 className="font-semibold text-sm mb-2">{t("facility.contact")}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /><span>{selectedFacility.contact.phone}</span></div>
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><span>{selectedFacility.contact.timings}</span></div>
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /><span>{selectedFacility.address}</span></div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Alert Detail Dialog ── */}
      <Dialog open={selectedAlert !== null} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Bell className="w-5 h-5" /> {t("alert.message")}</DialogTitle>
            <DialogDescription>{t("alert.title")}</DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4 mt-4">
              <div className={`p-4 rounded-xl border ${selectedAlert.severity === 'critical' ? 'bg-destructive/5 border-destructive/20' : selectedAlert.severity === 'high' ? 'bg-warning/5 border-warning/20' : 'bg-primary/5 border-primary/20'}`}>
                <p className="text-sm text-muted-foreground">{t("alert.severity")}</p>
                <p className={`text-2xl font-bold uppercase ${selectedAlert.severity === 'critical' ? 'text-destructive' : selectedAlert.severity === 'high' ? 'text-warning' : 'text-primary'}`}>{selectedAlert.severity}</p>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("alert.message")}</h4>
                <p className="text-sm">{selectedAlert.message}</p>
              </div>
              {selectedAlert.disease && (
                <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <p className="text-sm text-muted-foreground">{t("alert.disease")}</p>
                  <p className="text-xl font-bold text-warning">{selectedAlert.disease}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">{t("alert.location")}</p>
                  <p className="text-sm font-semibold">{selectedAlert.subDistrictName}</p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground">{t("alert.date")}</p>
                  <p className="text-sm font-semibold">{new Date(selectedAlert.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-muted/30">
                <h4 className="font-semibold text-sm mb-2">{t("alert.actions")}</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {selectedAlert.severity === 'critical' && (
                    <><li className="flex items-start gap-2"><span className="text-destructive">•</span> {t("alert.critical.1")}</li>
                    <li className="flex items-start gap-2"><span className="text-destructive">•</span> {t("alert.critical.2")}</li>
                    <li className="flex items-start gap-2"><span className="text-destructive">•</span> {t("alert.critical.3")}</li></>
                  )}
                  {selectedAlert.severity === 'high' && (
                    <><li className="flex items-start gap-2"><span className="text-warning">•</span> {t("alert.high.1")}</li>
                    <li className="flex items-start gap-2"><span className="text-warning">•</span> {t("alert.high.2")}</li></>
                  )}
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> {t("alert.general.1")}</li>
                  <li className="flex items-start gap-2"><span className="text-primary">•</span> {t("alert.general.2")}</li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CitizenPortal;
