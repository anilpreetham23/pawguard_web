import { Heart } from "lucide-react";
import AmountSelector from "@/components/sections/donate/AmountSelector";
import { cn } from "@/lib/utils";
import type { DonationFrequency } from "@/types";

interface DonationCardProps {
  presetAmounts: number[];
  amount: string;
  onAmountChange: (amount: string) => void;
  frequency: DonationFrequency;
  onFrequencyChange: (frequency: DonationFrequency) => void;
  amountError?: string;
}

export default function DonationCard({
  presetAmounts,
  amount,
  onAmountChange,
  frequency,
  onFrequencyChange,
  amountError,
}: DonationCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Heart className="size-4" aria-hidden="true" />
        Your Donation
      </h2>

      <div className="mt-5">
        <div
          className="inline-flex w-full items-center gap-1 rounded-lg border border-input bg-muted p-1 sm:w-fit"
          role="group"
          aria-label="Donation frequency"
        >
          <button
            type="button"
            aria-pressed={frequency === "once"}
            onClick={() => onFrequencyChange("once")}
            className={cn(
              "inline-flex h-10 flex-1 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-none",
              frequency === "once"
                ? "bg-background text-emerald-700 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Give Once
          </button>
          <button
            type="button"
            aria-pressed={frequency === "monthly"}
            onClick={() => onFrequencyChange("monthly")}
            className={cn(
              "inline-flex h-10 flex-1 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-none",
              frequency === "monthly"
                ? "bg-background text-emerald-700 shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="mt-6">
        <AmountSelector
          presetAmounts={presetAmounts}
          amount={amount}
          onChange={onAmountChange}
          error={amountError}
        />
      </div>
    </div>
  );
}
