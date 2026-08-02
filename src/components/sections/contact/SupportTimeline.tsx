import {
  CheckCircle2,
  ReceiptText,
  Send,
  Users,
} from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import { supportTimelineSteps } from "@/data/contact";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Send,
  ReceiptText,
  Users,
  CheckCircle2,
};

export default function SupportTimeline() {
  const steps = supportTimelineSteps;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <SectionHeading
          badge="🕒 What to Expect"
          title="Support Timeline"
          description="From the moment you reach out to a final resolution — here's how it works."
        />

        <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <li key={step.title} className="relative">
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+28px)] top-7 hidden h-0.5 w-[calc(100%-56px)] bg-cyan-200 lg:block"
                  />
                )}
                <div className="relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-cyan-500 text-white shadow-lg shadow-cyan-500/30">
                      {Icon ? <Icon className="size-6" aria-hidden="true" /> : null}
                    </span>
                    <span className="text-4xl font-extrabold text-cyan-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold">{step.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <span className="mt-4 inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">
                    {step.duration}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
