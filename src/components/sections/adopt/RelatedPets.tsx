import PetCard from "@/components/sections/adopt/PetCard";
import Container from "@/components/layout/container";
import type { Pet } from "@/types";

interface RelatedPetsProps {
  pet: Pet;
  pets: Pet[];
}

export default function RelatedPets({ pet, pets }: RelatedPetsProps) {
  if (pets.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            More Pets You May Love
          </h2>
          <p className="mt-3 text-muted-foreground">
            Looking for companions similar to {pet.name}? Meet a few more
            adorable animals waiting for their forever homes.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pets.map((related) => (
            <PetCard key={related.id} pet={related} />
          ))}
        </div>
      </Container>
    </section>
  );
}
