import { Calendar, MapPin, PawPrint } from "lucide-react";
import Container from "@/components/layout/container";
import RescueImage from "@/components/sections/rescue/RescueImage";
import CaseStatusBadge, {
  getStatusBadgeTone,
} from "@/components/sections/rescue/CaseStatusBadge";
import PriorityBadge, {
  getPriorityBadgeTone,
} from "@/components/sections/rescue/PriorityBadge";
import {
  conditionLabels,
  priorityLabels,
  rescueAnimalTypeLabels,
  statusLabels,
} from "@/constants/rescue";
import type { RescueCase } from "@/types";

interface RescueDetailBannerProps {
  rescueCase: RescueCase;
}

export default function RescueDetailBanner({
  rescueCase,
}: RescueDetailBannerProps) {
  return (
    <section className="relative">
      <Container>
        <div className="relative overflow-hidden rounded-b-3xl md:rounded-3xl md:border md:shadow-sm">
          <RescueImage
            tone={rescueCase.tone}
            emoji={rescueCase.emoji}
            label={`${rescueCase.title} rescue banner`}
            variant="deep"
            className="aspect-[4/3] w-full md:aspect-[21/9]"
            emojiClassName="text-8xl md:text-9xl"
            photoCount={rescueCase.photosCount}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16 md:px-8 md:pb-8"
          >
            <div className="flex flex-wrap items-center gap-2">
              <CaseStatusBadge
                label={statusLabels[rescueCase.status]}
                tone={getStatusBadgeTone(rescueCase.status)}
                className="bg-white/90 backdrop-blur-sm"
              />
              <PriorityBadge
                label={priorityLabels[rescueCase.priority]}
                tone={getPriorityBadgeTone(rescueCase.priority)}
                className="bg-white/90 backdrop-blur-sm"
              />
            </div>
            <h1 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-white md:text-4xl">
              {rescueCase.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <PawPrint className="size-4" aria-hidden="true" />
                {rescueAnimalTypeLabels[rescueCase.animalType]} ·{" "}
                {conditionLabels[rescueCase.condition]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                {rescueCase.location.area}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" aria-hidden="true" />
                {rescueCase.reportedDaysAgo === 0
                  ? "Reported today"
                  : `Reported ${rescueCase.reportedDaysAgo} day${
                      rescueCase.reportedDaysAgo === 1 ? "" : "s"
                    } ago`}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
