import type {
  PetCategory,
  PetAgeGroup,
  PetGender,
  PetSize,
  AdoptionBadge,
  SortOption,
} from "@/types";

export const PAGE_SIZE = 6;

export const genderOptions: { value: PetGender | "all"; label: string }[] = [
  { value: "all", label: "All Genders" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export const availabilityOptions: { value: AdoptionBadge | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "adopted", label: "Adopted" },
  { value: "recent", label: "Recently Added" },
];

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "recent", label: "Recently Added" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
];

export const applicationSteps = [
  "Home & Household",
  "Pet Experience",
  "Review & Submit",
] as const;

export const residentialStatusOptions = ["Owned", "Rented", "Living with family", "Other"];
export const householdOptions = ["1", "2", "3", "4+"];
export const yesNoOptions = ["Yes", "No"];
export const experienceLevelOptions = ["None", "Basic", "Intermediate", "Expert"];
export const petTypeOptions = ["Dogs", "Cats", "Birds", "Rabbits", "Others"];

export const genderLabels: Record<PetGender, string> = {
  male: "Male",
  female: "Female",
};

export const sizeLabels: Record<PetSize, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

export const ageGroupLabels: Record<PetAgeGroup, string> = {
  puppy: "Puppy / Kitten",
  adult: "Adult",
  senior: "Senior",
};

export const categoryLabels: Record<PetCategory, string> = {
  dog: "Dog",
  cat: "Cat",
  bird: "Bird",
  rabbit: "Rabbit",
  other: "Other",
};

export const vaccinationLabels: Record<string, string> = {
  "up-to-date": "Vaccinated",
  partial: "Partially Vaccinated",
  "not-vaccinated": "Not Vaccinated",
};

export const healthStatusLabels: Record<string, string> = {
  healthy: "Healthy",
  "special-needs": "Special Needs",
  recovering: "Recovering",
};

export const adoptionBadgeLabels: Record<string, string> = {
  available: "Available",
  adopted: "Adopted",
  recent: "New",
};
