"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import { partners } from "@/constants/about";

export default function PartnersSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Our Partners
          </h2>
          <p className="mt-4 text-muted-foreground">
            We collaborate with trusted shelters, veterinary clinics, and
            animal welfare organizations nationwide.
          </p>
        </div>

        <div
          ref={ref}
          className={cn(
            "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center rounded-xl border bg-card px-6 py-8 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
            >
              <span className="text-center text-sm font-semibold text-muted-foreground">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
