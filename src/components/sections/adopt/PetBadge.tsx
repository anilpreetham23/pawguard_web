import { cn } from "@/lib/utils";

type BadgeTone = "green" | "amber" | "gray" | "blue" | "orange";

const toneClasses: Record<BadgeTone, string> = {
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  gray: "bg-gray-100 text-gray-700",
  blue: "bg-blue-100 text-blue-700",
  orange: "bg-orange-100 text-orange-700",
};

interface PetBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export default function PetBadge({ label, tone = "green", className }: PetBadgeProps) {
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

export function getAdoptionBadgeTone(badge: string): BadgeTone {
  switch (badge) {
    case "available":
      return "green";
    case "adopted":
      return "gray";
    case "recent":
      return "blue";
    default:
      return "green";
  }
}

export function getHealthBadgeTone(status: string): BadgeTone {
  switch (status) {
    case "healthy":
      return "green";
    case "special-needs":
      return "orange";
    case "recovering":
      return "amber";
    default:
      return "green";
  }
}
