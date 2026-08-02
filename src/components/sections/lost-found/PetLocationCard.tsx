import { MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LostFoundCase } from "@/types";

interface PetLocationCardProps {
  pet: LostFoundCase;
}

export default function PetLocationCard({ pet }: PetLocationCardProps) {
  const isLost = pet.kind === "lost";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    pet.location
  )}`;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {isLost ? "Last Seen Location" : "Found Location"}
      </h2>
      <p className="mt-3 flex items-start gap-2 text-sm font-medium">
        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        {pet.location}
      </p>

      <div
        className="relative mt-5 flex h-48 flex-col items-center justify-center overflow-hidden rounded-xl border bg-gray-50 text-center"
        role="img"
        aria-label={`Map placeholder for the ${isLost ? "last seen" : "found"} location of this pet`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:24px_24px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.08),transparent_60%)]"
        />
        <span className="relative flex size-11 items-center justify-center rounded-full bg-sky-100 shadow-md">
          <MapPin className="size-5 text-sky-600" aria-hidden="true" />
        </span>
        <p className="relative mt-3 text-sm font-medium">Approximate location</p>
        <p className="relative mt-1 max-w-xs px-4 text-xs text-muted-foreground">
          Exact address is shared privately to keep everyone safe.
        </p>
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-input bg-background text-sm font-medium transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        )}
      >
        <Navigation className="size-4" aria-hidden="true" />
        Open in Maps
      </a>
    </div>
  );
}
