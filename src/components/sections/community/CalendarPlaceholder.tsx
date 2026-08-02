import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CommunityEvent } from "@/types";

interface CalendarPlaceholderProps {
  events?: CommunityEvent[];
  label?: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPlaceholder({
  events = [],
  label = "Upcoming month",
}: CalendarPlaceholderProps) {
  const upcoming = events.filter((event) => event.status === "upcoming");
  const anchorDate = upcoming.length
    ? new Date(`${upcoming[0].date}T00:00:00`)
    : new Date(`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}-01T00:00:00`);

  const year = anchorDate.getFullYear();
  const month = anchorDate.getMonth();
  const monthName = anchorDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventDays = new Set(
    upcoming.map((event) => Number.parseInt(event.date.split("-")[2], 10))
  );

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const today = new Date();
  const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
          <CalendarDays className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-semibold">{monthName}</h3>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>

      <div
        className="mt-5 grid grid-cols-7 gap-1 text-center"
        role="grid"
        aria-label={`${monthName} calendar`}
      >
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
          >
            {day}
          </span>
        ))}
        {cells.map((day, index) => {
          if (day === null) {
            return <span key={`empty-${index}`} aria-hidden="true" />;
          }
          const hasEvent = eventDays.has(day);
          const isToday = isCurrentMonth && today.getDate() === day;
          return (
            <span
              key={day}
              role="gridcell"
              className={cn(
                "relative flex h-10 items-center justify-center rounded-lg text-sm transition-colors",
                hasEvent
                  ? "bg-violet-100 font-semibold text-violet-700"
                  : "text-muted-foreground",
                isToday && "ring-2 ring-violet-400 ring-inset"
              )}
            >
              {day}
              {hasEvent && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 size-1.5 rounded-full bg-violet-600"
                />
              )}
            </span>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-violet-500"
          />
          {upcoming.length} event{upcoming.length === 1 ? "" : "s"} scheduled
        </span>
      </p>
    </div>
  );
}
