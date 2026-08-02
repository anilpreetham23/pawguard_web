import type {
  HeroContent,
  StoryContent,
  MissionVisionContent,
  ImpactStat,
  CoreValue,
  TeamMember,
  Partner,
  WhyChooseItem,
  FAQItem,
  AboutCTA,
} from "@/types";

export const heroContent: HeroContent = {
  badge: "🐾 About PawGuard",
  title: "Dedicated to Saving Lives, One Paw at a Time",
  description:
    "PawGuard is more than just a platform — we are a community of passionate animal lovers, dedicated rescuers, and caring adopters working together to give every animal a safe, loving home.",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ],
  cta: { label: "Adopt Today", href: "/adopt" },
};

export const storyContent: StoryContent = {
  title: "Our Story",
  paragraphs: [
    "PawGuard was born from a simple yet powerful idea: every animal deserves a chance at a happy life. Founded by a group of passionate veterinarians, animal rescuers, and tech enthusiasts, we saw an urgent need for a centralized platform that connects rescued animals with loving families.",
    "Every year, millions of animals enter shelters, and far too many never find their forever homes. PawGuard bridges this gap by providing a user-friendly platform where shelters can list animals, adopters can find their perfect match, and the community can come together to support rescue efforts.",
    "What started as a small local initiative has grown into a thriving community of thousands of volunteers, partner shelters, and adopters across the country. Our journey is fueled by the belief that compassion and technology can create a world where no pet is left behind.",
  ],
  imageAlt: "Happy rescued pets at PawGuard",
};

export const missionVisionContent: MissionVisionContent = {
  mission: {
    title: "Our Mission",
    description:
      "To rescue, rehabilitate, and rehome abandoned and neglected animals by leveraging technology, community support, and compassionate care. We strive to make the adoption process accessible, transparent, and joyful for every family.",
  },
  vision: {
    title: "Our Vision",
    description:
      "A world where every animal is treated with dignity and love, where no pet is abandoned, and where every shelter animal finds a warm, caring forever home. We envision a future where animal welfare is a shared community responsibility.",
  },
};

export const impactStats: ImpactStat[] = [
  { value: 15420, suffix: "+", label: "Pets Rescued" },
  { value: 12380, suffix: "+", label: "Successful Adoptions" },
  { value: 3200, suffix: "+", label: "Registered Volunteers" },
  { value: 580, suffix: "+", label: "Partner Shelters" },
];

