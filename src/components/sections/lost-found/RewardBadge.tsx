import { Gift } from "lucide-react";
import { cn } from "@/lib/utils";

interface RewardBadgeProps {
  reward: string;
  className?: string;
}

export default function RewardBadge({ reward, className }: RewardBadgeProps) {
  if (!reward) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-700",
        className
      )}
    >
      <Gift className="size-3" aria-hidden="true" />
      {reward} reward
    </span>
  );
}
