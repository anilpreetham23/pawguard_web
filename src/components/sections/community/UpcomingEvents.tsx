import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Container from "@/components/layout/container";
import EventCard from "@/components/sections/community/EventCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CommunityEvent } from "@/types";

interface UpcomingEventsProps {
  events: CommunityEvent[];
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
  const upcoming = events
    .filter((event) => event.status === "upcoming")
    .slice(0, 3);

  if (upcoming.length === 0) return null;

  return (
    <section className="py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <CalendarDays className="size-4 text-violet-600" aria-hidden="true" />
              Upcoming Events
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Join Us In Person
            </h2>
            <p className="mt-2 text-muted-foreground">
              Adoption drives, workshops, cleanups, and more — all welcome.
            </p>
          </div>
          <Link
            href="/community/events"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View All Events
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </Container>
    </section>
  );
}
