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
import { supportCategories } from "@/data/contact";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageCircle,
  PawPrint,
  Siren,
  HeartHandshake,
  HandHeart,
  Wrench,
};

export default function HelpCategoryCards() {
  const categories = supportCategories;

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="🧭 Browse by Topic"
          title="Help Categories"
          description="Jump straight to the area you need help with — no forms required for the basics."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <Link
                key={category.id}
                href={`/contact/faq?category=${category.id}`}
                className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl text-2xl",
                      toneClasses[category.tone] ?? "bg-muted"
                    )}
                    aria-hidden="true"
                  >
                    {category.emoji}
                  </span>
                  {Icon ? (
                    <Icon
                      className="size-5 text-muted-foreground/40 transition-colors group-hover:text-cyan-600"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{category.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600 transition-colors group-hover:text-cyan-500">
                  Get help
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
