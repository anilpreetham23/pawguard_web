import { Mail, PhoneCall, ShieldCheck, UserRound } from "lucide-react";
import type { LostFoundCase } from "@/types";

interface PetContactCardProps {
  pet: LostFoundCase;
}

export default function PetContactCard({ pet }: PetContactCardProps) {
  const isLost = pet.kind === "lost";
  const telHref = pet.contactNumber.replace(/[^+\d]/g, "");
  const hasPhone = telHref.length > 0;
  const hasEmail = pet.email.length > 0;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {isLost ? "Contact the Owner" : "Contact the Finder"}
      </h2>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UserRound className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold">{pet.reporterName}</p>
          <p className="text-xs text-muted-foreground">
            {isLost ? "Pet owner" : "Person who found the pet"}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {hasPhone ? (
          <a
            href={`tel:${telHref}`}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-600 text-sm font-semibold text-white transition-colors hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <PhoneCall className="size-4" aria-hidden="true" />
            {pet.contactNumber}
          </a>
        ) : (
          <span
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gray-100 text-sm font-semibold text-gray-400"
            aria-disabled="true"
          >
            <PhoneCall className="size-4" aria-hidden="true" />
            Contact via email
          </span>
        )}
        {hasEmail ? (
          <a
            href={`mailto:${pet.email}`}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-input bg-background text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Mail className="size-4" aria-hidden="true" />
            Send an Email
          </a>
        ) : null}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Always verify ownership before reuniting and meet in a public place.
        Report suspicious behavior to PawGuard.
      </p>
    </div>
  );
}
