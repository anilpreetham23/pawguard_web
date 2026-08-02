"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Container from "@/components/layout/container";
import { communityTestimonials } from "@/constants/community";
import { toneClasses } from "@/components/sections/community/tones";
import { cn } from "@/lib/utils";

export default function CommunityTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = communityTestimonials.length;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const testimonial = communityTestimonials[activeIndex];

  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.2),transparent_60%)]"
      />
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <Quote
            className="mx-auto size-10 text-violet-400/60"
            aria-hidden="true"
          />
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Voices From the Community
          </h2>

          <div className="mt-10">
            <figure key={testimonial.id}>
              <blockquote className="text-xl font-medium leading-relaxed text-white/90 md:text-2xl">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex flex-col items-center gap-3">
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-full text-lg font-bold",
                    toneClasses[testimonial.tone] ?? "bg-violet-100 text-violet-700"
                  )}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </span>
                <span className="font-semibold text-white">
                  {testimonial.name}
                </span>
                <span className="text-sm text-white/50">
                  {testimonial.role}
                </span>
              </figcaption>
            </figure>

            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white/70 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Testimonials"
              >
                {communityTestimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIndex === index}
                    aria-label={`Show testimonial ${index + 1}`}
                    onClick={() => goTo(index)}
                    className={cn(
                      "size-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40",
                      activeIndex === index
                        ? "w-8 bg-violet-400"
                        : "bg-white/30 hover:bg-white/50"
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white/70 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
