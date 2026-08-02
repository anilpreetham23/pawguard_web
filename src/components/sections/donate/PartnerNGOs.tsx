"use client";

import { useCallback, useState } from "react";
import { AlertCircle, ExternalLink, Handshake } from "lucide-react";
import Container from "@/components/layout/container";
import { partnerNGOs } from "@/data/donate";
import { cn } from "@/lib/utils";
import type { PartnerNGO } from "@/types";

const toneClasses: Record<string, string> = {
  amber: "bg-amber-100 text-amber-700",
  sky: "bg-sky-100 text-sky-700",
  teal: "bg-teal-100 text-teal-700",
  violet: "bg-violet-100 text-violet-700",
  rose: "bg-rose-100 text-rose-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

export default function PartnerNGOs() {
  const [partners, setPartners] = useState<PartnerNGO[]>(partnerNGOs);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRetry = useCallback(() => {
    setPartners(partnerNGOs);
    setLoading(false);
    setError(null);
  }, []);

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <Handshake className="size-4" aria-hidden="true" />
            Our Partner NGOs
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Trusted Partners on the Ground
          </h2>
          <p className="mt-4 text-muted-foreground">
            Your donations reach animals through our network of vetted rescue
            organizations and shelters across the country.
          </p>
        </div>

        {loading ? (
          <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Loading partner organizations"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="flex items-center gap-4 rounded-2xl border bg-card p-6 shadow-sm"
              >
                <div className="size-14 shrink-0 animate-pulse rounded-full bg-muted" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-full animate-pulse rounded bg-muted" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
            <span className="sr-only">Loading partner organizations...</span>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
            <AlertCircle
              className="size-10 text-destructive"
              aria-hidden="true"
            />
            <p className="mt-4 text-sm text-muted-foreground">{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex items-start gap-4 rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span
                  className={cn(
                    "flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-bold",
                    toneClasses[partner.tone] ?? "bg-primary/10 text-primary"
                  )}
                  aria-hidden="true"
                >
                  {partner.initials}
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{partner.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {partner.location}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {partner.description}
                  </p>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded"
                  >
                    Visit website
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
