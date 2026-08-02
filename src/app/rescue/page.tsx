import type { Metadata } from "next";
import RescueHero from "@/components/sections/rescue/RescueHero";
import EmergencyBanner from "@/components/sections/rescue/EmergencyBanner";
import ReportRescueCTA from "@/components/sections/rescue/ReportRescueCTA";
import NearbyRescueCenters from "@/components/sections/rescue/NearbyRescueCenters";
import EmergencyGuidelines from "@/components/sections/rescue/EmergencyGuidelines";
import LatestRescueCases from "@/components/sections/rescue/LatestRescueCases";
import SuccessStories from "@/components/sections/rescue/SuccessStories";
import RescueStats from "@/components/sections/rescue/RescueStats";
import VolunteerCTA from "@/components/sections/rescue/VolunteerCTA";
import RescueFAQ from "@/components/sections/rescue/RescueFAQ";

export const metadata: Metadata = {
  title: "Rescue",
  description:
    "PawGuard's rescue network responds to injured, trapped, and abandoned animals 24/7. Report a rescue, follow active cases, and see how our volunteers make a difference.",
  openGraph: {
    title: "Rescue",
    description:
      "Rapid response for animals in need. Report a rescue, follow active cases, and support our volunteers.",
  },
};

export default function RescuePage() {
  return (
    <>
      <RescueHero />
      <EmergencyBanner />
      <ReportRescueCTA />
      <NearbyRescueCenters />
      <EmergencyGuidelines />
      <LatestRescueCases />
      <SuccessStories />
      <RescueStats />
      <VolunteerCTA />
      <RescueFAQ />
    </>
  );
}
