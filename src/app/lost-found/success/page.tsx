import type { Metadata } from "next";
import LostFoundSuccess from "@/components/sections/lost-found/LostFoundSuccess";
import type { LostFoundKind } from "@/types";

export const metadata: Metadata = {
  title: "Report Submitted",
  description:
    "Your PawGuard Lost & Found report has been submitted. Keep an eye on your inbox and our listings for updates.",
};

interface LostFoundSuccessPageProps {
  searchParams: Promise<{ ref?: string; kind?: string }>;
}

export default async function LostFoundSuccessPage({
  searchParams,
}: LostFoundSuccessPageProps) {
  const { ref, kind } = await searchParams;
  const caseNumber =
    ref && /^[0-9a-fA-F-]{8,}$/.test(ref) ? ref : "LST-000";
  const safeKind: LostFoundKind = kind === "found" ? "found" : "lost";

  return (
    <>
      <LostFoundSuccess caseNumber={caseNumber} kind={safeKind} />
    </>
  );
}
