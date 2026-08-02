import { Sparkles } from "lucide-react";
import type { Pet } from "@/types";

interface PetTraitsProps {
  pet: Pet;
}

export default function PetTraits({ pet }: PetTraitsProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <div className="flex items-center gap-2">
        <Sparkles className="size-5 text-primary" aria-hidden="true" />
        <h2 className="text-lg font-semibold">Personality Traits</h2>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {pet.personalityTraits.length > 0 ? (
          pet.personalityTraits.map((trait) => (
            <span
              key={trait}
              className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
            >
              {trait}
            </span>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Details on this pet&apos;s temperament will be shared during the
            adoption process.
          </p>
        )}
      </div>
    </div>
  );
}
