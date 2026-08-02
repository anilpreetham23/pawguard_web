"use client";

import Link from "next/link";
import { Lock, ShieldAlert } from "lucide-react";
import { AuthLoading } from "@/components/auth/guards";
import Container from "@/components/layout/container";
import PetDetailBanner from "@/components/sections/lost-found/PetDetailBanner";
import PetGallery from "@/components/sections/lost-found/PetGallery";
import PetCaseInfo from "@/components/sections/lost-found/PetCaseInfo";
import PetTimeline from "@/components/sections/lost-found/PetTimeline";
import PetLocationCard from "@/components/sections/lost-found/PetLocationCard";
import PetContactCard from "@/components/sections/lost-found/PetContactCard";
import SharePetCase from "@/components/sections/lost-found/SharePetCase";
import RelatedPets from "@/components/sections/lost-found/RelatedPets";
import ErrorState from "@/components/shared/ErrorState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery } from "@/lib/api";
import { lostFoundService } from "@/services/api/lost-found";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface PetDetailViewProps {
  id: string;
}

function DetailSignInPrompt({ id }: { id: string }) {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Sign in to view this pet case
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Lost &amp; found reports are available to signed-in PawGuard
            members. Sign in to help reunite this pet with its family.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/login?next=${encodeURIComponent(`/lost-found/${id}`)}`}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/lost-found"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Browse Reports
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DetailPermissionNotice() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <ShieldAlert
              className="size-7 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <h1 className="mt-5 text-lg font-semibold">
            Lost &amp; Found access not granted yet
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Your account doesn&apos;t have the &quot;public:read&quot;
            permission required to view lost &amp; found reports. Please contact
            PawGuard support to request access.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function PetDetailView({ id }: PetDetailViewProps) {
  const { status } = useAuth();

  const petQuery = useApiQuery({
    queryKey: ["lost-found", "reports", id] as const,
    queryFn: () => lostFoundService.getReportById(id),
    enabled: status === "authenticated",
  });

  const relatedQuery = useApiQuery({
    queryKey: ["lost-found", "related", id] as const,
    queryFn: () =>
      lostFoundService.getRelatedCases(id, petQuery.data?.kind ?? "lost", 3),
    enabled:
      status === "authenticated" &&
      petQuery.data !== undefined &&
      petQuery.data !== null,
  });

  if (status === "loading") {
    return <AuthLoading label="Loading pet case…" />;
  }

  if (status === "unauthenticated") {
    return <DetailSignInPrompt id={id} />;
  }

  if (petQuery.isPending) {
    return <AuthLoading label="Loading pet case…" />;
  }

  if (petQuery.error?.isForbidden === true) {
    return <DetailPermissionNotice />;
  }

  if (petQuery.error) {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <ErrorState
            message="We couldn't load this pet case. Please try again."
            onRetry={() => void petQuery.refetch()}
          />
        </Container>
      </section>
    );
  }

  if (!petQuery.data) {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
            <p className="text-sm text-muted-foreground">
              This pet case could not be found. It may have been removed.
            </p>
            <Link
              href="/lost-found"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "mt-6 h-10 px-6"
              )}
            >
              Browse Lost &amp; Found
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const pet = petQuery.data;
  const relatedPets = relatedQuery.data ?? [];

  return (
    <>
      <PetDetailBanner pet={pet} />

      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-8">
              <PetGallery pet={pet} />
              <PetCaseInfo pet={pet} />
              <PetTimeline pet={pet} />
              <PetLocationCard pet={pet} />
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <PetContactCard pet={pet} />
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Share This Case
                </h2>
                <div className="mt-4">
                  <SharePetCase pet={pet} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <RelatedPets pet={pet} pets={relatedPets} />
    </>
  );
}
