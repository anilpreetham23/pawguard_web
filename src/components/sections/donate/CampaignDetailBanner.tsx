import Link from "next/link";
import { ChevronLeft, Heart, MapPin } from "lucide-react";
import Container from "@/components/layout/container";
import CampaignStatusBadge from "@/components/sections/donate/CampaignStatusBadge";
import { campaignCategoryLabels } from "@/constants/donate";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DonationCampaign } from "@/types";

interface CampaignDetailBannerProps {
  campaign: DonationCampaign;
}

export default function CampaignDetailBanner({
  campaign,
}: CampaignDetailBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#08140f] py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.1),transparent_55%)]"
      />
      <Container>
        <Link
          href="/donate/campaigns"
          className="relative inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40 rounded"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Back to campaigns
        </Link>

        <div className="relative mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              {campaignCategoryLabels[campaign.category]}
            </span>
            <CampaignStatusBadge status={campaign.status} />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {campaign.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-white/60">
            {campaign.shortDescription}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-white/50">
            <MapPin className="size-4" aria-hidden="true" />
            {campaign.location}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/donate/payment?campaign=${campaign.id}`}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
              )}
            >
              <Heart className="size-4" aria-hidden="true" />
              Donate to This Campaign
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
