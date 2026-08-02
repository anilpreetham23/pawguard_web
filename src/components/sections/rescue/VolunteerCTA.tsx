import Link from "next/link";
import { HandHeart, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { volunteerCtaContent } from "@/constants/rescue";

export default function VolunteerCTA() {
  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f0f0f] via-[#141414] to-[#1a3a1a] px-6 py-14 text-center shadow-2xl md:px-12 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm">
              {volunteerCtaContent.badge}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {volunteerCtaContent.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              {volunteerCtaContent.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={volunteerCtaContent.primaryButton.href}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-12 bg-white px-8 text-[#0f0f0f] hover:bg-white/90"
                )}
              >
                <HandHeart className="size-4" aria-hidden="true" />
                {volunteerCtaContent.primaryButton.label}
              </Link>
              <Link
                href={volunteerCtaContent.secondaryButton.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 border-white/25 bg-white/5 px-8 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
                )}
              >
                <Siren className="size-4" aria-hidden="true" />
                {volunteerCtaContent.secondaryButton.label}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
