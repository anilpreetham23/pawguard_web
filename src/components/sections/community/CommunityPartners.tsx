import { Handshake } from "lucide-react";
import Container from "@/components/layout/container";
import PartnerCard from "@/components/sections/donate/PartnerCard";
import type { PartnerNGO } from "@/types";

interface CommunityPartnersProps {
  partners: PartnerNGO[];
}

export default function CommunityPartners({
  partners,
}: CommunityPartnersProps) {
  if (partners.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <Handshake className="size-4 text-violet-600" aria-hidden="true" />
            Partner Organizations
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Stronger Together
          </h2>
          <p className="mt-4 text-muted-foreground">
            We work hand-in-hand with shelters, rescues, and welfare
            organizations to multiply our impact.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </Container>
    </section>
  );
}
