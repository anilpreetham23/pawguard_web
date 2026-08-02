import Link from "next/link";
import { ArrowRight, Calendar, MapPin, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";
import RescueImage from "@/components/sections/rescue/RescueImage";
import CaseStatusBadge, {
  getStatusBadgeTone,
} from "@/components/sections/rescue/CaseStatusBadge";
import PriorityBadge, {
  getPriorityBadgeTone,
} from "@/components/sections/rescue/PriorityBadge";
import { buttonVariants } from "@/components/ui/button";
import {
  conditionLabels,
  priorityLabels,
  rescueAnimalTypeLabels,
  statusLabels,
} from "@/constants/rescue";
import type { RescueCase } from "@/types";

interface RescueCardProps {
  rescueCase: RescueCase;
}

export default function RescueCard({ rescueCase }: RescueCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <RescueImage
          tone={rescueCase.tone}
          emoji={rescueCase.emoji}
          label={`${rescueCase.title} rescue case`}
          className="aspect-[4/3] w-full"
          emojiClassName="text-7xl transition-transform duration-500 group-hover:scale-110"
          photoCount={rescueCase.photosCount}
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          <CaseStatusBadge
            label={statusLabels[rescueCase.status]}
            tone={getStatusBadgeTone(rescueCase.status)}
          />
          <PriorityBadge
            label={priorityLabels[rescueCase.priority]}
            tone={getPriorityBadgeTone(rescueCase.priority)}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {conditionLabels[rescueCase.condition]}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold">{rescueCase.title}</h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <PawPrint className="size-3.5" aria-hidden="true" />
            {rescueAnimalTypeLabels[rescueCase.animalType]} ·{" "}
            {rescueCase.numberOfAnimals}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {rescueCase.location.area}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            {rescueCase.reportedDaysAgo === 0
              ? "Today"
              : `${rescueCase.reportedDaysAgo} day${
                  rescueCase.reportedDaysAgo === 1 ? "" : "s"
                } ago`}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {rescueCase.description}
        </p>

        <div className="mt-auto pt-4">
          <Link
            href={`/rescue/${rescueCase.id}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 w-full px-4"
            )}
          >
            View Case Details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
