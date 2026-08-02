import { MessageCircleQuestion } from "lucide-react";
import Container from "@/components/layout/container";
import FAQAccordion from "@/components/sections/donate/FAQAccordion";
import { communityFaqPreview } from "@/constants/community";

export default function CommunityFAQ() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <MessageCircleQuestion
              className="size-4 text-violet-600"
              aria-hidden="true"
            />
            FAQ Preview
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Questions, Answered
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know about getting involved with the
            PawGuard community.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <FAQAccordion items={communityFaqPreview} idPrefix="community-faq" />
        </div>
      </Container>
    </section>
  );
}
