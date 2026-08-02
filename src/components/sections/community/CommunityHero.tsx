import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { communityHeroContent } from "@/constants/community";

export default function CommunityHero() {
  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.12),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {communityHeroContent.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {communityHeroContent.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {communityHeroContent.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={communityHeroContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-violet-600 px-7 text-white hover:bg-violet-500"
              )}
            >
              <HeartHandshake className="size-4" aria-hidden="true" />
              {communityHeroContent.primaryButton.label}
            </Link>
            <Link
              href={communityHeroContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {communityHeroContent.secondaryButton.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
