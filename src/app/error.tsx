"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle
              className="size-8 text-destructive"
              aria-hidden="true"
            />
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight md:text-4xl">
            Something went wrong
          </h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            We hit a snag while loading this page. Please try again — if the
            problem persists, our support team is happy to help.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              <RefreshCw className="mr-2 size-4" aria-hidden="true" />
              Try Again
            </button>
            <Link
              href="/contact/support"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })
              )}
            >
              Contact Support
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
