import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RescueCase } from "@/types";

interface CaseTimelineProps {
  rescueCase: RescueCase;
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

export default function CaseTimeline({ rescueCase }: CaseTimelineProps) {
  const events = rescueCase.timeline;
  if (events.length === 0) return null;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold">Case Timeline</h2>
      <ol className="mt-6 space-y-6">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;
          return (
            <li key={`${event.title}-${index}`} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                    isLast
                      ? "border-emerald-500 bg-emerald-500"
                      : "border-primary bg-primary/10"
                  )}
                  aria-hidden="true"
                >
                  {isLast ? (
                    <CheckCircle2 className="size-3.5 text-white" />
                  ) : (
                    <span className="size-2 rounded-full bg-primary" />
                  )}
                </span>
                {!isLast && (
                  <span
                    className="mt-2 w-0.5 flex-1 bg-border"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className={cn("pb-1", isLast && "pb-0")}>
                <p className="text-xs font-medium text-muted-foreground">
                  {formatDate(event.date)}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold">{event.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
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
