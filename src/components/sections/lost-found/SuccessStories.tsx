"use client";

import { useCallback } from "react";
import Link from "next/link";
import { HeartHandshake, Lock, ShieldAlert } from "lucide-react";
import Container from "@/components/layout/container";
import LostFoundImage from "@/components/sections/lost-found/LostFoundImage";
import StatusBadge, {
  getLostFoundStatusTone,
} from "@/components/sections/lost-found/StatusBadge";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { lostFoundService } from "@/services/api/lost-found";
import {
  lostFoundAnimalTypeLabels,
  statusLabels,
} from "@/constants/lostFound";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LostFoundCase } from "@/types";

function SignInPrompt() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Sign in to read reunion stories
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Reunion stories are available to signed-in PawGuard members. Sign in
        to celebrate happy homecomings.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/login?next=/lost-found"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Sign In
        </Link>
        <Link
          href="/register?next=/lost-found"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}

function PermissionNotice() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <ShieldAlert
          className="size-7 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Lost &amp; Found access not granted yet
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account doesn&apos;t have the &quot;public:read&quot; permission
        required to view lost &amp; found reports yet. Please contact PawGuard
        support to request access.
      </p>
    </div>
  );
}

export default function SuccessStories() {
  const { status } = useAuth();
  const isAuthenticated = status === "authenticated";

  const storiesQuery = useApiQuery({
    queryKey: ["lost-found", "reports", "resolved"] as const,
    queryFn: async (): Promise<LostFoundCase[]> => {
      const [lost, found] = await Promise.all([
        lostFoundService.getReports("lost", {
          status: "resolved",
          page_size: 3,
          sort_by: "created_at",
          sort_order: "desc",
        }),
        lostFoundService.getReports("found", {
          status: "resolved",
          page_size: 3,
          sort_by: "created_at",
          sort_order: "desc",
        }),
      ]);
      return [...lost.items, ...found.items].slice(0, 3);
    },
    enabled: isAuthenticated,
  });

  const errorMessage = useApiErrorMessage(storiesQuery.error);
  const isPermissionError = storiesQuery.error?.isForbidden === true;
  const stories = storiesQuery.data ?? [];

  const handleRetry = useCallback(() => {
    void storiesQuery.refetch();
  }, [storiesQuery]);

  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium">
            <HeartHandshake className="size-4" aria-hidden="true" />
            Reunion Stories
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Happy Endings Happen Here
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real cases from our community where a shared post turned into a
            joyful homecoming.
          </p>
        </div>

        {status === "unauthenticated" ? (
          <SignInPrompt />
        ) : storiesQuery.isPending ? (
          <div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Loading reunion stories"
          >
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="overflow-hidden rounded-2xl border bg-card shadow-sm"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-muted" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-full animate-pulse rounded bg-muted" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
                </div>
              </div>
            ))}
            <span className="sr-only">Loading reunion stories...</span>
          </div>
        ) : isPermissionError ? (
          <PermissionNotice />
        ) : storiesQuery.error ? (
          <ErrorState
            message={
              errorMessage ?? "We couldn't load reunion stories right now."
            }
            onRetry={handleRetry}
          />
        ) : stories.length === 0 ? (
          <EmptyState
            title="No reunion stories yet"
            description="Resolved lost &amp; found reports will appear here as happy endings. Check back soon."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <article
                key={story.id}
                className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  <LostFoundImage
                    tone={story.tone}
                    emoji={story.emoji}
                    label={`${story.petName} reunion story`}
                    className="aspect-[16/10] w-full"
                    emojiClassName="text-6xl transition-transform duration-500 group-hover:scale-110"
                    src={story.photoUrl}
                  />
                  <div className="absolute left-3 top-3">
                    <StatusBadge
                      label={statusLabels[story.status]}
                      tone={getLostFoundStatusTone(story.status)}
                    />
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {story.petName || "Unidentified Pet"} ·{" "}
                    {lostFoundAnimalTypeLabels[story.animalType]}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {story.description}
                  </p>
                  <Link
                    href={`/lost-found/${story.id}`}
                    className={cn(
                      buttonVariants({ variant: "link" }),
                      "mt-4 h-auto p-0 font-semibold"
                    )}
                  >
                    Read the story
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
