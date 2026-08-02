import { BadgeCheck, Building2, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { Shelter } from "@/types";

interface AssignedShelterCardProps {
  shelter: Shelter;
}

export default function AssignedShelterCard({
  shelter,
}: AssignedShelterCardProps) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Assigned Shelter
      </h2>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Building2 className="size-5 text-primary" aria-hidden="true" />
          </span>
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              {shelter.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {shelter.verified && (
                <span className="inline-flex items-center gap-1 text-emerald-600">
                  <BadgeCheck className="size-3.5" aria-hidden="true" />
                  Verified
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        <p className="flex items-center gap-2.5">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {shelter.address}
        </p>
        <a
          href={`tel:${shelter.phone.replace(/[^+\d]/g, "")}`}
          className="flex items-center gap-2.5 transition-colors hover:text-foreground"
        >
          <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {shelter.phone}
        </a>
        <a
          href={`mailto:${shelter.email}`}
          className="flex items-center gap-2.5 transition-colors hover:text-foreground"
        >
          <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {shelter.email}
        </a>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <a
          href={`tel:${shelter.phone.replace(/[^+\d]/g, "")}`}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-10 px-4"
          )}
        >
          <Phone className="size-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={`mailto:${shelter.email}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-10 px-4"
          )}
        >
          <Mail className="size-4" aria-hidden="true" />
          Email
        </a>
      </div>
    </div>
  );
}
