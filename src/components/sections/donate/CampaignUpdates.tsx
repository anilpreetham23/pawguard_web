import { CalendarDays, MessageSquareText } from "lucide-react";
import { formatDate } from "@/lib/donate";
import type { DonationCampaign } from "@/types";

interface CampaignUpdatesProps {
  campaign: DonationCampaign;
}

export default function CampaignUpdates({ campaign }: CampaignUpdatesProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <MessageSquareText className="size-4" aria-hidden="true" />
        Campaign Updates
      </h2>
      <ol className="mt-6 space-y-6">
        {campaign.updates.map((update) => (
          <li key={update.title} className="relative flex gap-4">
            <span
              aria-hidden="true"
              className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
            >
              <CalendarDays className="size-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold">{update.title}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {formatDate(update.date)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {update.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
