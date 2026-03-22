import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import BilingualText from "./BilingualText";

type StatusLevel = "good" | "warning" | "critical";

interface BigStatCardProps {
  /** Large display value (number or formatted string) */
  value: string | number;
  /** Marathi label */
  labelMr: string;
  /** English label */
  labelEn: string;
  /** Lucide icon */
  icon: LucideIcon;
  /** Status determines background color: good=green, warning=yellow, critical=red */
  status: StatusLevel;
  /** Optional trend percentage e.g. "+12%" or "-5%" */
  trend?: string;
  /** Trend direction */
  trendDirection?: "up" | "down";
  /** Plain-language interpretation shown below */
  interpretationMr?: string;
  interpretationEn?: string;
  /** Animation delay */
  delay?: number;
  className?: string;
  /** Click handler for interactivity */
  onClick?: () => void;
}

const STATUS_STYLES: Record<StatusLevel, { bg: string; border: string; iconBg: string; iconColor: string; badge: string; badgeTextMr: string; badgeTextEn: string }> = {
  good: {
    bg: "bg-emerald-50 dark:bg-emerald-500/8",
    border: "border-emerald-200 dark:border-emerald-500/25",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    badgeTextMr: "✓ चांगले",
    badgeTextEn: "Good",
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-500/8",
    border: "border-amber-200 dark:border-amber-500/25",
    iconBg: "bg-amber-100 dark:bg-amber-500/15",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    badgeTextMr: "⚠ लक्ष द्या",
    badgeTextEn: "Needs Attention",
  },
  critical: {
    bg: "bg-red-50 dark:bg-red-500/8",
    border: "border-red-200 dark:border-red-500/25",
    iconBg: "bg-red-100 dark:bg-red-500/15",
    iconColor: "text-red-600 dark:text-red-400",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
    badgeTextMr: "🚨 तातडीचे",
    badgeTextEn: "Urgent",
  },
};

const BigStatCard = ({
  value,
  labelMr,
  labelEn,
  icon: Icon,
  status,
  trend,
  trendDirection,
  interpretationMr,
  interpretationEn,
  delay = 0,
  className,
  onClick,
}: BigStatCardProps) => {
  const s = STATUS_STYLES[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      onClick={onClick}
      className={cn(
        "rounded-2xl border-2 p-5 transition-all duration-200",
        s.bg, s.border,
        onClick && "cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-opacity-100",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center shrink-0", s.iconBg)}>
          <Icon className={cn("w-8 h-8", s.iconColor)} />
        </div>
        <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold", s.badge)}>
          {s.badgeTextMr} / {s.badgeTextEn}
        </span>
      </div>

      <p className="mt-3 text-5xl font-display font-black tabular-nums leading-none">{value}</p>

      <BilingualText mr={labelMr} en={labelEn} size="md" className="mt-2" />

      {trend && (
        <div className={cn(
          "mt-2 flex items-center gap-1.5 text-sm font-semibold",
          trendDirection === "up" ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400"
        )}>
          {trendDirection === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {trend}
        </div>
      )}

      {interpretationMr && (
        <div className="mt-3 pt-3 border-t border-current/10">
          <BilingualText mr={interpretationMr} en={interpretationEn || ""} size="sm" />
        </div>
      )}
    </motion.div>
  );
};

export default BigStatCard;
