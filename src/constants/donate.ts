import type {
  CampaignCategory,
  DonationCampaignStatus,
  DonationCategory,
  DonationTestimonial,
  FAQItem,
  ImpactStat,
} from "@/types";
import { siteConfig } from "@/config/site";

export const currencySymbol = siteConfig.currency.symbol;

export const campaignCategoryOptions: {
  value: CampaignCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All Categories" },
  { value: "emergency", label: "Emergency Rescue" },
  { value: "medical", label: "Medical Care" },
  { value: "shelter", label: "Shelter Support" },
  { value: "food", label: "Food & Supplies" },
  { value: "education", label: "Education & Outreach" },
  { value: "other", label: "Other Causes" },
];

export const campaignCategoryLabels: Record<CampaignCategory, string> = {
  emergency: "Emergency Rescue",
  medical: "Medical Care",
  shelter: "Shelter Support",
  food: "Food & Supplies",
  education: "Education & Outreach",
  other: "Other Causes",
};

export const campaignStatusOptions: {
  value: DonationCampaignStatus | "all";
  label: string;
}[] = [
  { value: "all", label: "All Progress" },
  { value: "active", label: "Active" },
  { value: "urgent", label: "Urgent" },
  { value: "completed", label: "Completed" },
];

export const campaignStatusLabels: Record<DonationCampaignStatus, string> = {
  active: "Active",
  urgent: "Urgent",
  completed: "Completed",
};

export const defaultPresetAmounts = [25, 50, 100, 250, 500];

export const PAGE_SIZE_CAMPAIGNS = 6;

export const donationTypeLabels: Record<string, string> = {
  one_time: "One-time",
  recurring: "Monthly",
  sponsorship: "Sponsorship",
};

export const donationStatusLabels: Record<string, string> = {
  pending: "Pending",
  success: "Success",
  failed: "Failed",
};

/** Tailwind tone for the donation history status badge. */
export function getDonationStatusTone(status: string): string {
  switch (status) {
    case "success":
      return "text-emerald-700 bg-emerald-50 border-emerald-200";
    case "failed":
      return "text-rose-700 bg-rose-50 border-rose-200";
    default:
      return "text-amber-700 bg-amber-50 border-amber-200";
  }
}

export const donateStats: ImpactStat[] = [
  { value: 12000, suffix: "+", label: "Animals Helped" },
  { value: 860, suffix: "+", label: "Campaigns Funded" },
  { value: 45000, suffix: "+", label: "Loyal Donors" },
  { value: 96, suffix: "%", label: "Goes to Programs" },
];

export const donateCategories: DonationCategory[] = [
  {
    id: "emergency",
    title: "Emergency Rescue",
    description:
      "Fund urgent rescue missions for injured, trapped, and abandoned animals.",
    icon: "Siren",
    tone: "rose",
    emoji: "🚨",
  },
  {
    id: "medical",
    title: "Medical Care",
    description:
      "Cover surgeries, vaccinations, and life-saving veterinary treatment.",
    icon: "Stethoscope",
    tone: "sky",
    emoji: "🩺",
  },
  {
    id: "shelter",
    title: "Shelter Support",
    description:
      "Help us build, maintain, and improve safe homes for rescued pets.",
    icon: "House",
    tone: "amber",
    emoji: "🏠",
  },
  {
    id: "food",
    title: "Food & Supplies",
    description:
      "Provide nutritious food, bedding, and daily care for shelter animals.",
    icon: "Utensils",
    tone: "teal",
    emoji: "🍖",
  },
  {
    id: "education",
    title: "Education & Outreach",
    description:
      "Support humane education, community workshops, and adoption drives.",
    icon: "GraduationCap",
    tone: "violet",
    emoji: "🎓",
  },
  {
    id: "other",
    title: "Other Causes",
    description:
      "Contribute where it's needed most — every gift makes a difference.",
    icon: "HandHeart",
    tone: "emerald",
    emoji: "🐾",
  },
];

