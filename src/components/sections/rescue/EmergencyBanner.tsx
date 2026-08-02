import Link from "next/link";
import { PhoneCall, Siren } from "lucide-react";
import Container from "@/components/layout/container";
import { emergencyContacts } from "@/constants/rescue";

export default function EmergencyBanner() {
  const hotline = emergencyContacts[0];

  return (
    <section
      className="bg-red-600 text-white"
      role="region"
      aria-label="Animal emergency hotline"
    >
      <Container>
        <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Siren
              className="size-6 shrink-0 animate-pulse"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold md:text-base">
              Animal in danger right now? Our rescue team is on call 24/7.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${hotline.number.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 text-lg font-bold transition-colors hover:text-red-100 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/50 rounded-lg"
            >
              <PhoneCall className="size-5" aria-hidden="true" />
              {hotline.number}
            </a>
            <Link
              href="/rescue/report"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-red-700 transition-all duration-300 hover:bg-red-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/50"
            >
              Report Now
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
