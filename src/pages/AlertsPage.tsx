import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ALERTS } from "@/data/realData";
import { api } from "@/services/api";
import VisualAlert from "@/components/shared/VisualAlert";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, Filter } from "lucide-react";
import { useState } from "react";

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
            <SelectItem value="all">सर्व गंभीरता / All</SelectItem>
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
        {filtered.map((alert, i) => (
          <VisualAlert
            key={alert.id}
            level={alert.severity as "critical" | "high" | "medium" | "low"}
            messageMr={alert.message}
            messageEn={alert.message}
            location={alert.subDistrictName + (alert.facilityName ? ` > ${alert.facilityName}` : "")}
            tag={alert.disease || alert.type}
            date={new Date(alert.timestamp).toLocaleDateString()}
            delay={i * 0.03}
          />
        ))}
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
