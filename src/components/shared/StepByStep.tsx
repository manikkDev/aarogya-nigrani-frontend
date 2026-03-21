import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface Step {
  /** Lucide icon for this step */
  icon: LucideIcon;
  /** Marathi instruction */
  textMr: string;
  /** English instruction */
  textEn: string;
}

interface StepByStepProps {
  /** Marathi title */
  titleMr: string;
  /** English title */
  titleEn: string;
  /** Header icon */
  headerIcon?: LucideIcon;
  /** Ordered list of steps */
  steps: Step[];
  /** Color scheme */
  color?: "blue" | "green" | "amber" | "purple" | "pink" | "red" | "teal";
  /** Animation delay */
  delay?: number;
  className?: string;
}

const COLOR_STYLES: Record<string, { line: string; dot: string; iconColor: string; headerBg: string; headerBorder: string }> = {
  blue:   { line: "bg-blue-200 dark:bg-blue-500/30",   dot: "bg-blue-500",   iconColor: "text-blue-600 dark:text-blue-400",   headerBg: "bg-blue-50 dark:bg-blue-500/8",   headerBorder: "border-blue-200 dark:border-blue-500/30" },
  green:  { line: "bg-emerald-200 dark:bg-emerald-500/30", dot: "bg-emerald-500", iconColor: "text-emerald-600 dark:text-emerald-400", headerBg: "bg-emerald-50 dark:bg-emerald-500/8", headerBorder: "border-emerald-200 dark:border-emerald-500/30" },
  amber:  { line: "bg-amber-200 dark:bg-amber-500/30",  dot: "bg-amber-500",  iconColor: "text-amber-600 dark:text-amber-400",  headerBg: "bg-amber-50 dark:bg-amber-500/8",  headerBorder: "border-amber-200 dark:border-amber-500/30" },
  purple: { line: "bg-purple-200 dark:bg-purple-500/30", dot: "bg-purple-500", iconColor: "text-purple-600 dark:text-purple-400", headerBg: "bg-purple-50 dark:bg-purple-500/8", headerBorder: "border-purple-200 dark:border-purple-500/30" },
  pink:   { line: "bg-pink-200 dark:bg-pink-500/30",   dot: "bg-pink-500",   iconColor: "text-pink-600 dark:text-pink-400",   headerBg: "bg-pink-50 dark:bg-pink-500/8",   headerBorder: "border-pink-200 dark:border-pink-500/30" },
  red:    { line: "bg-red-200 dark:bg-red-500/30",    dot: "bg-red-500",    iconColor: "text-red-600 dark:text-red-400",    headerBg: "bg-red-50 dark:bg-red-500/8",    headerBorder: "border-red-200 dark:border-red-500/30" },
  teal:   { line: "bg-teal-200 dark:bg-teal-500/30",   dot: "bg-teal-500",   iconColor: "text-teal-600 dark:text-teal-400",   headerBg: "bg-teal-50 dark:bg-teal-500/8",   headerBorder: "border-teal-200 dark:border-teal-500/30" },
};

const StepByStep = ({
  titleMr,
  titleEn,
  headerIcon: HeaderIcon,
  steps,
  color = "blue",
  delay = 0,
  className,
}: StepByStepProps) => {
  const c = COLOR_STYLES[color] || COLOR_STYLES.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={cn("rounded-2xl border-2 overflow-hidden", c.headerBorder, className)}
    >
      {/* Header */}
      <div className={cn("px-5 py-4 flex items-center gap-3", c.headerBg)}>
        {HeaderIcon && <HeaderIcon className={cn("w-7 h-7", c.iconColor)} />}
        <div>
          <p className="font-bold text-lg text-foreground">{titleMr}</p>
          <p className="text-sm text-muted-foreground">{titleEn}</p>
        </div>
      </div>

      {/* Steps Timeline */}
      <div className="p-5 space-y-0">
        {steps.map((step, i) => {
          const StepIcon = step.icon;
          return (
            <div key={i} className="flex gap-4">
              {/* Timeline line + dot */}
              <div className="flex flex-col items-center">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm", c.dot)}>
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={cn("w-0.5 flex-1 my-1", c.line)} />
                )}
              </div>

              {/* Step content */}
              <div className={cn("pb-5 flex-1", i === steps.length - 1 ? "pb-0" : "")}>
                <div className="flex items-start gap-3">
                  <StepIcon className={cn("w-6 h-6 shrink-0 mt-0.5", c.iconColor)} />
                  <div>
                    <p className="font-semibold text-base text-foreground">{step.textMr}</p>
                    <p className="text-sm text-muted-foreground">{step.textEn}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default StepByStep;
