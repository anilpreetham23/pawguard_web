import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  Clock,
  MapPin,
  Ticket,
} from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { eventTypeLabels } from "@/constants/community";
import { eventDateRange, formatTime, seatsRemainingLabel } from "@/lib/community";
import type { CommunityEvent } from "@/types";

interface EventDetailBannerProps {
  event: CommunityEvent;
}

export default function EventDetailBanner({
  event,
}: EventDetailBannerProps) {
  const fullyBooked = event.status === "past" || event.availableSeats <= 0;

  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.2),transparent_55%)]"
      />
      <Container>
        <div className="relative">
          <Link
            href="/community/events"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40 rounded"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back to events
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                {eventTypeLabels[event.type]}
              </span>
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white",
                  event.status === "past" ? "bg-black/50" : "bg-violet-600/90"
                )}
              >
                {event.status === "past" ? "Past Event" : "Upcoming"}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {event.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              {event.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4 text-violet-300" aria-hidden="true" />
                {eventDateRange(event)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-violet-300" aria-hidden="true" />
                {formatTime(event.time)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-violet-300" aria-hidden="true" />
                {event.location}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {!fullyBooked && (
                <a
                  href="#register"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-12 bg-violet-600 px-7 text-white hover:bg-violet-500"
                  )}
                >
                  <Ticket className="size-4" aria-hidden="true" />
                  Register for This Event
                </a>
              )}
              <span className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 text-sm font-medium text-white/80">
                {event.isFree ? "Free Entry" : "Ticketed"} · {seatsRemainingLabel(event)}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
