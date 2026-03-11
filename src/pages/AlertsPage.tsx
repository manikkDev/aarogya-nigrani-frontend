import { motion } from "framer-motion";
import { Bell, Filter } from "lucide-react";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AlertCard from "@/components/dashboard/AlertCard";
import { ALERTS } from "@/data/realData";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";

const AlertsPage = () => {
  const [severity, setSeverity] = useState<string>("all");
  const [type, setType] = useState<string>("all");
  const { data } = useQuery({
    queryKey: ["alerts"],
    queryFn: api.alerts,
  });
  const alerts = data ?? ALERTS;

  const filtered = alerts.filter(a => {
    if (severity !== "all" && a.severity !== severity) return false;
    if (type !== "all" && a.type !== type) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <Bell className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-display font-bold text-foreground">Health Alerts</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive font-semibold">{filtered.length}</span>
        </div>
        <p className="text-sm text-muted-foreground">Real-time alerts for disease outbreaks, stock shortages, and bed capacity issues across Solapur District.</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <Select value={severity} onValueChange={setSeverity}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="outbreak">Outbreak</SelectItem>
            <SelectItem value="stock">Stock</SelectItem>
            <SelectItem value="bed">Bed</SelectItem>
            <SelectItem value="performance">Performance</SelectItem>
            <SelectItem value="general">General</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((a, i) => <AlertCard key={a.id} alert={a} index={i} />)}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">No alerts match your filters.</div>
      )}
    </div>
  );
};

export default AlertsPage;
