import Link from "next/link";
import { ArrowRight, Calendar, MapPin, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";
import LostFoundImage from "@/components/sections/lost-found/LostFoundImage";
import StatusBadge, {
  getLostFoundStatusTone,
} from "@/components/sections/lost-found/StatusBadge";
import RewardBadge from "@/components/sections/lost-found/RewardBadge";
import { buttonVariants } from "@/components/ui/button";
import {
  genderLabels,
  lostFoundAnimalTypeLabels,
  sizeLabels,
  statusLabels,
} from "@/constants/lostFound";
import type { LostFoundCase } from "@/types";

interface PetCardProps {
  pet: LostFoundCase;
}

export default function PetCard({ pet }: PetCardProps) {
  const isLost = pet.kind === "lost";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <LostFoundImage
          tone={pet.tone}
          emoji={pet.emoji}
          label={`${isLost ? "Lost" : "Found"} ${lostFoundAnimalTypeLabels[pet.animalType]}${
            isLost ? `: ${pet.petName}` : ""
          }`}
          className="aspect-[4/3] w-full"
          emojiClassName="text-7xl transition-transform duration-500 group-hover:scale-110"
          photoCount={pet.photosCount}
          src={pet.photoUrl}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <StatusBadge
            label={statusLabels[pet.status]}
            tone={getLostFoundStatusTone(pet.status)}
          />
          {isLost && <RewardBadge reward={pet.reward} />}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {isLost ? "Lost pet" : "Found pet"} · {pet.breed}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold">
          {pet.petName || "Unidentified Pet"}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <PawPrint className="size-3.5" aria-hidden="true" />
            {lostFoundAnimalTypeLabels[pet.animalType]} ·{" "}
            {pet.gender !== "unknown" ? genderLabels[pet.gender] : "Unknown"} ·{" "}
            {sizeLabels[pet.size]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {pet.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            {pet.reportedDaysAgo === 0
              ? "Today"
              : `${pet.reportedDaysAgo} day${
                  pet.reportedDaysAgo === 1 ? "" : "s"
                } ago`}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pet.description}
        </p>

        <div className="mt-auto pt-4">
          <Link
            href={`/lost-found/${pet.id}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 w-full px-4"
            )}
          >
            {isLost ? "View Lost Pet" : "View Found Pet"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
