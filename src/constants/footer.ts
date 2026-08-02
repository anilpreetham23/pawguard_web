import type { FooterColumnData, SocialLink, ContactInfo } from "@/types";
import { siteConfig } from "@/config/site";

export const footerColumns: FooterColumnData[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Adopt a Pet", href: "/adoption" },
      { label: "Rescue", href: "/rescue" },
      { label: "Lost & Found", href: "/lost-found" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Pet Adoption", href: "/adoption" },
      { label: "Rescue Support", href: "/rescue" },
      { label: "Lost & Found", href: "/lost-found" },
      { label: "Veterinary Care", href: "/services/veterinary" },
      { label: "Pet Training", href: "/services/training" },
      { label: "Community Outreach", href: "/services/outreach" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Events", href: "/events" },
      { label: "Blog", href: "/blog" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Forum", href: "/forum" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Help Center", href: "/help" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Report Issue", href: "/report" },
    ],
  },
];

export const socialLinks: SocialLink[] = siteConfig.socials.map((social) => ({
  label: social.label,
  href: social.href,
}));

export const contactInfo: ContactInfo[] = [
  { label: "Email", value: siteConfig.contact.email },
  { label: "Phone", value: siteConfig.contact.phone },
  { label: "Address", value: siteConfig.address.full },
];

export const aboutDescription =
  "PawGuard is a passionate community dedicated to connecting rescued animals with loving families. We believe every pet deserves a safe and caring forever home.";
