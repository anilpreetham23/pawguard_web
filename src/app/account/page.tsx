import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/guards";
import AccountDashboard from "@/components/sections/auth/AccountDashboard";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your PawGuard account.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <RequireAuth>
      <AccountDashboard />
    </RequireAuth>
  );
}
