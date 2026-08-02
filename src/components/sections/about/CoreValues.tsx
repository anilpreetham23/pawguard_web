"use client";

import { Heart, ShieldCheck, Handshake, Users, PawPrint, Lightbulb } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import { coreValues } from "@/constants/about";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  ShieldCheck,
  Handshake,
  Users,
  PawPrint,
  Lightbulb,
};

export default function CoreValues() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-4 text-muted-foreground">
            These principles guide every decision we make and every life we
            touch.
          </p>
        </div>

        <div
          ref={ref}
          className={cn(
            "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {coreValues.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <div
                key={value.title}
                className="group rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8"
              >
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-105">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
