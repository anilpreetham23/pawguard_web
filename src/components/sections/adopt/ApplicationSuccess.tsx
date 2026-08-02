import Link from "next/link";
import { CheckCircle2, Clock, Mail, Home } from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface ApplicationSuccessProps {
  applicationNumber: string;
}

export default function ApplicationSuccess({
  applicationNumber,
}: ApplicationSuccessProps) {
  const referenceLabel =
    applicationNumber === "Application reference unavailable"
      ? applicationNumber
      : applicationNumber.slice(0, 13).toUpperCase();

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
                Application Submitted!
              </h1>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-muted-foreground">
                Thank you for your interest in adopting through PawGuard. Your
                application has been received and our team is already working
                on it.
              </p>

              <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-xl border border-dashed border-primary/30 bg-primary/5 px-8 py-4">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  Application Reference
                </span>
                <span className="font-mono text-xl font-bold tracking-wide">
                  {referenceLabel}
                </span>
              </div>

              <div className="mt-8 space-y-3 rounded-xl border bg-card p-5 text-left">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      Review timeline:
                    </span>{" "}
                    Our adoption team typically reviews applications within
                    2&ndash;5 business days.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    Keep an eye on your inbox &mdash; we&apos;ll contact you
                    with next steps and to schedule a meet and greet.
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
                  href="/adoption"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 px-7"
                  )}
                >
                  Browse More Pets
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
