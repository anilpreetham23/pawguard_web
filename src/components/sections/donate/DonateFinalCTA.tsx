import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { donateFinalCtaContent } from "@/constants/donate";

export default function DonateFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#08140f] py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.2),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {donateFinalCtaContent.badge}
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {donateFinalCtaContent.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {donateFinalCtaContent.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={donateFinalCtaContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
              )}
            >
              <Heart className="size-4" aria-hidden="true" />
              {donateFinalCtaContent.primaryButton.label}
            </Link>
            <Link
              href={donateFinalCtaContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {donateFinalCtaContent.secondaryButton.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
