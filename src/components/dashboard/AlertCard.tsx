import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Info, Building2, MapPin, Clock, Bed, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Alert } from "@/types/health";
import { formatDistanceToNow } from "date-fns";

interface AlertCardProps {
  alert: Alert;
  index: number;
  onClick?: () => void;
}

const severityConfig = {
  low: { 
    icon: Info, 
    color: "bg-blue-500/10 text-blue-600 border-blue-500/30",
    bgColor: "bg-blue-50 dark:bg-blue-950/20"
  },
  medium: { 
    icon: AlertCircle, 
    color: "bg-amber-500/10 text-amber-600 border-amber-500/30",
    bgColor: "bg-amber-50 dark:bg-amber-950/20"
  },
  high: { 
    icon: AlertTriangle, 
    color: "bg-red-500/10 text-red-600 border-red-500/30",
    bgColor: "bg-red-50 dark:bg-red-950/20"
  },
  critical: { 
    icon: AlertTriangle, 
    color: "bg-red-600/10 text-red-700 border-red-600/30",
    bgColor: "bg-red-100 dark:bg-red-950/30"
  }
};

const typeConfig = {
  outbreak: { label: "Disease Outbreak", icon: AlertTriangle },
  stock: { label: "Stock Alert", icon: Package },
  bed: { label: "Bed Capacity", icon: Bed },
  performance: { label: "Performance", icon: AlertCircle },
  general: { label: "General", icon: Info }
};

const AlertCard = ({ alert, index, onClick }: AlertCardProps) => {
  const config = severityConfig[alert.severity];
  const typeInfo = typeConfig[alert.type];
  const Icon = config.icon;
  const timeAgo = formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true });

  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`rounded-xl border p-4 ${config.bgColor} ${config.color} hover:shadow-md transition-all duration-200 ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${config.color}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <Badge variant="outline" className={`text-xs ${config.color}`}>
              {alert.severity.toUpperCase()}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {typeInfo.label}
            </Badge>
            {alert.disease && (
              <Badge variant="outline" className="text-xs">
                {alert.disease}
              </Badge>
            )}
          </div>
          
          <p className="text-sm font-medium text-foreground mt-2 mb-2">
            {alert.message}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{alert.subDistrictName}</span>
            </div>
            {alert.facilityName && (
              <div className="flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                <span>{alert.facilityName}</span>
              </div>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <Clock className="w-3 h-3" />
              <span>{timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AlertCard;
