"use client";

/**
 * Authentication actions for the navbar.
 *
 * Shows a "Sign in" link when signed out, and the user's name + a "Sign out"
 * button when signed in. `mobile` renders full-width items for the mobile
 * menu; the desktop variant is hidden until the `sm` breakpoint.
 */

import { useState } from "react";
import Link from "next/link";
import { Loader2, LogIn, LogOut } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/auth-context";
import { cn } from "@/lib/utils";

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AuthNav({ mobile = false }: { mobile?: boolean }) {
  const { status, user, isAuthenticated, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
    } finally {
      setSigningOut(false);
    }
  };

  if (status === "loading") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 text-sm text-muted-foreground",
          mobile ? "px-4 py-3" : "hidden sm:inline-flex"
        )}
      >
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Loading…
      </span>
    );
  }

  if (!isAuthenticated) {
    return (
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "outline" }),
          mobile ? "mt-2 inline-flex w-full" : "hidden sm:inline-flex"
        )}
      >
        <LogIn className="size-4" aria-hidden="true" />
        Sign in
      </Link>
    );
  }

  const accountButton = (
    <Link
      href="/account"
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "inline-flex gap-2",
        mobile && "w-full justify-start"
      )}
    >
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
        {initialsOf(user?.full_name ?? "") || "U"}
      </span>
      <span className={cn("truncate", !mobile && "max-w-28")}>
        {user?.full_name || "My account"}
      </span>
    </Link>
  );

  const signOutButton = (
    <button
      type="button"
      onClick={() => void handleLogout()}
      disabled={signingOut}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "inline-flex gap-1.5 text-muted-foreground",
        mobile && "mt-2 w-full justify-start"
      )}
    >
      {signingOut ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <LogOut className="size-4" aria-hidden="true" />
      )}
      Sign out
    </button>
  );

  return (
    <div
      className={cn(
        "items-center gap-1",
        mobile ? "flex flex-col" : "hidden sm:flex"
      )}
    >
      {accountButton}
      {signOutButton}
    </div>
  );
}
