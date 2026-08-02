import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  LifeBuoy,
  PawPrint,
  Siren,
} from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import { toneClasses } from "@/components/sections/contact/tones";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { quickContactCards } from "@/constants/contact";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PawPrint,
  Siren,
  HeartHandshake,
  LifeBuoy,
};

export default function QuickContactCards() {
  const cards = quickContactCards;

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="⚡ Quick Contact"
          title="Talk to the Right Team"
          description="Skip the wait — reach out directly to the team that handles your question."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <Link
                key={card.id}
                href={card.href}
                className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-xl text-2xl",
                    toneClasses[card.tone] ?? "bg-muted"
                  )}
                  aria-hidden="true"
                >
                  {card.emoji}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <span
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "mt-4 h-9 self-start gap-1.5 px-0 text-cyan-600 hover:bg-transparent hover:text-cyan-500"
                  )}
                >
                  {Icon ? (
                    <Icon className="size-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="size-4" aria-hidden="true" />
                  )}
                  Get in touch
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
