"use client";

import { useCountUp } from "@/hooks/useCountUp";
import Container from "@/components/layout/container";
import { impactStats } from "@/constants/about";

function StatCard({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const { ref, displayValue } = useCountUp({ end: value, suffix });

  return (
    <div ref={ref} className="text-center">
      <span className="block text-4xl font-extrabold tracking-tight md:text-5xl">
        {displayValue}
      </span>
      <span className="mt-2 block text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

export default function ImpactStats() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our Impact
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every number represents a life touched, a family reunited, and a
            community coming together for the love of animals.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
