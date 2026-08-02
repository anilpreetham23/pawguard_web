import { BadgeCheck, Lock, RefreshCcw } from "lucide-react";
import { formatAmount } from "@/lib/donate";
import type { DonationFrequency } from "@/types";

interface DonationSummaryProps {
  amount: string;
  frequency: DonationFrequency;
  campaignTitle?: string;
  processingFee?: number;
  currency?: string;
}

export default function DonationSummary({
  amount,
  frequency,
  campaignTitle,
  processingFee = 0,
  currency = "INR",
}: DonationSummaryProps) {
  const numericAmount = Number.parseFloat(amount) || 0;
  const total = numericAmount + processingFee;
  const monthlyNote =
    frequency === "monthly" ? " — repeated monthly" : " — one-time";

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Donation Summary
      </h2>
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">
            Your gift{monthlyNote}
          </dt>
          <dd className="font-semibold">
            {formatAmount(numericAmount, currency)}
          </dd>
        </div>
        {campaignTitle && (
          <div className="flex items-start justify-between gap-4">
            <dt className="text-muted-foreground">Campaign</dt>
            <dd className="max-w-[60%] text-right font-medium">
              {campaignTitle}
            </dd>
          </div>
        )}
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Processing fee</dt>
          <dd className="font-medium">
            {processingFee === 0 ? "Covered by PawGuard" : formatAmount(processingFee, currency)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t pt-3">
          <dt className="font-semibold">
            Total{monthlyNote}
          </dt>
          <dd className="text-lg font-extrabold text-emerald-600">
            {formatAmount(total, currency)}
          </dd>
        </div>
      </dl>

      <div className="mt-5 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
        <p className="flex items-center gap-2">
          <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
          96% of your donation goes directly to animal programs.
        </p>
        <p className="flex items-center gap-2">
          <Lock className="size-4 shrink-0" aria-hidden="true" />
          Secured with bank-grade PCI-DSS encryption.
        </p>
        {frequency === "monthly" && (
          <p className="flex items-center gap-2">
            <RefreshCcw className="size-4 shrink-0" aria-hidden="true" />
            Monthly gifts can be paused or cancelled anytime.
          </p>
        )}
      </div>
    </div>
  );
}
