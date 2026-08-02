"use client";

import { useCallback } from "react";
import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Siren,
} from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import {
  directionsUrl,
  parseServices,
  partnerEmoji,
  partnerTone,
} from "@/services/api/contact/mapper";
import { toneClasses } from "@/components/sections/contact/tones";
import { cn } from "@/lib/utils";
import type { VeterinaryPartnerResponse } from "@/lib/api";

export default function VeterinaryNetworkSection() {
  const partnersQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.veterinaryNetwork,
    queryFn: () => contactService.getVeterinaryPartners(),
  });

  const handleRetry = useCallback(() => {
    void partnersQuery.refetch();
  }, [partnersQuery]);

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="🏥 Veterinary Network"
          title="Partner Veterinary Clinics"
          description="Trusted clinics PawGuard works with for emergency and ongoing animal care."
        />

        {partnersQuery.isPending ? (
          <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Loading veterinary network"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl border bg-card"
              />
            ))}
            <span className="sr-only">Loading veterinary network...</span>
          </div>
        ) : partnersQuery.isError ? (
          <ErrorState message={partnersQuery.error.message} onRetry={handleRetry} />
        ) : (partnersQuery.data ?? []).length === 0 ? (
          <EmptyState
            title="No partner clinics listed"
            description="We're building out our veterinary partner network. Check back soon for clinics near you."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(partnersQuery.data ?? [])
              .filter((partner) => partner.is_active)
              .map((partner) => (
                <VeterinaryCard key={partner.id} partner={partner} />
              ))}
          </div>
        )}
      </Container>
    </section>
  );
}

function VeterinaryCard({ partner }: { partner: VeterinaryPartnerResponse }) {
  const tone = partnerTone(partner.name);
  const emoji = partnerEmoji(partner.name);
  const services = parseServices(partner.services);
  const hasCoordinates =
    typeof partner.latitude === "number" &&
    typeof partner.longitude === "number";

  return (
    <article className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl text-2xl",
            toneClasses[tone] ?? "bg-muted"
          )}
          aria-hidden="true"
        >
          {emoji}
        </span>
        {partner.is_emergency ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600">
            <Siren className="size-3" aria-hidden="true" />
            Emergency
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
            Routine Care
          </span>
        )}
      </div>

      <h3 className="mt-4 flex items-center gap-2 text-lg font-semibold">
        <Building2 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        {partner.name}
      </h3>

      <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
        <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>{partner.address}</span>
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <a
          href={`tel:${partner.phone.replace(/[^\d+]/g, "")}`}
          className="flex items-center gap-2 text-foreground transition-colors hover:text-cyan-600"
        >
          <Phone className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          {partner.phone}
        </a>
        {partner.email && (
          <a
            href={`mailto:${partner.email}`}
            className="flex items-center gap-2 text-foreground transition-colors hover:text-cyan-600"
          >
            <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            {partner.email}
          </a>
        )}
      </div>

      {services.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {services.map((service) => (
            <span
              key={service}
              className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {service}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-5">
        {hasCoordinates ? (
          <a
            href={directionsUrl(partner.latitude!, partner.longitude!)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-cyan-400/50"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get Directions
          </a>
        ) : (
          <p className="flex items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-2.5 text-xs text-muted-foreground">
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Map coordinates not available
          </p>
        )}
      </div>
    </article>
  );
}
