import type { Metadata } from "next";
import PetListHero from "@/components/sections/lost-found/PetListHero";
import PetList from "@/components/sections/lost-found/PetList";

export const metadata: Metadata = {
  title: "Found Pets",
  description:
    "Browse found pet reports on PawGuard. Search by name, breed, or location and reunite a pet with its owner.",
  openGraph: {
    title: "Found Pets",
    description: "Help found pets find their way back home.",
  },
};

interface FoundPetsPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function FoundPetsPage({
  searchParams,
}: FoundPetsPageProps) {
  const { q } = await searchParams;
  const initialQuery =
    q && q.trim().length > 0 ? q.trim().slice(0, 100) : "";

  return (
    <>
      <PetListHero kind="found" />
      <PetList kind="found" initialQuery={initialQuery} />
    </>
  );
}
