"use client";

import { useState } from "react";
import { Camera } from "lucide-react";
import DonationImage from "@/components/sections/donate/DonationImage";
import { cn } from "@/lib/utils";
import type { DonationCampaign } from "@/types";

interface CampaignGalleryProps {
  campaign: DonationCampaign;
}

export default function CampaignGallery({ campaign }: CampaignGalleryProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const photoCount = Math.max(campaign.photosCount, 1);
  const thumbnails = Array.from({ length: photoCount }, (_, i) => i);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border shadow-sm">
        <DonationImage
          tone={campaign.imageTone}
          emoji={campaign.imageEmoji}
          label={`Photo ${activePhoto + 1} of ${campaign.title}`}
          className="aspect-[16/9] w-full"
          emojiClassName="text-8xl"
        />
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
          style={{
            gridTemplateColumns: `repeat(${Math.min(
              photoCount,
              4
            )}, minmax(0, 1fr))`,
          }}
          role="tablist"
          aria-label="Campaign photo thumbnails"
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
              <DonationImage
                tone={campaign.imageTone}
                emoji={campaign.imageEmoji}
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
