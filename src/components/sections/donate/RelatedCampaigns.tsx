import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/container";
import CampaignCard from "@/components/sections/donate/CampaignCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DonationCampaign } from "@/types";

interface RelatedCampaignsProps {
  campaign: DonationCampaign;
  campaigns: DonationCampaign[];
}

export default function RelatedCampaigns({
  campaigns,
}: RelatedCampaignsProps) {
  if (campaigns.length === 0) return null;

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Related Campaigns
            </h2>
            <p className="mt-2 text-muted-foreground">
              More causes that need your support.
            </p>
          </div>
          <Link
            href="/donate/campaigns"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View all campaigns
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {campaigns.map((related) => (
            <CampaignCard key={related.id} campaign={related} />
          ))}
        </div>
      </Container>
    </section>
  );
}
