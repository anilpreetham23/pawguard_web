import type {
  FaqCategory,
  SupportCard,
  SupportCategory,
  SupportTimelineStep,
} from "@/types";

export const supportCategories: SupportCategory[] = [
  {
    id: "general",
    title: "General Inquiry",
    description: "General questions about PawGuard, our mission, and our programs.",
    icon: "MessageCircle",
    tone: "cyan",
    emoji: "💬",
  },
  {
    id: "adoption",
    title: "Pet Adoption",
    description: "Help with browsing pets, applications, and preparing your home.",
    icon: "PawPrint",
    tone: "teal",
    emoji: "🐾",
  },
  {
    id: "rescue",
    title: "Rescue Support",
    description: "Report an animal in need or track the status of a rescue case.",
    icon: "Siren",
    tone: "rose",
    emoji: "🚨",
  },
  {
    id: "donation",
    title: "Donation Support",
    description: "One-time gifts, monthly giving, and fundraising questions.",
    icon: "HeartHandshake",
    tone: "amber",
    emoji: "💝",
  },
  {
    id: "volunteer",
    title: "Volunteer Support",
    description: "Opportunities, training, schedules, and onboarding help.",
    icon: "HandHeart",
    tone: "emerald",
    emoji: "🤝",
  },
  {
    id: "technical",
    title: "Technical Support",
    description: "Trouble with our website, forms, or your account.",
    icon: "Wrench",
    tone: "violet",
    emoji: "🛠️",
  },
];

export const supportCards: SupportCard[] = [
  {
    id: "general",
    title: "General Inquiry",
    description:
      "Ask us anything about PawGuard — our mission, programs, events, or how to get involved.",
    icon: "MessageCircle",
    tone: "cyan",
    emoji: "💬",
    href: "/contact",
    ctaLabel: "Contact Us",
  },
  {
    id: "adoption",
    title: "Pet Adoption Support",
    description:
      "Questions about the adoption process, meeting pets, or preparing your home for a new family member.",
    icon: "PawPrint",
    tone: "teal",
    emoji: "🐶",
    href: "/adoption",
    ctaLabel: "Browse Pets",
  },
  {
    id: "rescue",
    title: "Rescue Support",
    description:
      "Need to report an animal in distress or follow up on an existing rescue case? We're here.",
    icon: "Siren",
    tone: "rose",
    emoji: "🚨",
    href: "/rescue",
    ctaLabel: "Report Rescue",
  },
  {
    id: "donation",
    title: "Donation Support",
    description:
      "Help with donations, monthly giving, tax receipts, or launching your own fundraiser.",
    icon: "HeartHandshake",
    tone: "amber",
    emoji: "💝",
    href: "/donate",
    ctaLabel: "Make a Gift",
  },
  {
    id: "volunteer",
    title: "Volunteer Support",
    description:
      "From onboarding to training schedules, we'll get you set up and making a difference.",
    icon: "HandHeart",
    tone: "emerald",
    emoji: "🤝",
    href: "/community/volunteer",
    ctaLabel: "Join Us",
  },
  {
    id: "technical",
    title: "Technical Support",
    description:
      "Experiencing issues with our website, forms, or account? Our tech team is on it.",
    icon: "Wrench",
    tone: "violet",
    emoji: "🛠️",
    href: "/contact",
    ctaLabel: "Get Help",
  },
];

export const supportTimelineSteps: SupportTimelineStep[] = [
  {
    title: "Send Your Request",
    description:
      "Use the contact form, email us, or call our team. Include as much detail as you can.",
    duration: "0 min",
    icon: "Send",
  },
  {
    title: "Confirmation & Reference",
    description:
      "You'll instantly receive a confirmation with your unique reference number for tracking.",
    duration: "Immediately",
    icon: "ReceiptText",
  },
  {
    title: "Team Review",
    description:
      "The right department reviews your request and gathers any information needed.",
    duration: "Within 24h",
    icon: "Users",
  },
  {
    title: "Resolution & Follow-Up",
    description:
      "We respond with a solution or next steps and stay with you until it's resolved.",
    duration: "2–5 days",
    icon: "CheckCircle2",
  },
];

export const faqCategories: { id: FaqCategory; label: string }[] = [
  { id: "general", label: "General" },
  { id: "adoption", label: "Adoption" },
  { id: "rescue", label: "Rescue" },
  { id: "lost-found", label: "Lost & Found" },
  { id: "donations", label: "Donations" },
  { id: "volunteer", label: "Volunteer" },
  { id: "account", label: "Account" },
  { id: "technical", label: "Technical" },
];
