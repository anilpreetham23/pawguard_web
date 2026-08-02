import Link from "next/link";
import { Cake, User, Scale, Weight, Palette, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import PetBadge, {
  getAdoptionBadgeTone,
  getHealthBadgeTone,
} from "@/components/sections/adopt/PetBadge";
import { buttonVariants } from "@/components/ui/button";
import {
  genderLabels,
  sizeLabels,
  categoryLabels,
  healthStatusLabels,
  adoptionBadgeLabels,
} from "@/constants/adoption";
import type { Pet } from "@/types";

interface PetInfoProps {
  pet: Pet;
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-card px-4 py-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

export default function PetInfo({ pet }: PetInfoProps) {
  const isAdopted = pet.adoptionBadge === "adopted";
  const canContactShelter = Boolean(pet.shelter.email);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <PetBadge
          label={adoptionBadgeLabels[pet.adoptionBadge]}
          tone={getAdoptionBadgeTone(pet.adoptionBadge)}
        />
        <PetBadge
          label={healthStatusLabels[pet.healthStatus]}
          tone={getHealthBadgeTone(pet.healthStatus)}
        />
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        {pet.name}
      </h1>
      <p className="mt-1 text-lg text-muted-foreground">
        {pet.breed} &middot; {categoryLabels[pet.category]}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InfoItem icon={Cake} label="Age" value={pet.age} />
        <InfoItem icon={User} label="Gender" value={genderLabels[pet.gender]} />
        <InfoItem icon={Scale} label="Size" value={sizeLabels[pet.size]} />
        <InfoItem icon={Weight} label="Weight" value={pet.weight} />
        <InfoItem icon={Palette} label="Color" value={pet.color} />
        <InfoItem icon={MapPin} label="Location" value={pet.location} />
      </div>

      <p className="mt-6 leading-relaxed text-muted-foreground">
        {pet.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/adoption/application?petId=${pet.id}`}
          aria-disabled={isAdopted}
          tabIndex={isAdopted ? -1 : 0}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-12 px-7",
            isAdopted && "pointer-events-none opacity-50"
          )}
        >
          {isAdopted ? "Already Adopted" : "Apply For Adoption"}
          {!isAdopted && <ArrowRight className="size-4" aria-hidden="true" />}
        </Link>
        {canContactShelter && (
          <a
            href={`mailto:${pet.shelter.email}?subject=Question about ${pet.name}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 px-7"
            )}
          >
            Contact Shelter
          </a>
        )}
      </div>
    </div>
  );
}
