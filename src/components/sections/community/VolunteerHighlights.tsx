import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Container from "@/components/layout/container";
import VolunteerCard from "@/components/sections/community/VolunteerCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VolunteerOpportunity } from "@/types";

interface VolunteerHighlightsProps {
  opportunities: VolunteerOpportunity[];
}

export default function VolunteerHighlights({
  opportunities,
}: VolunteerHighlightsProps) {
  const highlights = opportunities.slice(0, 3);

  if (highlights.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <HeartHandshake
                className="size-4 text-violet-600"
                aria-hidden="true"
              />
              Volunteer Highlights
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Find Your Way to Help
            </h2>
            <p className="mt-2 text-muted-foreground">
              From shelter care to community outreach — there&apos;s a role for
              every skill and schedule.
            </p>
          </div>
          <Link
            href="/community/volunteer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            Become a Volunteer
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {highlights.map((opportunity) => (
            <VolunteerCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </Container>
    </section>
  );
}