export const coreValues: CoreValue[] = [
  {
    title: "Compassion",
    description:
      "We treat every animal with the love, respect, and care they deserve, recognizing the unique value of each life.",
    icon: "Heart",
  },
  {
    title: "Transparency",
    description:
      "We maintain open, honest communication with our community, ensuring trust in every adoption and rescue operation.",
    icon: "ShieldCheck",
  },
  {
    title: "Trust",
    description:
      "Building lasting relationships through reliable services, verified shelters, and accountable practices.",
    icon: "Handshake",
  },
  {
    title: "Community",
    description:
      "We believe in the power of people coming together to create meaningful change for animals in need.",
    icon: "Users",
  },
  {
    title: "Animal Welfare",
    description:
      "The well-being of every animal is at the core of everything we do, from rescue to rehoming.",
    icon: "PawPrint",
  },
  {
    title: "Innovation",
    description:
      "We leverage modern technology to streamline adoptions, improve rescue coordination, and expand our impact.",
    icon: "Lightbulb",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Founder & CEO",
    bio: "Veterinarian with 15+ years of experience in animal rescue and welfare advocacy.",
    initials: "SM",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    name: "James Rodriguez",
    role: "Head of Operations",
    bio: "Former shelter manager dedicated to streamlining rescue and adoption processes.",
    initials: "JR",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    name: "Emily Chen",
    role: "Technology Lead",
    bio: "Full-stack engineer passionate about building tools that make a difference for animals.",
    initials: "EC",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    name: "Michael Okafor",
    role: "Community Manager",
    bio: "Connects volunteers, fosters, and adopters to build a stronger animal welfare network.",
    initials: "MO",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    name: "Priya Sharma",
    role: "Animal Behaviorist",
    bio: "Specializes in rehabilitation and behavioral assessments for rescued animals.",
    initials: "PS",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    name: "David Kim",
    role: "Partnership Director",
    bio: "Builds relationships with shelters, NGOs, and veterinary partners nationwide.",
    initials: "DK",
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

export const partners: Partner[] = [
  { name: "Paws & Claws Rescue" },
  { name: "Happy Tails Shelter" },
  { name: "VetCare Alliance" },
  { name: "Animal Hope Foundation" },
  { name: "Second Chance Sanctuary" },
  { name: "PetAid Veterinary" },
  { name: "Furry Friends Network" },
  { name: "Safe Paws Initiative" },
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    title: "Trusted Platform",
    description:
      "Every shelter and rescue organization on our platform is thoroughly verified to ensure legitimacy and high standards of care.",
    icon: "ShieldCheck",
  },
  {
    title: "Verified Shelters",
    description:
      "We partner only with accredited shelters and rescue groups that meet our strict welfare and transparency criteria.",
    icon: "Building2",
  },
  {
    title: "Fast Adoption Process",
    description:
      "Our streamlined digital application process reduces adoption wait times while ensuring each pet finds the right home.",
    icon: "Zap",
  },
  {
    title: "Community Support",
    description:
      "Join a thriving community of pet lovers, volunteers, and adopters who share tips, stories, and encouragement.",
    icon: "Users",
  },
  {
    title: "Safe Reporting",
    description:
      "Report lost pets, injured animals, or suspected abuse quickly and securely through our dedicated response system.",
    icon: "PhoneCall",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "How does the adoption process work?",
    answer:
      "Browse available pets, submit an adoption application, and connect with the shelter. Our team reviews applications to ensure the best match, and once approved, you can meet your new companion and complete the adoption.",
  },
  {
    question: "What are the adoption fees?",
    answer:
      "Adoption fees vary by shelter and typically cover vaccinations, spaying/neutering, microchipping, and initial veterinary care. Fees range from $50 to $350 depending on the animal and location.",
  },
  {
    question: "How can I report a lost or found pet?",
    answer:
      "Use our Lost & Found feature to submit a detailed report with photos, location, and contact information. Our system automatically alerts nearby shelters and community members to increase the chances of reunion.",
  },
  {
    question: "How do I become a volunteer?",
    answer:
      "Visit our Volunteer page, fill out the registration form, and attend a brief orientation session. Volunteers can help with fostering, shelter assistance, event coordination, transportation, and community outreach.",
  },
  {
    question: "Can I donate to support PawGuard?",
    answer:
      "Yes! Your donations directly support rescue operations, veterinary care, shelter supplies, and community programs. You can make a one-time or recurring donation through our secure payment portal.",
  },
  {
    question: "How are shelters verified?",
    answer:
      "Each shelter undergoes a thorough verification process including license validation, facility inspections, background checks, and adherence to our animal welfare standards before being listed on our platform.",
  },
  {
    question: "What if the adoption doesn't work out?",
    answer:
      "We offer post-adoption support and counseling. If an adoption needs to be reversed for any reason, we require the animal to be returned to the original shelter — never abandoned or rehomed without our involvement.",
  },
  {
    question: "How can I partner my shelter with PawGuard?",
    answer:
      "Reach out through our Contact page or Partnership form. Our team will guide you through the verification process and help you start listing animals for adoption on our platform.",
  },
];

export const aboutCTA: AboutCTA = {
  badge: "🐾 Join the Movement",
  title: "Together We Can Save More Lives",
  description:
    "Whether you're looking to adopt, volunteer, donate, or spread the word, your support makes a life-saving difference. Be part of the PawGuard community today.",
  primaryButton: { label: "Adopt Now", href: "/adopt" },
  secondaryButton: { label: "Become Volunteer", href: "/volunteer" },
};
