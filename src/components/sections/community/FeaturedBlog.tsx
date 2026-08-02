import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Flame } from "lucide-react";
import DonationImage from "@/components/sections/donate/DonationImage";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { blogCategoryLabels } from "@/constants/community";
import { toneClasses } from "@/components/sections/community/tones";
import { formatDate } from "@/lib/community";
import type { BlogPost } from "@/types";

interface FeaturedBlogProps {
  post: BlogPost;
}

export default function FeaturedBlog({ post }: FeaturedBlogProps) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg lg:grid-cols-2">
      <div className="relative overflow-hidden">
        <DonationImage
          tone={post.coverTone}
          emoji={post.coverEmoji}
          label={`Cover image for ${post.title}`}
          className="h-64 w-full lg:h-full"
          emojiClassName="text-8xl transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <Flame className="size-3" aria-hidden="true" />
          Featured
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
            {blogCategoryLabels[post.category]}
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
          {post.title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {post.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-xs font-bold",
                toneClasses[post.author.tone] ?? "bg-muted text-muted-foreground"
              )}
              aria-hidden="true"
            >
              {post.author.initials}
            </span>
            {post.author.name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {post.readTimeMinutes} min read
          </span>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/community/blogs/${post.slug}`}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-11 bg-violet-600 px-6 text-white hover:bg-violet-500"
            )}
          >
            Read Article
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/community/blogs"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-6"
            )}
          >
            All Articles
          </Link>
        </div>
      </div>
    </article>
  );
}
