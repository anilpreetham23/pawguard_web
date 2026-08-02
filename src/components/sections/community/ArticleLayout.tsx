import { BookOpenText, Quote } from "lucide-react";
import DonationImage from "@/components/sections/donate/DonationImage";
import type { BlogPost } from "@/types";

interface ArticleLayoutProps {
  post: BlogPost;
}

export default function ArticleLayout({ post }: ArticleLayoutProps) {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <BookOpenText className="size-4" aria-hidden="true" />
          The Article
        </h2>

        <div className="mt-6 space-y-8">
          {post.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {post.quote && (
        <figure className="relative overflow-hidden rounded-2xl border border-violet-200 bg-violet-50 p-8 md:p-10">
          <Quote
            className="size-10 text-violet-400"
            aria-hidden="true"
          />
          <blockquote className="mt-4 text-xl font-medium leading-relaxed text-violet-900 md:text-2xl">
            &ldquo;{post.quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-violet-700">
            — {post.quote.attribution}
          </figcaption>
        </figure>
      )}

      {post.gallery.length > 0 && (
        <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <BookOpenText className="size-4" aria-hidden="true" />
            Photo Gallery
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {post.gallery.map((image, index) => (
              <figure
                key={index}
                className="overflow-hidden rounded-xl border"
              >
                <DonationImage
                  tone={image.tone}
                  emoji={image.emoji}
                  label={image.caption}
                  className="aspect-[4/3] w-full"
                  emojiClassName="text-5xl"
                />
                <figcaption className="bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2" aria-label="Article tags">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
