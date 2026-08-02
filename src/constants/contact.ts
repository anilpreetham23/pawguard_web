import type {
  ContactDepartmentOption,
  QuickContactCard,
} from "@/types";

export const contactHeroContent = {
  badge: "📞 We're Here to Help",
  title: "Get in Touch With PawGuard",
  description:
    "Questions about adoption, rescue, donations, or volunteering? Our friendly team is ready to help — reach out through the form, phone, or email below.",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ],
  primaryButton: { label: "Send a Message", href: "#contact-form" },
  secondaryButton: { label: "Visit Support", href: "/contact/support" },
};

export const contactDepartments: ContactDepartmentOption[] = [
  {
    id: "general",
    label: "General Inquiry",
    description: "Anything else on your mind",
    emoji: "💬",
  },
  {
    id: "adoption",
    label: "Pet Adoption",
    description: "Adoption process & matches",
    emoji: "🐾",
  },
  {
    id: "rescue",
    label: "Rescue Support",
    description: "Report an animal in need",
    emoji: "🚨",
  },
  {
    id: "donation",
    label: "Donations",
    description: "Giving & fundraising",
    emoji: "💝",
  },
  {
    id: "volunteer",
    label: "Volunteering",
    description: "Join our volunteer team",
    emoji: "🤝",
  },
  {
    id: "technical",
    label: "Technical Support",
    description: "Issues with our website",
    emoji: "🛠️",
  },
];

export const quickContactCards: QuickContactCard[] = [
  {
    id: "adoption",
    title: "Adoption Team",
    description:
      "Questions about adopting a pet or meeting an available animal.",
    href: "/adoption",
    icon: "PawPrint",
    tone: "teal",
    emoji: "🐶",
  },
  {
    id: "rescue",
    title: "Rescue Team",
    description: "Report an animal that needs help or follow up on a case.",
    href: "/rescue",
    icon: "Siren",
    tone: "rose",
    emoji: "🚨",
  },
  {
    id: "donation",
    title: "Donation Team",
    description: "Give a gift, set up a fundraiser, or sponsor a campaign.",
    href: "/donate",
    icon: "HeartHandshake",
    tone: "amber",
    emoji: "💝",
  },
  {
    id: "support",
    title: "Support Center",
    description: "Browse help articles and answers to common questions.",
    href: "/contact/support",
    icon: "LifeBuoy",
    tone: "cyan",
    emoji: "🛟",
  },
];

export const contactCtaContent = {
  badge: "💙 Need Something Else?",
  title: "We're Always Happy to Help",
  description:
    "Can't find what you're looking for? Explore our support center or browse the FAQ for instant answers.",
  primaryButton: { label: "Visit Support Center", href: "/contact/support" },
  secondaryButton: { label: "Browse the FAQ", href: "/contact/faq" },
};

export const supportCtaContent = {
  badge: "📩 Still Stuck?",
  title: "Reach a Real Human",
  description:
    "Our support team responds within 24 hours. Or explore the FAQ for instant answers to common questions.",
  primaryButton: { label: "Contact Us", href: "/contact" },
  secondaryButton: { label: "Browse the FAQ", href: "/contact/faq" },
};

export const faqCtaContent = {
  badge: "📮 Didn't Find Your Answer?",
  title: "We're One Message Away",
  description:
    "Can't find what you're looking for? Send us a message and our team will personally help you out.",
  primaryButton: { label: "Contact Us", href: "/contact" },
  secondaryButton: { label: "Visit Support", href: "/contact/support" },
};

export const supportHeroContent = {
  badge: "🛟 PawGuard Support",
  title: "How Can We Help You?",
  description:
    "Find answers, explore self-help resources, or get in touch with the right team. We're here to make things easy.",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "Support", href: "/contact/support" },
  ],
};

export const faqHeroContent = {
  badge: "❓ Frequently Asked Questions",
  title: "Answers, Right at Your Fingertips",
  description:
    "Browse by topic or search for the answer you need. Can't find it? Reach out and we'll help you directly.",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/contact/faq" },
  ],
};
