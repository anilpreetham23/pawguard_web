import Link from "next/link";
import { MapPin, ShieldCheck, Cake, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import PetImage from "@/components/sections/adopt/PetImage";
import PetBadge, {
  getAdoptionBadgeTone,
  getHealthBadgeTone,
} from "@/components/sections/adopt/PetBadge";
import FavoriteButton from "@/components/sections/adopt/FavoriteButton";
import { buttonVariants } from "@/components/ui/button";
import {
  genderLabels,
  sizeLabels,
  vaccinationLabels,
  healthStatusLabels,
  adoptionBadgeLabels,
} from "@/constants/adoption";
import type { Pet, PetView } from "@/types";

interface PetCardProps {
  pet: Pet;
  view?: PetView;
}

export default function PetCard({ pet, view = "grid" }: PetCardProps) {
  const isAdopted = pet.adoptionBadge === "adopted";
  const detailsHref = `/adoption/${pet.id}`;
  const applyHref = `/adoption/application?petId=${pet.id}`;

  if (view === "list") {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:flex-row">
        <div className="relative sm:w-56 lg:w-64">
          <PetImage
            tone={pet.tone}
            emoji={pet.emoji}
            label={`${pet.name}, a ${pet.breed}`}
            className="aspect-[4/3] h-full w-full sm:aspect-auto"
            emojiClassName="text-6xl group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            <PetBadge
              label={adoptionBadgeLabels[pet.adoptionBadge]}
              tone={getAdoptionBadgeTone(pet.adoptionBadge)}
            />
            <PetBadge
              label={healthStatusLabels[pet.healthStatus]}
              tone={getHealthBadgeTone(pet.healthStatus)}
            />
          </div>
          <FavoriteButton
            petId={pet.id}
            petName={pet.name}
            className="absolute right-3 top-3"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">{pet.name}</h3>
              <p className="text-sm text-muted-foreground">{pet.breed}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Cake className="size-3.5" aria-hidden="true" />
              {pet.age}
            </span>
            <span>{genderLabels[pet.gender]}</span>
            <span className="inline-flex items-center gap-1.5">
              <Scale className="size-3.5" aria-hidden="true" />
              {sizeLabels[pet.size]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {pet.location}
            </span>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
            {vaccinationLabels[pet.vaccinationStatus]}
          </div>

          <p className="mt-3 text-sm text-muted-foreground">{pet.description}</p>

          <div className="mt-4 flex flex-wrap gap-3 pt-2">
            <Link
              href={detailsHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 px-5"
              )}
            >
              View Details
            </Link>
            <Link
              href={applyHref}
              aria-disabled={isAdopted}
              tabIndex={isAdopted ? -1 : 0}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-10 px-5",
                isAdopted && "pointer-events-none opacity-50"
              )}
            >
              {isAdopted ? "Adopted" : "Adopt Now"}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <PetImage
          tone={pet.tone}
          emoji={pet.emoji}
          label={`${pet.name}, a ${pet.breed}`}
          className="aspect-[4/3] w-full"
          emojiClassName="text-7xl group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          <PetBadge
            label={adoptionBadgeLabels[pet.adoptionBadge]}
            tone={getAdoptionBadgeTone(pet.adoptionBadge)}
          />
          <PetBadge
            label={healthStatusLabels[pet.healthStatus]}
            tone={getHealthBadgeTone(pet.healthStatus)}
          />
        </div>
        <FavoriteButton
          petId={pet.id}
          petName={pet.name}
          className="absolute right-3 top-3"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{pet.name}</h3>
            <p className="text-sm text-muted-foreground">{pet.breed}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Cake className="size-3.5" aria-hidden="true" />
            {pet.age}
          </span>
          <span>{genderLabels[pet.gender]}</span>
          <span>{sizeLabels[pet.size]}</span>
        </div>

        <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden="true" />
          {pet.location}
        </div>

        <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
          {vaccinationLabels[pet.vaccinationStatus]}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pet.description}
        </p>

        <div className="mt-auto flex gap-3 pt-4">
          <Link
            href={detailsHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 flex-1 px-4"
            )}
          >
            View Details
          </Link>
          <Link
            href={applyHref}
            aria-disabled={isAdopted}
            tabIndex={isAdopted ? -1 : 0}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-10 flex-1 px-4",
              isAdopted && "pointer-events-none opacity-50"
            )}
          >
            {isAdopted ? "Adopted" : "Adopt Now"}
          </Link>
        </div>
      </div>
    </article>
  );
}
