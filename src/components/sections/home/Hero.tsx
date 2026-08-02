import Link from "next/link";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border px-4 py-1 text-sm font-medium">
            🐾 Every Paw Deserves a Home
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
            Find Your New Best Friend...
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            PawGuard connects rescued animals with loving families, helping
            every pet find a safe and caring forever home.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/adoption"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-12 px-8 text-base"
              )}
            >
              Adopt a Pet
            </Link>

            <Link
              href="/lost-found/report-lost"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 px-8 text-base"
              )}
            >
              Report Lost Pet
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
