import type { Metadata } from "next";
import RescueSuccess from "@/components/sections/rescue/RescueSuccess";

export const metadata: Metadata = {
  title: "Rescue Report Submitted",
  description:
    "Your PawGuard rescue report has been submitted. Track the response and follow your case.",
};

interface RescueSuccessPageProps {
  searchParams: Promise<{ ref?: string; eta?: string }>;
}

export default async function RescueSuccessPage({
  searchParams,
}: RescueSuccessPageProps) {
  const { ref, eta } = await searchParams;
  const caseNumber = ref && /^[A-Z0-9-]+$/i.test(ref) ? ref : "RES-000";
  const rawEta = Number.parseInt(eta ?? "", 10);
  const estimatedResponseMinutes = Number.isFinite(rawEta)
    ? Math.min(Math.max(rawEta, 15), 480)
    : 60;

  return (
    <>
      <RescueSuccess
        caseNumber={caseNumber}
        estimatedResponseMinutes={estimatedResponseMinutes}
      />
    </>
  );
}
