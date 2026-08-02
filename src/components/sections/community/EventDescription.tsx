import { CheckCircle2, Info } from "lucide-react";
import type { CommunityEvent } from "@/types";

interface EventDescriptionProps {
  event: CommunityEvent;
}

export default function EventDescription({
  event,
}: EventDescriptionProps) {
  const paragraphs = event.description.split("\n\n");

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <Info className="size-4" aria-hidden="true" />
        About This Event
      </h2>
      <div className="mt-5 space-y-5">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-base leading-relaxed text-muted-foreground first:text-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {event.requirements.length > 0 && (
        <div className="mt-6 rounded-xl border bg-muted/40 p-5">
          <h3 className="text-sm font-semibold">Things to know</h3>
          <ul className="mt-3 space-y-2">
            {event.requirements.map((requirement) => (
              <li
                key={requirement}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-violet-600"
                  aria-hidden="true"
                />
                {requirement}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
