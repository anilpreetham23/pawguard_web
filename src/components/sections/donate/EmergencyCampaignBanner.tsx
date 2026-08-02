import Link from "next/link";
import { ArrowRight, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { donateEmergencyBannerContent } from "@/constants/donate";

export default function EmergencyCampaignBanner() {
  return (
    <section className="relative overflow-hidden bg-[#160d0d] py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.1),transparent_55%)]"
      />
      <Container>
        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-1.5 text-sm font-medium text-red-200">
              <Siren className="size-4" aria-hidden="true" />
              {donateEmergencyBannerContent.badge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {donateEmergencyBannerContent.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              {donateEmergencyBannerContent.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href={donateEmergencyBannerContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-red-600 px-7 text-white hover:bg-red-500"
              )}
            >
              <Siren className="size-4" aria-hidden="true" />
              {donateEmergencyBannerContent.primaryButton.label}
            </Link>
            <Link
              href={donateEmergencyBannerContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {donateEmergencyBannerContent.secondaryButton.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
