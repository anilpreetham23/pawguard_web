import Container from "@/components/layout/container";

export default function Hero() {
  return (
    <section className="py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border px-4 py-1 text-sm font-medium">
            🐾 Every Paw Deserves a Home
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
            Find Your New Best Friend.
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            PawGuard connects rescued animals with loving families, helping
            every pet find a safe and caring forever home.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-lg bg-black px-6 py-3 text-white transition hover:opacity-90">
              Adopt a Pet
            </button>

            <button className="rounded-lg border px-6 py-3 transition hover:bg-gray-100">
              Report Lost Pet
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}