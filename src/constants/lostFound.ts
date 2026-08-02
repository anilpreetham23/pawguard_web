import type {
  FAQItem,
  HowItWorksStep,
  ImpactStat,
  LostFoundStatus,
  PetCategory,
  PetCondition,
  PetGender,
  PetSize,
  QuickAction,
  SafetyTip,
} from "@/types";

export const lostFoundAnimalTypeOptions: {
  value: PetCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All Animals" },
  { value: "dog", label: "Dogs" },
  { value: "cat", label: "Cats" },
  { value: "bird", label: "Birds" },
  { value: "rabbit", label: "Rabbits" },
  { value: "other", label: "Others" },
];

export const lostFoundAnimalTypeLabels: Record<PetCategory, string> = {
  dog: "Dog",
  cat: "Cat",
  bird: "Bird",
  rabbit: "Rabbit",
  other: "Other",
};

/** Report lifecycle statuses mirroring the backend `ReportStatus` enum. */
export const lostFoundStatusOptions: {
  value: LostFoundStatus | "all";
  label: string;
}[] = [
  { value: "all", label: "All Statuses" },
  { value: "active", label: "Active" },
  { value: "resolved", label: "Resolved" },
  { value: "expired", label: "Expired" },
];

export const statusLabels: Record<LostFoundStatus, string> = {
  active: "Active",
  resolved: "Resolved",
  expired: "Expired",
};

export const petConditionOptions: {
  value: PetCondition | "all";
  label: string;
}[] = [
  { value: "all", label: "All Conditions" },
  { value: "healthy", label: "Healthy" },
  { value: "injured", label: "Injured" },
  { value: "scared", label: "Scared" },
  { value: "unknown", label: "Unknown" },
];

export const petConditionLabels: Record<PetCondition, string> = {
  healthy: "Healthy",
  injured: "Injured",
  scared: "Scared",
  unknown: "Unknown",
};

