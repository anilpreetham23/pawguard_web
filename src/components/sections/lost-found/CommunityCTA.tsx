import Link from "next/link";
import { Footprints, PawPrint, Share2 } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { lostFoundCtaContent } from "@/constants/lostFound";

export default function CommunityCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0f1518] py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.18),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {lostFoundCtaContent.badge}
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {lostFoundCtaContent.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {lostFoundCtaContent.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={lostFoundCtaContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-sky-500 px-7 text-white hover:bg-sky-400"
              )}
            >
              <PawPrint className="size-4" aria-hidden="true" />
              {lostFoundCtaContent.primaryButton.label}
            </Link>
            <Link
              href={lostFoundCtaContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              <Footprints className="size-4" aria-hidden="true" />
              {lostFoundCtaContent.secondaryButton.label}
            </Link>
          </div>

          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-white/50">
            <Share2 className="size-4" aria-hidden="true" />
            Share every case you see — it takes seconds and saves homecomings.
          </p>
        </div>
      </Container>
    </section>
  );
}
