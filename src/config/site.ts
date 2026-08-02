/**
 * Global site configuration — DEFAULT REGION: INDIA.
 *
 * All contact, location, and business details used across the app should be
 * imported from here (or from the region variants in this folder) so switching
 * regions never requires editing components.
 *
 * See `site.us.ts` for the preserved United States configuration.
 */

const DEFAULT_SITE_URL = "https://pawguard.example.com";

export interface SiteConfig {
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

export const siteConfig: SiteConfig = {
  /** Brand / organization identity. */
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
  /** Canonical public site URL (SEO metadata, sitemap, robots). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL,

  /** Region / locale defaults. */
  region: "India",
  locale: "en_IN",
  language: "en",
  timezone: "Asia/Kolkata",
  currency: {
    code: "INR",
    symbol: "₹",
  },

  /** General business hours (display only). */
  businessHours: "Mon–Sat, 9:00 AM – 6:00 PM IST",
  emergencyHours: "24/7 emergency hotline",

  contact: {
    email: "hello@pawguard.org",
    supportEmail: "support@pawguard.org",
    phone: "+91 98765 43210",
    phoneHref: "+919876543210",
    /** Display placeholder used in form inputs. */
    phonePlaceholder: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    whatsappHref: "https://wa.me/919876543210",
    emergencyPhone: "+91 91234 56789",
    emergencyPhoneHref: "+919123456789",
    animalControlPhone: "+91 98490 12345",
    vetEmergencyPhone: "+91 96760 98765",
  },

  address: {
    officeName: "PawGuard India Headquarters",
    line1: "Level 4, Cyber Towers, HITEC City",
    line2: "Madhapur",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500081",
    country: "India",
    full: "Level 4, Cyber Towers, HITEC City, Madhapur, Hyderabad, Telangana 500081, India",
  },

  map: {
    /** Google Maps link for the office / rescue network hub. */
    link: "https://maps.google.com/?q=Cyber+Towers+Madhapur+Hyderabad+500081",
    coordinates: {
      lat: 17.4401,
      lng: 78.3489,
    },
  },

  /** Social media profile links (brand-level). */
  socials: [
    { label: "Facebook", href: "https://facebook.com/pawguard" },
    { label: "Twitter", href: "https://twitter.com/pawguard" },
    { label: "Instagram", href: "https://instagram.com/pawguard" },
    { label: "Youtube", href: "https://youtube.com/@pawguard" },
    { label: "LinkedIn", href: "https://linkedin.com/company/pawguard" },
  ],
};
