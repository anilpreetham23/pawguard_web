"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Lock, Search, ShieldAlert, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import RescueCard from "@/components/sections/rescue/RescueCard";
import RescueCardSkeleton from "@/components/sections/rescue/RescueCardSkeleton";
import Pagination from "@/components/sections/adopt/Pagination";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { rescueService } from "@/services/api/rescue";
import { rescueRequestToCase } from "@/services/api/rescue/mapper";
import { RESCUE_PAGE_SIZE, rescueStatusOptions } from "@/constants/rescue";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { RescueStatus } from "@/types";
import type { RescueQueryParams } from "@/lib/api";

const SEARCH_DEBOUNCE_MS = 400;

function SignInPrompt() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Sign in to follow rescue cases
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Live rescue cases are available to signed-in PawGuard members. Sign in
        to follow active missions near you.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/login?next=/rescue"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Sign In
        </Link>
        <Link
          href="/register?next=/rescue"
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

function PermissionNotice() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <ShieldAlert
          className="size-7 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Rescue access not granted yet
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account is signed in, but it doesn&apos;t have the
        &quot;rescue:read&quot; permission required to view rescue cases yet.
        Please contact PawGuard support to request access.
      </p>
    </div>
  );
}

export default function LatestRescueCases() {
  const { status } = useAuth();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RescueStatus | "all">("all");
  const [page, setPage] = useState(1);

  const isAuthenticated = status === "authenticated";

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const handleStatusChange = useCallback(
    (value: RescueStatus | "all") => {
      setStatusFilter(value);
      setPage(1);
    },
    []
  );

  const queryParams = useMemo<RescueQueryParams>(
    () => ({
      page,
      page_size: RESCUE_PAGE_SIZE,
      sort_by: "created_at",
      sort_order: "desc",
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(statusFilter !== "all" ? { status: statusFilter } : {}),
    }),
    [debouncedSearch, statusFilter, page]
  );

  const casesQuery = useApiQuery({
    queryKey: ["rescue", "cases", queryParams] as const,
    queryFn: () => rescueService.listCases(queryParams),
    enabled: isAuthenticated,
    select: (result) => ({
      ...result,
      items: result.items.map(rescueRequestToCase),
    }),
  });

  const errorMessage = useApiErrorMessage(casesQuery.error);
  const isPermissionError = casesQuery.error?.isForbidden === true;
  const cases = casesQuery.data?.items ?? [];
  const total = casesQuery.data?.meta.total ?? 0;
  const totalPages = Math.max(1, casesQuery.data?.meta.total_pages ?? 1);
  const safePage = Math.min(page, totalPages);

  const handleRetry = useCallback(() => {
    void casesQuery.refetch();
  }, [casesQuery]);

  return (
    <section id="cases" className="bg-gray-50 py-20">
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Latest Rescue Cases
            </h2>
            <p className="mt-4 text-muted-foreground">
              Follow active rescue missions happening in communities near you.
              Every case is a life waiting for a second chance.
            </p>
          </div>
          <Link
            href="/rescue/report"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-11 shrink-0 bg-red-600 px-6 text-white hover:bg-red-500"
            )}
          >
            <Siren className="size-4" aria-hidden="true" />
            Report a Rescue
          </Link>
        </div>

        {status === "unauthenticated" ? (
          <SignInPrompt />
        ) : (
          <>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative w-full md:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by ticket number, reporter, phone, or location..."
                  aria-label="Search rescue cases"
                  className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                />
              </div>
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="sr-only">Filter by status</span>
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    handleStatusChange(
                      e.target.value as RescueStatus | "all"
                    )
                  }
                  className="h-11 rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                >
                  <option value="all">All statuses</option>
                  {rescueStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <p
              className="mb-6 text-sm text-muted-foreground"
              aria-live="polite"
            >
              {casesQuery.isPending
                ? "Loading rescue cases..."
                : `${total} ${total === 1 ? "case" : "cases"} found`}
            </p>

            {casesQuery.isPending ? (
              <div
                className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                role="status"
                aria-label="Loading rescue cases"
              >
                {Array.from({ length: RESCUE_PAGE_SIZE }, (_, i) => (
                  <RescueCardSkeleton key={i} />
                ))}
                <span className="sr-only">Loading rescue cases...</span>
              </div>
            ) : isPermissionError ? (
              <PermissionNotice />
            ) : casesQuery.error ? (
              <ErrorState
                message={
                  errorMessage ?? "We couldn't load rescue cases right now."
                }
                onRetry={handleRetry}
              />
            ) : cases.length === 0 ? (
              <EmptyState
                title="No rescue cases found"
                description="We couldn't find any rescue cases matching your current search or filter. Try a different keyword or status."
                actionLabel="Clear Search"
                onAction={() => {
                  setSearch("");
                  setDebouncedSearch("");
                  setStatusFilter("all");
                  setPage(1);
                }}
              />
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {cases.map((rescueCase) => (
                    <RescueCard key={rescueCase.id} rescueCase={rescueCase} />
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
          </>
        )}
      </Container>
    </section>
  );
}
