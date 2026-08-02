import Container from "@/components/layout/container";
import RescueCard from "@/components/sections/rescue/RescueCard";
import type { RescueCase } from "@/types";

interface RelatedRescueCasesProps {
  rescueCase: RescueCase;
  cases: RescueCase[];
}

export default function RelatedRescueCases({
  rescueCase,
  cases,
}: RelatedRescueCasesProps) {
  if (cases.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Related Rescue Cases
          </h2>
          <p className="mt-3 text-muted-foreground">
            Similar rescues happening near {rescueCase.title}. Follow along and
            see how our network makes a difference.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((related) => (
            <RescueCard key={related.id} rescueCase={related} />
          ))}
        </div>
      </Container>
    </section>
  );
}
