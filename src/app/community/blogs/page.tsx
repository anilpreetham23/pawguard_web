import type { Metadata } from "next";
import BlogsHero from "@/components/sections/community/BlogsHero";
import BlogList from "@/components/sections/community/BlogList";
import CommunityCTA from "@/components/sections/community/CommunityCTA";
import { blogCategoryLabels } from "@/constants/community";
import type { BlogCategory } from "@/types";

export const metadata: Metadata = {
  title: "Community Blog",
  description:
    "Rescue stories, pet-care guides, adoption journeys, and community news from the PawGuard family.",
};

interface CommunityBlogsPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function CommunityBlogsPage({
  searchParams,
}: CommunityBlogsPageProps) {
  const { q, category } = await searchParams;

  const query = typeof q === "string" ? q.slice(0, 120) : "";
  const validCategories = Object.keys(blogCategoryLabels) as BlogCategory[];
  const categoryFilter = validCategories.includes(
    category as BlogCategory
  )
    ? (category as BlogCategory)
    : "all";

  return (
    <>
      <BlogsHero initialQuery={query} />
      <BlogList initialQuery={query} initialCategory={categoryFilter} />
      <CommunityCTA />
    </>
  );
}
