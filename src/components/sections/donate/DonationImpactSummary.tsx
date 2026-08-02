import { Heart, Stethoscope, Utensils } from "lucide-react";
import type { DonationFrequency } from "@/types";

interface DonationImpactSummaryProps {
  amount: number;
  frequency: DonationFrequency;
}

export default function DonationImpactSummary({
  amount,
  frequency,
}: DonationImpactSummaryProps) {
  const meals = Math.round(amount * 2);
  const vetCare = Math.round(amount * 0.4);

  const items = [
    {
      icon: Utensils,
      label: "Meals for shelter animals",
      value: `${meals} meals`,
    },
    {
      icon: Stethoscope,
      label: "Toward vet care & medicine",
      value: `${vetCare} days of care`,
    },
  ];

  return (
    <div className="rounded-2xl border bg-card p-6 text-left">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Heart className="size-4 text-emerald-600" aria-hidden="true" />
        Your {frequency === "monthly" ? "monthly " : ""}gift in action
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border bg-background p-4"
          >
            <item.icon
              className="size-5 text-emerald-600"
              aria-hidden="true"
            />
            <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Impact estimates are illustrative. 96% of every gift goes directly to
        our animal welfare programs.
      </p>
    </div>
  );
}
