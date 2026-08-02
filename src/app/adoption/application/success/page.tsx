import type { Metadata } from "next";
import ApplicationSuccess from "@/components/sections/adopt/ApplicationSuccess";

export const metadata: Metadata = {
  title: "Application Submitted",
  description:
    "Your PawGuard adoption application has been submitted successfully.",
};

interface SuccessPageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { ref } = await searchParams;
  const applicationNumber =
    ref && /^[0-9a-fA-F-]{36}$/.test(ref)
      ? ref
      : "Application reference unavailable";

  return (
    <>
      <ApplicationSuccess applicationNumber={applicationNumber} />
    </>
  );
}
