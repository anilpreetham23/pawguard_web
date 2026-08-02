"use client";

import { PawPrint } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import { storyContent } from "@/constants/about";

export default function OurStory() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20">
      <Container>
        <div
          ref={ref}
          className={cn(
            "grid items-center gap-12 md:grid-cols-2 md:gap-16 transition-all duration-700",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div>
            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10">
              <PawPrint className="size-6 text-primary" aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">
              {storyContent.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {storyContent.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-emerald-50 to-teal-100 p-8 shadow-sm md:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxNTgwM2QiIGZpbGwtb3BhY2l0eT0iMC4wNiI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"
              />
              <div className="relative grid grid-cols-3 gap-4">
                {["🐶", "🐱", "🐰", "🦜", "🐾", "❤️"].map((emoji, idx) => (
                  <div
                    key={idx}
                    className="flex aspect-square items-center justify-center rounded-xl bg-white/60 text-3xl shadow-sm backdrop-blur-sm md:text-4xl"
                    aria-hidden="true"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 -z-10 size-48 rounded-full bg-emerald-500/5 blur-3xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
