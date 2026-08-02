import PetCard from "@/components/sections/adopt/PetCard";
import type { Pet, PetView } from "@/types";

interface PetGridProps {
  pets: Pet[];
  view: PetView;
}

export default function PetGrid({ pets, view }: PetGridProps) {
  if (view === "list") {
    return (
      <div className="flex flex-col gap-5">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} view="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {pets.map((pet) => (
        <PetCard key={pet.id} pet={pet} />
      ))}
    </div>
  );
}
