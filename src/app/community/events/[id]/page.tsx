import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/layout/container";
import EventDetailBanner from "@/components/sections/community/EventDetailBanner";
import EventGallery from "@/components/sections/community/EventGallery";
import EventDescription from "@/components/sections/community/EventDescription";
import EventAgenda from "@/components/sections/community/EventAgenda";
import EventSpeakers from "@/components/sections/community/EventSpeakers";
import EventMapCard from "@/components/sections/community/EventMapCard";
import EventRegistrationCard from "@/components/sections/community/EventRegistrationCard";
import ShareArticle from "@/components/sections/community/ShareArticle";
import RelatedEvents from "@/components/sections/community/RelatedEvents";
import { communityEvents as mockEvents } from "@/data/community";
import type { CommunityEvent } from "@/types";

interface CommunityEventPageProps {
  params: Promise<{ id: string }>;
}

function getRelatedEvents(event: CommunityEvent, limit = 3): CommunityEvent[] {
  const sameType = mockEvents.filter(
    (item) => item.id !== event.id && item.type === event.type
  );
  if (sameType.length >= limit) return sameType.slice(0, limit);
  const others = mockEvents.filter(
    (item) => item.id !== event.id && item.type !== event.type
  );
  return [...sameType, ...others].slice(0, limit);
}

export function generateStaticParams() {
  return mockEvents.map((event) => ({ id: event.id }));
}

export async function generateMetadata({
  params,
}: CommunityEventPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = mockEvents.find((item) => item.id === id);
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} — Community Event`,
    description: event.shortDescription,
    openGraph: {
      title: `${event.title} | PawGuard`,
      description: event.shortDescription,
    },
  };
}

export default async function CommunityEventPage({
  params,
}: CommunityEventPageProps) {
  const { id } = await params;
  const event = mockEvents.find((item) => item.id === id);

  if (!event) {
    notFound();
  }

  const relatedEvents = getRelatedEvents(event, 3);

  return (
    <>
      <EventDetailBanner event={event} />

      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-8">
              <EventGallery event={event} />
              <EventDescription event={event} />
              <EventAgenda event={event} />
              <EventSpeakers event={event} />
              <EventMapCard event={event} />
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <EventRegistrationCard event={event} />
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Share This Event
                </h2>
                <div className="mt-4">
                  <ShareArticle
                    title={event.title}
                    url={`/community/events/${event.id}`}
                  />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <RelatedEvents events={relatedEvents} />
    </>
  );
}
