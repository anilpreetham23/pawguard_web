import type { Metadata } from "next";
import SupportHero from "@/components/sections/contact/SupportHero";
import HelpCategoryCards from "@/components/sections/contact/HelpCategoryCards";
import SupportCards from "@/components/sections/contact/SupportCards";
import SupportSearch from "@/components/sections/contact/SupportSearch";
import SupportTimeline from "@/components/sections/contact/SupportTimeline";
import EmergencyContactsSection from "@/components/sections/contact/EmergencyContactsSection";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import { supportCtaContent } from "@/constants/contact";

export const metadata: Metadata = {
  title: "Support Center",
  description:
    "Find answers, explore help articles, and get in touch with the right PawGuard team for adoption, rescue, donations, volunteering, and more.",
};

export default function SupportPage() {
  return (
    <>
      <SupportHero />
      <HelpCategoryCards />
      <SupportCards />
      <SupportSearch />
      <SupportTimeline />
      <EmergencyContactsSection />
      <ContactCTA content={supportCtaContent} />
    </>
  );
}
