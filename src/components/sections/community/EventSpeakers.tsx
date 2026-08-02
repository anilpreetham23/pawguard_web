import { Mic } from "lucide-react";
import { toneClasses } from "@/components/sections/community/tones";
import { cn } from "@/lib/utils";
import type { CommunityEvent } from "@/types";

interface EventSpeakersProps {
  event: CommunityEvent;
}

export default function EventSpeakers({ event }: EventSpeakersProps) {
  if (event.speakers.length === 0) return null;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Mic className="size-4" aria-hidden="true" />
        Speakers & Organizers
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {event.speakers.map((speaker) => (
          <div
            key={speaker.name}
            className="flex items-center gap-3 rounded-xl border bg-background p-4"
          >
            <span
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                toneClasses[speaker.tone] ?? "bg-muted text-muted-foreground"
              )}
              aria-hidden="true"
            >
              {speaker.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{speaker.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {speaker.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
