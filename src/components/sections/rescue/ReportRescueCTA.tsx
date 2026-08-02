import Link from "next/link";
import { ArrowRight, Siren, LifeBuoy } from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function ReportRescueCTA() {
  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#160d10] via-[#1a1113] to-[#2a1618] px-6 py-14 text-center shadow-2xl md:px-12 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-medium text-red-300">
              <Siren className="size-3.5" aria-hidden="true" />
              Need immediate help?
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Report an Animal Rescue
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
              Spotted an animal in need? Tell us what you see and our network
              of volunteers and shelters will respond. Every minute counts.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/rescue/report"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-12 bg-red-600 px-8 text-white hover:bg-red-500"
                )}
              >
                <Siren className="size-4" aria-hidden="true" />
                Report a Rescue Now
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/rescue#guidelines"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 border-white/25 bg-white/5 px-8 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
                )}
              >
                <LifeBuoy className="size-4" aria-hidden="true" />
                Emergency Guidelines
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
