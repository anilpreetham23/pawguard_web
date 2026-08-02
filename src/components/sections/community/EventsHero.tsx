"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Search } from "lucide-react";
import Container from "@/components/layout/container";

interface EventsHeroProps {
  initialQuery?: string;
}

export default function EventsHero({ initialQuery }: EventsHeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery ?? "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    router.push(
      term
        ? `/community/events?q=${encodeURIComponent(term)}`
        : "/community/events"
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.1),transparent_55%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <CalendarDays className="size-4" aria-hidden="true" />
            Community Events
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Come Together, Make a Difference
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            Adoption drives, training workshops, cleanups, and more — find an
            event near you and join in person.
          </p>
          {initialQuery && (
            <p className="mt-4 text-sm text-violet-300">
              Showing results for &ldquo;{initialQuery}&rdquo;
            </p>
          )}

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur-sm focus-within:border-white/30"
            role="search"
          >
            <Search
              className="ml-2 size-5 shrink-0 text-white/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events by name or location..."
              aria-label="Search events"
              className="h-10 w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet-400/50"
            >
              <Search className="size-4" aria-hidden="true" />
              Search
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
