import type { Metadata } from "next";
import { GuestOnly } from "@/components/auth/guards";
import AuthShell from "@/components/sections/auth/AuthShell";
import RegisterForm from "@/components/sections/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a PawGuard account to adopt, rescue, and support our community.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <GuestOnly>
      <AuthShell
        badge="Join PawGuard"
        title="Create your account"
        description="Join PawGuard to adopt, rescue, and support our community."
      >
        <RegisterForm />
      </AuthShell>
    </GuestOnly>
  );
}
