"use client";

import Link from "next/link";
import { Lock, ShieldAlert } from "lucide-react";
import Container from "@/components/layout/container";
import PetCard from "@/components/sections/adopt/PetCard";
import PetGridSkeleton from "@/components/sections/adopt/LoadingSkeleton";
import ErrorState from "@/components/shared/ErrorState";
import EmptyState from "@/components/shared/EmptyState";
import { useAuth } from "@/lib/auth/auth-context";
import { QUERY_KEYS, useApiQuery, useApiErrorMessage } from "@/lib/api";
import { adoptionService } from "@/services/api/adoption";
import { dogProfileToPet } from "@/services/api/adoption/mapper";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function SignInPrompt() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Lock className="size-7 text-muted-foreground" aria-hidden="true" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">
        Sign in to meet our featured pets
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Our adoptable dog profiles are available to signed-in PawGuard members.
        Create a free account or sign in to meet them.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/login?next=/adoption"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 px-7"
          )}
        >
          Sign In
        </Link>
        <Link
          href="/register?next=/adoption"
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
        Adoption access not granted yet
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your account is signed in, but it doesn&apos;t have the
        &quot;public:read&quot; permission required to view adoptable dogs yet.
        Please contact PawGuard support to request access.
      </p>
    </div>
  );
}

export default function FeaturedPets() {
  const { status } = useAuth();
  const isAuthenticated = status === "authenticated";

  const petsQuery = useApiQuery({
    queryKey: QUERY_KEYS.adoption.pets,
    queryFn: () =>
      adoptionService.listDogs({
        is_adoptable: true,
        page_size: 3,
        sort_by: "created_at",
        sort_order: "desc",
      }),
    enabled: isAuthenticated,
    select: (result) => result.items.map(dogProfileToPet),
  });

  const errorMessage = useApiErrorMessage(petsQuery.error);
  const isPermissionError = petsQuery.error?.isForbidden === true;
  const pets = petsQuery.data ?? [];

  return (
    <section className="bg-gray-50 py-20">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Featured Pets</h2>
          <p className="mt-4 text-gray-600">
            Meet some adorable pets waiting for a loving home.
          </p>
        </div>

        {status === "unauthenticated" ? (
          <SignInPrompt />
        ) : petsQuery.isPending ? (
          <PetGridSkeleton count={3} />
        ) : isPermissionError ? (
          <PermissionNotice />
        ) : petsQuery.error ? (
          <ErrorState
            message={
              errorMessage ?? "We couldn't load featured pets right now."
            }
            onRetry={() => void petsQuery.refetch()}
          />
        ) : pets.length === 0 ? (
          <EmptyState
            title="No featured pets yet"
            description="There are no adoptable dogs right now. Check back soon!"
          />
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
