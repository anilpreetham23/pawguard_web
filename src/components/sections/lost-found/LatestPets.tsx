"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, ShieldAlert } from "lucide-react";
import Container from "@/components/layout/container";
import PetCard from "@/components/sections/lost-found/PetCard";
import PetCardSkeleton from "@/components/sections/lost-found/PetCardSkeleton";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { lostFoundService } from "@/services/api/lost-found";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LostFoundKind } from "@/types";

type Tab = "lost" | "found";

function SignInPrompt() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Sign in to see the latest reports
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Live lost &amp; found reports are available to signed-in PawGuard
        members. Sign in to help reunite pets with their families.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/login?next=/lost-found"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Sign In
        </Link>
        <Link
          href="/register?next=/lost-found"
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
        Lost &amp; Found access not granted yet
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account is signed in, but it doesn&apos;t have the
        &quot;public:read&quot; permission required to view lost &amp; found
        reports yet. Please contact PawGuard support to request access.
      </p>
    </div>
  );
}

export default function LatestPets() {
  const { status } = useAuth();
  const [tab, setTab] = useState<Tab>("lost");

  const isAuthenticated = status === "authenticated";

  const petsQuery = useApiQuery({
    queryKey: ["lost-found", "reports", tab, { page_size: 3 }] as const,
    queryFn: () =>
      lostFoundService.getReports(tab as LostFoundKind, {
        page_size: 3,
        sort_by: "created_at",
        sort_order: "desc",
      }),
    enabled: isAuthenticated,
  });

  const errorMessage = useApiErrorMessage(petsQuery.error);
  const isPermissionError = petsQuery.error?.isForbidden === true;
  const pets = petsQuery.data?.items ?? [];

  return (
    <section id="latest" className="bg-gray-50 py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Latest Lost &amp; Found
            </h2>
            <p className="mt-4 text-muted-foreground">
              Newest reports from our community. A quick share could be the
              difference between a worried owner and a happy reunion.
            </p>
          </div>
          <div
            className="flex w-fit items-center gap-1 rounded-lg border border-input bg-background p-1"
            role="tablist"
            aria-label="Pet listing type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "lost"}
              onClick={() => setTab("lost")}
              className={cn(
                "inline-flex h-9 items-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                tab === "lost"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              Lost Pets
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "found"}
              onClick={() => setTab("found")}
              className={cn(
                "inline-flex h-9 items-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                tab === "found"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              Found Pets
            </button>
          </div>
        </div>

        {status === "unauthenticated" ? (
          <SignInPrompt />
        ) : petsQuery.isPending ? (
          <div
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            role="status"
            aria-label="Loading latest pet listings"
          >
            {Array.from({ length: 3 }, (_, i) => (
              <PetCardSkeleton key={i} />
            ))}
            <span className="sr-only">Loading latest pet listings...</span>
          </div>
        ) : isPermissionError ? (
          <PermissionNotice />
        ) : petsQuery.error ? (
          <ErrorState
            message={
              errorMessage ?? "We couldn't load the latest pet listings right now."
            }
            onRetry={() => void petsQuery.refetch()}
          />
        ) : pets.length === 0 ? (
          <EmptyState
            title="No recent listings"
            description="There are no recent reports right now. Check back soon or report a pet to start one."
          />
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href={tab === "lost" ? "/lost-found/lost" : "/lost-found/found"}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 px-7"
                )}
              >
                View all {tab === "lost" ? "lost" : "found"} pets
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={
                  tab === "lost"
                    ? "/lost-found/report-found"
                    : "/lost-found/report-lost"
                }
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-11 px-7"
                )}
              >
                {tab === "lost" ? "Report a Found Pet" : "Report a Lost Pet"}
              </Link>
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
