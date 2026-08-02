import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/container";
import CampaignDetailBanner from "@/components/sections/donate/CampaignDetailBanner";
import CampaignGallery from "@/components/sections/donate/CampaignGallery";
import CampaignStory from "@/components/sections/donate/CampaignStory";
import CampaignProgressPanel from "@/components/sections/donate/CampaignProgressPanel";
import FundUsageSection from "@/components/sections/donate/FundUsageSection";
import RecentDonors from "@/components/sections/donate/RecentDonors";
import OrganizationCard from "@/components/sections/donate/OrganizationCard";
import CampaignUpdates from "@/components/sections/donate/CampaignUpdates";
import ShareCampaign from "@/components/sections/donate/ShareCampaign";
import RelatedCampaigns from "@/components/sections/donate/RelatedCampaigns";
import { donationCampaigns } from "@/data/donate";
import {
  findDonationCampaignById,
  relatedDonationCampaigns,
} from "@/lib/donate";

interface CampaignDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return donationCampaigns.map((campaign) => ({ id: campaign.id }));
}

export async function generateMetadata({
  params,
}: CampaignDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const campaign = findDonationCampaignById(id);
  if (!campaign) return { title: "Campaign Not Found" };

  return {
    title: `${campaign.title} — Donation Campaign`,
    description: campaign.shortDescription,
    openGraph: {
      title: `${campaign.title} | PawGuard`,
      description: campaign.shortDescription,
    },
  };
}

export default async function CampaignDetailPage({
  params,
}: CampaignDetailPageProps) {
  const { id } = await params;
  const campaign = findDonationCampaignById(id);

  if (!campaign) {
    notFound();
  }

  const relatedCampaigns = relatedDonationCampaigns(campaign, 3);

  return (
    <>
      <CampaignDetailBanner campaign={campaign} />

      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-8">
              <CampaignGallery campaign={campaign} />
              <CampaignStory campaign={campaign} />
              <FundUsageSection items={campaign.fundUsage} />
              <CampaignUpdates campaign={campaign} />
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <CampaignProgressPanel campaign={campaign} />
              <OrganizationCard campaign={campaign} />
              <RecentDonors campaign={campaign} />
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Share This Campaign
                </h2>
                <div className="mt-4">
                  <ShareCampaign campaign={campaign} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <RelatedCampaigns
        campaign={campaign}
        campaigns={relatedCampaigns}
      />

    </>
  );
}
