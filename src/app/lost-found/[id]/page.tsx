import type { Metadata } from "next";
import PetDetailView from "@/components/sections/lost-found/PetDetailView";

export const metadata: Metadata = {
  title: "Pet Case Details",
  description:
    "View a lost or found pet report on PawGuard and help reunite it with its family.",
  openGraph: {
    title: "Pet Case Details",
    description: "Help reunite a pet with its family on PawGuard.",
  },
};

interface LostFoundDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LostFoundDetailPage({
  params,
}: LostFoundDetailPageProps) {
  const { id } = await params;
  return <PetDetailView id={id} />;
}
