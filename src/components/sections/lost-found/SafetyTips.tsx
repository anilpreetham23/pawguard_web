import {
  BadgeCheck,
  Eye,
  Lock,
  MapPin,
  Megaphone,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/layout/container";
import { safetyTips } from "@/constants/lostFound";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin,
  ShieldCheck,
  BadgeCheck,
  Lock,
  Eye,
  Megaphone,
};

export default function SafetyTips() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            Safety First
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Reunite Safely
          </h2>
          <p className="mt-4 text-muted-foreground">
            Reunions are emotional — and scammers know it. Follow these
            guidelines to keep everyone safe while bringing a pet home.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {safetyTips.map((tip) => {
            const Icon = iconMap[tip.icon];
            return (
              <div
                key={tip.title}
                className="rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
                </div>
                <h3 className="mt-4 text-base font-semibold">{tip.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {tip.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
