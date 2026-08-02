"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Heart,
  History,
  Home,
  Loader2,
  Share2,
} from "lucide-react";
import Container from "@/components/layout/container";
import DonationImpactSummary from "@/components/sections/donate/DonationImpactSummary";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatAmount } from "@/lib/donate";
import { donationService } from "@/services/api/donation";
import type { DonationFrequency } from "@/types";
import { siteConfig } from "@/config/site";

interface DonateSuccessProps {
  donationId: string | null;
  amount: number;
  frequency: DonationFrequency;
  campaignTitle?: string;
}

export default function DonateSuccess({
  donationId,
  amount,
  frequency,
  campaignTitle,
}: DonateSuccessProps) {
  const [receiptState, setReceiptState] = useState<
    "idle" | "loading" | "error"
  >("idle");

  const reference = donationId ?? "DON-PENDING";

  const handleDownloadReceipt = async () => {
    if (!donationId) return;
    setReceiptState("loading");
    try {
      const receipt = await donationService.getReceiptUrl(donationId);
      window.open(receipt.download_url, "_blank", "noopener,noreferrer");
      setReceiptState("idle");
    } catch {
      setReceiptState("error");
    }
  };

  const handleShare = async () => {
    const shareText = `I just donated ${formatAmount(
      amount,
      "INR"
    )} to PawGuard to help rescue and care for animals in need!`;
    const donateUrl = `${siteConfig.url}/donate`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "PawGuard Donation",
          text: shareText,
          url: donateUrl,
        });
      } catch {
        /* user cancelled the share sheet */
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareText} ${donateUrl}`);
    }
  };

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative flex justify-center bg-gradient-to-b from-emerald-50 to-transparent px-6 pb-0 pt-12">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -m-6 rounded-full bg-emerald-500/10 blur-2xl"
                />
                <div className="relative flex size-24 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2
                    className="size-12 text-emerald-600"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 pb-8 text-center md:px-10">
              <h1 className="mt-6 text-2xl font-bold tracking-tight md:text-3xl">
                Thank You for Your Generosity!
              </h1>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-muted-foreground">
                Your{" "}
                <span className="font-semibold text-foreground">
                  {formatAmount(amount, "INR")}
                </span>
                {frequency === "monthly" ? " monthly " : " "}
                donation{frequency === "monthly" ? " will be" : " has been"}{" "}
                received{frequency === "once" ? "." : " and will repeat monthly."}{" "}
                {campaignTitle
                  ? `It's funding "${campaignTitle}" — thank you for standing with these animals.`
                  : "Thank you for standing with animals in need."}
              </p>

              <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-xl border border-dashed border-emerald-300 bg-emerald-50 px-8 py-4">
                <span className="text-xs uppercase tracking-wider text-emerald-700/70">
                  Donation Reference
                </span>
                <span className="max-w-full break-all text-xl font-bold tracking-wide text-emerald-700">
                  {reference}
                </span>
              </div>

              <div className="mt-8">
                <DonationImpactSummary amount={amount} frequency={frequency} />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  disabled={!donationId || receiptState === "loading"}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-7"
                  )}
                >
                  {receiptState === "loading" ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Download className="size-4" aria-hidden="true" />
                  )}
                  Download Receipt
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-7"
                  )}
                >
                  <Share2 className="size-4" aria-hidden="true" />
                  Share My Contribution
                </button>
              </div>

              {receiptState === "error" && (
                <p className="mt-3 text-sm text-destructive" role="alert">
                  We couldn&apos;t fetch your receipt right now. You can
                  download it anytime from your donation history.
                </p>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/donate/history"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-7"
                  )}
                >
                  <History className="size-4" aria-hidden="true" />
                  View My Donations
                </Link>
                <Link
                  href="/"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-7"
                  )}
                >
                  <Home className="size-4" aria-hidden="true" />
                  Return Home
                </Link>
                <Link
                  href="/donate/campaigns"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 bg-emerald-500 px-7 text-white hover:bg-emerald-400"
                  )}
                >
                  <Heart className="size-4" aria-hidden="true" />
                  Browse Campaigns
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
