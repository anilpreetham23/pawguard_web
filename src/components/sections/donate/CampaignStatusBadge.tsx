import { AlertTriangle, CheckCircle2, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { campaignStatusLabels } from "@/constants/donate";
import type { DonationCampaignStatus } from "@/types";

type BadgeTone = "green" | "red" | "blue";

const toneClasses: Record<BadgeTone, string> = {
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-red-100 text-red-700",
  blue: "bg-blue-100 text-blue-700",
};

interface CampaignStatusBadgeProps {
  status: DonationCampaignStatus;
  className?: string;
}

export function getCampaignStatusTone(
  status: DonationCampaignStatus
): BadgeTone {
  switch (status) {
    case "urgent":
      return "red";
    case "completed":
      return "green";
    default:
      return "blue";
  }
}

export default function CampaignStatusBadge({
  status,
  className,
}: CampaignStatusBadgeProps) {
  const Icon =
    status === "urgent"
      ? AlertTriangle
      : status === "completed"
        ? CheckCircle2
        : Activity;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        toneClasses[getCampaignStatusTone(status)],
        className
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      {campaignStatusLabels[status]}
    </span>
  );
}
