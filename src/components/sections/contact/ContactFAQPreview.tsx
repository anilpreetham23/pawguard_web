"use client";

import { useCallback } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import FAQAccordion from "@/components/sections/donate/FAQAccordion";
import ErrorState from "@/components/shared/ErrorState";
import { buttonVariants } from "@/components/ui/button";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { cn } from "@/lib/utils";
import { contactService } from "@/services/api/contact";
import { faqResponsesToFaqEntries } from "@/services/api/contact/mapper";

export default function ContactFAQPreview() {
  const faqQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.faq,
    queryFn: () => contactService.getFaqEntries(),
    select: faqResponsesToFaqEntries,
  });

  const handleRetry = useCallback(() => {
    void faqQuery.refetch();
  }, [faqQuery]);

  if (faqQuery.isPending) {
    return (
      <section className="bg-gray-50 py-20">
        <Container>
          <div
            className="mx-auto max-w-3xl space-y-2 rounded-2xl border bg-card px-6 py-2"
            role="status"
            aria-label="Loading FAQ preview"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-14 animate-pulse border-b border-border last:border-b-0"
              />
            ))}
            <span className="sr-only">Loading FAQ preview...</span>
          </div>
        </Container>
      </section>
    );
  }

  if (faqQuery.isError) {
    return (
      <section className="bg-gray-50 py-20">
        <Container>
          <SectionHeading
            badge="❓ Quick Answers"
            title="Frequently Asked Questions"
            description="A few common questions we hear every day. Find more in the full FAQ."
          />
          <div className="mx-auto max-w-3xl">
            <ErrorState
              message={faqQuery.error.message}
              onRetry={handleRetry}
            />
          </div>
        </Container>
      </section>
    );
  }

  const items = (faqQuery.data ?? []).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <SectionHeading
          badge="❓ Quick Answers"
          title="Frequently Asked Questions"
          description="A few common questions we hear every day. Find more in the full FAQ."
        />

        <div className="mx-auto max-w-3xl">
          <FAQAccordion items={items} idPrefix="contact-faq" />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/contact/faq"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-7"
            )}
          >
            View All FAQs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
