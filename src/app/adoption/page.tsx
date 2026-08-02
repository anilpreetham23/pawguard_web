import type { Metadata } from "next";
import PetHero from "@/components/sections/adopt/PetHero";
import PetListing from "@/components/sections/adopt/PetListing";

export const metadata: Metadata = {
  title: "Adopt a Pet",
  description:
    "Browse verified shelters and rescue organizations to find your perfect furry, feathered, or fluffy companion. Search by breed, age, size, and location.",
  openGraph: {
    title: "Adopt a Pet",
    description:
      "Find your perfect companion from verified shelters and rescue organizations.",
  },
};

export default function AdoptionPage() {
  return (
    <>
      <PetHero />
      <PetListing />
    </>
  );
}
