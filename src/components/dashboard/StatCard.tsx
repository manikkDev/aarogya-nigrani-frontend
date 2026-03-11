import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  variant?: 'default' | 'primary' | 'warning' | 'danger' | 'success' | 'info';
  delay?: number;
}

const variantClasses = {
  default: "stat-card",
  primary: "stat-card border-l-4 border-l-primary",
  warning: "stat-card border-l-4 border-l-warning",
  danger: "stat-card border-l-4 border-l-destructive",
  success: "stat-card border-l-4 border-l-success",
  info: "stat-card border-l-4 border-l-blue-500",
};

const iconBgClasses = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning",
  danger: "bg-destructive/10 text-destructive",
  success: "bg-success/10 text-success",
  info: "bg-blue-500/10 text-blue-600",
};

const StatCard = ({ title, value, icon: Icon, change, changeType = 'neutral', variant = 'default', delay = 0 }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className={variantClasses[variant]}
  >
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-display font-bold text-foreground">{value}</p>
        {change && (
          <p className={`text-xs font-medium ${
            changeType === 'positive' ? 'text-success' :
            changeType === 'negative' ? 'text-destructive' :
            'text-muted-foreground'
          }`}>
            {change}
          </p>
        )}
      </div>
      <div className={`p-2.5 rounded-xl ${iconBgClasses[variant]}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  </motion.div>
);

export default StatCard;
