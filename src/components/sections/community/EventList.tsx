"use client";

import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Container from "@/components/layout/container";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import EventCard from "@/components/sections/community/EventCard";
import EventCardSkeleton from "@/components/sections/community/EventCardSkeleton";
import { communityEvents as mockCommunityEvents } from "@/data/community";
import { eventTypeOptions, PAGE_SIZE_EVENTS } from "@/constants/community";
import { cn } from "@/lib/utils";
import type {
  CommunityEvent,
  CommunityEventStatus,
  CommunityEventType,
} from "@/types";

interface EventListProps {
  initialQuery?: string;
  initialType?: CommunityEventType | "all";
  initialStatus?: CommunityEventStatus | "all";
}

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

export default function EventList({
  initialQuery = "",
  initialType = "all",
  initialStatus = "all",
}: EventListProps) {
  const [events, setEvents] = useState<CommunityEvent[]>(mockCommunityEvents);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState<CommunityEventType | "all">(initialType);
  const [status, setStatus] = useState<CommunityEventStatus | "all">(
    initialStatus
  );
  const [page, setPage] = useState(1);

  const handleRetry = useCallback(() => {
    setEvents(mockCommunityEvents);
    setLoading(false);
    setError(null);
  }, []);

  const filteredEvents = useMemo(() => {
    const term = query.trim().toLowerCase();
    return events.filter((event) => {
      if (
        term &&
        ![event.title, event.shortDescription, event.location, event.address]
          .join(" ")
          .toLowerCase()
          .includes(term)
      ) {
        return false;
      }
      if (type !== "all" && event.type !== type) return false;
      if (status !== "all" && event.status !== status) return false;
      return true;
    });
  }, [events, query, type, status]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE_EVENTS));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredEvents.slice(
    (safePage - 1) * PAGE_SIZE_EVENTS,
    safePage * PAGE_SIZE_EVENTS
  );

  const isFiltered = query.trim() !== "" || type !== "all" || status !== "all";

  const resetFilters = () => {
    setQuery("");
    setType("all");
    setStatus("all");
    setPage(1);
  };

  const tabBase =
    "inline-flex h-10 items-center rounded-lg px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";
  const tabActive = "bg-violet-600 text-white";
  const tabInactive = "text-muted-foreground hover:text-foreground";

  return (
    <section className="pb-10 md:pb-14">
      <Container>
        <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label htmlFor="event-search" className="mb-2 block text-sm font-medium">
                Search events
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="event-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name or location..."
                  className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="filter-type" className="mb-2 block text-sm font-medium">
                  Type
                </label>
                <select
                  id="filter-type"
                  value={type}
                  onChange={(e) => {
                    setType(e.target.value as CommunityEventType | "all");
                    setPage(1);
                  }}
                  className={selectClass}
                >
                  {eventTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="filter-status" className="mb-2 block text-sm font-medium">
                  When
                </label>
                <select
                  id="filter-status"
                  value={status}
                  onChange={(e) => {
                    setStatus(
                      e.target.value as CommunityEventStatus | "all"
                    );
                    setPage(1);
                  }}
                  className={selectClass}
                >
                  <option value="all">All Events</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Event schedule"
            className="flex items-center gap-1 rounded-xl border bg-card p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={status === "upcoming"}
              onClick={() => {
                setStatus("upcoming");
                setPage(1);
              }}
              className={cn(tabBase, status === "upcoming" ? tabActive : tabInactive)}
            >
              Upcoming
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={status === "past"}
              onClick={() => {
                setStatus("past");
                setPage(1);
              }}
              className={cn(tabBase, status === "past" ? tabActive : tabInactive)}
            >
              Past
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={status === "all"}
              onClick={() => {
                setStatus("all");
                setPage(1);
              }}
              className={cn(tabBase, status === "all" ? tabActive : tabInactive)}
            >
              All
            </button>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {loading ? "…" : filteredEvents.length}
            </span>{" "}
            event{filteredEvents.length === 1 ? "" : "s"}
          </p>
        </div>

        {loading ? (
          <div
            className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            role="status"
            aria-label="Loading events"
          >
            {Array.from({ length: PAGE_SIZE_EVENTS }, (_, i) => (
              <EventCardSkeleton key={i} />
            ))}
            <span className="sr-only">Loading events...</span>
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} className="mt-6" />
        ) : filteredEvents.length === 0 ? (
          <EmptyState
            className="mt-6"
            title="No events found"
            description={
              isFiltered
                ? "Try adjusting your search or clearing the filters to see more events."
                : "There are no events right now. Check back soon!"
            }
            actionLabel={isFiltered ? "Clear All Filters" : undefined}
            onAction={isFiltered ? resetFilters : undefined}
          />
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

        {!loading && !error && totalPages > 1 && (
          <nav
            className="mt-10 flex items-center justify-center gap-2"
            aria-label="Event pagination"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={safePage === 1}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 text-sm text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={safePage === totalPages}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}
