import type { Metadata } from "next";
import ApplicationForm from "@/components/sections/adopt/ApplicationForm";

export const metadata: Metadata = {
  title: "Adoption Application",
  description:
    "Apply to adopt a pet through PawGuard. Tell us about your home and pet experience to find the perfect match.",
};

interface ApplicationPageProps {
  searchParams: Promise<{ petId?: string }>;
}

export default async function ApplicationPage({
  searchParams,
}: ApplicationPageProps) {
  const { petId } = await searchParams;

  return (
    <>
      <ApplicationForm petId={petId} />
    </>
  );
}
