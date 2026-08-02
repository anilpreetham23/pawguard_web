"use client";

import { BadgeCheck, Eye, FileCheck, HeartHandshake } from "lucide-react";
import Container from "@/components/layout/container";
import { whyDonateItems } from "@/constants/donate";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Eye,
  BadgeCheck,
  FileCheck,
  HeartHandshake,
};

function WhyDonateCard({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();
  const Icon = iconMap[icon];

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border bg-card p-6 shadow-sm transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
        {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-primary/50">
        Why we&apos;re trusted · 0{index + 1}
      </span>
    </div>
  );
}

export default function WhyDonate() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            Why Donate
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Give With Complete Confidence
          </h2>
          <p className="mt-4 text-muted-foreground">
            We believe generosity deserves transparency. Here&apos;s why
            thousands of donors trust PawGuard.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyDonateItems.map((item, index) => (
            <WhyDonateCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
