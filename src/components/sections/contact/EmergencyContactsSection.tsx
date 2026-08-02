"use client";

import { useCallback } from "react";
import { PhoneCall, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import { locationsToEmergencyContacts } from "@/services/api/contact/mapper";

export default function EmergencyContactsSection() {
  const locationsQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.locations,
    queryFn: () => contactService.getContactLocations(),
  });

  const handleRetry = useCallback(() => {
    void locationsQuery.refetch();
  }, [locationsQuery]);

  const contacts = locationsQuery.data
    ? locationsToEmergencyContacts(locationsQuery.data)
    : [];

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="🚨 24/7 Hotlines"
          title="Emergency Contacts"
          description="For urgent animal situations, use these lines any time, day or night."
        />

        {locationsQuery.isPending ? (
          <div
            className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Loading emergency contacts"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-44 animate-pulse rounded-2xl border-2 border-rose-100 bg-card"
              />
            ))}
            <span className="sr-only">Loading emergency contacts...</span>
          </div>
        ) : locationsQuery.isError ? (
          <ErrorState message={locationsQuery.error.message} onRetry={handleRetry} />
        ) : contacts.length === 0 ? (
          <div className="mx-auto max-w-2xl">
            <EmptyState
              title="No emergency hotline published"
              description="There is no dedicated emergency hotline listed right now. For urgent animal situations, please use the rescue report form and our team will respond as quickly as possible."
            />
          </div>
        ) : (
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <div
                key={contact.label}
                className="group rounded-2xl border-2 border-rose-200 bg-rose-50/50 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg"
              >
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-rose-600 text-white shadow-md shadow-rose-600/30">
                  <Siren className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-rose-950">
                  {contact.label}
                </h3>
                <a
                  href={`tel:${contact.number.replace(/[^\d+]/g, "")}`}
                  className="mt-2 inline-flex items-center justify-center gap-2 text-lg font-bold text-rose-700 transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-rose-400/50 rounded"
                >
                  <PhoneCall className="size-4" aria-hidden="true" />
                  {contact.number}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {contact.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
