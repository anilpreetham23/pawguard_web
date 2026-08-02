import Container from "@/components/layout/container";

export default function PetHero() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,197,94,0.06),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.05),transparent_60%)]"
      />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            🐾 Adopt with PawGuard
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Find Your Perfect Companion
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every pet has a story. Browse our verified shelters and rescue
            organizations to find the animal that will become part of your
            family.
          </p>
        </div>
      </Container>
    </section>
  );
}
