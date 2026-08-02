import type { Metadata } from "next";
import { GuestOnly } from "@/components/auth/guards";
import AuthShell from "@/components/sections/auth/AuthShell";
import LoginForm from "@/components/sections/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your PawGuard account to manage your activity.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const next = params.next;
  // Only allow internal paths as the post-login destination.
  const safeNext =
    next && next.startsWith("/") && !next.startsWith("//") ? next : undefined;

  return (
    <GuestOnly redirectTo={safeNext ?? "/account"}>
      <AuthShell
        badge="Member area"
        title="Sign in to your account"
        description="Welcome back — sign in to manage your PawGuard activity."
      >
        <LoginForm />
      </AuthShell>
    </GuestOnly>
  );
}
