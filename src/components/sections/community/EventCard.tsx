import Link from "next/link";
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Users,
} from "lucide-react";
import DonationImage from "@/components/sections/donate/DonationImage";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { eventTypeLabels } from "@/constants/community";
import {
  eventDateRange,
  formatTime,
  seatsRemainingLabel,
} from "@/lib/community";
import type { CommunityEvent } from "@/types";

interface EventCardProps {
  event: CommunityEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const seatsLabel = seatsRemainingLabel(event);
  const fullyBooked = event.status === "past" || event.availableSeats <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <DonationImage
          tone={event.imageTone}
          emoji={event.imageEmoji}
          label={`Banner for ${event.title}`}
          className="aspect-[16/9] w-full"
          emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {eventTypeLabels[event.type]}
        </span>
        <span
          className={cn(
            "absolute right-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm",
            event.status === "past" ? "bg-black/50" : "bg-violet-600/90"
          )}
        >
          {event.status === "past" ? "Past Event" : "Upcoming"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {event.shortDescription}
        </p>

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <CalendarDays className="size-4 text-violet-600" aria-hidden="true" />
            {eventDateRange(event)}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-violet-600" aria-hidden="true" />
            {formatTime(event.time)}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-violet-600" aria-hidden="true" />
            <span className="line-clamp-1">{event.location}</span>
          </p>
          <p className="flex items-center gap-2">
            <Users className="size-4 text-violet-600" aria-hidden="true" />
            {event.organizer.name}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border bg-muted/40 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Ticket className="size-3.5 text-violet-600" aria-hidden="true" />
            {event.isFree ? "Free Entry" : "Ticketed"}
          </span>
          <span
            className={cn(
              "font-semibold",
              fullyBooked ? "text-muted-foreground" : "text-violet-600"
            )}
          >
            {seatsLabel}
          </span>
        </div>

        <div className="mt-auto flex items-center gap-3 pt-5">
          <Link
            href={`/community/events/${event.id}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 flex-1 px-4"
            )}
          >
            Details
          </Link>
          {!fullyBooked && (
            <Link
              href={`/community/events/${event.id}#register`}
              aria-label={`Register for ${event.title}`}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-10 shrink-0 bg-violet-600 px-4 text-white hover:bg-violet-500"
              )}
            >
              Register
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
