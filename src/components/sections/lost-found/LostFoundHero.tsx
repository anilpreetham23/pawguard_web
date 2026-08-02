"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PawPrint, Search } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { lostFoundHeroContent } from "@/constants/lostFound";

export default function LostFoundHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    router.push(term ? `/lost-found/lost?q=${encodeURIComponent(term)}` : "/lost-found/lost");
  };

  return (
    <section className="relative overflow-hidden bg-[#0f1518] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.12),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            {lostFoundHeroContent.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {lostFoundHeroContent.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
            {lostFoundHeroContent.description}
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
              placeholder={lostFoundHeroContent.searchPlaceholder}
              aria-label="Search lost pets"
              className="h-10 w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-400/50"
            >
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={lostFoundHeroContent.primaryButton.href}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 bg-sky-500 px-7 text-white hover:bg-sky-400"
              )}
            >
              <PawPrint className="size-4" aria-hidden="true" />
              {lostFoundHeroContent.primaryButton.label}
            </Link>
            <Link
              href={lostFoundHeroContent.secondaryButton.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/25 bg-white/5 px-7 text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              {lostFoundHeroContent.secondaryButton.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
