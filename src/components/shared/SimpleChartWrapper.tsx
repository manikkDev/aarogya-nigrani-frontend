import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Info } from "lucide-react";
import { motion } from "framer-motion";
import BilingualText from "./BilingualText";

interface SimpleChartWrapperProps {
  /** Chart title icon */
  icon?: LucideIcon;
  /** Marathi title */
  titleMr: string;
  /** English title */
  titleEn: string;
  /** Plain-language summary ABOVE the chart:  "This chart shows: ___" */
  summaryMr: string;
  summaryEn: string;
  /** Plain-language interpretation BELOW the chart: "What this means: ___" */
  interpretationMr?: string;
  interpretationEn?: string;
  /** The Recharts component (pass as children) */
  children: React.ReactNode;
  /** Animation delay */
  delay?: number;
  className?: string;
}

const SimpleChartWrapper = ({
  icon: Icon = BarChart3,
  titleMr,
  titleEn,
  summaryMr,
  summaryEn,
  interpretationMr,
  interpretationEn,
  children,
  delay = 0,
  className,
}: SimpleChartWrapperProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={cn("chart-card", className)}
    >
      {/* Header */}
      <div className="chart-card-header">
        <div className="chart-card-title">
          <Icon className="icon" />
          <BilingualText mr={titleMr} en={titleEn} size="md" />
        </div>
      </div>

      {/* Summary ABOVE chart */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-blue-50 dark:bg-blue-500/8 border border-blue-200 dark:border-blue-500/20 mb-4">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <BilingualText mr={summaryMr} en={summaryEn} size="sm" />
      </div>

      {/* Chart content */}
      <div className="w-full">
        {children}
      </div>

      {/* Interpretation BELOW chart */}
      {interpretationMr && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/20 mt-4">
          <span className="text-lg shrink-0">💡</span>
          <div>
            <p className="text-sm font-bold text-foreground mb-0.5">याचा अर्थ काय? / What this means:</p>
            <BilingualText mr={interpretationMr} en={interpretationEn || ""} size="sm" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SimpleChartWrapper;
