import type { Metadata } from "next";
import BlogArticleView from "@/components/sections/community/BlogArticleView";

export const metadata: Metadata = {
  title: "Community Blog Article",
  description:
    "Stories of rescue, adoption, pet care, and community news from the PawGuard family.",
};

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  return <BlogArticleView slug={slug} />;
}
