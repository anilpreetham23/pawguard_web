import Container from "@/components/layout/container";
import CalendarPlaceholder from "@/components/sections/community/CalendarPlaceholder";
import type { CommunityEvent } from "@/types";

interface CalendarSectionProps {
  events: CommunityEvent[];
}

export default function CalendarSection({ events }: CalendarSectionProps) {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <CalendarPlaceholder events={events} />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Plan Your Month
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Events marked on the calendar are open to everyone. Grab your
              spot early — popular events fill up fast.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
