import type { CommunityEvent } from "@/types";

export function formatDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatLongDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatMonthDay(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatWeekday(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
  });
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map((part) => Number.parseInt(part, 10));
  if (Number.isNaN(hours)) return time;
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const displayMinutes = minutes && !Number.isNaN(minutes) ? `:${String(minutes).padStart(2, "0")}` : "";
  return `${displayHour}${displayMinutes} ${suffix}`;
}

export function eventDateRange(event: CommunityEvent): string {
  if (!event.endDate) return formatDate(event.date);
  return `${formatMonthDay(event.date)} – ${formatDate(event.endDate)}`;
}

export function eventDateTime(event: CommunityEvent): string {
  return `${formatLongDate(event.date)} · ${formatTime(event.time)}`;
}

export function seatsRemainingLabel(event: CommunityEvent): string {
  if (event.status === "past") return "Event ended";
  const remaining = event.availableSeats;
  if (remaining <= 0) return "Fully booked";
  if (remaining <= 10) return `Only ${remaining} seats left`;
  return `${remaining} seats available`;
}
