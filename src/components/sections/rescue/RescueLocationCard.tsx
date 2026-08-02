import { MapPin, Navigation, Landmark, Crosshair } from "lucide-react";
import type { RescueCase } from "@/types";

interface RescueLocationCardProps {
  rescueCase: RescueCase;
}

export default function RescueLocationCard({
  rescueCase,
}: RescueLocationCardProps) {
  const { location } = rescueCase;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold">Rescue Location</h2>

      <div className="relative mt-6 flex h-44 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
        />
        <span className="relative flex size-11 items-center justify-center rounded-full bg-red-100 shadow-md">
          <MapPin className="size-5 text-red-600" aria-hidden="true" />
        </span>
        <p className="relative mt-3 text-sm font-medium">{location.area}</p>
        <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
          Map preview — coordinates {location.coordinates}
        </p>
      </div>

      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Address</dt>
            <dd className="mt-0.5 font-medium">{location.address}</dd>
          </div>
        </div>
        {location.landmark && (
          <div className="flex items-start gap-3">
            <Landmark
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs text-muted-foreground">Landmark</dt>
              <dd className="mt-0.5 font-medium">{location.landmark}</dd>
            </div>
          </div>
        )}
        <div className="flex items-start gap-3">
          <Crosshair className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Coordinates</dt>
            <dd className="mt-0.5 font-medium">{location.coordinates}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Navigation className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <dt className="text-xs text-muted-foreground">Directions</dt>
            <dd className="mt-0.5 text-muted-foreground">
              Responders use the coordinates above to navigate to the scene.
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
