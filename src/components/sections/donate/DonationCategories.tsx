"use client";

import Link from "next/link";
import { ArrowUpRight, Banknote } from "lucide-react";
import Container from "@/components/layout/container";
import {
  GraduationCap,
  HandHeart,
  House,
  Siren,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { donateCategories } from "@/constants/donate";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import type { CampaignCategory } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Siren,
  Stethoscope,
  House,
  Utensils,
  GraduationCap,
  HandHeart,
};

const toneIconClass: Record<string, string> = {
  rose: "bg-rose-100 text-rose-700",
  sky: "bg-sky-100 text-sky-700",
  amber: "bg-amber-100 text-amber-700",
  teal: "bg-teal-100 text-teal-700",
  violet: "bg-violet-100 text-violet-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

function CategoryCard({
  id,
  title,
  description,
  icon,
  tone,
  emoji,
}: {
  id: CampaignCategory;
  title: string;
  description: string;
  icon: string;
  tone: string;
  emoji: string;
}) {
  const { ref, isVisible } = useScrollReveal();
  const Icon = iconMap[icon];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      )}
    >
      <Link
        href={`/donate/campaigns?category=${id}`}
        className="group flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-xl transition-transform group-hover:scale-105",
              toneIconClass[tone] ?? "bg-primary/10 text-primary"
            )}
          >
            {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
          </div>
          <span aria-hidden="true" className="text-2xl">
            {emoji}
          </span>
        </div>
        <h3 className="mt-5 text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-primary/70">
          Donate now
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}

export default function DonationCategories() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <Banknote className="size-4" aria-hidden="true" />
            Donation Categories
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Choose Where Your Gift Goes
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every animal need is different. Pick a cause you care about and
            direct your donation exactly where it helps most.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {donateCategories.map((category) => (
            <CategoryCard
              key={category.id}
              id={category.id}
              title={category.title}
              description={category.description}
              icon={category.icon}
              tone={category.tone}
              emoji={category.emoji}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
