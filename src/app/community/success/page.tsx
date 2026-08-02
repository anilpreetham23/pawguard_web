import type { Metadata } from "next";
import VolunteerSuccess from "@/components/sections/community/VolunteerSuccess";

export const metadata: Metadata = {
  title: "Application Submitted",
  description:
    "Your PawGuard volunteer application has been submitted. Our coordinator will reach out within 48 hours.",
};

interface VolunteerSuccessPageProps {
  searchParams: Promise<{ ref?: string }>;
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function VolunteerSuccessPage({
  searchParams,
}: VolunteerSuccessPageProps) {
  const { ref } = await searchParams;
  const profileId = ref && UUID_PATTERN.test(ref) ? ref : null;

  return (
    <>
      <VolunteerSuccess registrationNumber={profileId} />
    </>
  );
}
