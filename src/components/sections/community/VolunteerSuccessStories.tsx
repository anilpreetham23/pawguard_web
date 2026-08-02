import { Star } from "lucide-react";
import Container from "@/components/layout/container";
import { communityTestimonials } from "@/constants/community";
import { toneClasses } from "@/components/sections/community/tones";
import { cn } from "@/lib/utils";
import type { VolunteerTestimonial } from "@/types";

export default function VolunteerSuccessStories() {
  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            💬 Volunteer Stories
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Kind Words From Our Team
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real volunteers, real moments. Here&apos;s what life with PawGuard
            feels like.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {communityTestimonials.map((testimonial: VolunteerTestimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm md:p-8"
            >
              <div className="flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t pt-5">
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                    toneClasses[testimonial.tone] ?? "bg-muted text-muted-foreground"
                  )}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </span>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
