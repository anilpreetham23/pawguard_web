"use client";

/**
 * Protected account dashboard. Demonstrates the `RequireAuth` guard and the
 * current-user data flow (`/auth/me`). Future dashboard modules mount here.
 */

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BadgeCheck,
  History,
  Loader2,
  LogOut,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { AuthLoading } from "@/components/auth/guards";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/layout/container";
import SectionHeading from "@/components/ui/section-heading";
import { useAuth } from "@/lib/auth/auth-context";
import { getErrorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function AccountDashboard() {
  const {
    user,
    profileError,
    refetchProfile,
    logout,
  } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
    } finally {
      setSigningOut(false);
    }
  };

  if (profileError) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border bg-card p-6 text-center shadow-sm">
          <AlertCircle
            className="mx-auto size-8 text-destructive"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium">Couldn&apos;t load your profile</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {getErrorMessage(profileError, "Something went wrong. Please try again.")}
          </p>
          <button
            type="button"
            onClick={() => refetchProfile()}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "mt-4 inline-flex gap-1.5"
            )}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthLoading label="Loading your profile…" />;
  }

  const roleLabel = user.roles.length > 0 ? user.roles.join(", ") : "Member";

  return (
    <section className="py-12 md:py-20">
      <Container>
        <SectionHeading
          badge="My account"
          title={`Welcome, ${user.full_name}`}
          description="This is your PawGuard account hub. Dashboard features are coming soon."
          align="left"
          as="h1"
        />

        <div className="mx-auto max-w-2xl space-y-6">
          <dl className="grid gap-4 rounded-2xl border bg-card p-6 shadow-sm sm:grid-cols-2">
            <div className="flex items-center gap-3 sm:col-span-2">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <User className="size-6 text-primary" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-xs text-muted-foreground">Name</dt>
                <dd className="text-base font-semibold">{user.full_name}</dd>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:col-span-2">
              <Mail
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="text-sm font-medium">{user.email}</dd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <BadgeCheck
                className={cn(
                  "size-4 shrink-0",
                  user.is_verified ? "text-emerald-500" : "text-muted-foreground"
                )}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-muted-foreground">Email verified</dt>
                <dd className="text-sm font-medium">
                  {user.is_verified ? "Yes" : "No"}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck
                className={cn(
                  "size-4 shrink-0",
                  user.mfa_enabled ? "text-emerald-500" : "text-muted-foreground"
                )}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-muted-foreground">Two-factor auth</dt>
                <dd className="text-sm font-medium">
                  {user.mfa_enabled ? "Enabled" : "Not enabled"}
                </dd>
              </div>
            </div>

            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">Roles</dt>
              <dd className="text-sm font-medium">{roleLabel}</dd>
            </div>
          </dl>

          <Link
            href="/donate/history"
            className="flex items-center justify-between gap-3 rounded-2xl border bg-card p-6 shadow-sm transition-colors hover:border-emerald-500/50"
          >
            <span className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                <History className="size-6 text-emerald-600" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-semibold">
                  Donation History
                </span>
                <span className="block text-sm text-muted-foreground">
                  Review your gifts, check statuses, and download receipts.
                </span>
              </span>
            </span>
            <span className="text-sm font-medium text-emerald-600">
              View →
            </span>
          </Link>

          <div className="flex flex-col gap-3 rounded-2xl border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Signed in as{" "}
              <span className="font-medium text-foreground">{user.email}</span>
            </p>
            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={signingOut}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "inline-flex gap-1.5"
              )}
            >
              {signingOut ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="size-4" aria-hidden="true" />
              )}
              Sign out
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
