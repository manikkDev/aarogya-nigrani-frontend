import { ReactNode } from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Consistent color system for charts
export const CHART_COLORS = {
  primary: "hsl(230, 70%, 52%)",
  success: "hsl(152, 60%, 36%)",
  warning: "hsl(38, 92%, 50%)",
  destructive: "hsl(0, 84%, 60%)",
  info: "hsl(195, 80%, 45%)",
  // Extended palette
  blue: "hsl(217, 91%, 60%)",
  cyan: "hsl(189, 94%, 43%)",
  emerald: "hsl(160, 84%, 39%)",
  violet: "hsl(258, 90%, 66%)",
  rose: "hsl(340, 82%, 52%)",
  amber: "hsl(37, 92%, 50%)",
} as const;

// Color sequence for multi-series charts
export const CHART_COLOR_SEQUENCE = [
  CHART_COLORS.primary,
  CHART_COLORS.success,
  CHART_COLORS.warning,
  CHART_COLORS.info,
  CHART_COLORS.violet,
  CHART_COLORS.rose,
  CHART_COLORS.emerald,
  CHART_COLORS.cyan,
];

// Status colors with semantic meaning
export const STATUS_COLORS = {
  good: { bg: "bg-success/15", text: "text-success", border: "border-success/25", fill: CHART_COLORS.success },
  warning: { bg: "bg-warning/15", text: "text-warning", border: "border-warning/25", fill: CHART_COLORS.warning },
  danger: { bg: "bg-destructive/15", text: "text-destructive", border: "border-destructive/25", fill: CHART_COLORS.destructive },
  info: { bg: "bg-info/15", text: "text-info", border: "border-info/25", fill: CHART_COLORS.info },
  neutral: { bg: "bg-muted", text: "text-muted-foreground", border: "border-border", fill: "hsl(var(--muted))" },
} as const;

// Chart container with consistent styling
interface ChartCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const ChartCard = ({ children, className, delay = 0 }: ChartCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={cn("chart-card", className)}
  >
    {children}
  </motion.div>
);

// Chart header with title and actions
interface ChartHeaderProps {
  icon?: LucideIcon;
  iconClassName?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const ChartHeader = ({ icon: Icon, iconClassName, title, subtitle, action }: ChartHeaderProps) => (
  <div className="chart-card-header">
    <div className="chart-card-title">
      {Icon && <Icon className={cn("icon", iconClassName)} />}
      <div>
        <h3 className="font-display font-semibold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
    </div>
    {action && <div className="ml-auto">{action}</div>}
  </div>
);

// Bilingual section title for low-literacy accessibility
interface BilingualSectionTitleProps {
  titleMr: string;
  titleEn: string;
  icon?: LucideIcon;
  iconClassName?: string;
  className?: string;
}

export const BilingualSectionTitle = ({
  titleMr,
  titleEn,
  icon: Icon,
  iconClassName,
  className,
}: BilingualSectionTitleProps) => (
  <div className={cn("flex items-center gap-2 mb-4", className)}>
    {Icon && (
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
        <Icon className={cn("w-5 h-5 text-primary", iconClassName)} />
      </div>
    )}
    <div>
      <h2 className="text-xl font-display font-bold">{titleMr}</h2>
      <p className="text-sm text-muted-foreground font-medium">{titleEn}</p>
    </div>
  </div>
);

// Plain language summary for charts
interface ChartSummaryProps {
  textMr: string;
  textEn: string;
  icon?: ReactNode;
  className?: string;
}

export const ChartSummary = ({ textMr, textEn, icon, className }: ChartSummaryProps) => (
  <div className={cn("flex items-start gap-2 p-3 rounded-xl bg-muted/50 text-sm", className)}>
    {icon && <span className="shrink-0">{icon}</span>}
    <div>
      <p className="font-medium text-foreground">{textMr}</p>
      <p className="text-muted-foreground text-xs">{textEn}</p>
    </div>
  </div>
);

// Legend item with consistent styling
interface ChartLegendProps {
  items: { color: string; labelMr: string; labelEn: string; value?: string | number }[];
}

export const ChartLegend = ({ items }: ChartLegendProps) => (
  <div className="flex flex-wrap gap-3 mt-3">
    {items.map((item, i) => (
      <div key={i} className="flex items-center gap-2 text-xs">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
        <span className="font-medium">{item.labelMr}</span>
        <span className="text-muted-foreground">({item.labelEn})</span>
        {item.value !== undefined && (
          <span className="font-bold text-foreground">{item.value}</span>
        )}
      </div>
    ))}
  </div>
);

// Stat comparison indicator
interface StatComparisonProps {
  value: string | number;
  labelMr: string;
  labelEn: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon: LucideIcon;
}

export const StatComparison = ({
  value,
  labelMr,
  labelEn,
  trend = "neutral",
  trendValue,
  icon: Icon,
}: StatComparisonProps) => {
  const trendColors = {
    up: "text-success",
    down: "text-destructive",
    neutral: "text-muted-foreground",
  };

  const trendIcons = {
    up: "↑",
    down: "↓",
    neutral: "→",
  };

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
          {labelMr} / {labelEn}
        </p>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <p className="mt-2 text-2xl font-display font-bold">{value}</p>
      {trendValue && (
        <p className={cn("text-[11px] mt-1 font-medium", trendColors[trend])}>
          {trendIcons[trend]} {trendValue}
        </p>
      )}
    </div>
  );
};
