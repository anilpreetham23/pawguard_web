"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  List,
  Lock,
  MapPin,
  Search,
  ShieldAlert,
} from "lucide-react";
import Container from "@/components/layout/container";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import Pagination from "@/components/sections/adopt/Pagination";
import PetCard from "@/components/sections/lost-found/PetCard";
import PetCardSkeleton from "@/components/sections/lost-found/PetCardSkeleton";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { lostFoundService } from "@/services/api/lost-found";
import {
  lostFoundAnimalTypeOptions,
  lostFoundStatusOptions,
  PAGE_SIZE,
} from "@/constants/lostFound";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { LostFoundKind, LostFoundStatus } from "@/types";
import type { Species } from "@/lib/api";

interface PetListProps {
  kind: LostFoundKind;
  initialQuery?: string;
}

const SEARCH_DEBOUNCE_MS = 400;

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

function SignInPrompt({ kind }: { kind: LostFoundKind }) {
  const isLost = kind === "lost";
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Sign in to browse {isLost ? "lost" : "found"} pets
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Live {isLost ? "lost" : "found"} pet reports are available to signed-in
        PawGuard members. Sign in to help reunite pets with their families.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href={isLost ? "/login?next=/lost-found/lost" : "/login?next=/lost-found/found"}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Sign In
        </Link>
        <Link
          href={isLost ? "/register?next=/lost-found/lost" : "/register?next=/lost-found/found"}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

function PermissionNotice({ kind }: { kind: LostFoundKind }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <ShieldAlert
          className="size-7 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        {kind === "lost" ? "Lost" : "Found"} pet access not granted yet
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account is signed in, but it doesn&apos;t have the
        &quot;public:read&quot; permission required to view{" "}
        {kind === "lost" ? "lost" : "found"} pet reports yet. Please contact
        PawGuard support to request access.
      </p>
    </div>
  );
}

export default function PetList({ kind, initialQuery = "" }: PetListProps) {
  const { status } = useAuth();
  const [query, setQuery] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [speciesFilter, setSpeciesFilter] = useState<Species | "all">("all");
  const [statusFilter, setStatusFilter] = useState<LostFoundStatus | "all">(
    "all"
  );

  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const isAuthenticated = status === "authenticated";

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(query);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSpeciesChange = useCallback((value: Species | "all") => {
    setSpeciesFilter(value);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((value: LostFoundStatus | "all") => {
    setStatusFilter(value);
    setPage(1);
  }, []);

  const queryParams = useMemo(
    () => ({
      page,
      page_size: PAGE_SIZE,
      sort_by: "created_at",
      sort_order: "desc" as const,
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(speciesFilter !== "all" ? { species: speciesFilter } : {}),
      ...(statusFilter !== "all" ? { status: statusFilter } : {}),
    }),
    [debouncedSearch, speciesFilter, statusFilter, page]
  );

  const petsQuery = useApiQuery({
    queryKey: ["lost-found", "reports", kind, queryParams] as const,
    queryFn: () => lostFoundService.getReports(kind, queryParams),
    enabled: isAuthenticated,
  });

  const errorMessage = useApiErrorMessage(petsQuery.error);
  const isPermissionError = petsQuery.error?.isForbidden === true;
  const pets = petsQuery.data?.items ?? [];
  const total = petsQuery.data?.meta.total ?? 0;
  const totalPages = Math.max(1, petsQuery.data?.meta.total_pages ?? 1);
  const safePage = Math.min(page, totalPages);

  const handleRetry = useCallback(() => {
    void petsQuery.refetch();
  }, [petsQuery]);

  const isFiltered =
    query.trim() !== "" ||
    speciesFilter !== "all" ||
    statusFilter !== "all";

  const resetFilters = () => {
    setQuery("");
    setDebouncedSearch("");
    setSpeciesFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  return (
    <section className="py-10 md:py-14">
      <Container>
        {status === "unauthenticated" ? (
          <SignInPrompt kind={kind} />
        ) : (
          <>
            <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                <div className="flex-1">
                  <label
                    htmlFor="pet-search"
                    className="mb-2 block text-sm font-medium"
                  >
                    Search pets
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id="pet-search"
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1);
                      }}
                      placeholder="Search by pet name, breed, color, or location..."
                      className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="filter-animal-type"
                      className="mb-2 block text-sm font-medium"
                    >
                      Animal
                    </label>
                    <select
                      id="filter-animal-type"
                      value={speciesFilter}
                      onChange={(e) =>
                        handleSpeciesChange(e.target.value as Species | "all")
                      }
                      className={selectClass}
                    >
                      {lostFoundAnimalTypeOptions.map((option) => (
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
                      Status
                    </label>
                    <select
                      id="filter-status"
                      value={statusFilter}
                      onChange={(e) =>
                        handleStatusChange(
                          e.target.value as LostFoundStatus | "all"
                        )
                      }
                      className={selectClass}
                    >
                      {lostFoundStatusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                {petsQuery.isPending ? (
                  "Loading listings..."
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                      {total}
                    </span>{" "}
                    {kind === "lost" ? "lost pets" : "found pets"}
                    {isFiltered && " matching your filters"}
                  </>
                )}
              </p>
              <div
                className="flex items-center gap-1 rounded-lg border border-input p-1"
                role="group"
                aria-label="Results view"
              >
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-pressed={view === "grid"}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    view === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <LayoutGrid className="size-3.5" aria-hidden="true" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-pressed={view === "list"}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    view === "list"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <List className="size-3.5" aria-hidden="true" />
                  List
                </button>
              </div>
            </div>

            {petsQuery.isPending ? (
              <div
                className={cn(
                  "mt-6",
                  view === "grid"
                    ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid gap-6 lg:grid-cols-2"
                )}
                role="status"
                aria-label="Loading pet listings"
              >
                {Array.from({ length: PAGE_SIZE }, (_, i) => (
                  <PetCardSkeleton key={i} />
                ))}
                <span className="sr-only">Loading pet listings...</span>
              </div>
            ) : isPermissionError ? (
              <div className="mt-6">
                <PermissionNotice kind={kind} />
              </div>
            ) : petsQuery.error ? (
              <ErrorState
                className="mt-6"
                message={
                  errorMessage ?? "We couldn't load the pet listings right now."
                }
                onRetry={handleRetry}
              />
            ) : pets.length === 0 ? (
              <EmptyState
                className="mt-6"
                title="No matches found"
                description={
                  isFiltered
                    ? "Try adjusting your search or clearing the filters to see more listings."
                    : "There are no listings here right now. Check back soon or report a pet to start one."
                }
                actionLabel={isFiltered ? "Clear All Filters" : undefined}
                onAction={isFiltered ? resetFilters : undefined}
              />
            ) : (
              <>
                <div
                  className={cn(
                    "mt-6",
                    view === "grid"
                      ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                      : "grid gap-6 lg:grid-cols-2"
                  )}
                >
                  {pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} />
                  ))}
                </div>
                <div className="mt-10">
                  <Pagination
                    currentPage={safePage}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              </>
            )}

            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              Locations shown are approximate for everyone&apos;s safety.
            </p>
          </>
        )}
      </Container>
    </section>
  );
}
