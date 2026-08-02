import {
  BookOpen,
  Briefcase,
  PawPrint,
  UsersRound,
} from "lucide-react";
import Container from "@/components/layout/container";
import { volunteerTrainingItems } from "@/constants/community";
import type { VolunteerTrainingItem } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  PawPrint,
  Briefcase,
  UsersRound,
};

export default function VolunteerTraining() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            🎓 Training
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            We&apos;ll Get You Ready
          </h2>
          <p className="mt-4 text-muted-foreground">
            A structured, supportive onboarding program ensures every volunteer
            starts confident and safe — whether you&apos;ve worked with animals
            for years or never.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {volunteerTrainingItems.map(
            (item: VolunteerTrainingItem, index) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={item.title}
                  className="relative rounded-2xl border bg-card p-6 shadow-sm"
                >
                  <span className="absolute right-5 top-5 text-4xl font-extrabold text-violet-100">
                    {index + 1}
                  </span>
                  <span className="relative flex size-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {item.duration}
                  </span>
                </div>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
}
