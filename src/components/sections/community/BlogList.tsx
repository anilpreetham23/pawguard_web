"use client";

import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Container from "@/components/layout/container";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import FeaturedBlog from "@/components/sections/community/FeaturedBlog";
import BlogCard from "@/components/sections/community/BlogCard";
import BlogCardSkeleton from "@/components/sections/community/BlogCardSkeleton";
import { QUERY_KEYS, useApiErrorMessage, useApiQuery } from "@/lib/api";
import { communityService } from "@/services/api/community";
import { blogCategoryOptions, PAGE_SIZE_BLOGS } from "@/constants/community";
import type { BlogCategory } from "@/types";

interface BlogListProps {
  initialQuery?: string;
  initialCategory?: BlogCategory | "all";
}

const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50";

export default function BlogList({
  initialQuery = "",
  initialCategory = "all",
}: BlogListProps) {
  const postsQuery = useApiQuery({
    queryKey: QUERY_KEYS.community.blog,
    queryFn: () => communityService.getBlogPosts(),
  });
  const errorMessage = useApiErrorMessage(postsQuery.error);

  const posts = useMemo(() => postsQuery.data ?? [], [postsQuery.data]);
  const loading = postsQuery.isPending;
  const error = errorMessage;

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<BlogCategory | "all">(
    initialCategory
  );
  const [page, setPage] = useState(1);

  const handleRetry = useCallback(() => {
    void postsQuery.refetch();
  }, [postsQuery]);

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (
        term &&
        ![post.title, post.shortDescription, ...post.tags]
          .join(" ")
          .toLowerCase()
          .includes(term)
      ) {
        return false;
      }
      if (category !== "all" && post.category !== category) return false;
      return true;
    });
  }, [posts, query, category]);

  const featured = useMemo(
    () => filteredPosts.find((post) => post.featured),
    [filteredPosts]
  );
  const listPosts = useMemo(
    () => filteredPosts.filter((post) => post.slug !== featured?.slug),
    [filteredPosts, featured]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(listPosts.length / PAGE_SIZE_BLOGS)
  );
  const safePage = Math.min(page, totalPages);
  const pageItems = listPosts.slice(
    (safePage - 1) * PAGE_SIZE_BLOGS,
    safePage * PAGE_SIZE_BLOGS
  );

  const isFiltered = query.trim() !== "" || category !== "all";

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setPage(1);
  };

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label
                htmlFor="blog-search"
                className="mb-2 block text-sm font-medium"
              >
                Search articles
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by title, summary, or tag..."
                  className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                />
              </div>
            </div>
            <div className="w-full lg:w-64">
              <label
                htmlFor="filter-category"
                className="mb-2 block text-sm font-medium"
              >
                Category
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as BlogCategory | "all");
                  setPage(1);
                }}
                className={selectClass}
              >
                {blogCategoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {!loading && !error && featured && (
          <div className="mt-10">
            <FeaturedBlog post={featured} />
          </div>
        )}

        <div className="mt-10">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {loading ? "…" : filteredPosts.length}
            </span>{" "}
            article{filteredPosts.length === 1 ? "" : "s"}
            {isFiltered && !loading && " matching your filters"}
          </p>
        </div>

        {loading ? (
          <div
            className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            role="status"
            aria-label="Loading articles"
          >
            {Array.from({ length: PAGE_SIZE_BLOGS }, (_, i) => (
              <BlogCardSkeleton key={i} />
            ))}
            <span className="sr-only">Loading articles...</span>
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={handleRetry} className="mt-6" />
        ) : filteredPosts.length === 0 ? (
          <EmptyState
            className="mt-6"
            title="No articles found"
            description={
              isFiltered
                ? "Try adjusting your search or clearing the filters to see more articles."
                : "There are no articles right now. Check back soon!"
            }
            actionLabel={isFiltered ? "Clear All Filters" : undefined}
            onAction={isFiltered ? resetFilters : undefined}
          />
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {!loading && !error && listPosts.length > PAGE_SIZE_BLOGS && (
          <nav
            className="mt-10 flex items-center justify-center gap-2"
            aria-label="Article pagination"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={safePage === 1}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 text-sm text-muted-foreground">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={safePage === totalPages}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}
