import type { Metadata } from "next";
import CommunityHero from "@/components/sections/community/CommunityHero";
import CommunityIntro from "@/components/sections/community/CommunityIntro";
import CommunityStats from "@/components/sections/community/CommunityStats";
import FeaturedBlogs from "@/components/sections/community/FeaturedBlogs";
import UpcomingEvents from "@/components/sections/community/UpcomingEvents";
import VolunteerHighlights from "@/components/sections/community/VolunteerHighlights";
import AwarenessCampaigns from "@/components/sections/community/AwarenessCampaigns";
import CommunityPartners from "@/components/sections/community/CommunityPartners";
import CommunityTestimonials from "@/components/sections/community/CommunityTestimonials";
import CommunityFAQ from "@/components/sections/community/CommunityFAQ";
import CommunityCTA from "@/components/sections/community/CommunityCTA";
import {
  communityEvents,
  communityPartners,
  volunteerOpportunities,
} from "@/data/community";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the PawGuard community: volunteer, attend events, read inspiring stories, and be part of a movement for animal welfare.",
};

export default function CommunityPage() {
  const events = communityEvents;
  const opportunities = volunteerOpportunities;
  const partners = communityPartners;

  return (
    <>
      <CommunityHero />
      <CommunityIntro />
      <CommunityStats />
      <FeaturedBlogs />
      <UpcomingEvents events={events} />
      <VolunteerHighlights opportunities={opportunities} />
      <AwarenessCampaigns />
      <CommunityPartners partners={partners} />
      <CommunityTestimonials />
      <CommunityFAQ />
      <CommunityCTA />
    </>
  );
}
