import type { Metadata } from "next";
import EventsHero from "@/components/sections/community/EventsHero";
import EventList from "@/components/sections/community/EventList";
import CalendarSection from "@/components/sections/community/CalendarSection";
import CommunityCTA from "@/components/sections/community/CommunityCTA";
import { communityEvents } from "@/data/community";
import { eventTypeLabels } from "@/constants/community";
import type {
  CommunityEventStatus,
  CommunityEventType,
} from "@/types";

export const metadata: Metadata = {
  title: "Community Events",
  description:
    "Adoption drives, training workshops, community cleanups, and fundraisers — find an event near you and join in person.",
};

interface CommunityEventsPageProps {
  searchParams: Promise<{ q?: string; type?: string; status?: string }>;
}

export default async function CommunityEventsPage({
  searchParams,
}: CommunityEventsPageProps) {
  const { q, type, status } = await searchParams;

  const query = typeof q === "string" ? q.slice(0, 120) : "";
  const validTypes = Object.keys(eventTypeLabels) as CommunityEventType[];
  const typeFilter = validTypes.includes(type as CommunityEventType)
    ? (type as CommunityEventType)
    : "all";
  const statusFilter: CommunityEventStatus | "all" =
    status === "upcoming" || status === "past" ? status : "all";

  const events = communityEvents;

  return (
    <>
      <EventsHero initialQuery={query} />
      <EventList
        initialQuery={query}
        initialType={typeFilter}
        initialStatus={statusFilter}
      />
      <CalendarSection events={events} />
      <CommunityCTA />
    </>
  );
}
