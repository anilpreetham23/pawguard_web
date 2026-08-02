import Link from "next/link";
import {
  CheckCircle2,
  Footprints,
  Heart,
  Home,
  PawPrint,
} from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { LostFoundKind } from "@/types";

interface LostFoundSuccessProps {
  caseNumber: string;
  kind: LostFoundKind;
}

export default function LostFoundSuccess({
  caseNumber,
  kind,
}: LostFoundSuccessProps) {
  const isLost = kind === "lost";

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative flex justify-center bg-gradient-to-b from-sky-50 to-transparent px-6 pb-0 pt-12">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -m-6 rounded-full bg-sky-500/10 blur-2xl"
                />
                <div className="relative flex size-24 items-center justify-center rounded-full bg-sky-100">
                  <CheckCircle2
                    className="size-12 text-sky-600"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 pb-8 text-center md:px-10">
              <h1 className="mt-6 text-2xl font-bold tracking-tight md:text-3xl">
                {isLost
                  ? "Lost Pet Report Submitted!"
                  : "Found Pet Report Submitted!"}
              </h1>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-muted-foreground">
                {isLost
                  ? "Thank you for acting fast. Your report is now live and our community has been notified. We'll contact you at the number you provided if there's a match."
                  : "Thank you for helping this pet! Your report is now live so its family can find it. We'll contact you if an owner is matched."}
              </p>

              <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-xl border border-dashed border-sky-300 bg-sky-50 px-8 py-4">
                <span className="text-xs uppercase tracking-wider text-sky-700/70">
                  Case ID
                </span>
                <span className="text-xl font-bold tracking-wide text-sky-700">
                  {caseNumber}
                </span>
              </div>

              <div className="mt-8 space-y-3 rounded-xl border bg-card p-5 text-left">
                <div className="flex items-start gap-3">
                  {isLost ? (
                    <PawPrint
                      className="mt-0.5 size-4 shrink-0 text-sky-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Footprints
                      className="mt-0.5 size-4 shrink-0 text-sky-600"
                      aria-hidden="true"
                    />
                  )}
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      What happens next:{" "}
                    </span>
                    {isLost
                      ? "Share your case widely — most lost pets are found because someone shared a post."
                      : "Keep the animal safe and comfortable. Check our lost pets list regularly for a match."}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Heart
                    className="mt-0.5 size-4 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    Always verify identity before reuniting and arrange to meet
                    in a safe, public place.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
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
                  href={isLost ? "/lost-found/lost" : "/lost-found/found"}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 bg-sky-500 px-7 text-white hover:bg-sky-400"
                  )}
                >
                  {isLost ? "Browse Found Pets" : "Browse Lost Pets"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
