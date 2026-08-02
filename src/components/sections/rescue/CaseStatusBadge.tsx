import { cn } from "@/lib/utils";

type BadgeTone = "green" | "amber" | "gray" | "blue" | "orange" | "red";

const toneClasses: Record<BadgeTone, string> = {
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  gray: "bg-gray-100 text-gray-700",
  blue: "bg-blue-100 text-blue-700",
  orange: "bg-orange-100 text-orange-700",
  red: "bg-red-100 text-red-700",
};

interface CaseStatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export default function CaseStatusBadge({
  label,
  tone = "gray",
  className,
}: CaseStatusBadgeProps) {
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

export function getStatusBadgeTone(status: string): BadgeTone {
  switch (status) {
    case "reported":
    case "verified":
      return "gray";
    case "dispatched":
      return "blue";
    case "located":
      return "amber";
    case "rescued":
    case "admitted":
      return "green";
    case "rejected":
      return "red";
    default:
      return "gray";
  }
}
