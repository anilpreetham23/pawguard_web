import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  Heart,
  Home,
  MessageSquareHeart,
  Users,
} from "lucide-react";
import Container from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface VolunteerSuccessProps {
  registrationNumber: string | null;
}

export default function VolunteerSuccess({
  registrationNumber,
}: VolunteerSuccessProps) {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative flex justify-center bg-gradient-to-b from-violet-50 to-transparent px-6 pb-0 pt-12">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -m-6 rounded-full bg-violet-500/10 blur-2xl"
                />
                <div className="relative flex size-24 items-center justify-center rounded-full bg-violet-100">
                  <CheckCircle2
                    className="size-12 text-violet-600"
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
                Thank you for stepping up to volunteer. Our volunteer
                coordinator will review your application and reach out to you
                within 48 hours.
              </p>

              {registrationNumber && (
                <div className="mx-auto mt-6 inline-flex flex-col items-center gap-1 rounded-xl border border-dashed border-violet-300 bg-violet-50 px-8 py-4">
                  <span className="text-xs uppercase tracking-wider text-violet-700/70">
                    Registration ID
                  </span>
                  <span className="text-xl font-bold tracking-wide text-violet-700">
                    {registrationNumber}
                  </span>
                </div>
              )}

              <div className="mt-8 space-y-3 rounded-xl border bg-card p-5 text-left">
                <div className="flex items-start gap-3">
                  <MessageSquareHeart
                    className="mt-0.5 size-4 shrink-0 text-violet-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      What happens next:{" "}
                    </span>
                    You&apos;ll receive an email with next steps, including
                    onboarding training dates and the coordinator&apos;s contact.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarDays
                    className="mt-0.5 size-4 shrink-0 text-violet-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    While you wait, browse upcoming community events and join an
                    adoption drive to see the work up close.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Heart
                    className="mt-0.5 size-4 shrink-0 text-violet-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted-foreground">
                    Every application brings us one step closer to a world where
                    no animal waits for a second chance.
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
                  href="/community/events"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 bg-violet-600 px-7 text-white hover:bg-violet-500"
                  )}
                >
                  <Users className="size-4" aria-hidden="true" />
                  Browse Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
