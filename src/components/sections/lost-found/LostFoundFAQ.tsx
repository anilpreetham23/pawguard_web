"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Container from "@/components/layout/container";
import { lostFoundFAQs } from "@/constants/lostFound";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `lost-found-faq-panel-${question.replace(/\s+/g, "-").toLowerCase()}`;
  const buttonId = `lost-found-faq-button-${question.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className="border-b border-border last:border-b-0">
      <h3>
        <button
          id={buttonId}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium transition-colors hover:text-primary md:text-base"
        >
          <span>{question}</span>
          <ChevronDown
            className={cn(
              "size-4 shrink-0 text-muted-foreground transition-transform duration-300",
              isOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LostFoundFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <HelpCircle className="size-4" aria-hidden="true" />
              Lost &amp; Found FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to know about reuniting pets with PawGuard.
            </p>
          </div>

          <div className="rounded-2xl border bg-card px-6 shadow-sm">
            {lostFoundFAQs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((prev) => (prev === index ? null : index))
                }
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/lost-found/report-lost"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 bg-sky-500 px-7 text-white hover:bg-sky-400"
              )}
            >
              Report a Lost Pet Now
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
