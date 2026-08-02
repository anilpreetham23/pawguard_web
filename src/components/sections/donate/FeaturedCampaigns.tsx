"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Heart } from "lucide-react";
import Container from "@/components/layout/container";
import CampaignCard from "@/components/sections/donate/CampaignCard";
import CampaignCardSkeleton from "@/components/sections/donate/CampaignCardSkeleton";
import { featuredCampaigns } from "@/data/donate";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DonationCampaign } from "@/types";

export default function FeaturedCampaigns() {
  const [campaigns, setCampaigns] =
    useState<DonationCampaign[]>(featuredCampaigns);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRetry = useCallback(() => {
    setCampaigns(featuredCampaigns);
    setLoading(false);
    setError(null);
  }, []);

  return (
    <section id="campaigns" className="bg-gray-50 py-20">
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Featured Campaigns
            </h2>
            <p className="mt-4 text-muted-foreground">
              Campaigns that need your support most right now. Every
              contribution, big or small, moves them closer to their goal.
            </p>
          </div>
          <Link
            href="/donate/campaigns"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View all campaigns
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            role="status"
            aria-label="Loading featured campaigns"
          >
            {Array.from({ length: 3 }, (_, i) => (
              <CampaignCardSkeleton key={i} />
            ))}
            <span className="sr-only">Loading featured campaigns...</span>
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
          <>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/donate/payment"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
                )}
              >
                <Heart className="size-4" aria-hidden="true" />
                Make a General Donation
              </Link>
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
