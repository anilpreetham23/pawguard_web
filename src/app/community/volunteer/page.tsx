import type { Metadata } from "next";
import VolunteerHero from "@/components/sections/community/VolunteerHero";
import VolunteerBenefits from "@/components/sections/community/VolunteerBenefits";
import VolunteerOpportunitiesSection from "@/components/sections/community/VolunteerOpportunitiesSection";
import VolunteerRequirements from "@/components/sections/community/VolunteerRequirements";
import VolunteerTraining from "@/components/sections/community/VolunteerTraining";
import VolunteerSuccessStories from "@/components/sections/community/VolunteerSuccessStories";
import VolunteerForm from "@/components/sections/community/VolunteerForm";
import VolunteerFAQ from "@/components/sections/community/VolunteerFAQ";
import CommunityCTA from "@/components/sections/community/CommunityCTA";
import { volunteerOpportunities } from "@/data/community";

export const metadata: Metadata = {
  title: "Volunteer With Us",
  description:
    "Join 3,800+ PawGuard volunteers making a difference for animals. No experience needed — full training provided.",
};

export default function VolunteerPage() {
  const opportunities = volunteerOpportunities;

  return (
    <>
      <VolunteerHero />
      <VolunteerBenefits />
      <VolunteerOpportunitiesSection opportunities={opportunities} />
      <VolunteerRequirements />
      <VolunteerTraining />
      <VolunteerSuccessStories />
      <VolunteerForm />
      <VolunteerFAQ />
      <CommunityCTA />
    </>
  );
}
