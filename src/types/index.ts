export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumnData {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  label: string;
  value: string;
}

export interface CtaContent {
  heading: string;
  description: string;
  primaryButton: { label: string; href: string };
  secondaryButton: { label: string; href: string };
}

export interface NewsletterContent {
  heading: string;
  description: string;
  placeholder: string;
  buttonLabel: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  description: string;
  breadcrumb: { label: string; href: string }[];
  cta: { label: string; href: string };
}

export interface StoryContent {
  title: string;
  paragraphs: string[];
  imageAlt: string;
}

export interface MissionVisionContent {
  mission: { title: string; description: string };
  vision: { title: string; description: string };
}

export interface ImpactStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  socials: { label: string; href: string }[];
}

export interface Partner {
  name: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AboutCTA {
  badge: string;
  title: string;
  description: string;
  primaryButton: { label: string; href: string };
  secondaryButton: { label: string; href: string };
}

export type PetCategory = "dog" | "cat" | "bird" | "rabbit" | "other";
export type PetAgeGroup = "puppy" | "adult" | "senior";
export type PetGender = "male" | "female";
export type PetSize = "small" | "medium" | "large";
export type VaccinationStatus = "up-to-date" | "partial" | "not-vaccinated";
export type HealthStatus = "healthy" | "special-needs" | "recovering";
export type AdoptionBadge = "available" | "adopted" | "recent";

export interface Shelter {
  name: string;
  phone: string;
  email: string;
  address: string;
  verified: boolean;
}

export interface Pet {
  id: string;
  name: string;
  category: PetCategory;
  breed: string;
  ageGroup: PetAgeGroup;
  age: string;
  gender: PetGender;
  size: PetSize;
  weight: string;
  color: string;
  location: string;
  vaccinationStatus: VaccinationStatus;
  healthStatus: HealthStatus;
  adoptionBadge: AdoptionBadge;
  description: string;
  personalityTraits: string[];
  specialNeeds: string[];
  medicalHistory: string;
  shelter: Shelter;
  tone: string;
  emoji: string;
  photosCount?: number;
  /** Days since the profile was added (display helper for "x days ago"). */
  addedDaysAgo?: number;
}

export type SortOption = "recent" | "name-asc" | "name-desc";
export type PetView = "grid" | "list";

/** Listing filters mapped 1:1 to the backend `GET /dogs` query params. */
export interface PetFilters {
  search: string;
  breed: string;
  gender: PetGender | "all";
  temperament: string;
  availability: AdoptionBadge | "all";
}

/** Form data mapped to the backend `AdoptionApplicationCreate` schema. */
export interface AdoptionApplicationData {
  residentialStatus: string;
  householdMembersCount: string;
  hasYardFence: string;
  hasLandlordApproval: string;
  petCareExperience: string;
  existingPetsMedicalDetails: string;
  agree: boolean;
}

export type RescueCondition =
  | "injured"
  | "trapped"
  | "abandoned"
  | "lost"
  | "other";

export type RescuePriority = "low" | "medium" | "high" | "critical";

export type RescueStatus =
  | "reported"
  | "verified"
  | "dispatched"
  | "located"
  | "rescued"
  | "admitted"
  | "rejected";

export interface RescueTimelineEvent {
  title: string;
  description: string;
  date: string;
}

export interface RescueCaseUpdate {
  title: string;
  description: string;
  date: string;
  author: string;
}

export interface RescueVolunteer {
  id: string;
  name: string;
  role: string;
  phone: string;
  location: string;
  rescuesCompleted: number;
  joinedDate: string;
  tone: string;
  emoji: string;
}

export interface RescueCenter {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  distance: string;
  services: string[];
  verified: boolean;
}

export interface RescueCaseLocation {
  area: string;
  address: string;
  landmark?: string;
  coordinates: string;
}

export interface RescueCaseReporter {
  name: string;
  contactNumber: string;
}

export interface RescueCase {
  id: string;
  caseNumber: string;
  title: string;
  animalType: PetCategory;
  breed: string;
  condition: RescueCondition;
  numberOfAnimals: number;
  priority: RescuePriority;
  status: RescueStatus;
  description: string;
  location: RescueCaseLocation;
  reporter: RescueCaseReporter;
  reportedAt: string;
  reportedDaysAgo: number;
  timeline: RescueTimelineEvent[];
  updates: RescueCaseUpdate[];
  assignedVolunteer: RescueVolunteer | null;
  assignedShelter: Shelter | null;
  tone: string;
  emoji: string;
  photosCount: number;
}

export interface RescueReportData {
  condition: RescueCondition | "";
  animalType: PetCategory | "";
  breed: string;
  numberOfAnimals: string;
  location: string;
  landmark: string;
  description: string;
  emergencyPriority: RescuePriority | "";
  additionalNotes: string;
  reporterName: string;
  contactNumber: string;
  agree: boolean;
  photosCount?: number;
}

export interface EmergencyGuideline {
  title: string;
  description: string;
  icon: string;
}

export interface SuccessStory {
  id: string;
  animalName: string;
  animalType: PetCategory;
  location: string;
  rescuedDate: string;
  title: string;
  excerpt: string;
  tone: string;
  emoji: string;
  volunteerNames: string[];
}

export interface EmergencyContact {
  label: string;
  number: string;
  description: string;
}

export type PetCondition = "healthy" | "injured" | "scared" | "unknown";

export type LostFoundKind = "lost" | "found";

/**
 * Lifecycle state of a lost/found report. Mirrors the backend `ReportStatus`
 * enum (`active` | `resolved` | `expired`).
 */
export type LostFoundStatus = "active" | "resolved" | "expired";

export interface LostFoundTimelineEvent {
  title: string;
  description: string;
  date: string;
}

export interface LostFoundCase {
  id: string;
  caseNumber: string;
  kind: LostFoundKind;
  petName: string;
  animalType: PetCategory;
  breed: string;
  age: string;
  gender: PetGender | "unknown";
  color: string;
  size: PetSize;
  distinctiveMarks: string;
  condition: PetCondition;
  date: string;
  time: string;
  location: string;
  reward: string;
  description: string;
  status: LostFoundStatus;
  reporterName: string;
  contactNumber: string;
  email: string;
  reportedAt: string;
  reportedDaysAgo: number;
  timeline: LostFoundTimelineEvent[];
  tone: string;
  emoji: string;
  photosCount: number;
  /** Backend photo URL (rendered when present, falls back to the placeholder). */
  photoUrl?: string | null;
}

export interface LostPetReportData {
  ownerName: string;
  contactNumber: string;
  email: string;
  petName: string;
  animalType: PetCategory | "";
  breed: string;
  age: string;
  gender: PetGender | "";
  color: string;
  size: PetSize | "";
  distinctiveMarks: string;
  lastSeenDate: string;
  lastSeenTime: string;
  location: string;
  reward: string;
  description: string;
  agree: boolean;
  photosCount?: number;
}

export interface FoundPetReportData {
  finderName: string;
  contactNumber: string;
  email: string;
  animalType: PetCategory | "";
  breed: string;
  age: string;
  color: string;
  size: PetSize | "";
  condition: PetCondition | "";
  foundDate: string;
  foundTime: string;
  location: string;
  notes: string;
  agree: boolean;
  photosCount?: number;
}

export interface QuickAction {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface SafetyTip {
  title: string;
  description: string;
  icon: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
  icon: string;
}

export type DonationFrequency = "once" | "monthly";

export type DonationCampaignStatus = "active" | "urgent" | "completed";

export type CampaignCategory =
  | "emergency"
  | "medical"
  | "shelter"
  | "food"
  | "education"
  | "other";

export interface FundUsageItem {
  title: string;
  description: string;
  amount: number;
  percentage: number;
  date: string;
}

export interface CampaignUpdate {
  title: string;
  description: string;
  date: string;
}

export interface RecentDonor {
  id: string;
  name: string;
  amount: number;
  date: string;
  message?: string;
  anonymous: boolean;
  frequency: DonationFrequency;
}

export interface DonationCampaign {
  id: string;
  title: string;
  category: CampaignCategory;
  shortDescription: string;
  story: string[];
  goal: number;
  raised: number;
  supportersCount: number;
  remainingDays: number;
  status: DonationCampaignStatus;
  featured: boolean;
  location: string;
  organization: string;
  organizationDescription: string;
  imageTone: string;
  imageEmoji: string;
  photosCount: number;
  presetAmounts: number[];
  fundUsage: FundUsageItem[];
  updates: CampaignUpdate[];
  recentDonors: RecentDonor[];
  publishedAt: string;
}

export interface PartnerNGO {
  id: string;
  name: string;
  description: string;
  location: string;
  website: string;
  initials: string;
  tone: string;
  emoji: string;
}

export interface DonationCategory {
  id: CampaignCategory;
  title: string;
  description: string;
  icon: string;
  tone: string;
  emoji: string;
}

export interface DonationTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  tone: string;
}

export interface DonationCheckoutData {
  amount: string;
  frequency: DonationFrequency;
  donorName: string;
  email: string;
  phone: string;
  anonymous: boolean;
  notes: string;
  agree: boolean;
}

// ---- Community Module ----

export type BlogCategory =
  | "rescue-stories"
  | "pet-care"
  | "adoption"
  | "volunteering"
  | "animal-welfare"
  | "community-news";

export interface BlogAuthor {
  name: string;
  role: string;
  initials: string;
  tone: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogGalleryImage {
  tone: string;
  emoji: string;
  caption: string;
}

export interface BlogQuote {
  text: string;
  attribution: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  shortDescription: string;
  author: BlogAuthor;
  publishedAt: string;
  readTimeMinutes: number;
  featured: boolean;
  coverTone: string;
  coverEmoji: string;
  tags: string[];
  sections: BlogSection[];
  quote: BlogQuote | null;
  gallery: BlogGalleryImage[];
  commentsCount: number;
}

export type CommunityEventStatus = "upcoming" | "past";

export type CommunityEventType =
  | "adoption-drive"
  | "training-workshop"
  | "awareness"
  | "fundraiser"
  | "community-cleanup"
  | "education";

export interface CommunityEventOrganizer {
  name: string;
  role: string;
  initials: string;
  tone: string;
}

export interface CommunityEventSpeaker {
  name: string;
  role: string;
  initials: string;
  tone: string;
}

export interface CommunityEventAgendaItem {
  time: string;
  title: string;
  description: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  type: CommunityEventType;
  shortDescription: string;
  description: string;
  date: string;
  endDate?: string;
  time: string;
  address: string;
  location: string;
  organizer: CommunityEventOrganizer;
  speakers: CommunityEventSpeaker[];
  availableSeats: number;
  totalSeats: number;
  isFree: boolean;
  status: CommunityEventStatus;
  imageTone: string;
  imageEmoji: string;
  photosCount: number;
  featured: boolean;
  agenda: CommunityEventAgendaItem[];
  requirements: string[];
}

export interface VolunteerOpportunity {
  id: string;
  title: string;
  description: string;
  commitment: string;
  skills: string[];
  locations: string[];
  openings: number;
  icon: string;
  tone: string;
  emoji: string;
}

export interface VolunteerTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  tone: string;
}

export interface VolunteerBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface VolunteerRequirement {
  title: string;
  description: string;
  icon: string;
}

export interface VolunteerTrainingItem {
  title: string;
  description: string;
  duration: string;
  icon: string;
}

export interface AwarenessCampaign {
  id: string;
  title: string;
  description: string;
  goal: string;
  progress: number;
  participants: number;
  icon: string;
  tone: string;
  emoji: string;
  ctaLabel: string;
}

export interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  skills: string[];
  availabilityDays: string[];
  availabilityStartTime: string;
  availabilityEndTime: string;
  hoursPerWeek: string;
  interests: string[];
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  experience: string;
  motivation: string;
  ageConfirmed: boolean;
  agree: boolean;
}

