import Link from "next/link";
import {
  CalendarDays,
  Heart,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import ProgressBar from "@/components/sections/donate/ProgressBar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { campaignProgress, formatCurrency } from "@/lib/donate";
import type { DonationCampaign } from "@/types";

interface CampaignProgressPanelProps {
  campaign: DonationCampaign;
}

export default function CampaignProgressPanel({
  campaign,
}: CampaignProgressPanelProps) {
  const progress = campaignProgress(campaign.raised, campaign.goal);
  const isCompleted = campaign.status === "completed";

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-baseline justify-between">
        <span className="text-3xl font-extrabold tracking-tight text-emerald-600">
          {formatCurrency(campaign.raised)}
        </span>
        <span className="text-sm text-muted-foreground">
          of {formatCurrency(campaign.goal)}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-semibold text-emerald-600">{progress}% funded</span>
        <span className="inline-flex items-center gap-1">
          <Users className="size-3.5" aria-hidden="true" />
          {campaign.supportersCount} supporters
        </span>
      </div>
      <ProgressBar raised={campaign.raised} goal={campaign.goal} className="mt-3 h-2.5" />

      <div className="mt-5 space-y-3 border-t pt-5 text-sm">
        <p className="flex items-center gap-2 text-muted-foreground">
          <CalendarDays className="size-4 text-primary" aria-hidden="true" />
          {isCompleted
            ? "Campaign completed"
            : `${campaign.remainingDays} day${
                campaign.remainingDays === 1 ? "" : "s"
              } remaining`}
        </p>
        <p className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="size-4 text-primary" aria-hidden="true" />
          {campaign.location}
        </p>
        <p className="flex items-center gap-2 text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
          Verified by PawGuard
        </p>
      </div>

      <Link
        href={`/donate/payment?campaign=${campaign.id}`}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "mt-6 h-12 w-full bg-emerald-500 text-white hover:bg-emerald-400"
        )}
      >
        <Heart className="size-4" aria-hidden="true" />
        Donate Now
      </Link>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Secure · Tax-deductible · 96% goes to programs
      </p>
    </div>
  );
}
