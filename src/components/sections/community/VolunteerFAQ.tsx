import { MessageCircleQuestion } from "lucide-react";
import Container from "@/components/layout/container";
import FAQAccordion from "@/components/sections/donate/FAQAccordion";
import { volunteerFAQs } from "@/constants/community";

export default function VolunteerFAQ() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <MessageCircleQuestion
                className="size-4 text-violet-600"
                aria-hidden="true"
              />
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Volunteering Questions
            </h2>
            <p className="mt-4 text-muted-foreground">
              Can&apos;t find what you&apos;re looking for? Reach out on our
              contact page and we&apos;ll answer within a day.
            </p>
          </div>
          <div className="lg:col-span-3">
            <FAQAccordion items={volunteerFAQs} idPrefix="volunteer-faq" />
          </div>
        </div>
      </Container>
    </section>
  );
}
