import type { Metadata } from "next";
import PetListHero from "@/components/sections/lost-found/PetListHero";
import PetList from "@/components/sections/lost-found/PetList";

export const metadata: Metadata = {
  title: "Lost Pets",
  description:
    "Browse lost pet reports on PawGuard. Search by name, breed, or location and help reunite pets with their families.",
  openGraph: {
    title: "Lost Pets",
    description: "Help reunite lost pets with their families.",
  },
};

interface LostPetsPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function LostPetsPage({
  searchParams,
}: LostPetsPageProps) {
  const { q } = await searchParams;
  const initialQuery =
    q && q.trim().length > 0 ? q.trim().slice(0, 100) : "";

  return (
    <>
      <PetListHero kind="lost" />
      <PetList kind="lost" initialQuery={initialQuery} />
    </>
  );
}
