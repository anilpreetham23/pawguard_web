import { cn } from "@/lib/utils";
import type { LostFoundStatus } from "@/types";

type BadgeTone = "green" | "amber" | "gray" | "blue" | "orange" | "red";

const toneClasses: Record<BadgeTone, string> = {
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  gray: "bg-gray-100 text-gray-700",
  blue: "bg-blue-100 text-blue-700",
  orange: "bg-orange-100 text-orange-700",
  red: "bg-red-100 text-red-700",
};

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export default function StatusBadge({
  label,
  tone = "gray",
  className,
}: StatusBadgeProps) {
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

export function getLostFoundStatusTone(status: LostFoundStatus): BadgeTone {
  switch (status) {
    case "active":
      return "red";
    case "resolved":
      return "green";
    case "expired":
      return "gray";
    default:
      return "gray";
  }
}
