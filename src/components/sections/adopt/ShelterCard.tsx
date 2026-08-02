import { Building2, Mail, MapPin, Phone, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { Shelter } from "@/types";

interface ShelterCardProps {
  shelter: Shelter;
}

export default function ShelterCard({ shelter }: ShelterCardProps) {
  const hasAddress = Boolean(shelter.address);
  const hasPhone = Boolean(shelter.phone);
  const hasEmail = Boolean(shelter.email);

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
            <Building2 className="size-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              {shelter.name}
              {shelter.verified && (
                <span
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600"
                  title="Verified shelter"
                >
                  <BadgeCheck className="size-4" aria-hidden="true" />
                  Verified
                </span>
              )}
            </h2>
            <p className="text-sm text-muted-foreground">Listed Shelter</p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-muted-foreground">
        {hasAddress && (
          <p className="flex items-center gap-3">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {shelter.address}
          </p>
        )}
        {hasPhone && (
          <a href={`tel:${shelter.phone}`} className="flex items-center gap-3 transition-colors hover:text-foreground">
            <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {shelter.phone}
          </a>
        )}
        {hasEmail && (
          <a
            href={`mailto:${shelter.email}`}
            className="flex items-center gap-3 transition-colors hover:text-foreground"
          >
            <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {shelter.email}
          </a>
        )}
        {!hasAddress && !hasPhone && !hasEmail && (
          <p>
            Contact our adoption team through the application for shelter
            details.
          </p>
        )}
      </div>

      {hasEmail && (
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${shelter.email}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 px-5"
            )}
          >
            Contact Shelter
          </a>
          {hasPhone && (
            <a
              href={`tel:${shelter.phone}`}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "h-10 px-5"
              )}
            >
              Call Shelter
            </a>
          )}
        </div>
      )}
    </div>
  );
}
