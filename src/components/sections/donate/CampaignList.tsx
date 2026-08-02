"use client";

import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Container from "@/components/layout/container";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import CampaignCard from "@/components/sections/donate/CampaignCard";
import CampaignCardSkeleton from "@/components/sections/donate/CampaignCardSkeleton";
import { donationCampaigns } from "@/data/donate";
import {
  campaignCategoryOptions,
  campaignStatusOptions,
  PAGE_SIZE_CAMPAIGNS,
} from "@/constants/donate";
import type {
  CampaignCategory,
  DonationCampaign,
  DonationCampaignStatus,
} from "@/types";

interface CampaignListProps {
  initialQuery?: string;
  initialCategory?: CampaignCategory | "all";
  initialStatus?: DonationCampaignStatus | "all";
}

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

export default function CampaignList({
  initialQuery = "",
  initialCategory = "all",
  initialStatus = "all",
}: CampaignListProps) {
  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(
    donationCampaigns
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CampaignCategory | "all">(
    initialCategory
  );
  const [status, setStatus] = useState<DonationCampaignStatus | "all">(
    initialStatus
  );
  const [page, setPage] = useState(1);

  const handleRetry = useCallback(() => {
    setCampaigns(donationCampaigns);
    setLoading(false);
    setError(null);
  }, []);

  const filteredCampaigns = useMemo(() => {
    const term = query.trim().toLowerCase();
    return campaigns.filter((campaign) => {
      if (
        term &&
        ![campaign.title, campaign.shortDescription, campaign.location]
          .join(" ")
          .toLowerCase()
          .includes(term)
      ) {
        return false;
      }
      if (category !== "all" && campaign.category !== category) return false;
      if (status !== "all" && campaign.status !== status) return false;
      return true;
    });
  }, [campaigns, query, category, status]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCampaigns.length / PAGE_SIZE_CAMPAIGNS)
  );
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredCampaigns.slice(
    (safePage - 1) * PAGE_SIZE_CAMPAIGNS,
    safePage * PAGE_SIZE_CAMPAIGNS
  );

  const isFiltered =
    query.trim() !== "" || category !== "all" || status !== "all";

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setPage(1);
  };

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label
                htmlFor="campaign-search"
                className="mb-2 block text-sm font-medium"
              >
                Search campaigns
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="campaign-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by title, cause, or location..."
                  className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="filter-category"
                  className="mb-2 block text-sm font-medium"
                >
                  Category
                </label>
                <select
                  id="filter-category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as CampaignCategory | "all");
                    setPage(1);
                  }}
                  className={selectClass}
                >
                  {campaignCategoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-status"
                  className="mb-2 block text-sm font-medium"
                >
                  Progress
                </label>
                <select
                  id="filter-status"
                  value={status}
                  onChange={(e) => {
                    setStatus(
                      e.target.value as DonationCampaignStatus | "all"
                    );
                    setPage(1);
                  }}
                  className={selectClass}
                >
                  {campaignStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {loading ? "…" : filteredCampaigns.length}
            </span>{" "}
            campaign{filteredCampaigns.length === 1 ? "" : "s"}
            {isFiltered && !loading && " matching your filters"}
          </p>
        </div>

        {loading ? (
          <div
            className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            role="status"
            aria-label="Loading campaigns"
          >
            {Array.from({ length: PAGE_SIZE_CAMPAIGNS }, (_, i) => (
              <CampaignCardSkeleton key={i} />
            ))}
            <span className="sr-only">Loading campaigns...</span>
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} className="mt-6" />
        ) : filteredCampaigns.length === 0 ? (
          <EmptyState
            className="mt-6"
            title="No campaigns found"
            description={
              isFiltered
                ? "Try adjusting your search or clearing the filters to see more campaigns."
                : "There are no campaigns right now. Check back soon!"
            }
            actionLabel={isFiltered ? "Clear All Filters" : undefined}
            onAction={isFiltered ? resetFilters : undefined}
          />
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}

        {!loading && !error && totalPages > 1 && (
          <nav
            className="mt-10 flex items-center justify-center gap-2"
            aria-label="Campaign pagination"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={safePage === 1}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 text-sm text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={safePage === totalPages}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}
