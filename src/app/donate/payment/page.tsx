import type { Metadata } from "next";
import DonationCheckoutForm from "@/components/sections/donate/DonationCheckoutForm";
import { findDonationCampaignById } from "@/lib/donate";

export const metadata: Metadata = {
  title: "Donate Securely",
  description:
    "Make a secure donation to PawGuard. Choose your amount, set up monthly giving, and fund food, medicine, shelter, and rescue for animals in need.",
  openGraph: {
    title: "Donate Securely",
    description: "Your gift saves and improves animal lives. Donate today.",
  },
};

interface PaymentPageProps {
  searchParams: Promise<{ campaign?: string }>;
}

export default async function PaymentPage({
  searchParams,
}: PaymentPageProps) {
  const { campaign } = await searchParams;
  const campaignId = campaign && campaign.trim().length > 0 ? campaign.trim() : "";
  const campaignData =
    campaignId.length > 0 ? findDonationCampaignById(campaignId) : null;

  return (
    <>
      <DonationCheckoutForm
        campaignId={campaignData?.id}
        campaignTitle={campaignData?.title}
      />
    </>
  );
}
