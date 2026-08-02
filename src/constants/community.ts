import type {
  AwarenessCampaign,
  BlogCategory,
  CommunityEventType,
  FAQItem,
  ImpactStat,
  VolunteerBenefit,
  VolunteerRequirement,
  VolunteerTestimonial,
  VolunteerTrainingItem,
} from "@/types";

export const PAGE_SIZE_BLOGS = 6;
export const PAGE_SIZE_EVENTS = 6;

export const blogCategoryOptions: {
  value: BlogCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All Topics" },
  { value: "rescue-stories", label: "Rescue Stories" },
  { value: "pet-care", label: "Pet Care" },
  { value: "adoption", label: "Adoption" },
  { value: "volunteering", label: "Volunteering" },
  { value: "animal-welfare", label: "Animal Welfare" },
  { value: "community-news", label: "Community News" },
];

export const blogCategoryLabels: Record<BlogCategory, string> = {
  "rescue-stories": "Rescue Stories",
  "pet-care": "Pet Care",
  adoption: "Adoption",
  volunteering: "Volunteering",
  "animal-welfare": "Animal Welfare",
  "community-news": "Community News",
};

export const eventTypeOptions: {
  value: CommunityEventType | "all";
  label: string;
}[] = [
  { value: "all", label: "All Events" },
  { value: "adoption-drive", label: "Adoption Drives" },
  { value: "training-workshop", label: "Training Workshops" },
  { value: "awareness", label: "Awareness" },
  { value: "fundraiser", label: "Fundraisers" },
  { value: "community-cleanup", label: "Community Cleanups" },
  { value: "education", label: "Education" },
];

export const eventTypeLabels: Record<CommunityEventType, string> = {
  "adoption-drive": "Adoption Drive",
  "training-workshop": "Training Workshop",
  awareness: "Awareness",
  fundraiser: "Fundraiser",
  "community-cleanup": "Community Cleanup",
  education: "Education",
};

export const communityStats: ImpactStat[] = [
  { value: 12500, suffix: "+", label: "Active Members" },
  { value: 3800, suffix: "+", label: "Volunteers Trained" },
  { value: 1200, suffix: "+", label: "Events Hosted" },
  { value: 46000, suffix: "+", label: "Animals Impacted" },
];

export const communityHeroContent = {
  badge: "🐾 Join the Movement",
  title: "Together, We're Their Voice",
  description:
    "Become part of a community of animal lovers who volunteer, learn, and take action. Read stories, join events, and make a difference for animals in need.",
  primaryButton: { label: "Become a Volunteer", href: "/community/volunteer" },
  secondaryButton: { label: "Explore Events", href: "/community/events" },
};

export const communityIntroContent = {
  badge: "Our Community",
  title: "A Community Built on Compassion",
  paragraphs: [
    "PawGuard is more than an organization — it's a growing family of volunteers, adopters, fosterers, and advocates who share one belief: every animal deserves a safe, loving life.",
    "From weekend adoption drives to training workshops and neighborhood feeding programs, our community turns compassion into action every single day.",
  ],
  bullets: [
    "Hands-on volunteer opportunities",
    "Educational workshops and training",
    "Events that bring people together",
    "Stories that inspire change",
  ],
};

export const communityFinalCtaContent = {
  badge: "💜 Make a Difference Today",
  title: "Your Community Needs You",
  description:
    "Whether you volunteer an hour a week or share a story that inspires someone else, you belong here. Start your journey today.",
  primaryButton: { label: "Become a Volunteer", href: "/community/volunteer" },
  secondaryButton: { label: "Read Our Blog", href: "/community/blogs" },
};

export const volunteerSteps = [
  "Personal Info",
  "Skills",
  "Availability",
  "Interests",
  "Emergency Contact",
  "Experience",
  "Review",
];

export const volunteerSkillsOptions = [
  "Animal Handling",
  "Dog Walking",
  "Fostering",
  "Administration",
  "Social Media",
  "Photography",
  "Driving & Transport",
  "Fundraising",
  "First Aid",
  "Event Support",
  "Community Outreach",
  "Tech & Design",
];

export const volunteerAvailabilityOptions = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const volunteerHoursOptions = [
  "1–3 hours / week",
  "4–6 hours / week",
  "7–10 hours / week",
  "10+ hours / week",
  "Weekend only",
];

export const volunteerInterestsOptions = [
  "Shelter Support",
  "Rescue Operations",
  "Adoption Events",
  "Community Education",
  "Foster Program",
  "Fundraising & Marketing",
  "Transport Network",
  "Administration",
];

export const volunteerBenefits: VolunteerBenefit[] = [
  {
    title: "Make a Real Difference",
    description:
      "Every hour you give translates directly into better lives for shelter animals and stronger communities.",
    icon: "Heart",
  },
  {
    title: "Learn New Skills",
    description:
      "Gain hands-on experience in animal care, rescue operations, event management, and community outreach.",
    icon: "GraduationCap",
  },
  {
    title: "Join a Supportive Team",
    description:
      "Connect with hundreds of passionate volunteers, mentors, and animal welfare professionals.",
    icon: "Users",
  },
  {
    title: "Flexible Commitment",
    description:
      "Volunteer on your own schedule — from weekend events to a few hours a month, every bit helps.",
    icon: "Clock",
  },
];

