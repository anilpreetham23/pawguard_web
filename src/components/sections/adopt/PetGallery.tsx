"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PetImage, { galleryVariants } from "@/components/sections/adopt/PetImage";
import { cn } from "@/lib/utils";
import type { Pet } from "@/types";

interface PetGalleryProps {
  pet: Pet;
}

export default function PetGallery({ pet }: PetGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(1);

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % galleryVariants.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (i) => (i - 1 + galleryVariants.length) % galleryVariants.length
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border shadow-sm">
        <PetImage
          tone={pet.tone}
          emoji={pet.emoji}
          label={`${pet.name}, image ${activeIndex + 1}`}
          variant={galleryVariants[activeIndex]}
          className="aspect-[4/3] w-full"
          emojiClassName="text-[6rem] md:text-8xl"
        />
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white">
          {activeIndex + 1} / {galleryVariants.length}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {galleryVariants.map((variant, index) => (
          <button
            key={variant}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View image ${index + 1}`}
            aria-current={index === activeIndex}
            className={cn(
              "overflow-hidden rounded-xl border-2 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              index === activeIndex
                ? "border-primary"
                : "border-transparent hover:border-ring"
            )}
          >
            <PetImage
              tone={pet.tone}
              emoji={pet.emoji}
              label={`${pet.name}, thumbnail ${index + 1}`}
              variant={variant}
              className="aspect-[4/3] w-full"
              emojiClassName="text-3xl"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
