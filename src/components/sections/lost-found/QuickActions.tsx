import Link from "next/link";
import {
  ArrowUpRight,
  Footprints,
  HousePlus,
  PawPrint,
  Search,
} from "lucide-react";
import Container from "@/components/layout/container";
import { quickActions } from "@/constants/lostFound";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PawPrint,
  Footprints,
  Search,
  HousePlus,
};

export default function QuickActions() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            How Can We Help?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Whether you lost a pet or found one, start here — every action
            brings a family one step closer to a reunion.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = iconMap[action.icon];
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {Icon ? (
                    <Icon className="size-6" aria-hidden="true" />
                  ) : null}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{action.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {action.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-primary/70">
                  Get started
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
