import type { Metadata } from "next";
import LostFoundHero from "@/components/sections/lost-found/LostFoundHero";
import QuickActions from "@/components/sections/lost-found/QuickActions";
import LatestPets from "@/components/sections/lost-found/LatestPets";
import HowItWorks from "@/components/sections/lost-found/HowItWorks";
import LostFoundStats from "@/components/sections/lost-found/LostFoundStats";
import SuccessStories from "@/components/sections/lost-found/SuccessStories";
import SafetyTips from "@/components/sections/lost-found/SafetyTips";
import CommunityCTA from "@/components/sections/lost-found/CommunityCTA";
import LostFoundFAQ from "@/components/sections/lost-found/LostFoundFAQ";

export const metadata: Metadata = {
  title: "Lost & Found",
  description:
    "PawGuard's community-powered Lost & Found helps reunite pets with their families. Report a lost or found pet, search listings, and share cases to bring them home.",
  openGraph: {
    title: "Lost & Found",
    description:
      "Report a lost or found pet and help our community bring them home.",
  },
};

export default function LostFoundPage() {
  return (
    <>
      <LostFoundHero />
      <QuickActions />
      <LatestPets />
      <HowItWorks />
      <LostFoundStats />
      <SuccessStories />
      <SafetyTips />
      <CommunityCTA />
      <LostFoundFAQ />
    </>
  );
}
