import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { ALERTS } from "@/data/realData";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import type { Alert } from "@/types/health";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bed,
  Bell,
  Bug,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Hospital,
  MapPin,
  Package,
  Phone,
  Search,
  Shield,
  TrendingUp,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

/* ── Severity config ── */
const SEV_CONFIG = {
  critical: { label: "Critical", icon: "🚨", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/8", border: "border-red-300 dark:border-red-500/30", badge: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400", ring: "ring-red-500/30", barColor: "bg-red-500" },
  high: { label: "High", icon: "⚠️", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/8", border: "border-orange-300 dark:border-orange-500/30", badge: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400", ring: "ring-orange-500/30", barColor: "bg-orange-500" },
  medium: { label: "Medium", icon: "🔶", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/8", border: "border-amber-300 dark:border-amber-500/30", badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400", ring: "ring-amber-500/30", barColor: "bg-amber-500" },
  low: { label: "Low", icon: "✅", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/8", border: "border-emerald-300 dark:border-emerald-500/30", badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400", ring: "ring-emerald-500/30", barColor: "bg-emerald-500" },
} as const;

/* ── Type config ── */
const TYPE_CONFIG: Record<string, { label: string; icon: typeof Bell; color: string }> = {
  outbreak: { label: "Outbreak", icon: Bug, color: "text-red-500" },
  stock: { label: "Stock Shortage", icon: Package, color: "text-amber-500" },
  bed: { label: "Bed Capacity", icon: Bed, color: "text-blue-500" },
  performance: { label: "Performance", icon: TrendingUp, color: "text-purple-500" },
  general: { label: "General", icon: Bell, color: "text-gray-500" },
};

const ITEMS_PER_PAGE = 6;

