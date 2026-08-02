"use client";

import Link from "next/link";
import { Lock, ShieldAlert, PawPrint } from "lucide-react";
import { AuthLoading } from "@/components/auth/guards";
import Container from "@/components/layout/container";
import PetGallery from "@/components/sections/adopt/PetGallery";
import PetInfo from "@/components/sections/adopt/PetInfo";
import PetTraits from "@/components/sections/adopt/PetTraits";
import PetHealth from "@/components/sections/adopt/PetHealth";
import ShelterCard from "@/components/sections/adopt/ShelterCard";
import ShareButtons from "@/components/sections/adopt/ShareButtons";
import FavoriteButton from "@/components/sections/adopt/FavoriteButton";
import RelatedPets from "@/components/sections/adopt/RelatedPets";
import ErrorState from "@/components/shared/ErrorState";
import { useAuth } from "@/lib/auth/auth-context";
import { useApiQuery, useApiErrorMessage } from "@/lib/api";
import { adoptionService } from "@/services/api/adoption";
import { dogProfileToPet } from "@/services/api/adoption/mapper";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
          <h1 className="mt-5 text-lg font-semibold">Sign in to view this dog</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Pet profiles are available to signed-in PawGuard members. Sign in to
            learn more and start your adoption journey.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/login?next=${encodeURIComponent(`/adoption/${id}`)}`}
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "h-11 px-7")}
            >
              Sign In
            </Link>
            <Link
              href="/adoption"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-7")}
            >
              Browse Dogs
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
            <ShieldAlert className="size-7 text-muted-foreground" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-lg font-semibold">Adoption access not granted yet</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Your account doesn&apos;t have the &quot;public:read&quot; permission
            required to view pet profiles. Please contact PawGuard support to
            request access.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default function PetDetailView({ id }: PetDetailViewProps) {
  const { status } = useAuth();

  const dogQuery = useApiQuery({
    queryKey: ["adoption", "dogs", id] as const,
    queryFn: () => adoptionService.getDog(id),
    enabled: status === "authenticated",
    select: dogProfileToPet,
  });

  const relatedQuery = useApiQuery({
    queryKey: ["adoption", "related", id] as const,
    queryFn: () =>
      adoptionService
        .getRelatedDogs(dogQuery.data?.breed ?? "", id, 4)
        .then((dogs) => dogs.map(dogProfileToPet)),
    enabled: status === "authenticated" && Boolean(dogQuery.data?.breed),
  });

  const errorMessage = useApiErrorMessage(dogQuery.error);

  if (status === "loading") {
    return <AuthLoading label="Loading pet profile…" />;
  }

  if (status === "unauthenticated") {
    return <DetailSignInPrompt id={id} />;
  }

  if (dogQuery.isPending) {
    return <AuthLoading label="Loading pet profile…" />;
  }

  if (dogQuery.error?.isForbidden === true) {
    return <DetailPermissionNotice />;
  }

  if (dogQuery.error || !dogQuery.data) {
    return (
      <section className="py-10 md:py-14">
        <Container>
          <ErrorState
            message={errorMessage ?? "We couldn't load this pet. Please try again."}
            onRetry={() => void dogQuery.refetch()}
          />
        </Container>
      </section>
    );
  }

  const pet = dogQuery.data;
  const relatedPets = relatedQuery.data ?? [];

  return (
    <>
      <section className="py-10 md:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <PetGallery pet={pet} />
            <div>
              <PetInfo pet={pet} />
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-6">
                <FavoriteButton petId={pet.id} petName={pet.name} />
                <span className="text-sm text-muted-foreground">
                  Save this pet
                </span>
                <div className="ml-auto">
                  <ShareButtons pet={pet} />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <PetTraits pet={pet} />
            <PetHealth pet={pet} />
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <ShelterCard shelter={pet.shelter} />
        </Container>
      </section>

      {relatedQuery.isPending ? (
        <section className="py-20 bg-gray-50">
          <Container>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <PawPrint className="size-4 animate-pulse" aria-hidden="true" />
              Loading more dogs you may love…
            </div>
          </Container>
        </section>
      ) : relatedQuery.error ? (
        <section className="py-20 bg-gray-50">
          <Container>
            <p className="text-center text-sm text-muted-foreground">
              We couldn&apos;t load related dogs right now.
            </p>
          </Container>
        </section>
      ) : (
        <RelatedPets pet={pet} pets={relatedPets} />
      )}
    </>
  );
}
