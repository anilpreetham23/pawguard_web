"use client";

import Container from "@/components/layout/container";
import ContactForm from "@/components/sections/contact/ContactForm";
import { MapPlaceholder } from "@/components/sections/contact/form-elements";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import { primaryContactLocation } from "@/services/api/contact/mapper";

export default function ContactFormSection() {
  const locationsQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.locations,
    queryFn: () => contactService.getContactLocations(),
  });

  const primary = locationsQuery.data
    ? primaryContactLocation(locationsQuery.data)
    : null;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <ContactForm />

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Find Us
              </h2>
              <div className="mt-4">
                <MapPlaceholder
                  label={`Map showing ${primary?.name ?? "PawGuard's"} location`}
                  description={
                    primary?.address ??
                    "Our address will appear here once published."
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Response Promise
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>
                    <span className="font-medium text-foreground">General inquiries:</span>{" "}
                    within 24 hours
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                  <span>
                    <span className="font-medium text-foreground">Adoption & rescue:</span>{" "}
                    within 12 hours
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-rose-500" aria-hidden="true" />
                  <span>
                    <span className="font-medium text-foreground">Emergencies:</span>{" "}
                    use our 24/7 hotlines below
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
