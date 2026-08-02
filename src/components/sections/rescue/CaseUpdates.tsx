import { MessageSquareText } from "lucide-react";
import type { RescueCase } from "@/types";

interface CaseUpdatesProps {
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

export default function CaseUpdates({ rescueCase }: CaseUpdatesProps) {
  const updates = rescueCase.updates;
  if (updates.length === 0) return null;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <MessageSquareText className="size-5 text-primary" aria-hidden="true" />
        Case Updates
      </h2>
      <ul className="mt-6 space-y-4">
        {updates.map((update, index) => (
          <li
            key={`${update.title}-${index}`}
            className="rounded-xl border border-border/70 bg-gray-50 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">{update.title}</h3>
              <span className="text-xs text-muted-foreground">
                {formatDate(update.date)}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {update.description}
            </p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">
              — {update.author}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
