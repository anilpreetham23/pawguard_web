"use client";

import { PhoneCall, Siren } from "lucide-react";
import Link from "next/link";
import Container from "@/components/layout/container";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import { locationsToEmergencyContacts } from "@/services/api/contact/mapper";

export default function EmergencyBanner() {
  const locationsQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.locations,
    queryFn: () => contactService.getContactLocations(),
  });

  const contacts = locationsQuery.data
    ? locationsToEmergencyContacts(locationsQuery.data)
    : [];

  if (locationsQuery.isPending) {
    return (
      <section className="py-20">
        <Container>
          <div
            className="h-64 animate-pulse rounded-2xl border border-rose-200 bg-rose-50"
            role="status"
            aria-label="Loading emergency banner"
          >
            <span className="sr-only">Loading emergency banner...</span>
          </div>
        </Container>
      </section>
    );
  }

  if (locationsQuery.isError || contacts.length === 0) return null;

  return (
    <section className="py-20">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-rose-200 bg-rose-50">
          <div className="grid gap-8 p-8 md:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-rose-600 shadow-lg shadow-rose-600/30">
                <Siren className="size-8 text-white" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-rose-950 md:text-3xl">
                  Animal Emergency?
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-rose-800/80">
                  For injured, trapped, or endangered animals, call our 24/7
                  emergency lines right away. Every minute matters.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contacts.map((contact) => (
                <div
                  key={contact.label}
                  className="rounded-xl border border-rose-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                    {contact.label}
                  </p>
                  <a
                    href={`tel:${contact.number.replace(/[^\d+]/g, "")}`}
                    className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-rose-950 transition-colors hover:text-rose-600 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-rose-400/50 rounded"
                  >
                    <PhoneCall className="size-4" aria-hidden="true" />
                    {contact.number}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {contact.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-rose-200 bg-white/60 px-8 py-4">
            <p className="text-center text-sm text-rose-800/80">
              Not an emergency? Use the{" "}
              <Link
                href="/rescue"
                className="font-semibold text-rose-600 underline-offset-4 hover:underline"
              >
                rescue report form
              </Link>{" "}
              and our team will respond during business hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
