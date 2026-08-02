import type { Metadata } from "next";
import FaqHero from "@/components/sections/contact/FaqHero";
import FaqList from "@/components/sections/contact/FaqList";
import ContactFAQPreview from "@/components/sections/contact/ContactFAQPreview";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import { faqCtaContent } from "@/constants/contact";
import { faqCategories } from "@/data/contact";
import type { FaqCategory } from "@/types";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Browse frequently asked questions about PawGuard's adoption, rescue, donation, volunteering, and support programs — with a quick search.",
};

interface FaqPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function FaqPage({ searchParams }: FaqPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const categoryParam = params.category?.trim() ?? "";
  const category: FaqCategory | "all" = faqCategories.some(
    (c) => c.id === categoryParam
  )
    ? (categoryParam as FaqCategory)
    : "all";

  return (
    <>
      <FaqHero initialQuery={query} />
      <FaqList initialCategory={category} initialQuery={query} />
      <ContactFAQPreview />
      <ContactCTA content={faqCtaContent} />
    </>
  );
}
