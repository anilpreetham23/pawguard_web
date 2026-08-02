import type { Metadata } from "next";
import ReportFoundForm from "@/components/sections/lost-found/ReportFoundForm";

export const metadata: Metadata = {
  title: "Report a Found Pet",
  description:
    "Found a pet? Report it to PawGuard so we can help reunite it with its worried family.",
  openGraph: {
    title: "Report a Found Pet",
    description: "Help a found pet get back home.",
  },
};

export default function ReportFoundPetPage() {
  return (
    <>
      <ReportFoundForm />
    </>
  );
}
