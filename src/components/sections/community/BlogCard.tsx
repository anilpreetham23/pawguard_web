import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import DonationImage from "@/components/sections/donate/DonationImage";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { blogCategoryLabels } from "@/constants/community";
import { toneClasses } from "@/components/sections/community/tones";
import { formatDate } from "@/lib/community";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <DonationImage
          tone={post.coverTone}
          emoji={post.coverEmoji}
          label={`Cover image for ${post.title}`}
          className="aspect-[16/10] w-full"
          emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {blogCategoryLabels[post.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readTimeMinutes} min read
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {post.shortDescription}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-full text-xs font-bold",
              toneClasses[post.author.tone] ?? "bg-muted text-muted-foreground"
            )}
            aria-hidden="true"
          >
            {post.author.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.author.role}</p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={`/community/blogs/${post.slug}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-10 flex-1 px-4"
            )}
          >
            Read More
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
