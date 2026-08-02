import type { Metadata } from "next";
import DonateHero from "@/components/sections/donate/DonateHero";
import DonateStats from "@/components/sections/donate/DonateStats";
import WhyDonate from "@/components/sections/donate/WhyDonate";
import FeaturedCampaigns from "@/components/sections/donate/FeaturedCampaigns";
import EmergencyCampaignBanner from "@/components/sections/donate/EmergencyCampaignBanner";
import DonationCategories from "@/components/sections/donate/DonationCategories";
import TransparencySection from "@/components/sections/donate/TransparencySection";
import DonationTestimonials from "@/components/sections/donate/DonationTestimonials";
import PartnerNGOs from "@/components/sections/donate/PartnerNGOs";
import DonateFAQ from "@/components/sections/donate/DonateFAQ";
import DonateFinalCTA from "@/components/sections/donate/DonateFinalCTA";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support PawGuard's mission to rescue, shelter, and heal animals in need. Donate to emergency rescue, medical care, shelter upgrades, and community feeding programs.",
  openGraph: {
    title: "Donate",
    description:
      "Your gift funds food, medicine, shelter, and rescue for animals in need. 96% goes directly to programs.",
  },
};

export default function DonatePage() {
  return (
    <>
      <DonateHero />
      <DonateStats />
      <WhyDonate />
      <FeaturedCampaigns />
      <EmergencyCampaignBanner />
      <DonationCategories />
      <TransparencySection />
      <DonationTestimonials />
      <PartnerNGOs />
      <DonateFAQ />
      <DonateFinalCTA />
    </>
  );
}
