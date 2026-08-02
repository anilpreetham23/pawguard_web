import Link from "next/link";
import { Home, PawPrint } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#0b1518] py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
            <PawPrint className="size-4" aria-hidden="true" />
            404 — Page Not Found
          </span>

          <h1 className="mt-8 text-6xl font-extrabold tracking-tight text-white md:text-8xl">
            Lost.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/60">
            The page you&apos;re looking for has wandered off. Let&apos;s get
            you back to a place where every pet finds a home.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              <Home className="mr-2 size-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/adoption"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "w-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto",
                })
              )}
            >
              <PawPrint className="mr-2 size-4" aria-hidden="true" />
              Meet Our Pets
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
