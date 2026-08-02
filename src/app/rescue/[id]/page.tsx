import type { Metadata } from "next";
import RescueDetailView from "@/components/sections/rescue/RescueDetailView";

export const metadata: Metadata = {
  title: "Rescue Case",
  description:
    "Follow a PawGuard rescue mission — status, location, reporter details, and field updates from our responders.",
};

interface RescueDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RescueDetailPage({
  params,
}: RescueDetailPageProps) {
  const { id } = await params;
  return <RescueDetailView id={id} />;
}
