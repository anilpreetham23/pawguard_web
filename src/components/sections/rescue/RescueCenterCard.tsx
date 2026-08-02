import { BadgeCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { RescueCenter } from "@/types";

interface RescueCenterCardProps {
  center: RescueCenter;
}

export default function RescueCenterCard({ center }: RescueCenterCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold">
            {center.name}
            {center.verified && (
              <span
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600"
                title="Verified rescue center"
              >
                <BadgeCheck className="size-4" aria-hidden="true" />
                Verified
              </span>
            )}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {center.distance} from your area
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        <p className="flex items-center gap-2.5">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {center.address}
        </p>
        <p className="flex items-center gap-2.5">
          <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {center.hours}
        </p>
        <a
          href={`tel:${center.phone.replace(/[^+\d]/g, "")}`}
          className="flex items-center gap-2.5 transition-colors hover:text-foreground"
        >
          <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {center.phone}
        </a>
        <a
          href={`mailto:${center.email}`}
          className="flex items-center gap-2.5 transition-colors hover:text-foreground"
        >
          <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {center.email}
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {center.services.map((service) => (
          <span
            key={service}
            className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
          >
            {service}
          </span>
        ))}
      </div>

      <div className="mt-6 flex gap-3 pt-1">
        <a
          href={`tel:${center.phone.replace(/[^+\d]/g, "")}`}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-10 flex-1 px-4"
          )}
        >
          <Phone className="size-4" aria-hidden="true" />
          Call Center
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            center.address
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-10 flex-1 px-4"
          )}
        >
          <MapPin className="size-4" aria-hidden="true" />
          Directions
        </a>
      </div>
    </div>
  );
}
