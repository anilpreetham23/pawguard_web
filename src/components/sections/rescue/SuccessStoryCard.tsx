import { CalendarCheck, Heart, MapPin } from "lucide-react";
import RescueImage from "@/components/sections/rescue/RescueImage";
import type { SuccessStory } from "@/types";

interface SuccessStoryCardProps {
  story: SuccessStory;
}

function formatDate(date: string) {
  const parsed = date.includes("T")
    ? new Date(date)
    : new Date(date + "T00:00:00");
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function SuccessStoryCard({ story }: SuccessStoryCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <RescueImage
          tone={story.tone}
          emoji={story.emoji}
          label={`${story.animalName} success story`}
          className="aspect-[16/10] w-full"
          emojiClassName="text-7xl transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-rose-600 backdrop-blur-sm">
          <Heart className="size-3 fill-current" aria-hidden="true" />
          Rescued
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{story.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {story.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            {story.animalName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {story.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck className="size-3.5" aria-hidden="true" />
            {formatDate(story.rescuedDate)}
          </span>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {story.volunteerNames.length > 0
            ? `Helped by ${story.volunteerNames.join(", ")}`
            : "A PawGuard community effort"}
        </p>
      </div>
    </article>
  );
}
