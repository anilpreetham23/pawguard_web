"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";

interface CardCTAButton {
  label: string;
  href: string;
  icon?: string;
}

interface CardCTAProps {
  badge: string;
  title: string;
  description: string;
  primaryButton: CardCTAButton;
  secondaryButton: CardCTAButton;
  glow?: "top" | "center";
}

export default function CardCTA({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
  glow = "center",
}: CardCTAProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative overflow-hidden py-20">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          glow === "top"
            ? "bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.08),transparent_70%)]"
            : "bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.08),transparent_70%)]"
        )}
      />
      <Container>
        <div
          ref={ref}
          className={cn(
            "relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f0f0f] via-[#141414] to-[#1a3a1a] px-6 py-14 text-center shadow-2xl transition-all duration-700 md:px-12 lg:px-16 lg:py-20",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm">
              <span aria-hidden="true">🐾</span>
              {badge}
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {title}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={primaryButton.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-semibold text-[#0f0f0f] transition-all duration-300 hover:bg-white/90 hover:shadow-lg hover:shadow-white/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/50 active:scale-[0.97]"
              >
                {primaryButton.icon && (
                  <span aria-hidden="true">{primaryButton.icon}</span>
                )}
                {primaryButton.label}
              </a>
              <a
                href={secondaryButton.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40 active:scale-[0.97]"
              >
                {secondaryButton.icon && (
                  <span aria-hidden="true">{secondaryButton.icon}</span>
                )}
                {secondaryButton.label}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
