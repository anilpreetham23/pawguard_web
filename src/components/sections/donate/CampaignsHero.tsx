import { Heart } from "lucide-react";
import Container from "@/components/layout/container";

interface CampaignsHeroProps {
  initialQuery?: string;
}

export default function CampaignsHero({ initialQuery }: CampaignsHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#08140f] py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.1),transparent_55%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <Heart className="size-4" aria-hidden="true" />
            Active Campaigns
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Fund a Cause You Care About
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            Explore campaigns funding emergency rescue, medical care, shelter,
            food, and community education. Filter by cause and progress to find
            the impact you want to make.
          </p>
          {initialQuery && (
            <p className="mt-4 text-sm text-emerald-300">
              Showing results for &ldquo;{initialQuery}&rdquo;
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
