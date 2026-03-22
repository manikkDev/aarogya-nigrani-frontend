import { cn } from "@/lib/utils";

interface BilingualTextProps {
  /** Marathi text (optional, for citizen portal) */
  mr?: string;
  /** English text (primary for admin/asha portals) */
  en: string;
  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  /** Render as inline span instead of stacked block */
  inline?: boolean;
}

const SIZE_MAP = {
  sm: { primary: "text-sm font-semibold", secondary: "text-xs" },
  md: { primary: "text-base font-bold", secondary: "text-sm" },
  lg: { primary: "text-xl font-bold", secondary: "text-base" },
  xl: { primary: "text-2xl font-bold", secondary: "text-lg" },
} as const;

const BilingualText = ({ mr, en, size = "md", className, inline = false }: BilingualTextProps) => {
  if (inline) {
    return (
      <span className={cn("", className)}>
        {mr ? `${mr} / ` : ""}{en}
      </span>
    );
  }

  return (
    <div className={cn("", className)}>
      <p className={cn(SIZE_MAP[size].primary, "text-foreground leading-snug")}>{en}</p>
      {mr && <p className={cn(SIZE_MAP[size].secondary, "text-muted-foreground leading-snug")}>{mr}</p>}
    </div>
  );
};

export default BilingualText;
