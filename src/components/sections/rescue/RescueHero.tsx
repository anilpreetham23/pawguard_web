import Link from "next/link";
import { PhoneCall, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { rescueHeroContent } from "@/constants/rescue";

export default function RescueHero() {
  return (
    <section className="relative overflow-hidden bg-[#160d10] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.12),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {rescueHeroContent.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {rescueHeroContent.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {rescueHeroContent.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={rescueHeroContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-red-600 px-7 text-white hover:bg-red-500"
              )}
            >
              <Siren className="size-4" aria-hidden="true" />
              {rescueHeroContent.primaryButton.label}
            </Link>
            <Link
              href={rescueHeroContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {rescueHeroContent.secondaryButton.label}
            </Link>
          </div>

          <div className="mt-12 inline-flex flex-col items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-8 py-5 backdrop-blur-sm sm:flex-row sm:gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-red-300">
              Emergency Line
            </span>
            <a
              href={`tel:${rescueHeroContent.emergencyLine.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 text-xl font-bold text-white transition-colors hover:text-red-300 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-red-500/50 rounded-lg"
            >
              <PhoneCall className="size-5 text-red-300" aria-hidden="true" />
              {rescueHeroContent.emergencyLine}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
