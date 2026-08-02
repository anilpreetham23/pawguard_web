import { RefreshCcw } from "lucide-react";
import { formatCurrencyExact, formatRelativeDate } from "@/lib/donate";
import { cn } from "@/lib/utils";
import type { RecentDonor } from "@/types";

interface RecentDonorCardProps {
  donor: RecentDonor;
}

export default function RecentDonorCard({ donor }: RecentDonorCardProps) {
  const displayName = donor.anonymous ? "Anonymous Donor" : donor.name;

  return (
    <li className="flex items-center gap-4 rounded-xl border bg-card px-4 py-3 shadow-sm">
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700"
        aria-hidden="true"
      >
        {donor.anonymous ? "🐾" : displayName.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{displayName}</p>
        <p className="text-xs text-muted-foreground">
          {formatRelativeDate(donor.date)}
        </p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-emerald-600">
          {formatCurrencyExact(donor.amount)}
        </p>
        <p
          className={cn(
            "mt-0.5 inline-flex items-center gap-1 text-[11px]",
            donor.frequency === "monthly"
              ? "text-sky-600"
              : "text-muted-foreground"
          )}
        >
          {donor.frequency === "monthly" && (
            <RefreshCcw className="size-3" aria-hidden="true" />
          )}
          {donor.frequency === "monthly" ? "Monthly" : "One-time"}
        </p>
      </div>
    </li>
  );
}
