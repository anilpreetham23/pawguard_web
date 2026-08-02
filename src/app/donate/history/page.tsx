import type { Metadata } from "next";
import DonationHistory from "@/components/sections/donate/DonationHistory";

export const metadata: Metadata = {
  title: "My Donations",
  description:
    "Review your PawGuard donation history, check the status of each gift, and download receipts.",
};

export default function DonationHistoryPage() {
  return <DonationHistory />;
}
