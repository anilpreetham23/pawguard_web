"use client";

import { useState } from "react";
import { Camera } from "lucide-react";
import LostFoundImage from "@/components/sections/lost-found/LostFoundImage";
import StatusBadge, {
  getLostFoundStatusTone,
} from "@/components/sections/lost-found/StatusBadge";
import RewardBadge from "@/components/sections/lost-found/RewardBadge";
import {
  statusLabels,
} from "@/constants/lostFound";
import { cn } from "@/lib/utils";
import type { LostFoundCase } from "@/types";

interface PetGalleryProps {
  pet: LostFoundCase;
}

export default function PetGallery({ pet }: PetGalleryProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const isLost = pet.kind === "lost";
  const photoCount = Math.max(pet.photosCount, 1);

  const thumbnails = Array.from({ length: photoCount }, (_, i) => i);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border shadow-sm">
        <LostFoundImage
          tone={pet.tone}
          emoji={pet.emoji}
          label={`Photo ${activePhoto + 1} of ${pet.petName || "pet"}`}
          className="aspect-[16/9] w-full"
          emojiClassName="text-8xl"
          src={pet.photoUrl}
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <StatusBadge
            label={statusLabels[pet.status]}
            tone={getLostFoundStatusTone(pet.status)}
          />
          {isLost && <RewardBadge reward={pet.reward} />}
        </div>
        <span
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
          aria-hidden="true"
        >
          <Camera className="size-3.5" />
          {activePhoto + 1} / {photoCount}
        </span>
      </div>

      {photoCount > 1 && (
        <div
          className="mt-4 grid gap-3"
          style={{ gridTemplateColumns: `repeat(${Math.min(photoCount, 4)}, minmax(0, 1fr))` }}
          role="tablist"
          aria-label="Pet photo thumbnails"
        >
          {thumbnails.map((index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={activePhoto === index}
              aria-label={`Show photo ${index + 1}`}
              onClick={() => setActivePhoto(index)}
              className={cn(
                "overflow-hidden rounded-xl border transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                activePhoto === index
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border opacity-70 hover:opacity-100"
              )}
            >
              <LostFoundImage
                tone={pet.tone}
                emoji={pet.emoji}
                label=""
                className="aspect-[4/3] w-full"
                emojiClassName="text-3xl"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
