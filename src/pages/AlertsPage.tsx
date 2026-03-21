import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ALERTS } from "@/data/realData";
import { api } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AlertTriangle, Bell, Calendar, CheckCircle2, Filter, MapPin } from "lucide-react";
import { useState } from "react";

const SEVERITY_MAP: Record<string, { bg: string; border: string; dot: string; badge: string }> = {
  critical: { bg: "bg-red-500/8", border: "border-red-500/20", dot: "bg-red-500", badge: "bg-red-500/15 text-red-400 border border-red-500/25" },
  high: { bg: "bg-orange-500/8", border: "border-orange-500/20", dot: "bg-orange-500", badge: "bg-orange-500/15 text-orange-400 border border-orange-500/25" },
  medium: { bg: "bg-amber-500/8", border: "border-amber-500/20", dot: "bg-amber-500", badge: "bg-amber-500/15 text-amber-400 border border-amber-500/25" },
  low: { bg: "bg-emerald-500/8", border: "border-emerald-500/20", dot: "bg-emerald-500", badge: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" },
};

const AlertsPage = () => {
  const [severity, setSeverity] = useState<string>("all");
  const [type, setType] = useState<string>("all");
  const { data } = useQuery({ queryKey: ["alerts"], queryFn: api.alerts });
  const alerts = data ?? ALERTS;

  const filtered = alerts.filter(a => {
    if (severity !== "all" && a.severity !== severity) return false;
    if (type !== "all" && a.type !== type) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="page-header">
        <div className="page-header-icon bg-gradient-to-br from-red-500 to-rose-600">
          <Bell className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">
            आरोग्य सूचना / Health Alerts
            <span className="ml-3 text-sm px-2.5 py-1 rounded-full bg-destructive/10 text-destructive font-semibold align-middle">{filtered.length} सक्रिय / active</span>
          </h1>
          <p className="text-muted-foreground text-sm">उद्रेक, साठा कमतरता आणि बेड क्षमतेबद्दल रिअल-टाइम सूचना / Real-time alerts for outbreaks, stock shortages, and bed capacity</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <Select value={severity} onValueChange={setSeverity}>
          <SelectTrigger className="w-40 h-10 rounded-xl"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">सर्व गंभीरता / All Severities</SelectItem>
            <SelectItem value="critical">गंभीर / Critical</SelectItem>
            <SelectItem value="high">उच्च / High</SelectItem>
            <SelectItem value="medium">मध्यम / Medium</SelectItem>
            <SelectItem value="low">कमी / Low</SelectItem>
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-40 h-10 rounded-xl"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">सर्व प्रकार / All Types</SelectItem>
            <SelectItem value="outbreak">उद्रेक / Outbreak</SelectItem>
            <SelectItem value="stock">साठा / Stock</SelectItem>
            <SelectItem value="bed">बेड / Bed</SelectItem>
            <SelectItem value="performance">कामगिरी / Performance</SelectItem>
            <SelectItem value="general">सामान्य / General</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      <div className="space-y-3">
        {filtered.map((alert, i) => {
          const sev = SEVERITY_MAP[alert.severity] || SEVERITY_MAP.low;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className={`glass-card rounded-2xl p-5 border-l-4 ${sev.border}`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl ${sev.bg} flex items-center justify-center shrink-0`}>
                  <AlertTriangle className={`w-5 h-5 ${sev.dot.replace("bg-", "text-")}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-foreground leading-snug">{alert.message}</p>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide font-semibold shrink-0 ${sev.badge}`}>
                      {alert.severity === 'critical' ? 'गंभीर / Critical' : alert.severity === 'high' ? 'उच्च / High' : alert.severity === 'medium' ? 'मध्यम / Medium' : 'कमी / Low'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{alert.subDistrictName}</span>
                    {alert.facilityName && <span>{alert.facilityName}</span>}
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(alert.timestamp).toLocaleDateString()}</span>
                    <span className="px-1.5 py-0.5 rounded bg-muted/60">{alert.type}</span>
                  </div>
                  {alert.disease && (
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20">{alert.disease}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground glass-card rounded-2xl">
          <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
          <p className="text-lg font-semibold">कोणतेही इशारे नाहीत</p>
          <p className="text-sm">No alerts match your filters / तुमच्या फिल्टरशी जुळणारे कोणतेही इशारे नाहीत</p>
        </div>
      )}
    </div>
  );
};

export default AlertsPage;
