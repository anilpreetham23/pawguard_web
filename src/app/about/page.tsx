import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import OurStory from "@/components/sections/about/OurStory";
import MissionVision from "@/components/sections/about/MissionVision";
import ImpactStats from "@/components/sections/about/ImpactStats";
import CoreValues from "@/components/sections/about/CoreValues";
import TeamSection from "@/components/sections/about/TeamSection";
import PartnersSection from "@/components/sections/about/PartnersSection";
import WhyChooseUs from "@/components/sections/about/WhyChooseUs";
import FAQSection from "@/components/sections/about/FAQSection";
import AboutCTA from "@/components/sections/about/AboutCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about PawGuard's mission to rescue, rehabilitate, and rehome abandoned animals. Meet our team, see our impact, and discover how you can help.",
  openGraph: {
    title: "About PawGuard",
    description:
      "Learn about PawGuard's mission to rescue, rehabilitate, and rehome abandoned animals.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <ImpactStats />
      <CoreValues />
      <TeamSection />
      <PartnersSection />
      <WhyChooseUs />
      <FAQSection />
      <AboutCTA />
    </>
  );
}
