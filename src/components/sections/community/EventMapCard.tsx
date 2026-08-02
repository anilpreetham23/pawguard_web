import { MapPin } from "lucide-react";
import { MapPlaceholder } from "@/components/sections/community/form-elements";
import type { CommunityEvent } from "@/types";

interface EventMapCardProps {
  event: CommunityEvent;
}

export default function EventMapCard({ event }: EventMapCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <MapPin className="size-4" aria-hidden="true" />
        Location
      </h2>
      <div className="mt-4">
        <p className="font-semibold">{event.location}</p>
        <p className="mt-1 text-sm text-muted-foreground">{event.address}</p>
      </div>
      <div className="mt-4">
        <MapPlaceholder
          label={`Map placeholder showing the location of ${event.title}`}
          description="The interactive map with directions will be available on this page once event registration opens."
        />
      </div>
    </div>
  );
}
