import { cn } from "@/lib/utils";

interface BilingualTextProps {
  /** Marathi text (primary, displayed larger) */
  mr: string;
  /** English text (secondary, displayed smaller) */
  en: string;
  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  /** Render as inline span instead of stacked block */
  inline?: boolean;
}

const SIZE_MAP = {
  sm: { mr: "text-sm font-semibold", en: "text-xs" },
  md: { mr: "text-base font-bold", en: "text-sm" },
  lg: { mr: "text-xl font-bold", en: "text-base" },
  xl: { mr: "text-2xl font-bold", en: "text-lg" },
} as const;

const BilingualText = ({ mr, en, size = "md", className, inline = false }: BilingualTextProps) => {
  if (inline) {
    return (
      <span className={cn("", className)}>
        {mr} <span className="text-muted-foreground">/ {en}</span>
      </span>
    );
  }

  return (
    <div className={cn("", className)}>
      <p className={cn(SIZE_MAP[size].mr, "text-foreground leading-snug")}>{mr}</p>
      <p className={cn(SIZE_MAP[size].en, "text-muted-foreground leading-snug")}>{en}</p>
    </div>
  );
};

export default BilingualText;
