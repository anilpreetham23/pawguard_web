import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/container";
import PetCard from "@/components/sections/lost-found/PetCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LostFoundCase } from "@/types";

interface RelatedPetsProps {
  pet: LostFoundCase;
  pets: LostFoundCase[];
}

export default function RelatedPets({ pet, pets }: RelatedPetsProps) {
  if (pets.length === 0) return null;
  const isLost = pet.kind === "lost";

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {isLost ? "Found Pets Nearby" : "Lost Pets Nearby"}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isLost
                ? "A match for this pet might be right here — take a look."
                : "The owner of this pet might be listed here — check these lost cases."}
            </p>
          </div>
          <Link
            href={isLost ? "/lost-found/found" : "/lost-found/lost"}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View all {isLost ? "found" : "lost"} pets
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {pets.map((related) => (
            <PetCard key={related.id} pet={related} />
          ))}
        </div>
      </Container>
    </section>
  );
}
