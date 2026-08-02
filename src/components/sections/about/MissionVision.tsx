"use client";

import { Heart, Eye } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import { missionVisionContent } from "@/constants/about";

const iconMap = {
  Heart,
  Eye,
} as const;

export default function MissionVision() {
  const { ref, isVisible } = useScrollReveal();

  const cards = [
    {
      ...missionVisionContent.mission,
      icon: "Heart" as const,
    },
    {
      ...missionVisionContent.vision,
      icon: "Eye" as const,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div
          ref={ref}
          className={cn(
            "grid gap-8 md:grid-cols-2 transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {cards.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10 group-hover:blur-3xl"
                />
                <div className="relative">
                  <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-105">
                    <Icon className="size-7 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
