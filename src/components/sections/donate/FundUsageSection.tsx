import { PieChart } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/donate";
import type { FundUsageItem } from "@/types";

interface FundUsageSectionProps {
  items: FundUsageItem[];
}

const barTones = [
  "bg-emerald-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-teal-500",
];

export default function FundUsageSection({ items }: FundUsageSectionProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <PieChart className="size-4" aria-hidden="true" />
        How Your Funds Are Used
      </h2>

      <div className="mt-6 space-y-5">
        {items.map((item, index) => (
          <div key={item.title}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm font-medium">{item.title}</p>
              <p className="shrink-0 text-xs text-muted-foreground">
                {formatCurrency(item.amount)} · {item.percentage}%
              </p>
            </div>
            <div
              role="img"
              aria-label={`${item.title}: ${item.percentage}% of funds`}
              className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted"
            >
              <div
                className={`h-full rounded-full ${barTones[index % barTones.length]}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {item.description} · by {formatDate(item.date)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <PieChart
          className="mt-0.5 size-4 shrink-0 text-emerald-600"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-emerald-800">
          Fund allocation estimates are published for transparency and updated
          as campaigns progress. 96% of raised funds go directly to the
          programs listed above.
        </p>
      </div>
    </div>
  );
}
