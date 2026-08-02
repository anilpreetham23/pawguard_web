import type { Metadata } from "next";
import DonateSuccess from "@/components/sections/donate/DonateSuccess";
import { findDonationCampaignById } from "@/lib/donate";
import type { DonationFrequency } from "@/types";

export const metadata: Metadata = {
  title: "Donation Confirmed",
  description:
    "Thank you for your donation to PawGuard. Your gift is already making a difference for animals in need.",
};

interface SuccessPageProps {
  searchParams: Promise<{
    ref?: string;
    amount?: string;
    frequency?: string;
    campaign?: string;
  }>;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const validFrequency = (value: string | undefined): DonationFrequency =>
  value === "monthly" ? "monthly" : "once";

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { ref, amount, frequency, campaign } = await searchParams;

  const donationId = ref && UUID_PATTERN.test(ref) ? ref : null;
  const parsedAmount = Number.parseFloat(amount ?? "");
  const safeAmount =
    Number.isFinite(parsedAmount) && parsedAmount > 0
      ? Math.round(parsedAmount * 100) / 100
      : 25;
  const safeFrequency = validFrequency(frequency);

  const campaignData =
    campaign && campaign.trim().length > 0
      ? findDonationCampaignById(campaign.trim())
      : null;

  return (
    <DonateSuccess
      donationId={donationId}
      amount={safeAmount}
      frequency={safeFrequency}
      campaignTitle={campaignData?.title}
    />
  );
}
