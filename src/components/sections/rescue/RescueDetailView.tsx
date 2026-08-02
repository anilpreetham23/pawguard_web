"use client";

import Link from "next/link";
import { Lock, ShieldAlert } from "lucide-react";
import { AuthLoading } from "@/components/auth/guards";
import Container from "@/components/layout/container";
import RescueDetailBanner from "@/components/sections/rescue/RescueDetailBanner";
import CaseStatusPanel from "@/components/sections/rescue/CaseStatusPanel";
import CaseTimeline from "@/components/sections/rescue/CaseTimeline";
import RescueCaseInfo from "@/components/sections/rescue/RescueCaseInfo";
import RescueLocationCard from "@/components/sections/rescue/RescueLocationCard";
import ReporterCard from "@/components/sections/rescue/ReporterCard";
import VolunteerCard from "@/components/sections/rescue/VolunteerCard";
import AssignedShelterCard from "@/components/sections/rescue/AssignedShelterCard";
import CaseUpdates from "@/components/sections/rescue/CaseUpdates";
import EmergencyContactCard from "@/components/sections/rescue/EmergencyContactCard";
import ShareRescueCase from "@/components/sections/rescue/ShareRescueCase";
import RelatedRescueCases from "@/components/sections/rescue/RelatedRescueCases";
import ErrorState from "@/components/shared/ErrorState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { rescueService } from "@/services/api/rescue";
import { rescueRequestToCase } from "@/services/api/rescue/mapper";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface RescueDetailViewProps {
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
            Sign in to view this rescue case
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Rescue cases are available to signed-in PawGuard members. Sign in
            to follow this mission and see how responders are helping.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/login?next=${encodeURIComponent(`/rescue/${id}`)}`}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/rescue"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-7"
              )}
            >
              Browse Cases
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
            Rescue access not granted yet
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Your account doesn&apos;t have the &quot;rescue:read&quot;
            permission required to view rescue cases. Please contact PawGuard
            support to request access.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function RescueDetailView({ id }: RescueDetailViewProps) {
  const { status } = useAuth();

  const caseQuery = useApiQuery({
    queryKey: ["rescue", "cases", id] as const,
    queryFn: () => rescueService.getCase(id),
    enabled: status === "authenticated",
    select: rescueRequestToCase,
  });

  const relatedQuery = useApiQuery({
    queryKey: ["rescue", "related", id] as const,
    queryFn: () =>
      rescueService
        .getRelatedCases(id, 3)
        .then((requests) => requests.map(rescueRequestToCase)),
    enabled: status === "authenticated" && Boolean(caseQuery.data),
  });

  const errorMessage = useApiErrorMessage(caseQuery.error);

  if (status === "loading") {
    return <AuthLoading label="Loading rescue case…" />;
  }

  if (status === "unauthenticated") {
    return <DetailSignInPrompt id={id} />;
  }

  if (caseQuery.isPending) {
    return <AuthLoading label="Loading rescue case…" />;
  }

  if (caseQuery.error?.isForbidden === true) {
    return <DetailPermissionNotice />;
  }

  if (caseQuery.error || !caseQuery.data) {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <ErrorState
            message={
              errorMessage ?? "We couldn't load this rescue case. Please try again."
            }
            onRetry={() => void caseQuery.refetch()}
          />
        </Container>
      </section>
    );
  }

  const rescueCase = caseQuery.data;
  const relatedCases = relatedQuery.data ?? [];

  return (
    <>
      <RescueDetailBanner rescueCase={rescueCase} />

      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-8">
              <CaseTimeline rescueCase={rescueCase} />
              <RescueCaseInfo rescueCase={rescueCase} />
              <RescueLocationCard rescueCase={rescueCase} />
              <CaseUpdates rescueCase={rescueCase} />
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <CaseStatusPanel rescueCase={rescueCase} />
              <EmergencyContactCard />
              <ReporterCard rescueCase={rescueCase} />
              {rescueCase.assignedVolunteer && (
                <VolunteerCard volunteer={rescueCase.assignedVolunteer} />
              )}
              {rescueCase.assignedShelter && (
                <AssignedShelterCard shelter={rescueCase.assignedShelter} />
              )}
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Share This Case
                </h2>
                <div className="mt-4">
                  <ShareRescueCase rescueCase={rescueCase} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <RelatedRescueCases rescueCase={rescueCase} cases={relatedCases} />
    </>
  );
}
