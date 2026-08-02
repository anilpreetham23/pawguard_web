import type { Metadata } from "next";
import CampaignsHero from "@/components/sections/donate/CampaignsHero";
import CampaignList from "@/components/sections/donate/CampaignList";
import { campaignCategoryOptions, campaignStatusOptions } from "@/constants/donate";
import type { CampaignCategory, DonationCampaignStatus } from "@/types";

export const metadata: Metadata = {
  title: "Donation Campaigns",
  description:
    "Browse PawGuard's donation campaigns. Fund emergency rescue, medical care, shelter upgrades, food drives, and community programs for animals in need.",
  openGraph: {
    title: "Donation Campaigns",
    description:
      "Find a cause to support and help animals in need today.",
  },
};

interface CampaignsPageProps {
  searchParams: Promise<{ q?: string; category?: string; status?: string }>;
}

const validCategories = campaignCategoryOptions.map((o) => o.value);
const validStatuses = campaignStatusOptions.map((o) => o.value);

export default async function CampaignsPage({
  searchParams,
}: CampaignsPageProps) {
  const { q, category, status } = await searchParams;

  const initialQuery = q && q.trim().length > 0 ? q.trim().slice(0, 100) : "";
  const initialCategory = (
    category && validCategories.includes(category as CampaignCategory)
      ? category
      : "all"
  ) as CampaignCategory | "all";
  const initialStatus = (
    status && validStatuses.includes(status as DonationCampaignStatus)
      ? status
      : "all"
  ) as DonationCampaignStatus | "all";

  return (
    <>
      <CampaignsHero initialQuery={initialQuery} />
      <CampaignList
        initialQuery={initialQuery}
        initialCategory={initialCategory}
        initialStatus={initialStatus}
      />
    </>
  );
}