export const whyDonateItems = [
  {
    title: "100% Transparency",
    description:
      "Every dollar is tracked and reported. See exactly how your donation is spent on each campaign.",
    icon: "Eye",
  },
  {
    title: "Verified Impact",
    description:
      "Our partner shelters and rescuers are vetted. We publish photo updates from the field.",
    icon: "BadgeCheck",
  },
  {
    title: "Tax Deductible",
    description:
      "PawGuard is a registered 501(c)(3) nonprofit. Your donations may be tax-deductible.",
    icon: "FileCheck",
  },
  {
    title: "Community Powered",
    description:
      "Join 45,000+ donors funding life-saving care for animals across the country.",
    icon: "HeartHandshake",
  },
];

export const transparencyItems = [
  {
    title: "Funds Allocation",
    description:
      "96% of every donation goes directly to animal programs — rescue, medical, shelter, and food.",
    icon: "PieChart",
  },
  {
    title: "Audited Financials",
    description:
      "Our books are independently audited every year and published for full public review.",
    icon: "FileCheck",
  },
  {
    title: "Real-Time Reporting",
    description:
      "Campaigns update progress, fund usage, and outcomes so you always know your impact.",
    icon: "Activity",
  },
];

export const donateFAQs: FAQItem[] = [
  {
    question: "Where does my donation go?",
    answer:
      "96% of every donation funds direct animal programs including rescue missions, veterinary care, shelter support, and food. The remaining 4% covers essential operating costs. Every campaign page breaks down exactly how funds are used.",
  },
  {
    question: "Can I donate in someone else's name?",
    answer:
      "Absolutely. Simply enter the recipient's name in the donor details and add a note. You can also choose to donate anonymously if you prefer.",
  },
  {
    question: "Can I set up a recurring monthly donation?",
    answer:
      "Yes. Toggle to monthly on the donation page and your gift will be processed automatically each month. You can pause or cancel anytime by contacting our support team.",
  },
  {
    question: "Is my donation tax-deductible?",
    answer:
      "PawGuard is a registered 501(c)(3) nonprofit organization. Donations may be tax-deductible to the extent allowed by law, and you'll receive a receipt for your records.",
  },
  {
    question: "How do I know my payment is secure?",
    answer:
      "All payments are processed through PCI-DSS compliant payment providers using bank-grade encryption. We never store your card details on our servers.",
  },
];

export const donateHeroContent = {
  badge: "🐾 Give Hope, Save Lives",
  title: "Your Kindness, Their Second Chance",
  description:
    "Every donation funds rescue missions, emergency veterinary care, food, and shelter for animals in need. Join thousands of compassionate donors making a real difference.",
  primaryButton: { label: "Donate Now", href: "/donate/payment" },
  secondaryButton: { label: "Explore Campaigns", href: "/donate/campaigns" },
};

export const donateEmergencyBannerContent = {
  badge: "🚨 Emergency Appeal",
  title: "Rescue Team on the Move",
  description:
    "We're responding to a surge of abandoned animals this season. Every dollar helps us reach more animals before it's too late.",
  primaryButton: { label: "Donate to Emergency Fund", href: "/donate/payment?campaign=emergency-rescue" },
  secondaryButton: { label: "Learn More", href: "/donate/campaigns/emergency-rescue" },
};

export const donateFinalCtaContent = {
  badge: "💛 Make a Difference Today",
  title: "Ready to Change a Life?",
  description:
    "Whether it's $5 or $500, your gift provides food, medicine, shelter, and hope to an animal that has no one else.",
  primaryButton: { label: "Donate Now", href: "/donate/payment" },
  secondaryButton: { label: "Explore Campaigns", href: "/donate/campaigns" },
};

export const donateTestimonials: DonationTestimonial[] = [
  {
    id: "testimonial-1",
    quote:
      "I love that I can see exactly where my monthly donation goes. PawGuard's transparency is unmatched, and the photo updates make my whole family smile.",
    name: "Sarah Mitchell",
    role: "Monthly Donor since 2024",
    initials: "SM",
    tone: "amber",
  },
  {
    id: "testimonial-2",
    quote:
      "We funded a full surgery campaign for a rescued dog and followed every step. The updates from the clinic were incredible — he's now living his best life.",
    name: "James Okafor",
    role: "One-time Donor",
    initials: "JO",
    tone: "sky",
  },
  {
    id: "testimonial-3",
    quote:
      "Being able to donate in memory of my own dog has been so healing. Knowing another animal gets a second chance because of him means the world.",
    name: "Priya Sharma",
    role: "Memorial Donor",
    initials: "PS",
    tone: "rose",
  },
];
