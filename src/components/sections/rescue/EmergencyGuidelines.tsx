import {
  Waves,
  ShieldAlert,
  PhoneCall,
  ClipboardList,
  Eye,
  LifeBuoy,
} from "lucide-react";
import Container from "@/components/layout/container";
import { emergencyGuidelines } from "@/constants/rescue";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Waves,
  ShieldAlert,
  PhoneCall,
  ClipboardList,
  Eye,
  LifeBuoy,
};

export default function EmergencyGuidelines() {
  return (
    <section id="guidelines" className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Emergency Guidelines
          </h2>
          <p className="mt-4 text-muted-foreground">
            Follow these simple rules to keep yourself and the animal safe
            while you wait for help.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {emergencyGuidelines.map((guideline) => {
            const Icon = iconMap[guideline.icon];
            return (
              <div
                key={guideline.title}
                className="group rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="inline-flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-red-100">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">
                  {guideline.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {guideline.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
