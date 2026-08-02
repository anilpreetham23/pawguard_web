import Link from "next/link";
import {
  ArrowRight,
  HandHeart,
  HeartHandshake,
  MessageCircle,
  PawPrint,
  Siren,
  Wrench,
} from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import { toneClasses } from "@/components/sections/contact/tones";
import { cn } from "@/lib/utils";
import { supportCards } from "@/data/contact";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageCircle,
  PawPrint,
  Siren,
  HeartHandshake,
  HandHeart,
  Wrench,
};

export default function SupportCards() {
  const cards = supportCards;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <SectionHeading
          badge="🛎️ Dedicated Support"
          title="How Can We Support You?"
          description="Every area of PawGuard has a dedicated team ready to help. Choose the one that matches your needs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600 transition-colors group-hover:text-cyan-500">
                  {Icon ? (
                    <Icon className="size-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="size-4" aria-hidden="true" />
                  )}
                  {card.ctaLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