/* ── Helper: time ago ── */
const timeAgo = (ts: string) => {
  const diff = Date.now() - new Date(ts).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

/* ── Citizen guidance per type ── */
const CITIZEN_GUIDANCE: Record<string, { en: string; mr: string; hi: string }[]> = {
  outbreak: [
    { en: "Wash hands frequently with soap", mr: "साबणाने वारंवार हात धुवा", hi: "साबुन से बार-बार हाथ धोएं" },
    { en: "Drink only boiled/filtered water", mr: "फक्त उकळलेले/गाळलेले पाणी प्या", hi: "केवल उबला/छना पानी पिएं" },
    { en: "If symptoms appear, visit nearest PHC", mr: "लक्षणे दिसल्यास जवळच्या PHC ला भेट द्या", hi: "लक्षण दिखें तो नजदीकी PHC जाएं" },
    { en: "Use mosquito nets and repellents", mr: "मच्छरदाणी आणि रिपेलेंट वापरा", hi: "मच्छरदानी और रिपेलेंट का प्रयोग करें" },
  ],
  stock: [
    { en: "Carry your own ORS and basic medicines", mr: "स्वतःचे ORS आणि मूलभूत औषधे बाळगा", hi: "अपने ORS और बुनियादी दवाइयां साथ रखें" },
    { en: "Visit an alternative nearby facility", mr: "पर्यायी जवळच्या सुविधेला भेट द्या", hi: "वैकल्पिक नजदीकी सुविधा पर जाएं" },
    { en: "Contact ASHA worker for medicine availability", mr: "औषध उपलब्धतेसाठी आशा कार्यकर्तीशी संपर्क साधा", hi: "दवाई उपलब्धता के लिए आशा कार्यकर्ता से संपर्क करें" },
  ],
  bed: [
    { en: "Check bed availability before visiting", mr: "भेटण्यापूर्वी बेड उपलब्धता तपासा", hi: "जाने से पहले बेड उपलब्धता जांचें" },
    { en: "In emergency, call 108 for ambulance", mr: "आपत्कालीन परिस्थितीत, रुग्णवाहिकेसाठी 108 वर कॉल करा", hi: "आपातकाल में, एम्बुलेंस के लिए 108 पर कॉल करें" },
    { en: "Ask about referral to district hospital", mr: "जिल्हा रुग्णालयात संदर्भाबद्दल विचारा", hi: "जिला अस्पताल में रेफरल के बारे में पूछें" },
  ],
  performance: [
    { en: "Ensure your family's vaccinations are up-to-date", mr: "तुमच्या कुटुंबाचे लसीकरण अद्ययावत आहे याची खात्री करा", hi: "अपने परिवार का टीकाकरण अपडेट सुनिश्चित करें" },
    { en: "Contact ASHA worker for health checkups", mr: "आरोग्य तपासणीसाठी आशा कार्यकर्तीशी संपर्क साधा", hi: "स्वास्थ्य जांच के लिए आशा कार्यकर्ता से संपर्क करें" },
  ],
  general: [
    { en: "Stay informed about health updates", mr: "आरोग्य अपडेट्सबद्दल माहिती ठेवा", hi: "स्वास्थ्य अपडेट से जुड़े रहें" },
    { en: "Report any unusual health issues to authorities", mr: "कोणत्याही असामान्य आरोग्य समस्या अधिकाऱ्यांना कळवा", hi: "किसी भी असामान्य स्वास्थ्य समस्या की रिपोर्ट करें" },
  ],
};

/* ── Admin actions per type ── */
const ADMIN_ACTIONS: Record<string, string[]> = {
  outbreak: ["Deploy surveillance team to affected area", "Coordinate with district epidemiologist", "Activate outbreak response protocol", "Issue public health advisory"],
  stock: ["Initiate emergency procurement", "Redistribute stock from nearby facilities", "Notify district supply chain officer", "Update stock monitoring dashboard"],
  bed: ["Activate surge capacity plan", "Arrange patient transfer to referral hospital", "Deploy additional temporary beds", "Alert nearby facilities for overflow support"],
  performance: ["Schedule review meeting with facility in-charge", "Deploy supportive supervision team", "Provide additional training resources", "Set performance improvement targets"],
  general: ["Monitor situation closely", "Prepare situation report", "Coordinate with relevant stakeholders"],
};

const AlertsPage = () => {
  const { profile } = useAuth();
  const { t, lang } = useLanguage();
  const role = profile?.role || "citizen";
  const isCitizen = role === "citizen";

  const [activeTab, setActiveTab] = useState<string>("all");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [page, setPage] = useState(1);

  const { data } = useQuery({ queryKey: ["alerts"], queryFn: api.alerts });
  const allAlerts = data ?? ALERTS;

  /* ── Derived data ── */
  const severityCounts = useMemo(() => {
    const counts = { critical: 0, high: 0, medium: 0, low: 0 };
    allAlerts.filter(a => !a.isResolved).forEach(a => { counts[a.severity]++; });
    return counts;
  }, [allAlerts]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    allAlerts.filter(a => !a.isResolved).forEach(a => { counts[a.type] = (counts[a.type] || 0) + 1; counts.all++; });
    return counts;
  }, [allAlerts]);

  const filtered = useMemo(() => {
    return allAlerts
      .filter(a => !a.isResolved)
      .filter(a => activeTab === "all" || a.type === activeTab)
      .filter(a => severityFilter === "all" || a.severity === severityFilter)
      .filter(a => !searchQuery || a.message.toLowerCase().includes(searchQuery.toLowerCase()) || a.subDistrictName.toLowerCase().includes(searchQuery.toLowerCase()) || (a.disease || "").toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => {
        const sevOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        if (sevOrder[a.severity] !== sevOrder[b.severity]) return sevOrder[a.severity] - sevOrder[b.severity];
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      });
  }, [allAlerts, activeTab, severityFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleTabChange = (tab: string) => { setActiveTab(tab); setPage(1); };
  const handleSeverityChange = (sev: string) => { setSeverityFilter(sev); setPage(1); };

  const tabs = [
    { key: "all", label: "All Alerts", labelCitizen: t("alert.title") },
    { key: "outbreak", label: "Outbreak", labelCitizen: lang === "mr" ? "उद्रेक" : lang === "hi" ? "प्रकोप" : "Outbreak" },
    { key: "stock", label: "Stock Shortage", labelCitizen: lang === "mr" ? "औषध कमतरता" : lang === "hi" ? "दवाई की कमी" : "Medicine Shortage" },
    { key: "bed", label: "Bed Capacity", labelCitizen: lang === "mr" ? "बेड उपलब्धता" : lang === "hi" ? "बेड उपलब्धता" : "Bed Availability" },
    { key: "performance", label: "Performance", labelCitizen: lang === "mr" ? "कामगिरी" : lang === "hi" ? "प्रदर्शन" : "Performance" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* ═══ Header ═══ */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg">
            <Bell className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
              {isCitizen ? t("alert.title") : "Health Alerts"}
              <span className="ml-3 text-sm px-2.5 py-1 rounded-full bg-destructive/10 text-destructive font-semibold align-middle">
                {filtered.length} {isCitizen ? (lang === "mr" ? "सक्रिय" : lang === "hi" ? "सक्रिय" : "active") : "active"}
              </span>
            </h1>
            <p className="text-muted-foreground text-sm">
              {isCitizen ? t("alert.subtitle") : "Real-time alerts for outbreaks, stock shortages, and bed capacity across Solapur district"}
            </p>
          </div>
        </div>
        {isCitizen && <LanguageDropdown />}
      </motion.div>

      {/* ═══ Severity Summary Cards ═══ */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(["critical", "high", "medium", "low"] as const).map((sev) => {
          const cfg = SEV_CONFIG[sev];
          const isActive = severityFilter === sev;
          return (
            <button key={sev} onClick={() => handleSeverityChange(isActive ? "all" : sev)}
              className={`rounded-xl p-3.5 border-2 text-left transition-all hover:shadow-md ${cfg.bg} ${isActive ? `${cfg.border} ring-2 ${cfg.ring}` : "border-transparent"}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xl">{cfg.icon}</span>
                {isActive && <X className="w-3.5 h-3.5 text-muted-foreground" />}
              </div>
              <p className={`text-3xl font-black ${cfg.color}`}>{severityCounts[sev]}</p>
              <p className="text-xs font-semibold text-muted-foreground mt-0.5">{cfg.label}</p>
            </button>
          );
        })}
      </motion.div>

      {/* ═══ Tabs + Search Bar ═══ */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="space-y-3">
        {/* Type Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const TypeIcon = tab.key === "all" ? Bell : (TYPE_CONFIG[tab.key]?.icon || Bell);
            return (
              <button key={tab.key} onClick={() => handleTabChange(tab.key)}
                className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive ? "bg-primary text-primary-foreground shadow-md" : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}>
                <TypeIcon className="w-4 h-4" />
                {isCitizen ? tab.labelCitizen : tab.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20" : "bg-background"}`}>
                  {typeCounts[tab.key] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
            placeholder={isCitizen ? t("portal.search") : "Search alerts by message, location, or disease..."}
            className="w-full h-11 pl-11 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition">
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          )}
        </div>
      </motion.div>

      {/* ═══ Alert Rows ═══ */}
      <AnimatePresence mode="wait">
        <motion.div key={`${activeTab}-${severityFilter}-${page}-${searchQuery}`}
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          className="space-y-2.5">
          {paged.map((alert, i) => {
            const sev = SEV_CONFIG[alert.severity];
            const typeInfo = TYPE_CONFIG[alert.type] || TYPE_CONFIG.general;
            const TypeIcon = typeInfo.icon;
            const loc = alert.subDistrictName + (alert.facilityName ? ` › ${alert.facilityName}` : "");

            return (
              <motion.div key={alert.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className={`group rounded-xl border-2 ${sev.border} ${sev.bg} p-4 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}
                onClick={() => setSelectedAlert(alert)}>
                <div className="flex items-start gap-3">
                  {/* Severity icon */}
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${sev.badge}`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-sm text-foreground leading-snug line-clamp-2">{alert.message}</p>
                      <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border ${sev.badge}`}>
                        {sev.label.toUpperCase()}
                      </span>
                    </div>

                    {/* Meta row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" /> {loc}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <TypeIcon className={`w-3 h-3 ${typeInfo.color}`} /> {isCitizen ? tabs.find(t => t.key === alert.type)?.labelCitizen || typeInfo.label : typeInfo.label}
                      </span>
                      {alert.disease && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${sev.badge}`}>
                          {alert.disease}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
                        <Clock className="w-3 h-3" /> {timeAgo(alert.timestamp)}
                      </span>
                    </div>
                  </div>

                  {/* Expand hint */}
                  <ChevronDown className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground shrink-0 mt-1 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* ═══ Empty State ═══ */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground glass-card rounded-2xl">
          <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
          <p className="text-lg font-semibold">{isCitizen ? t("alert.noAlerts") : "No alerts match your filters"}</p>
          <p className="text-sm mt-1">
            {isCitizen ? "" : "Try adjusting the type tab, severity filter, or search query"}
          </p>
        </div>
      )}

      {/* ═══ Pagination ═══ */}
      {totalPages > 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          className="flex items-center justify-center gap-2 pt-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition">
            <ArrowLeft className="w-4 h-4" /> {isCitizen ? (lang === "mr" ? "मागे" : lang === "hi" ? "पीछे" : "Prev") : "Previous"}
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${
                  p === page ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-muted text-muted-foreground"
                }`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition">
            {isCitizen ? (lang === "mr" ? "पुढे" : lang === "hi" ? "आगे" : "Next") : "Next"} <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* ═══ Alert Detail Dialog ═══ */}
      <Dialog open={selectedAlert !== null} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedAlert && (() => {
            const sev = SEV_CONFIG[selectedAlert.severity];
            const typeInfo = TYPE_CONFIG[selectedAlert.type] || TYPE_CONFIG.general;
            const TypeIcon = typeInfo.icon;
            const loc = selectedAlert.subDistrictName + (selectedAlert.facilityName ? ` › ${selectedAlert.facilityName}` : "");
            const guidance = CITIZEN_GUIDANCE[selectedAlert.type] || CITIZEN_GUIDANCE.general;
            const adminActions = ADMIN_ACTIONS[selectedAlert.type] || ADMIN_ACTIONS.general;

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${sev.badge}`}>
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${sev.badge}`}>
                        {sev.icon} {sev.label.toUpperCase()}
                      </span>
                    </div>
                  </DialogTitle>
                  <DialogDescription className="sr-only">Alert details</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 mt-2">
                  {/* Message */}
                  <div className={`p-4 rounded-xl border-2 ${sev.border} ${sev.bg}`}>
                    <p className="font-semibold text-foreground leading-relaxed">{selectedAlert.message}</p>
                  </div>

                  {/* Info grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-muted/40">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <MapPin className="w-3.5 h-3.5" /> {isCitizen ? t("alert.location") : "Location"}
                      </div>
                      <p className="text-sm font-semibold">{loc}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-muted/40">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <TypeIcon className={`w-3.5 h-3.5 ${typeInfo.color}`} /> {isCitizen ? (lang === "mr" ? "प्रकार" : lang === "hi" ? "प्रकार" : "Type") : "Alert Type"}
                      </div>
                      <p className="text-sm font-semibold">{typeInfo.label}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-muted/40">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <Clock className="w-3.5 h-3.5" /> {isCitizen ? t("alert.date") : "Date & Time"}
                      </div>
                      <p className="text-sm font-semibold">{new Date(selectedAlert.timestamp).toLocaleString()}</p>
                    </div>
                    {selectedAlert.disease && (
                      <div className="p-3 rounded-xl bg-muted/40">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <Bug className="w-3.5 h-3.5 text-red-500" /> {isCitizen ? t("alert.disease") : "Disease"}
                        </div>
                        <p className="text-sm font-semibold">{selectedAlert.disease}</p>
                      </div>
                    )}
                  </div>

                  {/* Severity bar */}
                  <div className="p-3 rounded-xl bg-muted/40">
                    <p className="text-xs text-muted-foreground mb-2">{isCitizen ? t("alert.severity") : "Severity Level"}</p>
                    <div className="flex items-center gap-3">
                      {(["low", "medium", "high", "critical"] as const).map(s => (
                        <div key={s} className="flex-1">
                          <div className={`h-2 rounded-full ${s === selectedAlert.severity ? SEV_CONFIG[s].barColor : "bg-muted"}`} />
                          <p className={`text-[10px] mt-1 text-center font-semibold ${s === selectedAlert.severity ? SEV_CONFIG[s].color : "text-muted-foreground/40"}`}>
                            {SEV_CONFIG[s].label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Role-specific: Citizen guidance */}
                  {isCitizen && (
                    <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-500/8 border-2 border-blue-200 dark:border-blue-500/25">
                      <h4 className="flex items-center gap-2 font-bold text-sm text-blue-700 dark:text-blue-400 mb-3">
                        <Shield className="w-4 h-4" /> {t("alert.actions")}
                      </h4>
                      <ul className="space-y-2">
                        {guidance.map((g, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-blue-700/80 dark:text-blue-400/70">
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-blue-500" />
                            {lang === "mr" ? g.mr : lang === "hi" ? g.hi : g.en}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-500/20 flex items-center gap-3 text-xs">
                        <a href="tel:108" className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 transition">
                          <Phone className="w-3.5 h-3.5" /> {lang === "mr" ? "108 वर कॉल करा" : lang === "hi" ? "108 पर कॉल करें" : "Call 108"}
                        </a>
                        <a href="tel:104" className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-600 transition">
                          <Phone className="w-3.5 h-3.5" /> {lang === "mr" ? "104 हेल्पलाइन" : lang === "hi" ? "104 हेल्पलाइन" : "104 Helpline"}
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Role-specific: Admin/Staff actions */}
                  {!isCitizen && (
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <h4 className="flex items-center gap-2 font-bold text-sm mb-3">
                        <FileText className="w-4 h-4 text-primary" /> Recommended Actions
                      </h4>
                      <ul className="space-y-2">
                        {adminActions.map((action, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-xs flex items-center justify-center shrink-0 font-bold mt-0.5">{i + 1}</span>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Facility link if applicable */}
                  {selectedAlert.facilityName && (
                    <div className="p-3 rounded-xl bg-muted/40 flex items-center gap-3">
                      <Hospital className="w-5 h-5 text-primary shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">{isCitizen ? (lang === "mr" ? "संबंधित सुविधा" : lang === "hi" ? "संबंधित सुविधा" : "Related Facility") : "Affected Facility"}</p>
                        <p className="text-sm font-semibold">{selectedAlert.facilityName}</p>
                      </div>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AlertsPage;
