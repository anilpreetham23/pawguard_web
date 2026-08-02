import Container from "@/components/layout/container";
import VolunteerCard from "@/components/sections/community/VolunteerCard";
import type { VolunteerOpportunity } from "@/types";

interface VolunteerOpportunitiesSectionProps {
  opportunities: VolunteerOpportunity[];
}

export default function VolunteerOpportunitiesSection({
  opportunities,
}: VolunteerOpportunitiesSectionProps) {
  return (
    <section id="opportunities" className="scroll-mt-24 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            🌟 Open Opportunities
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Ways You Can Help
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every role below matters. Pick the one that fits your skills,
            schedule, and heart — then we&apos;ll take it from there.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {opportunities.map((opportunity) => (
            <VolunteerCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </Container>
    </section>
  );
}
