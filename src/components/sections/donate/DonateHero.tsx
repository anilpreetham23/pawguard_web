"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, Search } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { donateHeroContent } from "@/constants/donate";

export default function DonateHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    router.push(
      term ? `/donate/campaigns?q=${encodeURIComponent(term)}` : "/donate/campaigns"
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#08140f] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.12),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {donateHeroContent.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {donateHeroContent.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {donateHeroContent.description}
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur-sm focus-within:border-white/30"
            role="search"
          >
            <Search
              className="ml-2 size-5 shrink-0 text-white/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search campaigns by title, category, or location..."
              aria-label="Search donation campaigns"
              className="h-10 w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-400/50"
            >
              <Search className="size-4" aria-hidden="true" />
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={donateHeroContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
              )}
            >
              <Heart className="size-4" aria-hidden="true" />
              {donateHeroContent.primaryButton.label}
            </Link>
            <Link
              href={donateHeroContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {donateHeroContent.secondaryButton.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
