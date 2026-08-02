"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X, Lock, ShieldAlert } from "lucide-react";
import Container from "@/components/layout/container";
import ErrorState from "@/components/shared/ErrorState";
import SearchBar from "@/components/sections/adopt/SearchBar";
import SortDropdown from "@/components/sections/adopt/SortDropdown";
import ViewToggle from "@/components/sections/adopt/ViewToggle";
import FilterSidebar from "@/components/sections/adopt/FilterSidebar";
import PetGrid from "@/components/sections/adopt/PetGrid";
import Pagination from "@/components/sections/adopt/Pagination";
import LoadingSkeleton from "@/components/sections/adopt/LoadingSkeleton";
import EmptyState from "@/components/sections/adopt/EmptyState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { adoptionService } from "@/services/api/adoption";
import { dogProfileToPet } from "@/services/api/adoption/mapper";
import { PAGE_SIZE } from "@/constants/adoption";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Pet, PetFilters, PetView, SortOption } from "@/types";
import type { DogQueryParams } from "@/lib/api";

const defaultFilters: PetFilters = {
  search: "",
  breed: "all",
  gender: "all",
  temperament: "all",
  availability: "all",
};

/** Map the UI availability filter to backend `GET /dogs` query params. */
function availabilityToParams(availability: PetFilters["availability"]): Pick<
  DogQueryParams,
  "is_adoptable" | "status"
> {
  switch (availability) {
    case "available":
      return { is_adoptable: true };
    case "adopted":
      return { status: "adopted" };
    case "recent":
      return { is_adoptable: false };
    default:
      return {};
  }
}

function sortToParams(sort: SortOption): Pick<DogQueryParams, "sort_by" | "sort_order"> {
  switch (sort) {
    case "name-asc":
      return { sort_by: "name", sort_order: "asc" };
    case "name-desc":
      return { sort_by: "name", sort_order: "desc" };
    case "recent":
    default:
      return { sort_by: "created_at", sort_order: "desc" };
  }
}

/** Sign-in prompt shown to anonymous visitors. */
function SignInPrompt() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">Sign in to browse adoptable dogs</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Our adoptable dog listings are available to signed-in PawGuard members.
        Create a free account or sign in to start your adoption journey.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/login?next=/adoption"
          className={cn(buttonVariants({ variant: "default", size: "lg" }), "h-11 px-7")}
        >
          Sign In
        </Link>
        <Link
          href="/register?next=/adoption"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-7")}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

/** Permission notice shown when the account lacks `public:read`. */
function PermissionNotice() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <ShieldAlert className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">Adoption access not granted yet</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account is signed in, but it doesn&apos;t have the &quot;public:read&quot;
        permission required to browse adoptable dogs yet. Please contact PawGuard
        support to request access.
      </p>
    </div>
  );
}

export default function PetListing() {
  const { status } = useAuth();
  const [filters, setFilters] = useState<PetFilters>(defaultFilters);
  const [sort, setSort] = useState<SortOption>("recent");
  const [view, setView] = useState<PetView>("grid");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const isAuthenticated = status === "authenticated";

  const queryParams = useMemo<DogQueryParams>(() => {
    const availability = availabilityToParams(filters.availability);
    return {
      ...availability,
      page,
      page_size: PAGE_SIZE,
      ...sortToParams(sort),
      ...(filters.search.trim() ? { search: filters.search.trim() } : {}),
      ...(filters.breed !== "all" ? { breed: filters.breed } : {}),
      ...(filters.gender !== "all" ? { gender: filters.gender } : {}),
      ...(filters.temperament !== "all" ? { temperament: filters.temperament } : {}),
    };
  }, [filters, sort, page]);

  const petsQuery = useApiQuery({
    queryKey: ["adoption", "pets", queryParams] as const,
    queryFn: () => adoptionService.listDogs(queryParams),
    enabled: isAuthenticated,
    select: (page) => ({
      ...page,
      items: page.items.map(dogProfileToPet),
    }),
  });

  const optionsQuery = useApiQuery({
    queryKey: ["adoption", "filter-options"] as const,
    queryFn: () =>
      adoptionService.listDogs({ page_size: 100, sort_by: "created_at", sort_order: "desc" }),
    enabled: isAuthenticated,
    select: (page) => {
      const breeds = Array.from(
        new Set(page.items.map((d) => d.breed).filter((b): b is string => Boolean(b)))
      ).sort();
      const temperaments = Array.from(
        new Set(
          page.items.map((d) => d.temperament).filter((t): t is string => Boolean(t))
        )
      ).sort();
      return { breeds, temperaments };
    },
  });

  const breeds = optionsQuery.data?.breeds ?? [];
  const temperaments = optionsQuery.data?.temperaments ?? [];
  const pets: Pet[] = petsQuery.data?.items ?? [];
  const totalPages = Math.max(1, petsQuery.data?.meta.total_pages ?? 1);
  const safePage = Math.min(page, totalPages);
  const errorMessage = useApiErrorMessage(petsQuery.error);
  const isPermissionError = petsQuery.error?.isForbidden === true;

  const updateFilter = useCallback((partial: Partial<PetFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    setPage(1);
  }, []);

  const handleSortChange = useCallback((value: SortOption) => {
    setSort(value);
    setPage(1);
  }, []);

  const handleRetry = useCallback(() => {
    void petsQuery.refetch();
  }, [petsQuery]);

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="space-y-8">
          {status === "unauthenticated" ? (
            <SignInPrompt />
          ) : (
            <>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <SearchBar
                  value={filters.search}
                  onChange={(value) => updateFilter({ search: value })}
                />
                <div className="flex flex-wrap items-center gap-3">
                  <SortDropdown value={sort} onChange={handleSortChange} />
                  <ViewToggle view={view} onChange={setView} />
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
                  >
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    Filters
                  </button>
                </div>
              </div>

              <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
                <aside className="hidden lg:block">
                  <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border bg-card p-6 shadow-sm">
                    <FilterSidebar
                      filters={filters}
                      breeds={breeds}
                      temperaments={temperaments}
                      onChange={updateFilter}
                      onReset={resetFilters}
                    />
                  </div>
                </aside>

                <div className="min-w-0">
                  <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">
                    {petsQuery.isPending
                      ? "Loading available pets..."
                      : `${petsQuery.data?.meta.total ?? 0} ${
                          (petsQuery.data?.meta.total ?? 0) === 1 ? "pet" : "pets"
                        } found`}
                  </p>

                  {petsQuery.isPending ? (
                    <LoadingSkeleton />
                  ) : isPermissionError ? (
                    <PermissionNotice />
                  ) : petsQuery.error ? (
                    <ErrorState message={errorMessage ?? "Unable to load pets."} onRetry={handleRetry} />
                  ) : pets.length === 0 ? (
                    <EmptyState onReset={resetFilters} />
                  ) : (
                    <>
                      <PetGrid pets={pets} view={view} />
                      <div className="mt-10">
                        <Pagination
                          currentPage={safePage}
                          totalPages={totalPages}
                          onPageChange={setPage}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </Container>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pet filters"
            className="absolute right-0 top-0 flex h-full w-[320px] max-w-[85vw] flex-col bg-card shadow-xl"
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <FilterSidebar
                filters={filters}
                breeds={breeds}
                temperaments={temperaments}
                onChange={updateFilter}
                onReset={resetFilters}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
