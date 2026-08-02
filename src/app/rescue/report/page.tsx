import type { Metadata } from "next";
import ReportRescueForm from "@/components/sections/rescue/ReportRescueForm";

export const metadata: Metadata = {
  title: "Report a Rescue",
  description:
    "Report an animal rescue to PawGuard. Describe the incident, add photos, and our network of volunteers and shelters will respond.",
};

interface ReportRescuePageProps {
  searchParams: Promise<{ animalType?: string }>;
}

export default async function ReportRescuePage({
  searchParams,
}: ReportRescuePageProps) {
  const { animalType } = await searchParams;

  return (
    <>
      <ReportRescueForm initialAnimalType={animalType} />
    </>
  );
}
