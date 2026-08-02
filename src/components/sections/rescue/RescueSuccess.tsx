import Link from "next/link";
import { CheckCircle2, Clock, Home, Radar, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface RescueSuccessProps {
  caseNumber: string;
  estimatedResponseMinutes: number;
}

function formatEta(minutes: number) {
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.round(minutes / 60);
  return `${hours} hour${hours === 1 ? "" : "s"}`;
}

export default function RescueSuccess({
  caseNumber,
  estimatedResponseMinutes,
}: RescueSuccessProps) {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative flex justify-center bg-gradient-to-b from-red-50 to-transparent px-6 pb-0 pt-12">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -m-6 rounded-full bg-red-500/10 blur-2xl"
                />
                <div className="relative flex size-24 items-center justify-center rounded-full bg-red-100">
                  <CheckCircle2
                    className="size-12 text-red-600"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 pb-8 text-center md:px-10">
              <h1 className="mt-6 text-2xl font-bold tracking-tight md:text-3xl">
                Rescue Report Submitted!
              </h1>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-muted-foreground">
                Thank you for acting quickly. Your report has been received and
                our dispatch team has been notified. Someone will reach out to
                you at the contact number you provided.
              </p>

              <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-xl border border-dashed border-red-300 bg-red-50 px-8 py-4">
                <span className="text-xs uppercase tracking-wider text-red-700/70">
                  Case ID
                </span>
                <span className="text-xl font-bold tracking-wide text-red-700">
                  {caseNumber}
                </span>
              </div>

              <div className="mt-8 space-y-3 rounded-xl border bg-card p-5 text-left">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-red-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Estimated response time:{" "}
                    </span>
                    About {formatEta(estimatedResponseMinutes)}. Critical cases
                    are prioritized and dispatched first.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Siren
                    className="mt-0.5 size-4 shrink-0 text-red-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    In an immediate emergency, call our 24/7 hotline — you can
                    quote your case ID for faster coordination.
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
                  href="/rescue"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 bg-red-600 px-7 text-white hover:bg-red-500"
                  )}
                >
                  <Radar className="size-4" aria-hidden="true" />
                  Track Rescue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
