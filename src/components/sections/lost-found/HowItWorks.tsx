"use client";

import {
  ClipboardList,
  HeartHandshake,
  Megaphone,
  Users,
} from "lucide-react";
import Container from "@/components/layout/container";
import { howItWorksSteps } from "@/constants/lostFound";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ClipboardList,
  Megaphone,
  Users,
  HeartHandshake,
};

function StepCard({
  step,
  title,
  description,
  icon,
  index,
}: {
  step: number;
  title: string;
  description: string;
  icon: string;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();
  const Icon = iconMap[icon];

  return (
    <div
      ref={ref}
      className={cn(
        "relative rounded-2xl border bg-card p-6 shadow-sm transition-all duration-700",
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      )}
    >
      <span className="text-sm font-bold text-primary/40">
        Step {step}
      </span>
      <div className="mt-3 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
      </div>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <span className="absolute right-5 top-5 text-4xl font-extrabold text-foreground/5">
        {index + 1}
      </span>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            From Report to Reunion
          </h2>
          <p className="mt-4 text-muted-foreground">
            A simple process powered by a caring community. Here&apos;s how a lost
            pet finds its way home.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step, index) => (
            <StepCard
              key={step.title}
              step={index + 1}
              title={step.title}
              description={step.description}
              icon={step.icon}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
