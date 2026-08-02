import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Heart,
  MapPin,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import DonationImage from "@/components/sections/donate/DonationImage";
import CampaignStatusBadge from "@/components/sections/donate/CampaignStatusBadge";
import ProgressBar from "@/components/sections/donate/ProgressBar";
import { buttonVariants } from "@/components/ui/button";
import { campaignCategoryLabels } from "@/constants/donate";
import { campaignProgress, formatCurrency } from "@/lib/donate";
import type { DonationCampaign } from "@/types";

interface CampaignCardProps {
  campaign: DonationCampaign;
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = campaignProgress(campaign.raised, campaign.goal);
  const isCompleted = campaign.status === "completed";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <DonationImage
          tone={campaign.imageTone}
          emoji={campaign.imageEmoji}
          label={`${campaign.title} campaign image`}
          className="aspect-[16/10] w-full"
          emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
          photoCount={campaign.photosCount}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {campaignCategoryLabels[campaign.category]}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <CampaignStatusBadge status={campaign.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">
          {campaign.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {campaign.shortDescription}
        </p>

        <div className="mt-4">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold text-emerald-600">
              {formatCurrency(campaign.raised)}
            </span>
            <span className="text-xs text-muted-foreground">
              of {formatCurrency(campaign.goal)} goal
            </span>
          </div>
          <ProgressBar
            raised={campaign.raised}
            goal={campaign.goal}
            className="mt-2 h-2"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {isCompleted
              ? "Completed"
              : `${campaign.remainingDays} day${campaign.remainingDays === 1 ? "" : "s"} left`}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" aria-hidden="true" />
            {campaign.supportersCount} supporters
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {campaign.location}
          </span>
        </div>

        <div className="mt-auto flex items-center gap-3 pt-5">
          <Link
            href={`/donate/campaigns/${campaign.id}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 flex-1 px-4"
            )}
          >
            View Campaign
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/donate/payment?campaign=${campaign.id}`}
            aria-label={`Donate to ${campaign.title}`}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-10 shrink-0 bg-emerald-600 px-4 text-white hover:bg-emerald-500"
            )}
          >
            <Heart className="size-4" aria-hidden="true" />
            Donate
          </Link>
        </div>
        <p className="mt-2 text-right text-[11px] text-muted-foreground">
          {progress}% funded
        </p>
      </div>
    </article>
  );
}
