"use client";

import { useCallback } from "react";
import Container from "@/components/layout/container";
import ContactCard from "@/components/sections/contact/ContactCard";
import SectionHeading from "@/components/ui/section-heading";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import {
  contactLocationToInfoItems,
  primaryContactLocation,
} from "@/services/api/contact/mapper";

export default function ContactInfoCards() {
  const locationsQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.locations,
    queryFn: () => contactService.getContactLocations(),
  });

  const handleRetry = useCallback(() => {
    void locationsQuery.refetch();
  }, [locationsQuery]);

  const primary = locationsQuery.data
    ? primaryContactLocation(locationsQuery.data)
    : null;
  const items = primary ? contactLocationToInfoItems(primary) : [];

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="📌 Reach Us Directly"
          title="Contact Information"
          description="Pick the channel that suits you best — we're happy to hear from you however you reach out."
        />

        {locationsQuery.isPending ? (
          <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            role="status"
            aria-label="Loading contact information"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-48 animate-pulse rounded-2xl border bg-card"
              />
            ))}
            <span className="sr-only">Loading contact information...</span>
          </div>
        ) : locationsQuery.isError ? (
          <ErrorState message={locationsQuery.error.message} onRetry={handleRetry} />
        ) : items.length === 0 ? (
          <EmptyState
            title="No contact details available"
            description="We couldn't find published contact details right now. Please try again later or reach out through the form below."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <ContactCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
