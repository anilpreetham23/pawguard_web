import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/container";
import EventCard from "@/components/sections/community/EventCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CommunityEvent } from "@/types";

interface RelatedEventsProps {
  events: CommunityEvent[];
}

export default function RelatedEvents({ events }: RelatedEventsProps) {
  if (events.length === 0) return null;

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              More Events
            </h2>
            <p className="mt-2 text-muted-foreground">
              Don&apos;t stop here — there&apos;s always something happening.
            </p>
          </div>
          <Link
            href="/community/events"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View all events
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((related) => (
            <EventCard key={related.id} event={related} />
          ))}
        </div>
      </Container>
    </section>
  );
}
