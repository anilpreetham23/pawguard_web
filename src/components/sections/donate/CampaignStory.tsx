import { BookOpenText } from "lucide-react";
import type { DonationCampaign } from "@/types";

interface CampaignStoryProps {
  campaign: DonationCampaign;
}

export default function CampaignStory({ campaign }: CampaignStoryProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <BookOpenText className="size-4" aria-hidden="true" />
        The Story
      </h2>
      <div className="mt-5 space-y-5">
        {campaign.story.map((paragraph, index) => (
          <p
            key={index}
            className="text-base leading-relaxed text-muted-foreground first:text-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