export const volunteerRequirements: VolunteerRequirement[] = [
  {
    title: "Age 16+",
    description:
      "Volunteers must be at least 16 years old. Volunteers under 18 require a parent or guardian's consent.",
    icon: "CalendarDays",
  },
  {
    title: "Commitment",
    description:
      "A minimum commitment of 4 hours per month, so we can train you well and plan ahead together.",
    icon: "ShieldCheck",
  },
  {
    title: "Reliability",
    description:
      "Show up on time for scheduled shifts and communicate early if you need to cancel.",
    icon: "BadgeCheck",
  },
  {
    title: "Teamwork",
    description:
      "A positive, respectful attitude toward animals, fellow volunteers, and the community.",
    icon: "HeartHandshake",
  },
];

export const volunteerTrainingItems: VolunteerTrainingItem[] = [
  {
    title: "Onboarding Orientation",
    description:
      "An intro to PawGuard, our mission, code of conduct, and the basics of animal welfare.",
    duration: "2 hours",
    icon: "BookOpen",
  },
  {
    title: "Animal Handling Basics",
    description:
      "Learn safe, gentle handling of dogs, cats, and small animals — perfect for first-timers.",
    duration: "3 hours",
    icon: "PawPrint",
  },
  {
    title: "Role-Specific Training",
    description:
      "Specialized training for your chosen area: shelter care, adoption events, transport, or outreach.",
    duration: "Half day",
    icon: "Briefcase",
  },
  {
    title: "Shadowing Sessions",
    description:
      "Work alongside experienced volunteers until you feel fully confident in your role.",
    duration: "2 sessions",
    icon: "UsersRound",
  },
];

export const volunteerFAQs: FAQItem[] = [
  {
    question: "Do I need experience with animals to volunteer?",
    answer:
      "Not at all. Many of our best volunteers started with zero experience. We provide full training, and we'll match you with a role that suits your comfort level.",
  },
  {
    question: "What is the minimum time commitment?",
    answer:
      "We ask for a minimum of 4 hours per month. Many roles are flexible, and you can volunteer on weekends or evenings depending on your schedule.",
  },
  {
    question: "Can I volunteer with a friend or as a group?",
    answer:
      "Absolutely. Group volunteering is a great way to give back. School groups, families, and workplace teams are all welcome at our events and shelter programs.",
  },
  {
    question: "What training will I receive?",
    answer:
      "Every volunteer completes a short onboarding orientation, animal handling basics, role-specific training, and shadowing sessions before starting independently.",
  },
  {
    question: "Is there a minimum age to volunteer?",
    answer:
      "Volunteers must be at least 16 years old. Those under 18 need written consent from a parent or guardian, and some roles have additional age requirements.",
  },
];

export const awarenessCampaigns: AwarenessCampaign[] = [
  {
    id: "spay-neuter",
    title: "Spay & Neuter Awareness",
    description:
      "Spreading the word about the impact of spay and neuter programs on reducing pet homelessness.",
    goal: "10,000 pledges",
    progress: 72,
    participants: 7200,
    icon: "HeartPulse",
    tone: "rose",
    emoji: "🩺",
    ctaLabel: "Take the Pledge",
  },
  {
    id: "adopt-dont-shop",
    title: "Adopt, Don't Shop",
    description:
      "Changing perceptions around rescue pets and encouraging adoption as the first choice.",
    goal: "5,000 adopters",
    progress: 58,
    participants: 2900,
    icon: "PawPrint",
    tone: "sky",
    emoji: "🐶",
    ctaLabel: "Learn More",
  },
  {
    id: "microchip-everyone",
    title: "Microchip Everyone",
    description:
      "A push to make microchipping the standard for every pet so lost animals find their way home.",
    goal: "8,000 pets chipped",
    progress: 45,
    participants: 3600,
    icon: "MapPin",
    tone: "amber",
    emoji: "📍",
    ctaLabel: "Join the Push",
  },
];

export const communityTestimonials: VolunteerTestimonial[] = [
  {
    id: "vol-testimonial-1",
    quote:
      "I started volunteering one weekend a month at adoption events. Two years later, I've helped over 40 animals find their homes. It's the most rewarding thing I've ever done.",
    name: "Amelia Rhodes",
    role: "Adoption Event Volunteer",
    initials: "AR",
    tone: "amber",
  },
  {
    id: "vol-testimonial-2",
    quote:
      "The training PawGuard provided made me confident handling dogs of every size. I now lead our weekly shelter walks and I've made lifelong friends along the way.",
    name: "Marcus Bennett",
    role: "Shelter Volunteer",
    initials: "MB",
    tone: "sky",
  },
  {
    id: "vol-testimonial-3",
    quote:
      "As a student, volunteering taught me more about animal welfare than any textbook. The community is warm, organized, and genuinely making a difference.",
    name: "Sofia Nguyen",
    role: "Community Outreach Volunteer",
    initials: "SN",
    tone: "rose",
  },
];

export const communityFaqPreview: FAQItem[] = [
  {
    question: "How do I get involved with the community?",
    answer:
      "Start by exploring our events, reading our blog, and signing up as a volunteer. It's completely free to join, and there's a role for everyone.",
  },
  {
    question: "Are community events free to attend?",
    answer:
      "Most of our events are completely free, including adoption drives, cleanups, and education sessions. Select fundraisers may have a ticket, but all proceeds go directly to our programs.",
  },
  {
    question: "Can I suggest an event or a blog topic?",
    answer:
      "Yes! Our community is shaped by its members. Reach out through the contact page and our team will get back to you with ideas on how to make it happen.",
  },
  {
    question: "How can I support from far away?",
    answer:
      "Not every role needs boots on the ground. You can contribute through our remote volunteering, share our content, or fundraise for us from anywhere.",
  },
];

export const communityPartnersNote =
  "Community partners";
