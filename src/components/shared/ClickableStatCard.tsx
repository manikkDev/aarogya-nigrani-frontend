import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface ClickableStatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  trend?: string;
  up?: boolean;
  subtitle?: string;
  delay?: number;
  onClick?: () => void;
}

const ClickableStatCard = ({
  label,
  value,
  icon: Icon,
  color,
  trend,
  up,
  subtitle,
  delay = 0,
  onClick,
}: ClickableStatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`stat-card ${onClick ? 'cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
        <Icon className={`h-4 w-4 ${color}`} />
      </div>
      <p className="mt-2 text-2xl font-display font-bold">{value}</p>
      {trend && (
        <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${up ? 'text-success' : 'text-destructive'}`}>
          {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend}
        </div>
      )}
      {subtitle && !trend && <p className="text-[11px] text-muted-foreground mt-1">{subtitle}</p>}
    </motion.div>
  );
};

export default ClickableStatCard;
