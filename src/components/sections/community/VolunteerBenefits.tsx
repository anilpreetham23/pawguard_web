import {
  Clock,
  GraduationCap,
  Heart,
  Users,
} from "lucide-react";
import Container from "@/components/layout/container";
import { volunteerBenefits } from "@/constants/community";
import type { VolunteerBenefit } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  GraduationCap,
  Users,
  Clock,
};

export default function VolunteerBenefits() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <Heart className="size-4 text-violet-600" aria-hidden="true" />
            Why Volunteer
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            The Benefits of Giving Back
          </h2>
          <p className="mt-4 text-muted-foreground">
            Volunteering is a two-way street — the animals gain a champion, and
            you gain purpose, skills, and a community.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {volunteerBenefits.map((benefit: VolunteerBenefit) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
