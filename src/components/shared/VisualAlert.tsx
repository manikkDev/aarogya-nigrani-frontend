import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle, MapPin, FileText } from "lucide-react";
import { motion } from "framer-motion";

type AlertLevel = "critical" | "high" | "medium" | "low";

interface AlertAction {
  labelMr: string;
  labelEn: string;
  icon?: LucideIcon;
  onClick?: () => void;
  href?: string;
}

interface VisualAlertProps {
  /** Alert severity */
  level: AlertLevel;
  /** Plain-language message in Marathi (primary) */
  messageMr: string;
  /** Plain-language message in English */
  messageEn: string;
  /** Location info */
  location?: string;
  /** Disease or category tag */
  tag?: string;
  /** Date string */
  date?: string;
  /** Action buttons */
  actions?: AlertAction[];
  /** Animation delay */
  delay?: number;
  className?: string;
}

const LEVEL_STYLES: Record<AlertLevel, {
  bg: string; border: string; iconBg: string; iconColor: string;
  stripe: string; badge: string; badgeMr: string; badgeEn: string;
}> = {
  critical: {
    bg: "bg-red-50 dark:bg-red-500/8",
    border: "border-red-300 dark:border-red-500/30",
    iconBg: "bg-red-100 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    stripe: "bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(239,68,68,0.08)_10px,rgba(239,68,68,0.08)_20px)]",
    badge: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400 border border-red-200 dark:border-red-500/25",
    badgeMr: "🚨 गंभीर",
    badgeEn: "Critical",
  },
  high: {
    bg: "bg-orange-50 dark:bg-orange-500/8",
    border: "border-orange-300 dark:border-orange-500/30",
    iconBg: "bg-orange-100 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400",
    stripe: "",
    badge: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400 border border-orange-200 dark:border-orange-500/25",
    badgeMr: "⚠ उच्च",
    badgeEn: "High",
  },
  medium: {
    bg: "bg-amber-50 dark:bg-amber-500/8",
    border: "border-amber-300 dark:border-amber-500/30",
    iconBg: "bg-amber-100 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    stripe: "",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 border border-amber-200 dark:border-amber-500/25",
    badgeMr: "मध्यम",
    badgeEn: "Medium",
  },
  low: {
    bg: "bg-emerald-50 dark:bg-emerald-500/8",
    border: "border-emerald-300 dark:border-emerald-500/30",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    stripe: "",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/25",
    badgeMr: "सामान्य",
    badgeEn: "Low",
  },
};

const VisualAlert = ({
  level,
  messageMr,
  messageEn,
  location,
  tag,
  date,
  actions,
  delay = 0,
  className,
}: VisualAlertProps) => {
  const s = LEVEL_STYLES[level];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={cn(
        "w-full rounded-2xl border-2 overflow-hidden",
        s.bg, s.border, s.stripe,
        className,
      )}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Large Icon */}
          <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center shrink-0", s.iconBg)}>
            <AlertTriangle className={cn("w-8 h-8", s.iconColor)} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className="text-lg font-bold text-foreground leading-snug">{messageMr}</p>
              <span className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-bold", s.badge)}>
                {s.badgeMr} / {s.badgeEn}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{messageEn}</p>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              {location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {location}
                </span>
              )}
              {tag && (
                <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", s.badge)}>
                  {tag}
                </span>
              )}
              {date && (
                <span className="flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> {date}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {actions && actions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pl-[72px]">
            {actions.map((action, i) => {
              const ActionIcon = action.icon || FileText;
              const inner = (
                <>
                  <ActionIcon className="w-4 h-4" />
                  <span>{action.labelMr} / {action.labelEn}</span>
                </>
              );
              if (action.href) {
                return (
                  <a
                    key={i}
                    href={action.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/80 dark:bg-white/10 border border-border/60 hover:bg-white dark:hover:bg-white/15 transition-colors min-h-[44px]"
                  >
                    {inner}
                  </a>
                );
              }
              return (
                <button
                  key={i}
                  onClick={action.onClick}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/80 dark:bg-white/10 border border-border/60 hover:bg-white dark:hover:bg-white/15 transition-colors min-h-[44px]"
                >
                  {inner}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default VisualAlert;
