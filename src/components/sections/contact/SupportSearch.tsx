"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Search, SearchX } from "lucide-react";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import { QUERY_KEYS, useApiQuery } from "@/lib/api";
import { contactService } from "@/services/api/contact";
import { faqResponsesToSupportArticles } from "@/services/api/contact/mapper";
import { formatViews } from "@/lib/contact";

export default function SupportSearch() {
  const [query, setQuery] = useState("");

  const faqQuery = useApiQuery({
    queryKey: QUERY_KEYS.contact.faq,
    queryFn: () => contactService.getFaqEntries(),
    select: faqResponsesToSupportArticles,
  });

  const articles = useMemo(() => faqQuery.data ?? [], [faqQuery.data]);
  const loading = faqQuery.isPending;

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return articles;
    return articles.filter((article) =>
      [article.title, article.summary, article.category]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [articles, query]);

  const popular = useMemo(
    () => [...articles].sort((a, b) => b.views - a.views).slice(0, 4),
    [articles]
  );

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          badge="🔍 Search Support"
          title="Search Help Articles"
          description="Find instant answers to common questions — type a keyword below."
        />

        <div className="mx-auto max-w-2xl">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. adoption fees, donation receipt, reset password..."
              aria-label="Search support articles"
              className="h-13 w-full rounded-2xl border border-input bg-card py-3.5 pl-12 pr-4 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/50"
            />
          </div>
        </div>

        {loading ? (
          <div className="mx-auto mt-10 max-w-3xl space-y-4" role="status" aria-label="Loading support articles">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-24 animate-pulse rounded-2xl border bg-card"
              />
            ))}
            <span className="sr-only">Loading support articles...</span>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl">
            {query.trim() === "" && (
              <div className="mb-8">
                <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  <Flame className="size-4 text-orange-500" aria-hidden="true" />
                  Popular Questions
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {popular.map((article) => (
                    <Link
                      key={article.id}
                      href="/contact/faq"
                      className="group flex items-center justify-between gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="text-sm font-medium leading-snug transition-colors group-hover:text-cyan-600">
                        {article.title}
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-cyan-600"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <h2 className="flex items-center justify-between text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <span>
                {query.trim() === ""
                  ? "All Articles"
                  : `Search Results (${results.length})`}
              </span>
            </h2>

            {results.length === 0 ? (
              <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                  <SearchX className="size-7 text-muted-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">No articles found</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Try a different keyword, browse the FAQ, or contact our team
                  directly for a personal answer.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-cyan-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-cyan-400/50"
                >
                  Contact Us
                </Link>
              </div>
            ) : (
              <ul className="mt-6 space-y-3">
                {results.map((article) => (
                  <li
                    key={article.id}
                    className="rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-semibold">{article.title}</h3>
                      <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                        {formatViews(article.views)} views
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {article.summary}
                    </p>
                    <Link
                      href="/contact/faq"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-600 transition-colors hover:text-cyan-500"
                    >
                      Read answer
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
