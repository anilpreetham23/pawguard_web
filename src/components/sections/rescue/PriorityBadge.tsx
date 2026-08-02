import { cn } from "@/lib/utils";

type PriorityTone = "green" | "blue" | "orange" | "red";

const toneClasses: Record<PriorityTone, string> = {
  green: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  orange: "bg-orange-100 text-orange-700",
  red: "bg-red-100 text-red-700",
};

interface PriorityBadgeProps {
  label: string;
  tone?: PriorityTone;
  className?: string;
}

export default function PriorityBadge({
  label,
  tone = "green",
  className,
}: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {label}
    </span>
  );
}

export function getPriorityBadgeTone(priority: string): PriorityTone {
  switch (priority) {
    case "critical":
      return "red";
    case "high":
      return "orange";
    case "medium":
      return "blue";
    case "low":
      return "green";
    default:
      return "green";
  }
}
