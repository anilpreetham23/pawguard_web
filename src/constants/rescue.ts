import type {
  EmergencyContact,
  EmergencyGuideline,
  FAQItem,
  ImpactStat,
  PetCategory,
  RescueCondition,
  RescuePriority,
  RescueStatus,
} from "@/types";
import { siteConfig } from "@/config/site";

/** Page size used by the rescue case listing. */
export const RESCUE_PAGE_SIZE = 6;

export const rescueAnimalTypeOptions: { value: PetCategory | "all"; label: string }[] = [
  { value: "all", label: "All Animals" },
  { value: "dog", label: "Dogs" },
  { value: "cat", label: "Cats" },
  { value: "bird", label: "Birds" },
  { value: "rabbit", label: "Rabbits" },
  { value: "other", label: "Others" },
];

export const rescueAnimalTypeLabels: Record<PetCategory, string> = {
  dog: "Dog",
  cat: "Cat",
  bird: "Bird",
  rabbit: "Rabbit",
  other: "Other",
};

export const rescueConditionOptions: {
  value: RescueCondition;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    value: "injured",
    label: "Injured",
    description: "Visibly hurt or bleeding",
    icon: "HeartPulse",
  },
  {
    value: "trapped",
    label: "Trapped",
    description: "Stuck and cannot escape",
    icon: "Lock",
  },
  {
    value: "abandoned",
    label: "Abandoned",
    description: "Left behind or neglected",
    icon: "PackageX",
  },
  {
    value: "lost",
    label: "Lost",
    description: "Wandering with no owner",
    icon: "MapPin",
  },
  {
    value: "other",
    label: "Other",
    description: "Something else entirely",
    icon: "MoreHorizontal",
  },
];

export const conditionLabels: Record<RescueCondition, string> = {
  injured: "Injured",
  trapped: "Trapped",
  abandoned: "Abandoned",
  lost: "Lost",
  other: "Other",
};

export const rescuePriorityOptions: {
  value: RescuePriority;
  label: string;
  description: string;
}[] = [
  {
    value: "low",
    label: "Low",
    description: "Not urgent. Can wait a few days.",
  },
  {
    value: "medium",
    label: "Medium",
    description: "Needs attention within 24 hours.",
  },
  {
    value: "high",
    label: "High",
    description: "Requires action within hours.",
  },
  {
    value: "critical",
    label: "Critical",
    description: "Life-threatening emergency. Act now.",
  },
];

export const priorityLabels: Record<RescuePriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};

export const rescueStatusOptions: { value: RescueStatus; label: string }[] = [
  { value: "reported", label: "Reported" },
  { value: "verified", label: "Verified" },
  { value: "dispatched", label: "Dispatched" },
  { value: "located", label: "Located" },
  { value: "rescued", label: "Rescued" },
  { value: "admitted", label: "Admitted" },
  { value: "rejected", label: "Rejected" },
];

export const statusLabels: Record<RescueStatus, string> = {
  reported: "Reported",
  verified: "Verified",
  dispatched: "Dispatched",
  located: "Located",
  rescued: "Rescued",
  admitted: "Admitted",
  rejected: "Rejected",
};

export const numberOfAnimalsOptions = [
  { value: "1", label: "1 animal" },
  { value: "2", label: "2 animals" },
  { value: "3", label: "3 animals" },
  { value: "4", label: "4 animals" },
  { value: "5+", label: "5 or more" },
];

export const reportSteps = [
  "Incident Details",
  "Animal Details",
  "Location & Photos",
  "Emergency Level",
  "Reporter Details",
  "Review & Submit",
] as const;

export const emergencyContacts: EmergencyContact[] = [
  {
    label: "Emergency Rescue Line",
    number: siteConfig.contact.emergencyPhone,
    description: "Available 24/7 for urgent animal emergencies.",
  },
  {
    label: "Animal Control",
    number: siteConfig.contact.animalControlPhone,
    description: "For dangerous or stray animal situations.",
  },
  {
    label: "Veterinary Emergency",
    number: siteConfig.contact.vetEmergencyPhone,
    description: "For injured animals needing immediate care.",
  },
];

export const emergencyGuidelines: EmergencyGuideline[] = [
  {
    title: "Stay Calm",
    description:
      "Take a deep breath and observe the animal from a safe distance before taking any action.",
    icon: "Waves",
  },
  {
    title: "Don't Get Too Close",
    description:
      "Scared or injured animals may bite. Never approach an animal you cannot safely reach.",
    icon: "ShieldAlert",
  },
  {
    title: "Call for Help",
    description:
      "Reach out to our emergency line or use the report form so trained responders can assist.",
    icon: "PhoneCall",
  },
  {
    title: "Provide Details",
    description:
      "Share the exact location, animal condition, and any photos you can safely capture.",
    icon: "ClipboardList",
  },
  {
    title: "Keep Watching",
    description:
      "Monitor from a distance and note any changes in the animal's condition until help arrives.",
    icon: "Eye",
  },
  {
    title: "Never Risk Yourself",
    description:
      "Never enter traffic, water, or dangerous structures. Your safety always comes first.",
    icon: "LifeBuoy",
  },
];

export const rescueStats: ImpactStat[] = [
  { value: 15420, suffix: "+", label: "Animals Rescued" },
  { value: 980, suffix: "+", label: "Active Volunteers" },
  { value: 120, suffix: "+", label: "Partner Shelters" },
  { value: 40, suffix: " min", label: "Avg. Response Time" },
];

export const rescueFAQs: FAQItem[] = [
  {
    question: "How fast will a responder reach the animal?",
    answer:
      "For critical and high-priority cases we aim to dispatch a volunteer within 15-30 minutes. Medium and low priority cases are typically handled within a few hours to a day depending on volunteer availability in your area.",
  },
  {
    question: "What should I do while waiting for help?",
    answer:
      "Keep a safe distance, monitor the animal's condition, and do not attempt to handle an injured or aggressive animal. If the animal is near traffic, do not put yourself at risk — note the location and share it with the responder.",
  },
  {
    question: "Can I report a rescue anonymously?",
    answer:
      "Yes. While providing your contact number helps responders coordinate with you, you can report a case without sharing personal details if you prefer.",
  },
  {
    question: "Do I need photos to report an emergency?",
    answer:
      "Photos are strongly recommended because they help our team assess the situation and prepare the right equipment. You can still submit a report without photos in a true emergency.",
  },
  {
    question: "Is the rescue service really free?",
    answer:
      "Yes. PawGuard is a nonprofit community effort. Volunteers and partner shelters provide rescue services free of charge to anyone who needs help.",
  },
];

export const volunteerCtaContent = {
  badge: "🤝 Volunteer with PawGuard",
  title: "Be the Reason a Life is Saved",
  description:
    "Join hundreds of volunteers across the country. Whether you can respond to calls, drive transports, or foster animals, there's a place for you on the PawGuard team.",
  primaryButton: { label: "Become a Volunteer", href: "/volunteer" },
  secondaryButton: { label: "Report a Rescue", href: "/rescue/report" },
};

export const rescueHeroContent = {
  badge: "🚨 PawGuard Rescue Network",
  title: "Rapid Response for Animals in Need",
  description:
    "When every second counts, PawGuard connects injured, trapped, and abandoned animals with trained volunteers, shelters, and veterinary care in your area.",
  primaryButton: { label: "Report a Rescue", href: "/rescue/report" },
  secondaryButton: { label: "Explore Rescue Cases", href: "/rescue#cases" },
  emergencyLine: siteConfig.contact.emergencyPhone,
};
