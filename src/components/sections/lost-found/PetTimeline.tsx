import { CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LostFoundCase } from "@/types";

interface PetTimelineProps {
  pet: LostFoundCase;
}

export default function PetTimeline({ pet }: PetTimelineProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Case Timeline
      </h2>
      <ol className="mt-6 space-y-0">
        {pet.timeline.map((event, index) => {
          const isLast = index === pet.timeline.length - 1;
          return (
            <li key={event.title} className="relative flex gap-4 pb-8 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-0.5 bg-border"
                />
              )}
              <span
                className={cn(
                  "relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border-2",
                  isLast
                    ? "border-emerald-300 bg-emerald-100 text-emerald-600"
                    : "border-primary bg-primary/10 text-primary"
                )}
              >
                {isLast ? (
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="size-3.5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{event.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {event.date}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
