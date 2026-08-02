"use client";

import { Mail } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import NewsletterForm from "@/components/shared/NewsletterForm";
import { newsletterContent } from "@/constants/home";

export default function Newsletter() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20">
      <Container>
        <div
          ref={ref}
          className={cn(
            "mx-auto max-w-2xl transition-all duration-700",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <div className="relative overflow-hidden rounded-2xl border bg-card px-6 py-12 shadow-sm md:px-10 lg:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/5 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 size-24 rounded-full bg-primary/5 blur-2xl"
            />

            <div className="relative">
              <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10">
                <Mail className="size-6 text-primary" aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-center text-2xl font-bold tracking-tight md:text-3xl">
                {newsletterContent.heading}
              </h2>

              <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground md:text-base">
                {newsletterContent.description}
              </p>

              <div className="mt-8">
                <NewsletterForm
                  placeholder={newsletterContent.placeholder}
                  buttonLabel={newsletterContent.buttonLabel}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