// ---- Contact & Support Module ----

export type ContactDepartment =
  | "general"
  | "adoption"
  | "rescue"
  | "donation"
  | "volunteer"
  | "technical";

export interface ContactDepartmentOption {
  id: ContactDepartment;
  label: string;
  description: string;
  emoji: string;
}

export interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  href?: string;
  icon: string;
  tone: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  department: ContactDepartment | "";
  message: string;
  consent: boolean;
  attachments: string[];
}

export interface QuickContactCard {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  tone: string;
  emoji: string;
}

export interface SupportCategory {
  id: ContactDepartment;
  title: string;
  description: string;
  icon: string;
  tone: string;
  emoji: string;
}

export interface SupportCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  tone: string;
  emoji: string;
  href: string;
  ctaLabel: string;
}

export interface SupportArticle {
  id: string;
  title: string;
  summary: string;
  category: ContactDepartment;
  views: number;
}

export interface SupportTimelineStep {
  title: string;
  description: string;
  duration: string;
  icon: string;
}

export type FaqCategory =
  | "general"
  | "adoption"
  | "rescue"
  | "lost-found"
  | "donations"
  | "volunteer"
  | "account"
  | "technical";

export interface FaqEntry extends FAQItem {
  id: string;
  category: FaqCategory;
  popular?: boolean;
}
