import type { Metadata } from "next";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactInfoCards from "@/components/sections/contact/ContactInfoCards";
import VeterinaryNetworkSection from "@/components/sections/contact/VeterinaryNetworkSection";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import QuickContactCards from "@/components/sections/contact/QuickContactCards";
import EmergencyBanner from "@/components/sections/contact/EmergencyBanner";
import ContactSocial from "@/components/sections/contact/ContactSocial";
import ContactFAQPreview from "@/components/sections/contact/ContactFAQPreview";
import ContactCTA from "@/components/sections/contact/ContactCTA";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the PawGuard team. Questions about adoption, rescue, donations, or volunteering? We're here to help.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoCards />
      <VeterinaryNetworkSection />
      <ContactFormSection />
      <QuickContactCards />
      <EmergencyBanner />
      <ContactSocial />
      <ContactFAQPreview />
      <ContactCTA />
    </>
  );
}
