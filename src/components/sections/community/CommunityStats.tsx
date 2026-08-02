"use client";

import { useCountUp } from "@/hooks/useCountUp";
import Container from "@/components/layout/container";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { communityStats } from "@/constants/community";
import { communityService } from "@/services/api/community";
import { heroStatsToImpactStats } from "@/services/api/community/mapper";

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
      <span className="block text-4xl font-extrabold tracking-tight text-white md:text-5xl">
        {displayValue}
      </span>
      <span className="mt-2 block text-sm text-white/60">{label}</span>
    </div>
  );
}

export default function CommunityStats() {
  const statsQuery = useApiQuery({
    queryKey: QUERY_KEYS.community.stats,
    queryFn: () => communityService.getStats(),
    select: heroStatsToImpactStats,
  });

  const stats = statsQuery.data ?? communityStats;

  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.22),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            A Community That Gives
          </h2>
          <p className="mt-4 text-white/60">
            When animal lovers come together, the impact adds up fast.
          </p>
        </div>

        <div className="relative grid gap-10 text-white md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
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
