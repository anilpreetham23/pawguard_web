import Link from "next/link";
import { CalendarDays, ChevronLeft, Clock } from "lucide-react";
import Container from "@/components/layout/container";
import DonationImage from "@/components/sections/donate/DonationImage";
import { blogCategoryLabels } from "@/constants/community";
import { toneClasses } from "@/components/sections/community/tones";
import { formatDate } from "@/lib/community";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogArticleHeaderProps {
  post: BlogPost;
}

export default function BlogArticleHeader({
  post,
}: BlogArticleHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#100a1f] py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.18),transparent_55%)]"
      />
      <Container>
        <div className="relative">
          <Link
            href="/community/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40 rounded"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back to all articles
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                {blogCategoryLabels[post.category]}
              </span>
              {post.featured && (
                <span className="inline-flex items-center rounded-full border border-violet-400/40 bg-violet-500/20 px-3 py-1 text-xs font-medium text-violet-200">
                  Featured
                </span>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              {post.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="flex items-center gap-2.5 text-sm text-white/80">
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full text-xs font-bold",
                    toneClasses[post.author.tone] ?? "bg-violet-100 text-violet-700"
                  )}
                  aria-hidden="true"
                >
                  {post.author.initials}
                </span>
                <span>
                  <span className="block font-medium text-white">
                    {post.author.name}
                  </span>
                  <span className="text-xs text-white/50">
                    {post.author.role}
                  </span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-white/60">
                <CalendarDays className="size-4" aria-hidden="true" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-white/60">
                <Clock className="size-4" aria-hidden="true" />
                {post.readTimeMinutes} min read
              </span>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
            <DonationImage
              tone={post.coverTone}
              emoji={post.coverEmoji}
              label={`Cover image for ${post.title}`}
              className="aspect-[21/9] w-full"
              emojiClassName="text-9xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
