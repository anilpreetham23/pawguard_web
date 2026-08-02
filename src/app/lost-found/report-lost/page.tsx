import type { Metadata } from "next";
import ReportLostForm from "@/components/sections/lost-found/ReportLostForm";

export const metadata: Metadata = {
  title: "Report a Lost Pet",
  description:
    "Report a lost pet to PawGuard. Share photos and details, and our community network will help spread the word to bring your pet home.",
  openGraph: {
    title: "Report a Lost Pet",
    description: "Let our community help bring your pet home.",
  },
};

export default function ReportLostPetPage() {
  return (
    <>
      <ReportLostForm />
    </>
  );
}
