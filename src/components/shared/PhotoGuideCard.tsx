import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import BilingualText from "./BilingualText";

interface PhotoGuideCardProps {
  /** Lucide icon (used as visual in place of photo) */
  icon: LucideIcon;
  /** Marathi title */
  titleMr: string;
  /** English title */
  titleEn: string;
  /** Marathi description */
  descMr: string;
  /** English description */
  descEn: string;
  /** Color scheme for the card */
  color: "blue" | "cyan" | "teal" | "amber" | "green" | "purple" | "pink" | "rose" | "orange" | "red";
  /** Animation delay */
  delay?: number;
  /** Click handler */
  onClick?: () => void;
  className?: string;
}

const COLOR_MAP: Record<string, { bg: string; iconBg: string; iconColor: string; border: string }> = {
  blue:   { bg: "bg-blue-50 dark:bg-blue-500/8",     iconBg: "bg-blue-100 dark:bg-blue-500/15",     iconColor: "text-blue-600 dark:text-blue-400",     border: "border-blue-200 dark:border-blue-500/30" },
  cyan:   { bg: "bg-cyan-50 dark:bg-cyan-500/8",     iconBg: "bg-cyan-100 dark:bg-cyan-500/15",     iconColor: "text-cyan-600 dark:text-cyan-400",     border: "border-cyan-200 dark:border-cyan-500/30" },
  teal:   { bg: "bg-teal-50 dark:bg-teal-500/8",     iconBg: "bg-teal-100 dark:bg-teal-500/15",     iconColor: "text-teal-600 dark:text-teal-400",     border: "border-teal-200 dark:border-teal-500/30" },
  amber:  { bg: "bg-amber-50 dark:bg-amber-500/8",   iconBg: "bg-amber-100 dark:bg-amber-500/15",   iconColor: "text-amber-600 dark:text-amber-400",   border: "border-amber-200 dark:border-amber-500/30" },
  green:  { bg: "bg-emerald-50 dark:bg-emerald-500/8", iconBg: "bg-emerald-100 dark:bg-emerald-500/15", iconColor: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-200 dark:border-emerald-500/30" },
  purple: { bg: "bg-purple-50 dark:bg-purple-500/8",  iconBg: "bg-purple-100 dark:bg-purple-500/15",  iconColor: "text-purple-600 dark:text-purple-400",  border: "border-purple-200 dark:border-purple-500/30" },
  pink:   { bg: "bg-pink-50 dark:bg-pink-500/8",     iconBg: "bg-pink-100 dark:bg-pink-500/15",     iconColor: "text-pink-600 dark:text-pink-400",     border: "border-pink-200 dark:border-pink-500/30" },
  rose:   { bg: "bg-rose-50 dark:bg-rose-500/8",     iconBg: "bg-rose-100 dark:bg-rose-500/15",     iconColor: "text-rose-600 dark:text-rose-400",     border: "border-rose-200 dark:border-rose-500/30" },
  orange: { bg: "bg-orange-50 dark:bg-orange-500/8",  iconBg: "bg-orange-100 dark:bg-orange-500/15",  iconColor: "text-orange-600 dark:text-orange-400",  border: "border-orange-200 dark:border-orange-500/30" },
  red:    { bg: "bg-red-50 dark:bg-red-500/8",       iconBg: "bg-red-100 dark:bg-red-500/15",       iconColor: "text-red-600 dark:text-red-400",       border: "border-red-200 dark:border-red-500/30" },
};

const PhotoGuideCard = ({
  icon: Icon,
  titleMr,
  titleEn,
  descMr,
  descEn,
  color,
  delay = 0,
  onClick,
  className,
}: PhotoGuideCardProps) => {
  const c = COLOR_MAP[color] || COLOR_MAP.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      onClick={onClick}
      className={cn(
        "rounded-2xl border-2 p-5 transition-all duration-200 cursor-pointer",
        "hover:scale-[1.02] hover:shadow-md active:scale-[0.98]",
        "min-h-[44px]",
        c.bg, c.border,
        className,
      )}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        {/* Large Icon Circle */}
        <div className={cn("w-20 h-20 rounded-full flex items-center justify-center border-2", c.iconBg, c.border)}>
          <Icon className={cn("w-11 h-11", c.iconColor)} />
        </div>

        {/* Bilingual Title */}
        <BilingualText mr={titleMr} en={titleEn} size="md" className="text-center" />

        {/* Bilingual Description */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground font-medium">{descMr}</p>
          <p className="text-xs text-muted-foreground">{descEn}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PhotoGuideCard;
