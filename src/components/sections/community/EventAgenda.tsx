import { ListChecks } from "lucide-react";
import { formatTime } from "@/lib/community";
import type { CommunityEvent } from "@/types";

interface EventAgendaProps {
  event: CommunityEvent;
}

export default function EventAgenda({ event }: EventAgendaProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <ListChecks className="size-4" aria-hidden="true" />
        Event Agenda
      </h2>
      <ol className="mt-6 space-y-0">
        {event.agenda.map((item, index) => (
          <li
            key={item.title}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {index < event.agenda.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[15px] top-8 h-full w-px bg-border"
              />
            )}
            <span
              aria-hidden="true"
              className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-violet-200 bg-violet-50 text-xs font-bold text-violet-700"
            >
              {index + 1}
            </span>
            <div className="min-w-0 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                {formatTime(item.time)}
              </p>
              <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
