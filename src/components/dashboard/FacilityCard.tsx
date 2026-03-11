import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Building2, Phone, Clock, Bed, Users, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { HealthFacility } from "@/types/health";

interface FacilityCardProps {
  facility: HealthFacility;
  index: number;
}

const typeColors: Record<string, string> = {
  SDH: "bg-indigo-500/10 text-indigo-600 border-indigo-500/30",
  CHC: "bg-violet-500/10 text-violet-600 border-violet-500/30",
  PHC: "bg-sky-500/10 text-sky-600 border-sky-500/30",
  SC: "bg-teal-500/10 text-teal-600 border-teal-500/30",
  UHC: "bg-orange-500/10 text-orange-600 border-orange-500/30"
};

const FacilityCard = ({ facility, index }: FacilityCardProps) => {
  const occupancyPercent = Math.round((facility.occupiedBeds / facility.totalBeds) * 100);
  const occupancyColor = occupancyPercent >= 90 ? "text-destructive" : occupancyPercent >= 70 ? "text-risk-medium" : "text-risk-low";
  
  const stockIssues = facility.medicineStock.filter(m => m.status !== "OK").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-card rounded-xl p-4 h-full hover:shadow-lg transition-all border border-border/50 hover:border-primary/30"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">{facility.name}</h3>
            <p className="text-xs text-muted-foreground">{facility.subDistrictName}</p>
          </div>
        </div>
        <Badge variant="outline" className={`text-xs ${typeColors[facility.type]}`}>
          {facility.type}
        </Badge>
      </div>

      {/* Bed Occupancy */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-muted-foreground flex items-center gap-1">
            <Bed className="w-3 h-3" /> Bed Occupancy
          </span>
          <span className={`font-medium ${occupancyColor}`}>
            {facility.occupiedBeds}/{facility.totalBeds} ({occupancyPercent}%)
          </span>
        </div>
        <Progress 
          value={occupancyPercent} 
          className="h-1.5" 
        />
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <Activity className="w-3 h-3 mx-auto mb-1 text-muted-foreground" />
          <p className="font-semibold text-foreground">{facility.performance.opdAttendance.toLocaleString()}</p>
          <p className="text-muted-foreground">OPD</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <Users className="w-3 h-3 mx-auto mb-1 text-muted-foreground" />
          <p className="font-semibold text-foreground">{facility.performance.ipdAttendance}</p>
          <p className="text-muted-foreground">IPD</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-muted/50">
          <Activity className="w-3 h-3 mx-auto mb-1 text-muted-foreground" />
          <p className="font-semibold text-foreground">{facility.performance.deliveries}</p>
          <p className="text-muted-foreground">Deliveries</p>
        </div>
      </div>

      {/* Medicine Stock Status */}
      {stockIssues > 0 && (
        <div className="mb-3 p-2 rounded-lg bg-destructive/5 border border-destructive/20">
          <p className="text-xs text-destructive font-medium">
            ⚠️ {stockIssues} medicine(s) low/out of stock
          </p>
        </div>
      )}

      {/* Contact Info */}
      <div className="pt-3 border-t border-border/50 space-y-1 text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Phone className="w-3 h-3" />
          <span>{facility.contact.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{facility.contact.timings}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default FacilityCard;
