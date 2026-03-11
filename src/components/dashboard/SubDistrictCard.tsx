import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Users, Activity, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SubDistrict } from "@/types/health";

interface SubDistrictCardProps {
  subDistrict: SubDistrict;
  index: number;
}

const riskConfig = {
  low: { color: "bg-risk-low/10 text-risk-low border-risk-low/30", label: "Low Risk" },
  medium: { color: "bg-risk-medium/10 text-risk-medium border-risk-medium/30", label: "Medium Risk" },
  high: { color: "bg-risk-high/10 text-risk-high border-risk-high/30", label: "High Risk" },
  critical: { color: "bg-destructive/10 text-destructive border-destructive/30", label: "Critical" }
};

const SubDistrictCard = ({ subDistrict, index }: SubDistrictCardProps) => {
  const config = riskConfig[subDistrict.riskLevel];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Link to={`/subdistrict/${subDistrict.id}`}>
        <div className="glass-card rounded-xl p-4 h-full hover:shadow-lg transition-all border border-border/50 hover:border-primary/30">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{subDistrict.name}</h3>
              </div>
            </div>
            <Badge variant="outline" className={`text-xs ${config.color}`}>
              {config.label}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">
                {(subDistrict.population / 1000).toFixed(0)}K
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">
                OPD: {(subDistrict.healthMetrics.opdAttendance / 1000).toFixed(0)}K
              </span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border/50">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Immunization</span>
              <div className="flex items-center gap-1">
                <span className="font-medium text-foreground">{subDistrict.healthMetrics.immunizationCoverage}%</span>
                {subDistrict.healthMetrics.immunizationCoverage >= 75 ? (
                  <TrendingUp className="w-3 h-3 text-risk-low" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-risk-high" />
                )}
              </div>
            </div>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  subDistrict.healthMetrics.immunizationCoverage >= 75 ? 'bg-risk-low' : 'bg-risk-medium'
                }`}
                style={{ width: `${subDistrict.healthMetrics.immunizationCoverage}%` }}
              />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">ANC Registrations</span>
            <span className="font-medium text-foreground">{subDistrict.healthMetrics.ancRegistrations.toLocaleString()}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default SubDistrictCard;
