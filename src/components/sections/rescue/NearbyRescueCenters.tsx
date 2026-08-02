import Container from "@/components/layout/container";
import RescueCenterCard from "@/components/sections/rescue/RescueCenterCard";
import { rescueCenters } from "@/data/rescue";

export default function NearbyRescueCenters() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Nearby Rescue Centers
          </h2>
          <p className="mt-4 text-muted-foreground">
            These verified partners can shelter, treat, and rehabilitate
            rescued animals in your area.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rescueCenters.map((center) => (
            <RescueCenterCard key={center.id} center={center} />
          ))}
        </div>
      </Container>
    </section>
  );
}
