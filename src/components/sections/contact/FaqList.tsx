"use client";

import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import Container from "@/components/layout/container";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import FAQAccordion from "@/components/sections/donate/FAQAccordion";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import {
  faqCategoryLabel,
  faqEntriesToCategories,
  faqResponsesToFaqEntries,
} from "@/services/api/contact/mapper";
import { cn } from "@/lib/utils";
import type { FaqCategory } from "@/types";

interface FaqListProps {
  initialCategory?: FaqCategory | "all";
  initialQuery?: string;
}

export default function FaqList({
  initialCategory = "all",
  initialQuery = "",
}: FaqListProps) {
  const [category, setCategory] = useState<FaqCategory | "all">(
    initialCategory
  );
  const [query, setQuery] = useState(initialQuery);

  const faqQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.faq,
    queryFn: () => contactService.getFaqEntries(),
    select: faqResponsesToFaqEntries,
  });

  const categoryTabs = useMemo(() => {
    return faqEntriesToCategories(faqQuery.data ?? []);
  }, [faqQuery.data]);

  const filtered = useMemo(() => {
    const entries = faqQuery.data ?? [];
    const term = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (
        term &&
        ![entry.question, entry.answer].join(" ").toLowerCase().includes(term)
      ) {
        return false;
      }
      return true;
    });
  }, [faqQuery.data, category, query]);

  const isFiltered = category !== "all" || query.trim() !== "";

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  const handleRetry = useCallback(() => {
    void faqQuery.refetch();
  }, [faqQuery]);

  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label htmlFor="faq-search" className="mb-2 block text-sm font-medium">
                Search questions
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by question or answer..."
                  className="h-11 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
                />
              </div>
            </div>
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="FAQ categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === "all"}
              onClick={() => setCategory("all")}
              className={cn(
                "inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                category === "all"
                  ? "bg-cyan-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              )}
            >
              All
            </button>
            {categoryTabs.map((tabCategory) => (
              <button
                key={tabCategory}
                type="button"
                role="tab"
                aria-selected={category === tabCategory}
                onClick={() => setCategory(tabCategory)}
                className={cn(
                  "inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  category === tabCategory
                    ? "bg-cyan-500 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )}
              >
                {faqCategoryLabel(tabCategory)}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          {faqQuery.isPending ? (
            <div className="space-y-2 rounded-2xl border bg-card px-6 py-2" role="status" aria-label="Loading FAQ">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-12 animate-pulse border-b border-border last:border-b-0" />
              ))}
              <span className="sr-only">Loading FAQ...</span>
            </div>
          ) : faqQuery.isError ? (
            <ErrorState
              message={faqQuery.error.message}
              onRetry={handleRetry}
            />
          ) : filtered.length === 0 ? (
            <EmptyState
              as="h2"
              title="No questions found"
              description={
                isFiltered
                  ? "Try a different keyword or clear the filters to see all questions."
                  : "There are no questions in this category yet."
              }
              actionLabel={isFiltered ? "Clear Filters" : undefined}
              onAction={isFiltered ? resetFilters : undefined}
              actionClassName="bg-cyan-500 text-white hover:bg-cyan-400 focus-visible:ring-cyan-400/50"
            />
          ) : (
            <>
              <p className="mb-4 text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                answer{filtered.length === 1 ? "" : "s"}
                {isFiltered && " matching your selection"}
              </p>
              <FAQAccordion
                key={`${category}-${query}`}
                items={filtered}
                idPrefix="faq"
              />
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
