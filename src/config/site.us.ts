/**
 * Preserved UNITED STATES site configuration.
 *
 * Kept for switching regions without editing components. To activate, import
 * `siteUSConfig` where `siteConfig` is used (or swap the re-export below).
 *
 * This is the original US deployment captured during the configuration
 * refactor and is intentionally unused by the default (India) build.
 */

const DEFAULT_SITE_URL_US = "https://pawguard.example.com";

export interface SiteUSConfig {
  name: string;
  tagline: string;
  description: string;
  keywords: string[];
  url: string;
  region: string;
  locale: string;
  language: string;
  timezone: string;
  currency: { code: string; symbol: string };
  businessHours: string;
  emergencyHours: string;
  contact: {
    email: string;
    supportEmail: string;
    phone: string;
    phoneHref: string;
    phonePlaceholder: string;
    whatsapp: string;
    whatsappHref: string;
    emergencyPhone: string;
    emergencyPhoneHref: string;
    animalControlPhone: string;
    vetEmergencyPhone: string;
  };
  address: {
    officeName: string;
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
  };
  map: {
    link: string;
    coordinates: { lat: number; lng: number };
  };
  socials: { label: string; href: string }[];
}

export const siteUSConfig: SiteUSConfig = {
  name: "PawGuard",
  tagline: "Find Your New Best Friend",
  description:
    "PawGuard connects rescued animals with loving families. Adopt a pet, report lost animals, or support rescue efforts in your community.",
  keywords: [
    "pet adoption",
    "rescue animals",
    "lost pets",
    "animal shelter",
    "adopt a pet",
    "PawGuard",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL_US,

  region: "United States",
  locale: "en_US",
  language: "en",
  timezone: "America/Los_Angeles",
  currency: {
    code: "USD",
    symbol: "$",
  },

  businessHours: "Mon–Sat, 9:00 AM – 6:00 PM PT",
  emergencyHours: "24/7 emergency hotline",

  contact: {
    email: "hello@pawguard.org",
    supportEmail: "support@pawguard.org",
    phone: "+1 (555) 123-4567",
    phoneHref: "+15551234567",
    phonePlaceholder: "+1-555-0100",
    whatsapp: "+1 (555) 123-4567",
    whatsappHref: "https://wa.me/15551234567",
    emergencyPhone: "(555) 019-0911",
    emergencyPhoneHref: "5550190911",
    animalControlPhone: "(555) 019-0822",
    vetEmergencyPhone: "(555) 019-0733",
  },

  address: {
    officeName: "PawGuard Headquarters",
    line1: "123 Pet Lane",
    line2: "",
    city: "San Francisco",
    state: "CA",
    postalCode: "94102",
    country: "United States",
    full: "123 Pet Lane, San Francisco, CA 94102",
  },

  map: {
    link: "https://maps.google.com/?q=123+Pet+Lane+San+Francisco+CA+94102",
    coordinates: {
      lat: 37.7749,
      lng: -122.4194,
    },
  },

  socials: [
    { label: "Facebook", href: "https://facebook.com/pawguard" },
    { label: "Twitter", href: "https://twitter.com/pawguard" },
    { label: "Instagram", href: "https://instagram.com/pawguard" },
    { label: "Youtube", href: "https://youtube.com/@pawguard" },
    { label: "LinkedIn", href: "https://linkedin.com/company/pawguard" },
  ],
};
