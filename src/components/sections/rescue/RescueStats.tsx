"use client";

import { useCountUp } from "@/hooks/useCountUp";
import Container from "@/components/layout/container";
import { rescueStats } from "@/constants/rescue";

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

export default function RescueStats() {
  return (
    <section className="relative overflow-hidden bg-[#160d10] py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,38,38,0.18),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Rescue by the Numbers
          </h2>
          <p className="mt-4 text-white/60">
            Our community is growing every day, and every number below is a
            story of hope.
          </p>
        </div>

        <div className="relative grid gap-10 text-white md:grid-cols-2 lg:grid-cols-4">
          {rescueStats.map((stat) => (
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