export const genderOptions: { value: PetGender | "all"; label: string }[] = [
  { value: "all", label: "All Genders" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export const genderLabels: Record<PetGender, string> = {
  male: "Male",
  female: "Female",
};

export const sizeOptions: { value: PetSize | "all"; label: string }[] = [
  { value: "all", label: "All Sizes" },
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export const sizeLabels: Record<PetSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

export const rewardOptions = [
  { value: "", label: "No reward" },
  { value: "$100", label: "$100" },
  { value: "$250", label: "$250" },
  { value: "$500", label: "$500" },
  { value: "$1,000", label: "$1,000" },
  { value: "$1,000+", label: "$1,000+" },
];

export const PAGE_SIZE = 6;

export const reportLostSteps = [
  "Pet Details",
  "Last Seen Info",
  "Photos",
  "Review & Submit",
] as const;

export const reportFoundSteps = [
  "Animal Details",
  "Found Location",
  "Photos",
  "Review & Submit",
] as const;

export const quickActions: QuickAction[] = [
  {
    title: "Report a Lost Pet",
    description:
      "Tell us about your missing pet and we'll spread the word across our network.",
    href: "/lost-found/report-lost",
    icon: "PawPrint",
  },
  {
    title: "Report a Found Pet",
    description:
      "Found a pet? Report it to help reunite it with its worried family.",
    href: "/lost-found/report-found",
    icon: "Footprints",
  },
  {
    title: "Browse Lost Pets",
    description:
      "See missing pets near you and help them get home with a quick share.",
    href: "/lost-found/lost",
    icon: "Search",
  },
  {
    title: "Browse Found Pets",
    description:
      "Checking if your pet was found? Search recently found animals.",
    href: "/lost-found/found",
    icon: "HousePlus",
  },
];

export const safetyTips: SafetyTip[] = [
  {
    title: "Meet in Public Places",
    description:
      "When reuniting with a stranger, always arrange to meet in a busy, public location during daylight hours.",
    icon: "MapPin",
  },
  {
    title: "Ask for Proof of Ownership",
    description:
      "Request photos, vet records, or microchip details before handing over any pet to a stranger.",
    icon: "ShieldCheck",
  },
  {
    title: "Never Send Money",
    description:
      "Legitimate finders and rescuers never ask for payment or 'finders fees' to release an animal.",
    icon: "BadgeCheck",
  },
  {
    title: "Protect Your Details",
    description:
      "Keep personal information private — share only what's needed to verify ownership and coordinate the reunion.",
    icon: "Lock",
  },
  {
    title: "Trust Your Instincts",
    description:
      "If something feels off about a caller or a message, stop the conversation and involve local authorities.",
    icon: "Eye",
  },
  {
    title: "Report Suspicious Activity",
    description:
      "Scammers target emotional pet owners. Report suspicious posts or calls to our team immediately.",
    icon: "Megaphone",
  },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    title: "Report",
    description:
      "Report your lost pet or a found animal with photos, details, and the last known location.",
    icon: "ClipboardList",
  },
  {
    title: "We Spread the Word",
    description:
      "Your case is published instantly and shared across our community, shelters, and social channels.",
    icon: "Megaphone",
  },
  {
    title: "Community Searches",
    description:
      "Local volunteers, shelters, and neighbors keep an eye out and share sightings back to you.",
    icon: "Users",
  },
  {
    title: "Reunited",
    description:
      "When a match is found, we verify ownership and help you safely reunite with your pet.",
    icon: "HeartHandshake",
  },
];

export const lostFoundStats: ImpactStat[] = [
  { value: 2400, suffix: "+", label: "Pets Reunited" },
  { value: 85, suffix: "%", label: "Reunion Rate" },
  { value: 1100, suffix: "+", label: "Active Searches" },
  { value: 48, suffix: "h", label: "Avg. Time to Find" },
];

export const lostFoundFAQs: FAQItem[] = [
  {
    question: "What should I do if I lose my pet?",
    answer:
      "Act fast. Report your pet on PawGuard with a recent photo and the last seen location, then check our found pets list. Share your case widely and check with local shelters and vet clinics — many animals are found within the first 48 hours.",
  },
  {
    question: "How do I know a found pet is really mine?",
    answer:
      "We recommend asking for a photo, vet records, or checking for a microchip together at a vet clinic. Never hand over or accept a pet without strong proof of ownership to protect everyone involved.",
  },
  {
    question: "What if I found a pet I can't keep?",
    answer:
      "Report it on PawGuard so the owner can find it. Keep the animal safe in a quiet space, provide fresh water and food, and check for a microchip at a local vet or shelter. You can also reach out to partner shelters for temporary care.",
  },
  {
    question: "Is the Lost & Found service free?",
    answer:
      "Yes. Reporting a lost or found pet through PawGuard is completely free. Any reward offered is optional and agreed upon directly between the pet owner and the finder.",
  },
  {
    question: "How can I share a case to help?",
    answer:
      "Every lost and found case has share buttons for Facebook, X (Twitter), and LinkedIn, plus a copy-link option. Sharing a post to local community groups is one of the fastest ways to get a pet home.",
  },
];

export const lostFoundHeroContent = {
  badge: "🐾 PawGuard Lost & Found",
  title: "Bring Them Home",
  description:
    "Every minute counts when a pet goes missing. Report lost or found animals, search our community network, and help reunite families — together we can bring them home.",
  primaryButton: { label: "Report a Lost Pet", href: "/lost-found/report-lost" },
  secondaryButton: {
    label: "Report a Found Pet",
    href: "/lost-found/report-found",
  },
  searchPlaceholder: "Search by pet name, breed, or location...",
};

export const lostFoundCtaContent = {
  badge: "🤝 Join the Reunion Network",
  title: "A Small Share Can Change Everything",
  description:
    "Most lost pets are found because someone shared a post. Report a case, spread the word, and help our community bring another family together.",
  primaryButton: { label: "Report a Lost Pet", href: "/lost-found/report-lost" },
  secondaryButton: {
    label: "Report a Found Pet",
    href: "/lost-found/report-found",
  },
};
