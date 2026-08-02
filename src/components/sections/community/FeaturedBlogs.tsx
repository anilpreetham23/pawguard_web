"use client";

import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import Container from "@/components/layout/container";
import FeaturedBlog from "@/components/sections/community/FeaturedBlog";
import BlogCard from "@/components/sections/community/BlogCard";
import { buttonVariants } from "@/components/ui/button";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { communityService } from "@/services/api/community";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types";

export default function FeaturedBlogs() {
  const postsQuery = useApiQuery({
    queryKey: QUERY_KEYS.community.blog,
    queryFn: () => communityService.getBlogPosts(),
  });

  const posts: BlogPost[] = postsQuery.data ?? [];
  if (posts.length === 0) return null;

  const featured = posts.find((post) => post.featured) ?? posts[0];
  const remaining = posts
    .filter((post) => post.slug !== featured.slug)
    .slice(0, 2);

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
              <Newspaper className="size-4 text-violet-600" aria-hidden="true" />
              Featured Blogs
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Stories From Our Community
            </h2>
            <p className="mt-2 text-muted-foreground">
              Real stories of rescue, adoption, and the people making it happen.
            </p>
          </div>
          <Link
            href="/community/blogs"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 shrink-0 px-6"
            )}
          >
            View All Articles
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-8">
          <FeaturedBlog post={featured} />
          {remaining.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {remaining.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
