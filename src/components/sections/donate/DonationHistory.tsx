"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  History as HistoryIcon,
  Loader2,
  Lock,
  Receipt,
} from "lucide-react";
import Container from "@/components/layout/container";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { AuthLoading } from "@/components/auth/guards";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage, QUERY_KEYS } from "@/lib/api";
import { formatApiDate } from "@/lib/api";
import { formatAmount } from "@/lib/donate";
import { donationService } from "@/services/api/donation";
import {
  donationStatusLabels,
  donationTypeLabels,
  getDonationStatusTone,
} from "@/constants/donate";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { DonationResponse } from "@/lib/api";

function SignInPrompt() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Sign in to view your donations
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Your donation history is linked to your PawGuard account. Sign in
            to track your giving and download receipts.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login?next=/donate/history"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/register?next=/donate/history"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Create an Account
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DonationRow({ donation }: { donation: DonationResponse }) {
  const [receiptState, setReceiptState] = useState<
    "idle" | "loading" | "error"
  >("idle");

  const handleReceipt = async () => {
    setReceiptState("loading");
    try {
      const receipt = await donationService.getReceiptUrl(donation.id);
      window.open(receipt.download_url, "_blank", "noopener,noreferrer");
      setReceiptState("idle");
    } catch {
      setReceiptState("error");
    }
  };

  return (
    <li className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-100"
          >
            <Heart className="size-5 text-emerald-600" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-lg font-bold text-foreground">
                {formatAmount(donation.amount, donation.currency)}
              </p>
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                  getDonationStatusTone(donation.status)
                )}
              >
                {donationStatusLabels[donation.status] ?? donation.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {donationTypeLabels[donation.donation_type] ??
                donation.donation_type}{" "}
              · {formatApiDate(donation.created_at)}
            </p>
            {donation.transaction_id && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                Transaction: {donation.transaction_id}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {donation.notes && (
            <p className="max-w-[240px] truncate text-xs text-muted-foreground sm:text-right">
              {donation.notes}
            </p>
          )}
          <button
            type="button"
            onClick={handleReceipt}
            disabled={receiptState === "loading"}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
          >
            {receiptState === "loading" ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Receipt className="size-4" aria-hidden="true" />
            )}
            Receipt
          </button>
        </div>
      </div>

      {receiptState === "error" && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          We couldn&apos;t fetch this receipt right now. Please try again later.
        </p>
      )}
    </li>
  );
}

export default function DonationHistory() {
  const router = useRouter();
  const { status } = useAuth();

  const historyQuery = useApiQuery({
    queryKey: QUERY_KEYS.donation.history,
    queryFn: () => donationService.getDonationHistory(),
    enabled: status === "authenticated",
  });

  const errorMessage = useApiErrorMessage(historyQuery.error);
  const donations = historyQuery.data ?? [];

  const handleRetry = useCallback(() => {
    void historyQuery.refetch();
  }, [historyQuery]);

  if (status === "loading") {
    return <AuthLoading label="Loading your donations…" />;
  }

  if (status === "unauthenticated") {
    return <SignInPrompt />;
  }

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <HistoryIcon
                className="size-4 text-emerald-600"
                aria-hidden="true"
              />
              Donation History
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              My Donations
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Every gift you&apos;ve made to PawGuard, with the latest status
              and a downloadable receipt.
            </p>
          </div>

          {historyQuery.isPending ? (
            <div className="space-y-4" role="status" aria-label="Loading donations">
              {Array.from({ length: 3 }, (_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border bg-muted/50"
                />
              ))}
              <span className="sr-only">Loading donations...</span>
            </div>
          ) : historyQuery.error ? (
            <ErrorState
              message={
                errorMessage ?? "We couldn't load your donations right now."
              }
              onRetry={handleRetry}
            />
          ) : donations.length === 0 ? (
            <EmptyState
              title="No donations yet"
              description="When you make a donation, it will show up here with its status and a receipt you can download."
              actionLabel="Make a Donation"
              onAction={() => {
                router.push("/donate/payment");
              }}
            />
          ) : (
            <>
              <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
                {donations.length}{" "}
                {donations.length === 1 ? "donation" : "donations"} found
              </p>
              <ul className="space-y-4">
                {donations.map((donation) => (
                  <DonationRow key={donation.id} donation={donation} />
                ))}
              </ul>
              <div className="mt-8 text-center">
                <Link
                  href="/donate/payment"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
                  )}
                >
                  <Heart className="size-4" aria-hidden="true" />
                  Make Another Donation
                </Link>
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
