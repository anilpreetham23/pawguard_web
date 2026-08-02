"use client";

import { useCallback } from "react";
import Container from "@/components/layout/container";
import SuccessStoryCard from "@/components/sections/rescue/SuccessStoryCard";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { rescueService } from "@/services/api/rescue";
import { successStoryToStory } from "@/services/api/rescue/mapper";

export default function SuccessStories() {
  const storiesQuery = useApiQuery({
    queryKey: ["rescue", "success-stories"] as const,
    queryFn: () => rescueService.getSuccessStories(),
    select: (stories) => stories.map(successStoryToStory),
  });

  const errorMessage = useApiErrorMessage(storiesQuery.error);
  const handleRetry = useCallback(() => {
    void storiesQuery.refetch();
  }, [storiesQuery]);

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Rescue Success Stories
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real animals, real rescues, real happy endings. These are the
            moments that make it all worth it.
          </p>
        </div>

        {storiesQuery.isPending ? (
          <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Loading success stories"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="h-80 animate-pulse rounded-2xl border bg-card"
              />
            ))}
            <span className="sr-only">Loading success stories...</span>
          </div>
        ) : storiesQuery.error ? (
          <ErrorState
            message={errorMessage ?? "We couldn't load success stories right now."}
            onRetry={handleRetry}
          />
        ) : storiesQuery.data?.length === 0 ? (
          <EmptyState
            title="Stories coming soon"
            description="Published rescue success stories will appear here as our community shares their happy endings."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(storiesQuery.data ?? []).map((story) => (
              <SuccessStoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
