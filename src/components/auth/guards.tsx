"use client";

/**
 * Reusable route guards built on the auth context.
 *
 * - `RequireAuth` blocks unauthenticated users from protected pages and
 *   redirects them to `/login?next=<path>` so they can be returned after
 *   signing in.
 * - `GuestOnly` keeps authenticated users away from auth pages (login /
 *   register) and redirects them to the post-login destination.
 */

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";

/** Centered loading state used while the session is being restored. */
export function AuthLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        {label}
      </p>
    </div>
  );
}

interface GuardProps {
  children: React.ReactNode;
}

/**
 * Protect a route. While the session is restoring a loading state is shown;
 * once we know the user is signed out they are redirected to `redirectTo`
 * (defaults to `/login`) with their intended destination preserved.
 */
export function RequireAuth({
  children,
  redirectTo = "/login",
}: GuardProps & { redirectTo?: string }) {
  const { status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`${redirectTo}?next=${encodeURIComponent(pathname)}`);
    }
  }, [status, pathname, redirectTo, router]);

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }
  if (status !== "authenticated") return null;

  return <>{children}</>;
}

/**
 * Keep an authenticated user away from public auth pages. Authenticated users
 * are redirected to `redirectTo` (defaults to `/account`).
 */
export function GuestOnly({
  children,
  redirectTo = "/account",
}: GuardProps & { redirectTo?: string }) {
  const { status, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(redirectTo);
    }
  }, [isAuthenticated, redirectTo, router]);

  if (status === "loading") {
    return <AuthLoading label="Checking your session…" />;
  }
  if (isAuthenticated) return null;

  return <>{children}</>;
}
