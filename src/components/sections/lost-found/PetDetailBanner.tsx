import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Container from "@/components/layout/container";
import LostFoundImage from "@/components/sections/lost-found/LostFoundImage";
import StatusBadge, {
  getLostFoundStatusTone,
} from "@/components/sections/lost-found/StatusBadge";
import RewardBadge from "@/components/sections/lost-found/RewardBadge";
import {
  lostFoundAnimalTypeLabels,
  statusLabels,
} from "@/constants/lostFound";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { LostFoundCase } from "@/types";

interface PetDetailBannerProps {
  pet: LostFoundCase;
}

export default function PetDetailBanner({ pet }: PetDetailBannerProps) {
  const isLost = pet.kind === "lost";

  return (
    <section className="relative overflow-hidden bg-[#0f1518] py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.1),transparent_55%)]"
      />
      <Container>
        <Link
          href={isLost ? "/lost-found/lost" : "/lost-found/found"}
          className="relative inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40 rounded"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Back to {isLost ? "Lost" : "Found"} pets
        </Link>

        <div className="relative mt-6 flex flex-col gap-6 md:flex-row md:items-center">
          <div className="shrink-0">
            <LostFoundImage
              tone={pet.tone}
              emoji={pet.emoji}
              label={`${pet.petName || "Pet"} profile image`}
              className="size-28 rounded-2xl md:size-36"
              emojiClassName="text-6xl md:text-7xl"
              src={pet.photoUrl}
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                {pet.caseNumber}
              </span>
              <StatusBadge
                label={statusLabels[pet.status]}
                tone={getLostFoundStatusTone(pet.status)}
              />
              {isLost && <RewardBadge reward={pet.reward} />}
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {pet.petName || "Unidentified Pet"}
            </h1>
            <p className="mt-2 text-white/60">
              {isLost ? "Lost" : "Found"}{" "}
              {lostFoundAnimalTypeLabels[pet.animalType]} · {pet.breed} ·
              Reported {pet.reportedDaysAgo === 0 ? "today" : `${pet.reportedDaysAgo} day${pet.reportedDaysAgo === 1 ? "" : "s"} ago`}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={
                  isLost ? "/lost-found/report-found" : "/lost-found/report-lost"
                }
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 bg-sky-500 px-6 text-white hover:bg-sky-400"
                )}
              >
                {isLost
                  ? "I've Seen This Pet"
                  : "This Is My Pet"}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
