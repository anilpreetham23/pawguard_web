import {
  BadgeCheck,
  CalendarDays,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/layout/container";
import { volunteerRequirements } from "@/constants/community";
import type { VolunteerRequirement } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  CalendarDays,
  ShieldCheck,
  BadgeCheck,
  HeartHandshake,
};

export default function VolunteerRequirements() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <ShieldCheck className="size-4 text-violet-600" aria-hidden="true" />
              Getting Started
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              What We Ask of Our Volunteers
            </h2>
            <p className="mt-4 text-muted-foreground">
              We keep the bar low so anyone can join, and high enough that we
              can rely on one another. Here&apos;s what we look for:
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {volunteerRequirements.map(
                (requirement: VolunteerRequirement) => {
                  const Icon = iconMap[requirement.icon];
                  return (
                    <div
                      key={requirement.title}
                      className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                        {Icon ? (
                          <Icon className="size-5" aria-hidden="true" />
                        ) : null}
                      </span>
                      <div>
                        <h3 className="font-semibold">{requirement.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {requirement.description}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#100a1f] p-8 md:p-10">
            <h3 className="text-xl font-bold text-white">
              Not sure where to start?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Book a 15-minute call with our volunteer coordinator. We&apos;ll
              walk through the opportunities and find the perfect fit for your
              skills and schedule — no strings attached.
            </p>
            <a
              href="#apply"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet-500/50"
            >
              Chat With a Coordinator
            </a>
            <p className="mt-4 text-xs text-white/40">
              Average response time: under 24 hours.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
