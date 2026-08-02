"use client";

import Link from "next/link";
import { FileQuestion, SearchX } from "lucide-react";
import Container from "@/components/layout/container";
import ArticleLayout from "@/components/sections/community/ArticleLayout";
import AuthorCard from "@/components/sections/community/AuthorCard";
import ShareArticle from "@/components/sections/community/ShareArticle";
import CommentsPlaceholder from "@/components/sections/community/CommentsPlaceholder";
import RelatedArticles from "@/components/sections/community/RelatedArticles";
import BlogArticleHeader from "@/components/sections/community/BlogArticleHeader";
import ErrorState from "@/components/shared/ErrorState";
import { QUERY_KEYS, useApiErrorMessage, useApiQuery } from "@/lib/api";
import { communityService } from "@/services/api/community";

interface BlogArticleViewProps {
  slug: string;
}

function ArticleNotFound() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-muted">
            <SearchX className="size-7 text-muted-foreground" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-lg font-semibold">Article not found</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            This article may have been unpublished or moved. Explore other
            stories from the PawGuard community.
          </p>
          <Link
            href="/community/blogs"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
          >
            <FileQuestion className="size-4" aria-hidden="true" />
            Browse Articles
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ArticleLoading() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="flex min-h-[40vh] items-center justify-center" role="status">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-violet-600 border-t-transparent"
            />
            Loading article…
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function BlogArticleView({ slug }: BlogArticleViewProps) {
  const postQuery = useApiQuery({
    queryKey: QUERY_KEYS.community.blogPost(slug),
    queryFn: () => communityService.getBlogPostBySlug(slug),
  });

  const relatedQuery = useApiQuery({
    queryKey: [...QUERY_KEYS.community.blogPost(slug), "related"] as const,
    queryFn: async () => {
      const post = postQuery.data;
      return post ? communityService.getRelatedBlogPosts(post, 3) : [];
    },
    enabled: Boolean(postQuery.data),
  });

  const errorMessage = useApiErrorMessage(postQuery.error);

  if (postQuery.isPending) {
    return <ArticleLoading />;
  }

  if (postQuery.error?.isNotFound === true) {
    return <ArticleNotFound />;
  }

  if (postQuery.error || !postQuery.data) {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <ErrorState
            message={
              errorMessage ?? "We couldn't load this article. Please try again."
            }
            onRetry={() => void postQuery.refetch()}
          />
        </Container>
      </section>
    );
  }

  const post = postQuery.data;
  const relatedPosts = relatedQuery.data ?? [];

  return (
    <>
      <BlogArticleHeader post={post} />

      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
            <div className="min-w-0">
              <ArticleLayout post={post} />
              <div className="mt-8">
                <AuthorCard post={post} />
              </div>
              <div className="mt-8">
                <CommentsPlaceholder count={post.commentsCount} />
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Share This Article
                </h2>
                <div className="mt-4">
                  <ShareArticle
                    title={post.title}
                    url={`/community/blogs/${post.slug}`}
                  />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <RelatedArticles posts={relatedPosts} />
    </>
  );
}
